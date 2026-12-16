/**
 * FilamentTest.tr — Firebase Auth (Google ile Giriş) + Fiyat Alarmı + Haftalık Bülten
 * Performans optimizasyonu: Firebase SDK (~270 KiB) yalnızca oturum açmış kullanıcılar
 * veya Giriş/Alarm/Bülten etkileşimi anında dinamik (lazy-load) olarak yüklenir.
 */

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDZvGCD0RGVJyNbpHLWJSmX9GuJQ7PHV3w",
  authDomain: "filamenttest-tr.firebaseapp.com",
  projectId: "filamenttest-tr",
  storageBucket: "filamenttest-tr.firebasestorage.app",
  messagingSenderId: "770454714912",
  appId: "1:770454714912:web:90863be580dbc649279a45",
};

const FB_VER = "11.6.0";
let fbPromise = null;
let fb = null; // { auth, db, googleProvider, signInWithPopup, signOut, onAuthStateChanged, doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, serverTimestamp }

let currentUser = null;
let userProfile = null;
let userAlerts = [];
let pendingAlertItem = null;

async function ensureFirebase() {
  if (fb) return fb;
  if (!fbPromise) {
    fbPromise = Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-firestore.js`),
    ]).then(([appMod, authMod, fsMod]) => {
      const app = appMod.initializeApp(FIREBASE_CONFIG);
      const auth = authMod.getAuth(app);
      const db = fsMod.getFirestore(app);
      const googleProvider = new authMod.GoogleAuthProvider();
      googleProvider.setCustomParameters({ prompt: "select_account" });
      fb = {
        auth,
        db,
        googleProvider,
        signInWithPopup: authMod.signInWithPopup,
        signOut: authMod.signOut,
        onAuthStateChanged: authMod.onAuthStateChanged,
        doc: fsMod.doc,
        getDoc: fsMod.getDoc,
        setDoc: fsMod.setDoc,
        updateDoc: fsMod.updateDoc,
        deleteDoc: fsMod.deleteDoc,
        collection: fsMod.collection,
        getDocs: fsMod.getDocs,
        serverTimestamp: fsMod.serverTimestamp,
      };
      fb.onAuthStateChanged(fb.auth, async (user) => {
        currentUser = user;
        try {
          if (user) localStorage.setItem("ft_signed_in", "1");
          else localStorage.removeItem("ft_signed_in");
        } catch {}
        renderHeaderButton();
        if (user) {
          await syncUserProfile(user);
          await loadUserAlerts(user.uid);
        } else {
          userProfile = null;
          userAlerts = [];
          renderHeaderButton();
        }
      });
      return fb;
    });
  }
  return fbPromise;
}

function safeAvatarUrl(u) {
  try {
    const p = new URL(String(u || ""));
    return p.protocol === "https:" ? p.href : "";
  } catch {
    return "";
  }
}

function fmtTL(val, unit = "TL") {
  const n = Number(val || 0);
  if (!Number.isFinite(n) || n <= 0) return "—";
  const formatted = Math.round(n).toLocaleString("tr-TR");
  return unit === "TL/kg" ? `${formatted} ₺/kg` : `${formatted} ₺`;
}

function sanitizeAlertId(itemType, itemId) {
  return `${itemType}_${String(itemId || "")}`
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 110);
}

async function sha256Hex(str) {
  const data = new TextEncoder().encode(str.trim().toLowerCase());
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function showToast(msg, isErr = false) {
  let el = document.getElementById("ft-auth-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "ft-auth-toast";
    el.className = "ft-auth-toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.toggle("is-err", isErr);
  el.classList.add("is-show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("is-show"), 3600);
}

function injectStyles() {
  if (document.getElementById("ft-auth-css")) return;
  const style = document.createElement("style");
  style.id = "ft-auth-css";
  style.textContent = `
    .ft-auth-btn{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 11px;border-radius:10px;border:1px solid var(--border,#2d3748);background:var(--surface,#151c27);color:var(--text,#f1f5f9);font:600 0.82rem/1 inherit;cursor:pointer;transition:border-color .15s,background .15s,transform .15s;white-space:nowrap;flex-shrink:0}
    .ft-auth-btn:hover{border-color:#10b981;transform:translateY(-1px)}
    .ft-auth-btn.is-signed{padding:0 10px 0 6px}
    .ft-auth-avatar{width:24px;height:24px;border-radius:50%;object-fit:cover;border:1px solid var(--border,#334155)}
    .ft-auth-badge{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#10b981;color:#04110b;font-size:0.7rem;font-weight:800}
    .ft-modal-backdrop{position:fixed;inset:0;z-index:9990;background:rgba(4,8,16,.72);backdrop-filter:blur(5px);display:none;align-items:center;justify-content:center;padding:16px}
    .ft-modal-backdrop.is-open{display:flex}
    .ft-modal-card{width:100%;max-width:460px;background:var(--surface,#111827);color:var(--text,#f8fafc);border:1px solid var(--border,#273449);border-radius:16px;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.45);max-height:88vh;overflow-y:auto}
    .ft-modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
    .ft-modal-title{margin:0;font-size:1.05rem;font-weight:700}
    .ft-modal-close{width:32px;height:32px;border-radius:8px;border:1px solid var(--border,#273449);background:transparent;color:var(--muted,#94a3b8);font-size:1.15rem;cursor:pointer;line-height:1}
    .ft-modal-close:hover{color:var(--text,#fff);border-color:#10b981}
    .ft-field-lbl{display:block;font-size:0.78rem;color:var(--muted,#94a3b8);margin:10px 0 5px;font-weight:600}
    .ft-input{width:100%;box-sizing:border-box;height:40px;padding:0 12px;border-radius:10px;border:1px solid var(--border,#334155);background:var(--bg,#0b111c);color:var(--text,#f8fafc);font-size:0.92rem}
    .ft-input:focus{outline:none;border-color:#10b981}
    .ft-presets{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
    .ft-preset-btn{padding:6px 10px;border-radius:8px;border:1px solid var(--border,#334155);background:var(--surface-elevated,#1a2333);color:var(--text,#e2e8f0);font-size:0.76rem;font-weight:600;cursor:pointer}
    .ft-preset-btn:hover{border-color:#10b981;color:#10b981}
    .ft-primary-btn{width:100%;height:42px;margin-top:14px;border-radius:10px;border:0;background:#10b981;color:#04110b;font:700 0.9rem/1 inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px}
    .ft-primary-btn:hover{filter:brightness(1.06)}
    .ft-secondary-btn{height:38px;padding:0 14px;border-radius:10px;border:1px solid var(--border,#334155);background:transparent;color:var(--text,#e2e8f0);font:600 0.82rem/1 inherit;cursor:pointer}
    .ft-secondary-btn:hover{border-color:#ef4444;color:#ef4444}
    .ft-alert-list{display:flex;flex-direction:column;gap:8px;margin-top:10px}
    .ft-alert-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;border:1px solid var(--border,#273449);background:var(--bg,#0b111c)}
    .ft-alert-meta{min-width:0;flex:1}
    .ft-alert-name{font-size:0.84rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ft-alert-sub{font-size:0.74rem;color:var(--muted,#94a3b8);margin-top:2px}
    .ft-alert-del{border:1px solid var(--border,#334155);background:transparent;color:var(--muted,#94a3b8);border-radius:8px;padding:5px 9px;font-size:0.76rem;cursor:pointer}
    .ft-alert-del:hover{border-color:#ef4444;color:#ef4444}
    .ft-optin-row{display:flex;align-items:flex-start;gap:8px;padding:10px 12px;border-radius:10px;border:1px solid var(--border,#273449);background:var(--bg,#0b111c);margin:10px 0;font-size:0.8rem;color:var(--text,#cbd5e1);cursor:pointer}
    .ft-optin-row input{margin-top:2px;accent-color:#10b981}
    .ft-bell-mini{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:30px;padding:4px 9px;border-radius:8px;border:1px solid var(--border,#334155);background:transparent;color:var(--muted,#94a3b8);font-size:0.74rem;font-weight:600;cursor:pointer;transition:all .15s}
    .ft-bell-mini:hover,.ft-bell-mini.is-active{border-color:#10b981;color:#10b981;background:rgba(16,185,129,.08)}
    .ft-nl-box{margin:24px auto 12px;max-width:1180px;padding:18px 20px;border-radius:16px;border:1px solid var(--border,#273449);background:linear-gradient(135deg,rgba(16,185,129,.09),rgba(245,158,11,.06));display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}
    .ft-nl-info{flex:1 1 280px}
    .ft-nl-info h3{margin:0 0 4px;font-size:1rem;color:var(--text,#f8fafc)}
    .ft-nl-info p{margin:0;font-size:0.82rem;color:var(--muted,#94a3b8)}
    .ft-nl-form{flex:1 1 360px;display:flex;flex-direction:column;gap:8px}
    .ft-nl-row{display:flex;gap:8px;flex-wrap:wrap}
    .ft-nl-row .ft-input{flex:1 1 200px;height:40px}
    .ft-nl-submit{height:40px;padding:0 18px;border-radius:10px;border:0;background:#10b981;color:#04110b;font:800 0.85rem/1 inherit;cursor:pointer;white-space:nowrap}
    .ft-nl-submit:hover{filter:brightness(1.06)}
    .ft-nl-consent{display:flex;align-items:center;gap:7px;font-size:0.75rem;color:var(--muted,#94a3b8);cursor:pointer}
    .ft-nl-consent input{accent-color:#10b981}
    .ft-auth-toast{position:fixed;bottom:20px;right:20px;z-index:10000;padding:11px 16px;border-radius:12px;background:#0f172a;color:#f8fafc;border:1px solid #10b981;box-shadow:0 12px 32px rgba(0,0,0,.45);font-size:0.84rem;font-weight:600;opacity:0;transform:translateY(10px);pointer-events:none;transition:opacity .2s,transform .2s}
    .ft-auth-toast.is-err{border-color:#ef4444}
    .ft-auth-toast.is-show{opacity:1;transform:translateY(0)}
    @media (max-width:640px){.ft-auth-btn .ft-auth-label{display:none}}
  `;
  document.head.appendChild(style);
}

function makeGoogleIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("aria-hidden", "true");
  const paths = [
    ["#EA4335", "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"],
    ["#4285F4", "M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"],
    ["#FBBC05", "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"],
    ["#34A853", "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.86-3c-.98.66-2.23 1.06-3.42 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"],
  ];
  for (const [fill, d] of paths) {
    const p = document.createElementNS(ns, "path");
    p.setAttribute("fill", fill);
    p.setAttribute("d", d);
    svg.appendChild(p);
  }
  return svg;
}

function getCurrentLocalPrefs() {
  const th = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  const lg = (document.documentElement.lang || localStorage.getItem("fh_lang") || "tr").toLowerCase().startsWith("en") ? "en" : "tr";
  return { theme: th, lang: lg };
}

function applySavedUserPrefs(prof) {
  if (!prof) return;
  if (prof.theme === "light" || prof.theme === "dark") {
    if (window.FTPrefs && typeof window.FTPrefs.applyTheme === "function") {
      window.FTPrefs.applyTheme(prof.theme);
    } else {
      document.documentElement.setAttribute("data-theme", prof.theme);
      try { localStorage.setItem("fh_theme", prof.theme); } catch {}
    }
  }
  if (prof.lang === "tr" || prof.lang === "en") {
    if (window.FTPrefs && typeof window.FTPrefs.applyLanguage === "function") {
      window.FTPrefs.applyLanguage(prof.lang);
    } else {
      document.documentElement.lang = prof.lang;
      try { localStorage.setItem("fh_lang", prof.lang); } catch {}
    }
  }
}

async function saveUserPrefsToCloud(patch) {
  if (!currentUser || !fb) return;
  const clean = { updatedAt: fb.serverTimestamp() };
  if (patch.theme === "light" || patch.theme === "dark") clean.theme = patch.theme;
  if (patch.lang === "tr" || patch.lang === "en") clean.lang = patch.lang;
  if (Object.keys(clean).length <= 1) return;
  try {
    await fb.updateDoc(fb.doc(fb.db, "users", currentUser.uid), clean);
    if (userProfile) Object.assign(userProfile, clean);
  } catch (err) {
    console.warn("[FTAuth] Pref save warning:", err.code || err.message);
  }
}

async function syncUserProfile(user) {
  const f = await ensureFirebase();
  const ref = f.doc(f.db, "users", user.uid);
  const localPrefs = getCurrentLocalPrefs();
  try {
    const snap = await f.getDoc(ref);
    if (!snap.exists()) {
      const payload = {
        email: String(user.email || "").slice(0, 254),
        displayName: String(user.displayName || "").slice(0, 120),
        photoURL: safeAvatarUrl(user.photoURL).slice(0, 500),
        newsletterOptIn: true,
        lang: localPrefs.lang,
        theme: localPrefs.theme,
        createdAt: f.serverTimestamp(),
        updatedAt: f.serverTimestamp(),
      };
      await f.setDoc(ref, payload);
      userProfile = payload;
    } else {
      userProfile = snap.data();
      applySavedUserPrefs(userProfile);
      await f.updateDoc(ref, {
        displayName: String(user.displayName || "").slice(0, 120),
        photoURL: safeAvatarUrl(user.photoURL).slice(0, 500),
        updatedAt: f.serverTimestamp(),
      });
    }
  } catch (err) {
    console.warn("[FTAuth] Profile sync warning:", err.code || err.message);
  }
}

async function loadUserAlerts(uid) {
  const f = await ensureFirebase();
  try {
    const snap = await f.getDocs(f.collection(f.db, "users", uid, "alerts"));
    userAlerts = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.warn("[FTAuth] Alerts load warning:", err.code || err.message);
    userAlerts = [];
  }
  renderHeaderButton();
  window.dispatchEvent(new CustomEvent("ft-auth-alerts-updated", { detail: userAlerts }));
}

async function handleGoogleSignIn() {
  try {
    const f = await ensureFirebase();
    const res = await f.signInWithPopup(f.auth, f.googleProvider);
    showToast(`Hoş geldin, ${(res.user.displayName || res.user.email || "").split(" ")[0]}!`);
    if (pendingAlertItem) {
      const item = pendingAlertItem;
      pendingAlertItem = null;
      openAlertModal(item);
    }
  } catch (err) {
    if (err.code === "auth/popup-closed-by-user") return;
    if (err.code === "auth/unauthorized-domain") {
      showToast("Bu alan adı Firebase Yetkili Alan Adlarına henüz eklenmemiş.", true);
      return;
    }
    showToast("Giriş yapılamadı: " + (err.code || err.message), true);
  }
}

function renderHeaderButton() {
  const actions = document.querySelector(".topbar-actions");
  if (!actions) return;
  let btn = document.getElementById("ft-auth-header-btn");
  if (!btn) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "ft-auth-header-btn";
    btn.className = "ft-auth-btn";
    actions.appendChild(btn);
  } else if (actions.lastElementChild !== btn) {
    actions.appendChild(btn);
  }
  btn.textContent = "";
  if (!currentUser) {
    btn.classList.remove("is-signed");
    btn.title = "Google ile giriş yap — fiyat alarmları ve bülten";
    btn.appendChild(makeGoogleIcon());
    const lbl = document.createElement("span");
    lbl.className = "ft-auth-label";
    lbl.textContent = "Giriş Yap";
    btn.appendChild(lbl);
    btn.onclick = handleGoogleSignIn;
  } else {
    btn.classList.add("is-signed");
    btn.title = `${currentUser.email || ""} — Hesabım & Fiyat Alarmlarım`;
    const pic = safeAvatarUrl(currentUser.photoURL);
    if (pic) {
      const img = document.createElement("img");
      img.className = "ft-auth-avatar";
      img.src = pic;
      img.alt = "";
      img.referrerPolicy = "no-referrer";
      btn.appendChild(img);
    }
    const lbl = document.createElement("span");
    lbl.className = "ft-auth-label";
    lbl.textContent = (currentUser.displayName || "Hesabım").split(" ")[0];
    btn.appendChild(lbl);
    if (userAlerts.length > 0) {
      const badge = document.createElement("span");
      badge.className = "ft-auth-badge";
      badge.textContent = String(userAlerts.length);
      btn.appendChild(badge);
    }
    btn.onclick = openAccountModal;
  }
}

function getOrCreateModal() {
  let bd = document.getElementById("ft-auth-modal");
  if (!bd) {
    bd = document.createElement("div");
    bd.id = "ft-auth-modal";
    bd.className = "ft-modal-backdrop";
    bd.addEventListener("click", (e) => {
      if (e.target === bd) bd.classList.remove("is-open");
    });
    document.body.appendChild(bd);
  }
  bd.textContent = "";
  const card = document.createElement("div");
  card.className = "ft-modal-card";
  bd.appendChild(card);
  return { bd, card };
}

function openAccountModal() {
  if (!currentUser) return handleGoogleSignIn();
  const { bd, card } = getOrCreateModal();

  const head = document.createElement("div");
  head.className = "ft-modal-head";
  const title = document.createElement("h3");
  title.className = "ft-modal-title";
  title.textContent = "Hesabım & Fiyat Alarmlarım";
  const close = document.createElement("button");
  close.type = "button";
  close.className = "ft-modal-close";
  close.textContent = "×";
  close.onclick = () => bd.classList.remove("is-open");
  head.append(title, close);
  card.appendChild(head);

  const emailP = document.createElement("div");
  emailP.style.cssText = "font-size:0.82rem;color:var(--muted,#94a3b8);margin-bottom:8px;";
  emailP.textContent = `Oturum: ${currentUser.email || ""}`;
  card.appendChild(emailP);

  const optLbl = document.createElement("label");
  optLbl.className = "ft-optin-row";
  const optCb = document.createElement("input");
  optCb.type = "checkbox";
  optCb.checked = userProfile ? Boolean(userProfile.newsletterOptIn) : true;
  optCb.onchange = async () => {
    try {
      const f = await ensureFirebase();
      await f.updateDoc(f.doc(f.db, "users", currentUser.uid), {
        newsletterOptIn: optCb.checked,
        updatedAt: f.serverTimestamp(),
      });
      if (userProfile) userProfile.newsletterOptIn = optCb.checked;
      showToast(optCb.checked ? "Haftalık fırsat bülteni açıldı." : "Haftalık bülten kapatıldı.");
    } catch {
      showToast("Ayar kaydedilemedi.", true);
    }
  };
  const optTxt = document.createElement("span");
  optTxt.textContent = "Haftalık en ucuz filament/yazıcı fırsat bülteni ve fiyat düşüşü e-postalarını almak istiyorum.";
  optLbl.append(optCb, optTxt);
  card.appendChild(optLbl);

  const subH = document.createElement("div");
  subH.className = "ft-field-lbl";
  subH.textContent = `Aktif Fiyat Alarmlarım (${userAlerts.length})`;
  card.appendChild(subH);

  const list = document.createElement("div");
  list.className = "ft-alert-list";
  if (userAlerts.length === 0) {
    const empty = document.createElement("div");
    empty.style.cssText = "font-size:0.82rem;color:var(--muted,#94a3b8);padding:12px 0;";
    empty.textContent = "Henüz fiyat alarmın yok. Herhangi bir filament veya 3D yazıcıda 🔔 butonuna basarak hedef fiyat belirleyebilirsin.";
    list.appendChild(empty);
  } else {
    for (const al of userAlerts) {
      const row = document.createElement("div");
      row.className = "ft-alert-row";
      const meta = document.createElement("div");
      meta.className = "ft-alert-meta";
      const nm = document.createElement("div");
      nm.className = "ft-alert-name";
      nm.textContent = al.itemName || al.itemId;
      const sub = document.createElement("div");
      sub.className = "ft-alert-sub";
      sub.textContent = `Hedef: ${fmtTL(al.targetPrice, al.unit)} • Mevcut: ${fmtTL(al.currentPrice, al.unit)}`;
      meta.append(nm, sub);
      const del = document.createElement("button");
      del.type = "button";
      del.className = "ft-alert-del";
      del.textContent = "Sil";
      del.onclick = async () => {
        try {
          const f = await ensureFirebase();
          await f.deleteDoc(f.doc(f.db, "users", currentUser.uid, "alerts", al.id));
          await loadUserAlerts(currentUser.uid);
          openAccountModal();
          showToast("Fiyat alarmı silindi.");
        } catch {
          showToast("Alarm silinemedi.", true);
        }
      };
      row.append(meta, del);
      list.appendChild(row);
    }
  }
  card.appendChild(list);

  const foot = document.createElement("div");
  foot.style.cssText = "display:flex;justify-content:flex-end;margin-top:16px;";
  const outBtn = document.createElement("button");
  outBtn.type = "button";
  outBtn.className = "ft-secondary-btn";
  outBtn.textContent = "Çıkış Yap";
  outBtn.onclick = async () => {
    const f = await ensureFirebase();
    await f.signOut(f.auth);
    bd.classList.remove("is-open");
    showToast("Çıkış yapıldı.");
  };
  foot.appendChild(outBtn);
  card.appendChild(foot);
  bd.classList.add("is-open");
}

function openAlertModal(item) {
  if (!item || !item.itemId) return;
  if (!currentUser) {
    pendingAlertItem = item;
    const { bd, card } = getOrCreateModal();
    const head = document.createElement("div");
    head.className = "ft-modal-head";
    const title = document.createElement("h3");
    title.className = "ft-modal-title";
    title.textContent = "🔔 Fiyat Düşünce Haber Ver";
    const close = document.createElement("button");
    close.type = "button";
    close.className = "ft-modal-close";
    close.textContent = "×";
    close.onclick = () => {
      pendingAlertItem = null;
      bd.classList.remove("is-open");
    };
    head.append(title, close);
    card.appendChild(head);

    const p = document.createElement("p");
    p.style.cssText = "font-size:0.86rem;color:var(--muted,#cbd5e1);margin:0 0 10px;line-height:1.5;";
    p.textContent = `"${item.itemName}" (${fmtTL(item.currentPrice, item.unit)}) fiyatı düştüğünde e-posta ile haber almak için Google hesabınla tek tıkla giriş yap.`;
    card.appendChild(p);

    const goBtn = document.createElement("button");
    goBtn.type = "button";
    goBtn.className = "ft-primary-btn";
    goBtn.appendChild(makeGoogleIcon());
    const sp = document.createElement("span");
    sp.textContent = "Google ile Giriş Yap ve Alarm Kur";
    goBtn.appendChild(sp);
    goBtn.onclick = () => {
      bd.classList.remove("is-open");
      handleGoogleSignIn();
    };
    card.appendChild(goBtn);
    bd.classList.add("is-open");
    return;
  }

  const { bd, card } = getOrCreateModal();
  const head = document.createElement("div");
  head.className = "ft-modal-head";
  const title = document.createElement("h3");
  title.className = "ft-modal-title";
  title.textContent = "🔔 Fiyat Alarmı Kur";
  const close = document.createElement("button");
  close.type = "button";
  close.className = "ft-modal-close";
  close.textContent = "×";
  close.onclick = () => bd.classList.remove("is-open");
  head.append(title, close);
  card.appendChild(head);

  const info = document.createElement("div");
  info.style.cssText = "font-size:0.85rem;font-weight:600;margin-bottom:4px;";
  info.textContent = item.itemName;
  const curInfo = document.createElement("div");
  curInfo.style.cssText = "font-size:0.78rem;color:var(--muted,#94a3b8);";
  curInfo.textContent = `Şu anki en düşük fiyat: ${fmtTL(item.currentPrice, item.unit)}`;
  card.append(info, curInfo);

  const lbl = document.createElement("label");
  lbl.className = "ft-field-lbl";
  lbl.textContent = `Hedef Fiyat (${item.unit || "TL"}) — bu fiyatın altına inince e-posta atılır:`;
  const inp = document.createElement("input");
  inp.type = "number";
  inp.className = "ft-input";
  inp.min = "1";
  inp.step = "1";
  inp.value = String(Math.max(1, Math.round(Number(item.currentPrice || 0) * 0.95)));
  card.append(lbl, inp);

  const presets = document.createElement("div");
  presets.className = "ft-presets";
  for (const pct of [5, 10, 15]) {
    const pb = document.createElement("button");
    pb.type = "button";
    pb.className = "ft-preset-btn";
    pb.textContent = `-%${pct} (${fmtTL(Number(item.currentPrice || 0) * (1 - pct / 100), item.unit)})`;
    pb.onclick = () => {
      inp.value = String(Math.max(1, Math.round(Number(item.currentPrice || 0) * (1 - pct / 100))));
    };
    presets.appendChild(pb);
  }
  card.appendChild(presets);

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "ft-primary-btn";
  saveBtn.textContent = "Alarmı Kaydet";
  saveBtn.onclick = async () => {
    const target = Number(inp.value);
    if (!Number.isFinite(target) || target <= 0 || target >= 10000000) {
      showToast("Geçerli bir hedef fiyat girin.", true);
      return;
    }
    const alertId = sanitizeAlertId(item.itemType || "filament", item.itemId);
    try {
      const f = await ensureFirebase();
      const ref = f.doc(f.db, "users", currentUser.uid, "alerts", alertId);
      const existing = await f.getDoc(ref);
      const unitVal = item.unit === "TL/kg" ? "TL/kg" : "TL";
      if (existing.exists()) {
        await f.updateDoc(ref, {
          itemName: String(item.itemName || "").slice(0, 200),
          sellerName: String(item.sellerName || "").slice(0, 100),
          currentPrice: Number(item.currentPrice || 0),
          targetPrice: target,
          unit: unitVal,
          active: true,
          updatedAt: f.serverTimestamp(),
        });
      } else {
        await f.setDoc(ref, {
          itemType: item.itemType === "printer" ? "printer" : "filament",
          itemId: String(item.itemId).slice(0, 150),
          itemName: String(item.itemName || "").slice(0, 200),
          sellerName: String(item.sellerName || "").slice(0, 100),
          currentPrice: Number(item.currentPrice || 0),
          targetPrice: target,
          unit: unitVal,
          active: true,
          createdAt: f.serverTimestamp(),
          updatedAt: f.serverTimestamp(),
        });
      }
      await loadUserAlerts(currentUser.uid);
      bd.classList.remove("is-open");
      showToast(`🔔 Alarm kuruldu: ${fmtTL(target, unitVal)} altına inince haber vereceğiz!`);
    } catch (err) {
      showToast("Alarm kaydedilemedi: " + (err.code || err.message), true);
    }
  };
  card.appendChild(saveBtn);
  bd.classList.add("is-open");
}

function injectNewsletterBanner() {
  if (document.getElementById("ft-nl-banner")) return;
  const footer = document.querySelector("footer");
  if (!footer || !footer.parentElement) return;

  const box = document.createElement("section");
  box.id = "ft-nl-banner";
  box.className = "ft-nl-box";
  box.setAttribute("aria-label", "Haftalık Fırsat Bülteni");

  const info = document.createElement("div");
  info.className = "ft-nl-info";
  const h3 = document.createElement("h3");
  h3.textContent = "📩 Haftalık En Ucuz Filament & 3D Yazıcı Fırsat Bülteni";
  const p = document.createElement("p");
  p.textContent = "Haftada 1 kez gerçek fiyat düşüşlerini ve en ucuz TL/kg filamentleri e-postana gönderelim. Spam yok, tek tıkla çıkılabilir.";
  info.append(h3, p);

  const form = document.createElement("form");
  form.className = "ft-nl-form";
  const row = document.createElement("div");
  row.className = "ft-nl-row";
  const emailInp = document.createElement("input");
  emailInp.type = "email";
  emailInp.required = true;
  emailInp.className = "ft-input";
  emailInp.placeholder = "ornek@gmail.com";
  emailInp.autocomplete = "email";
  const subBtn = document.createElement("button");
  subBtn.type = "submit";
  subBtn.className = "ft-nl-submit";
  subBtn.textContent = "Ücretsiz Abone Ol";
  row.append(emailInp, subBtn);

  const cLbl = document.createElement("label");
  cLbl.className = "ft-nl-consent";
  const cCb = document.createElement("input");
  cCb.type = "checkbox";
  cCb.required = true;
  const cTxt = document.createElement("span");
  cTxt.textContent = "Haftalık fırsat bülteni ve duyurular için e-posta izni veriyorum (KVKK/İYS).";
  cLbl.append(cCb, cTxt);

  form.append(row, cLbl);
  form.onsubmit = async (e) => {
    e.preventDefault();
    const email = emailInp.value.trim().toLowerCase();
    if (!email || !cCb.checked) return;
    subBtn.disabled = true;
    try {
      const f = await ensureFirebase();
      const hash = await sha256Hex(email);
      const source = location.pathname.includes("yazicilar") ? "yazicilar" : "homepage";
      await f.setDoc(f.doc(f.db, "newsletter_subscribers", hash), {
        email: email.slice(0, 254),
        consent: true,
        source,
        createdAt: f.serverTimestamp(),
      });
      emailInp.value = "";
      cCb.checked = false;
      showToast("✅ Bültene kaydın alındı! Haftalık fırsatları e-postana ileteceğiz.");
    } catch (err) {
      if (err.code === "permission-denied") {
        showToast("Bu e-posta zaten kayıtlı.", true);
      } else {
        showToast("Kayıt sırasında hata: " + (err.code || err.message), true);
      }
    } finally {
      subBtn.disabled = false;
    }
  };

  box.append(info, form);
  footer.parentElement.insertBefore(box, footer);
}

window.FTAuth = {
  openAlertModal,
  openAccountModal,
  signIn: handleGoogleSignIn,
  getUser: () => currentUser,
  getAlerts: () => userAlerts.slice(),
  hasAlert: (itemType, itemId) => {
    const id = sanitizeAlertId(itemType, itemId);
    return userAlerts.some((a) => a.id === id);
  },
};

function boot() {
  injectStyles();
  renderHeaderButton();
  injectNewsletterBanner();
  window.addEventListener("ft-pref-changed", (e) => {
    if (e && e.detail) saveUserPrefsToCloud(e.detail);
  });
  const thBtn = document.getElementById("theme-toggle");
  if (thBtn && !window.FTPrefs) {
    thBtn.addEventListener("click", () => {
      setTimeout(() => saveUserPrefsToCloud({ theme: getCurrentLocalPrefs().theme }), 60);
    });
  }
  // Yalnızca daha önce oturum açmış kullanıcılar için Firebase'i arka planda otomatik yükle
  try {
    if (localStorage.getItem("ft_signed_in") === "1") {
      ensureFirebase().catch(() => {});
    }
  } catch {}
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
