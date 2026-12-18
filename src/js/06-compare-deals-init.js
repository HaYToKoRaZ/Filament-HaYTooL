function hideSellerInfoPopover() {
  if (sipHideTimer) {
    clearTimeout(sipHideTimer);
    sipHideTimer = null;
  }
  if (els.sellerInfoPopover) els.sellerInfoPopover.hidden = true;
}
function scheduleHideSellerInfoPopover() {
  if (sipHideTimer) clearTimeout(sipHideTimer);
  sipHideTimer = setTimeout(hideSellerInfoPopover, 90);
}
function showSellerInfoPopover(seller, item, anchorEl) {
  const pop = els.sellerInfoPopover;
  if (!pop || !seller || !anchorEl) return;
  if (sipHideTimer) {
    clearTimeout(sipHideTimer);
    sipHideTimer = null;
  }
  const isEn = state.lang === "en";
  pop.textContent = "";

  const head = document.createElement("div");
  head.className = "sip-head";
  const nmWrap = document.createElement("span");
  nmWrap.className = "sip-name-wrap";
  const sipFav = getFaviconUrl(seller.url || item?.url);
  if (sipFav) {
    const fImg = document.createElement("img");
    fImg.className = "seller-favicon";
    fImg.src = sipFav;
    fImg.alt = "";
    fImg.width = 18;
    fImg.height = 18;
    fImg.decoding = "async";
    fImg.addEventListener("error", () => { fImg.style.display = "none"; });
    nmWrap.appendChild(fImg);
  }
  const nm = document.createElement("span");
  nm.className = "sip-name";
  nm.textContent = seller.name || seller.id;
  nmWrap.appendChild(nm);
  head.appendChild(nmWrap);
  if (seller.city) {
    const ct = document.createElement("span");
    ct.className = "sip-city";
    ct.textContent = seller.city;
    head.appendChild(ct);
  }
  pop.appendChild(head);

  const hasFreeMin = seller.free_shipping_min_try != null && seller.free_shipping_min_try !== "";
  const freeMin = hasFreeMin ? Number(seller.free_shipping_min_try) : NaN;
  if (Number.isFinite(freeMin) && freeMin === 0) {
    const box = document.createElement("div");
    box.className = "sip-box";
    const lbl = document.createElement("span");
    lbl.className = "sip-box-lbl";
    lbl.textContent = isEn ? "Shipping" : "Kargo Durumu";
    const val = document.createElement("strong");
    val.className = "sip-box-val";
    val.textContent = isEn ? "Free on all orders" : "Tüm siparişlerde ücretsiz";
    box.append(lbl, val);
    pop.appendChild(box);
    const calc = document.createElement("div");
    calc.className = "sip-calc sip-calc-ok";
    calc.textContent = isEn
      ? "✓ Free shipping with no minimum order"
      : "✓ Alt limit olmadan ücretsiz kargo";
    pop.appendChild(calc);
  } else if (Number.isFinite(freeMin) && freeMin > 0) {
    const box = document.createElement("div");
    box.className = "sip-box";
    const lbl = document.createElement("span");
    lbl.className = "sip-box-lbl";
    lbl.textContent = isEn ? "Free Shipping Threshold" : "Ücretsiz Kargo Barajı";
    const val = document.createElement("strong");
    val.className = "sip-box-val tabular";
    val.textContent = isEn
      ? `Free over ${formatTRY(freeMin)}`
      : `${formatTRY(freeMin)} ve üzeri ücretsiz`;
    box.append(lbl, val);
    pop.appendChild(box);

    const itemPrice = Number(item?.price_try);
    if (Number.isFinite(itemPrice) && itemPrice > 0) {
      const calc = document.createElement("div");
      if (itemPrice >= freeMin) {
        calc.className = "sip-calc sip-calc-ok";
        calc.textContent = isEn
          ? "✓ This spool alone qualifies for free shipping"
          : "✓ Bu ürün tek başına ücretsiz kargo barajını geçiyor";
      } else {
        const diff = freeMin - itemPrice;
        const needSpools = Math.ceil(freeMin / itemPrice);
        calc.className = "sip-calc";
        calc.textContent = isEn
          ? `Add ${formatTRY(diff)} more for free shipping (~${needSpools} spools)`
          : `Ücretsiz kargo için +${formatTRY(diff)} daha (~${needSpools} makara)`;
      }
      pop.appendChild(calc);
    }
  } else {
    const noInfo = document.createElement("div");
    noInfo.className = "sip-meta";
    noInfo.textContent = isEn
      ? "Shipping fee is calculated at seller checkout."
      : "Kargo ücreti satıcı sepet ekranında hesaplanır.";
    pop.appendChild(noInfo);
  }

  const fee = Number(seller.shipping_fee_try);
  if (Number.isFinite(fee) && fee > 0) {
    const fEl = document.createElement("div");
    fEl.className = "sip-meta tabular";
    fEl.textContent = isEn ? `Standard shipping: ~${formatTRY(fee)}` : `Standart kargo: ~${formatTRY(fee)}`;
    pop.appendChild(fEl);
  }

  const foot = document.createElement("div");
  foot.className = "sip-foot";
  foot.textContent = isEn
    ? "Shipping rules may vary by campaign — verify at checkout."
    : "Kargo kampanyaları satıcıya göre değişebilir; sepette kontrol edin.";
  pop.appendChild(foot);

  pop.style.visibility = "hidden";
  pop.hidden = false;
  requestAnimationFrame(() => {
    if (pop.hidden) return;
    const rect = anchorEl.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - pr.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, left));
    let top = rect.bottom + 8;
    if (top + pr.height > window.innerHeight - 12) {
      top = Math.max(72, rect.top - pr.height - 8);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.visibility = "";
  });
}

function getCompareKey(item) {
  return String(item.id || `${item.seller_id || ""}::${item.url || ""}::${item.weight_g || ""}`);
}

function toggleCompareItem(item) {
  const key = getCompareKey(item);
  const idx = state.compareKeys.indexOf(key);
  if (idx >= 0) {
    state.compareKeys.splice(idx, 1);
    delete state.compareMap[key];
  } else {
    if (state.compareKeys.length >= 3) {
      const oldest = state.compareKeys.shift();
      delete state.compareMap[oldest];
    }
    state.compareKeys.push(key);
    state.compareMap[key] = item;
  }
  syncCompareButtons();
  renderCompareBar();
}

function syncCompareButtons() {
  document.querySelectorAll(".cmp-toggle-btn[data-cmp-key]").forEach((btn) => {
    const active = state.compareKeys.includes(btn.getAttribute("data-cmp-key"));
    btn.setAttribute("aria-pressed", String(active));
    btn.textContent = active ? "✓" : "+";
  });
}

function renderCompareBar() {
  if (!els.compareBar || !els.comparePills || !els.compareOpenBtn) return;
  if (state.compareKeys.length === 0) {
    els.compareBar.hidden = true;
    return;
  }
  els.compareBar.hidden = false;
  els.comparePills.textContent = "";
  state.compareKeys.forEach((key) => {
    const item = state.compareMap[key];
    if (!item) return;
    const pill = document.createElement("span");
    pill.className = "compare-pill";
    const lbl = document.createElement("span");
    lbl.textContent = `${getCanonicalBrand(item)} ${item.material || ""} (${formatTRY(calcPricePerKg(item))}/kg)`.trim();
    const rm = document.createElement("button");
    rm.type = "button";
    rm.textContent = "×";
    rm.setAttribute("aria-label", "Kaldır");
    rm.addEventListener("click", () => toggleCompareItem(item));
    pill.append(lbl, rm);
    els.comparePills.appendChild(pill);
  });
  els.compareOpenBtn.disabled = state.compareKeys.length < 2;
  els.compareOpenBtn.textContent = `${t("cmpOpen")} (${state.compareKeys.length}/3)`;
}

function openCompareModal() {
  if (!els.compareModal || !els.compareGrid || state.compareKeys.length < 2) return;
  const items = state.compareKeys.map((k) => state.compareMap[k]).filter(Boolean);
  const minKg = Math.min(...items.map((i) => calcPricePerKg(i)));
  els.compareGrid.textContent = "";

  items.forEach((item) => {
    const perKg = calcPricePerKg(item);
    const rev = getItemReview(item);
    const seller = state.sellersById[item.seller_id];
    const col = document.createElement("article");
    col.className = perKg === minKg ? "compare-col compare-best" : "compare-col";

    const title = document.createElement("div");
    title.className = "compare-col-title";
    title.textContent = cleanDisplayName(item.name, item.seller_id);

    const price = document.createElement("div");
    price.className = "compare-col-price tabular";
    price.textContent = `${formatTRY(perKg)} / kg`;

    const rows = document.createElement("div");
    rows.className = "compare-rows";
    const specs = [
      [state.lang === "en" ? "Seller" : "Satıcı", seller ? seller.name : item.seller_id],
      [state.lang === "en" ? "Material" : "Malzeme", item.material || "—"],
      [state.lang === "en" ? "Weight" : "Ağırlık", formatWeight(item.weight_g)],
      [state.lang === "en" ? "Pack Price" : "Paket Fiyatı", formatTRY(item.price_try)],
      [state.lang === "en" ? "Test Score" : "Test Puanı", rev ? `★ ${rev.rating}/10` : "—"],
      [state.lang === "en" ? "Nozzle / Bed" : "Nozul / Tabla", rev ? `${rev.nozzle_temp || "—"} / ${rev.bed_temp || "—"}` : "—"],
      [state.lang === "en" ? "Bed Adhesion" : "Tabla Yapışması", rev ? (rev.adhesion || "—") : "—"],
      [state.lang === "en" ? "Warping" : "Büzüşme (Warp)", rev ? (rev.warping || "—") : "—"],
      [state.lang === "en" ? "Stock" : "Stok", item.in_stock ? t("inStock") : t("outOfStock")],
    ];
    specs.forEach(([k, v]) => {
      const r = document.createElement("div");
      r.className = "compare-row";
      const s1 = document.createElement("span");
      s1.textContent = k;
      const s2 = document.createElement("strong");
      s2.textContent = v;
      r.append(s1, s2);
      rows.appendChild(r);
    });

    const go = document.createElement("a");
    go.className = "visit-btn";
    go.style.justifyContent = "center";
    go.style.marginTop = "6px";
    go.href = appendUtm(item.url);
    go.target = "_blank";
    go.rel = "nofollow noopener noreferrer";
    go.textContent = t("goToSeller");

    col.append(title, price, rows, go);
    els.compareGrid.appendChild(col);
  });

  els.compareModal.hidden = false;
  if (els.compareClose) els.compareClose.focus();
}

function renderTopDealsStrip() {
  if (!els.dealsStrip || !els.dealsGrid || !state.historyData) return;
  const pool = getBaseItems()
    .filter((i) => i.in_stock)
    .map((item) => ({ item, drop: getItemDropPct(item), perKg: calcPricePerKg(item) }))
    .filter((x) => x.drop >= 3 && Number.isFinite(x.perKg))
    .sort((a, b) => b.drop - a.drop || a.perKg - b.perKg);

  const picked = [];
  const seen = new Set();
  for (const x of pool) {
    const sig = `${x.item.seller_id}::${getCanonicalBrand(x.item)}::${x.item.material || ""}`;
    if (seen.has(sig)) continue;
    seen.add(sig);
    picked.push(x);
    if (picked.length >= 4) break;
  }

  if (picked.length === 0) {
    els.dealsStrip.hidden = true;
    return;
  }

  els.dealsGrid.textContent = "";
  picked.forEach(({ item, drop, perKg }) => {
    const seller = state.sellersById[item.seller_id];
    const card = document.createElement("a");
    card.className = "deal-card";
    card.href = appendUtm(item.url);
    card.target = "_blank";
    card.rel = "nofollow noopener noreferrer";
    card.title = `${cleanDisplayName(item.name, item.seller_id)} — ${formatTRY(perKg)}/kg`;

    const top = document.createElement("div");
    top.className = "deal-top";
    const pill = document.createElement("span");
    pill.className = "deal-drop-pill";
    pill.textContent = `▼ -%${drop}`;
    const pr = document.createElement("strong");
    pr.className = "deal-price tabular";
    pr.textContent = `${formatTRY(perKg)}/kg`;
    top.append(pill, pr);

    const nm = document.createElement("span");
    nm.className = "deal-name";
    nm.textContent = `${getCanonicalBrand(item)} ${item.material || ""}`.trim();

    const sl = document.createElement("span");
    sl.className = "deal-seller";
    sl.textContent = seller ? seller.name : item.seller_id;

    card.append(top, nm, sl);
    els.dealsGrid.appendChild(card);
  });

  els.dealsStrip.hidden = false;
}

function initCompareAndDealsEvents() {
  if (els.dealsAllBtn && els.dropsOnly) {
    els.dealsAllBtn.addEventListener("click", () => {
      els.dropsOnly.checked = true;
      renderTable();
      const tbl = document.getElementById("price-table");
      if (tbl) tbl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  if (els.compareClearBtn) {
    els.compareClearBtn.addEventListener("click", () => {
      state.compareKeys = [];
      state.compareMap = {};
      syncCompareButtons();
      renderCompareBar();
    });
  }
  if (els.compareOpenBtn) {
    els.compareOpenBtn.addEventListener("click", openCompareModal);
  }
  if (els.compareCopyBtn) {
    els.compareCopyBtn.addEventListener("click", () => {
      const items = state.compareKeys.map((k) => state.compareMap[k]).filter(Boolean);
      if (!items.length || !navigator.clipboard) return;
      const lines = items.map((it) => {
        const sObj = state.sellersById[it.seller_id];
        const rev = getItemReview(it);
        const rTxt = rev ? ` | Test ★${rev.rating}/10` : "";
        return `• ${cleanDisplayName(it.name, it.seller_id)} (${sObj ? sObj.name : it.seller_id}) — ${formatTRY(calcPricePerKg(it))}/kg${rTxt}`;
      });
      const text = `${state.lang === "en" ? "Filament Comparison" : "Filament Karşılaştırması"}:\n${lines.join("\n")}\nhttps://filamenttest.tr/`;
      navigator.clipboard.writeText(text).then(() => {
        const orig = t("cmpCopy");
        els.compareCopyBtn.textContent = state.lang === "en" ? "Copied ✓" : "Kopyalandı ✓";
        setTimeout(() => { els.compareCopyBtn.textContent = orig; }, 1800);
      }).catch(() => {});
    });
  }
  // Global '/' shortcut to focus search, Escape to clear when focused
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag !== "input" && tag !== "textarea" && tag !== "select" && els.search) {
        e.preventDefault();
        els.search.focus();
        els.search.select();
      }
    } else if (e.key === "Escape" && document.activeElement === els.search && els.search) {
      if (els.search.value) {
        els.search.value = "";
        renderTable();
      } else {
        els.search.blur();
      }
    }
  });
  if (els.compareClose && els.compareModal) {
    els.compareClose.addEventListener("click", () => {
      els.compareModal.hidden = true;
    });
    els.compareModal.addEventListener("click", (e) => {
      if (e.target === els.compareModal) els.compareModal.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.compareModal.hidden) els.compareModal.hidden = true;
    });
  }
}

function initStickyTheadOffset() {
  const fp = document.querySelector(".filter-panel");
  if (!fp) return;
  const sync = () => {
    const h = Math.round(fp.getBoundingClientRect().height || 152);
    document.documentElement.style.setProperty("--sticky-thead-top", `${133 + h}px`);
  };
  sync();
  window.addEventListener("resize", sync, { passive: true });
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(sync).observe(fp);
  }
}

function initWelcomeModal() {
  const modal = document.getElementById("welcome-modal");
  if (!modal) return;
  const closeBtn = document.getElementById("welcome-close");
  const neverBtn = document.getElementById("welcome-never-btn");
  const startBtn = document.getElementById("welcome-start-btn");
  const STORAGE_KEY = "ft_welcome_dismissed";
  const reel = document.getElementById("welcome-reel");
  const wScenes = reel ? Array.from(reel.querySelectorAll(".w-scene")) : [];
  const wTabs = reel ? Array.from(reel.querySelectorAll(".w-tab")) : [];
  let wIdx = 0;
  let wTimer = null;

  const showWScene = (idx) => {
    if (!wScenes.length) return;
    wIdx = ((idx % wScenes.length) + wScenes.length) % wScenes.length;
    wScenes.forEach((sc, i) => sc.classList.toggle("is-active", i === wIdx));
    wTabs.forEach((tb, i) => {
      tb.classList.remove("is-active", "is-done");
      if (i < wIdx) tb.classList.add("is-done");
      if (i === wIdx) {
        void tb.offsetWidth;
        tb.classList.add("is-active");
      }
    });
  };

  const startWReel = () => {
    if (!wScenes.length) return;
    if (wTimer) clearInterval(wTimer);
    showWScene(wIdx);
    wTimer = setInterval(() => {
      if (!modal.hidden) showWScene(wIdx + 1);
    }, 4000);
  };

  wTabs.forEach((tb, i) => {
    tb.addEventListener("click", () => {
      wIdx = i;
      startWReel();
    });
  });

  const hideModal = (persist) => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (wTimer) {
      clearInterval(wTimer);
      wTimer = null;
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch (e) {}
    }
  };

  if (closeBtn) closeBtn.addEventListener("click", () => hideModal(false));
  if (startBtn) startBtn.addEventListener("click", () => hideModal(false));
  if (neverBtn) neverBtn.addEventListener("click", () => hideModal(true));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) hideModal(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) hideModal(false);
  });

  // Skip auto-open for bots/automated Lighthouse audits or dismissed users
  let dismissed = false;
  try {
    dismissed = localStorage.getItem(STORAGE_KEY) === "1";
  } catch (e) {}
  if (dismissed || navigator.webdriver) return;

  setTimeout(() => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    startWReel();
  }, 500);
}

async function init() {
  initPreferences();
  bindEvents();
  applyLanguage(state.lang);
  initCompareAndDealsEvents();
  initWelcomeModal();
  initStickyTheadOffset();

  try {
    const [sellersRes, pricesRes, reviewsRes] = await Promise.all([
      fetch("data/sellers.json", { cache: "no-store" }),
      fetch("data/prices.json", { cache: "no-store" }),
      fetch("data/reviews.json", { cache: "no-store" }).catch(() => null),
    ]);

    if (!sellersRes.ok || !pricesRes.ok) {
      throw new Error("HTTP error loading JSON data");
    }

    const sellers = await sellersRes.json();
    const prices = await pricesRes.json();
    if (reviewsRes && reviewsRes.ok) {
      const revDoc = await reviewsRes.json().catch(() => null);
      state.reviews = revDoc && Array.isArray(revDoc.reviews) ? revDoc.reviews : [];
    }

    sellers.forEach((s) => {
      state.sellersById[s.id] = s;
    });

    state.items = Array.isArray(prices.items) ? prices.items : [];
    state.updatedAt = prices.updated_at || null;
    state.isSampleData = Boolean(prices.is_sample_data);

    readFiltersFromUrl();
    state.urlReady = true;
    populateSellerSelect();
    populateBrandSelect();
    populateColorSelect();
    renderMaterialPills();
    renderKpis();
    renderTable();

    // Load history.json in background after first paint (off critical path)
    const loadHistory = () => {
      fetch("data/history.json", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((hist) => {
          if (hist) {
            state.historyData = hist;
            renderHistoryPanel();
            renderTopDealsStrip();
            if (els.dropsOnly && els.dropsOnly.checked) {
              renderTable();
            }
          }
        })
        .catch(() => {});
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(loadHistory, { timeout: 1200 });
    } else {
      setTimeout(loadHistory, 60);
    }
  } catch (err) {
    els.tbody.textContent = "";
    els.tbody.appendChild(createEmptyRow(t("loadError")));
    console.error(err);
  }
}

const MATERIAL_SPECS = {
  PLA: {
    label: "PLA",
    use: { tr: "Başlangıç seviyesi, figürler, dekoratif modeller ve hızlı prototipler için en kolay filament.", en: "Easiest all-round filament for beginners, figurines, decor, and rapid prototypes." },
    ease: 5, heat: "60°C", load: 5, impact: 3, uv: 2, tough: 3, warp: 1, odor: 2, surface: 4, dissolve: 2, flex: 2, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "200–230°C", bed: "60–75°C",
  },
  "PLA+": {
    label: "PLA+ / Tough PLA",
    use: { tr: "Standart PLA'dan daha tok ve darbe dayanımlı; hızlı baskı ve günlük fonksiyonel parçalar için.", en: "Tougher and more impact-resistant than standard PLA for everyday functional prints." },
    ease: 5, heat: "60°C", load: 4, impact: 4, uv: 2, tough: 4, warp: 1, odor: 2, surface: 5, dissolve: 2, flex: 4, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "200–230°C", bed: "60–75°C",
  },
  PETG: {
    label: "PETG",
    use: { tr: "Isı, nem ve UV dayanımı dengeli; kapalı kabin gerektirmeyen mekanik ve dış ortam parçaları.", en: "Balanced heat, moisture, and UV resistance for mechanical parts without an enclosure." },
    ease: 4, heat: "85°C", load: 5, impact: 3, uv: 4, tough: 4, warp: 1, odor: 1, surface: 4, dissolve: 1, flex: 4, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "230–260°C", bed: "70–100°C",
  },
  ABS: {
    label: "ABS",
    use: { tr: "Yüksek ısı ve darbe dayanımı gereken teknik ve otomotiv parçaları (asetonla pürüzsüzleştirilebilir).", en: "High-heat, impact-resistant engineering and automotive parts (acetone smoothable)." },
    ease: 2, heat: "100°C", load: 4, impact: 4, uv: 3, tough: 4, warp: 5, odor: 4, surface: 5, dissolve: 5, flex: 4, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 5, nozzle: "220–260°C", bed: "80–110°C",
    note: { tr: "Kapalı kabin ve havalandırma önerilir", en: "Enclosed chamber & ventilation recommended" },
  },
  ASA: {
    label: "ASA",
    use: { tr: "Güneş ışığına ve dış hava koşullarına maksimum UV dayanımı gereken dış mekan parçaları.", en: "Superior UV and weather resistance for outdoor functional enclosures and brackets." },
    ease: 3, heat: "110°C", load: 4, impact: 3, uv: 5, tough: 4, warp: 4, odor: 3, surface: 5, dissolve: 5, flex: 4, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 5, nozzle: "250–280°C", bed: "100–110°C",
    note: { tr: "Kapalı kabin önerilir", en: "Enclosed chamber recommended" },
  },
  PC: {
    label: "PC / PC-ABS",
    use: { tr: "120°C'ye varan sıcaklık ve yüksek yük taşıma gerektiren ağır mühendislik uygulamaları.", en: "Heavy-duty engineering parts requiring up to 120°C heat resistance and high load." },
    ease: 1, heat: "120°C", load: 5, impact: 4, uv: 5, tough: 4, warp: 5, odor: 3, surface: 4, dissolve: 4, flex: 4, speed: 3, abrasion: { tr: "Yok", en: "None" }, support: 5, nozzle: "260–290°C", bed: "100–120°C",
    note: { tr: "Yüksek ısı + kapalı kabin gerekli", en: "High-temp hotend & enclosure required" },
  },
  TPU: {
    label: "TPU Flex",
    use: { tr: "Esnek conta, telefon kılıfı, lastik ve darbe emici kauçuk benzeri parçalar için idealdir.", en: "Flexible rubber-like filament for gaskets, phone cases, tires, and shock absorbers." },
    ease: 2, heat: "70°C", load: 3, impact: 5, uv: 4, tough: 5, warp: 2, odor: 1, surface: 1, dissolve: 5, flex: 5, speed: 2, abrasion: { tr: "Yok", en: "None" }, support: 1, nozzle: "220–240°C", bed: "50–70°C",
    note: { tr: "Direct Drive ekstrüder ve düşük hız önerilir", en: "Direct Drive extruder & slow speed recommended" },
  },
  "PLA Silk": {
    label: "PLA Silk",
    use: { tr: "İpeksi parlak yüzeyli dekoratif vazolar, heykeller ve görsel sergileme modelleri.", en: "Glossy silk-finish decorative vases, sculptures, and visual display models." },
    ease: 5, heat: "60°C", load: 3, impact: 2, uv: 2, tough: 3, warp: 1, odor: 2, surface: 5, dissolve: 2, flex: 2, speed: 4, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "205–225°C", bed: "60°C",
  },
  "PLA Wood": {
    label: "PLA Wood",
    use: { tr: "Ahşap dokulu ve kokulu dekoratif objeler; zımparalanıp verniklenebilir.", en: "Wood-filled filament for organic decor pieces; sandable and stainable." },
    ease: 4, heat: "60°C", load: 3, impact: 2, uv: 2, tough: 3, warp: 1, odor: 2, surface: 4, dissolve: 2, flex: 2, speed: 4, abrasion: { tr: "Orta", en: "Medium" }, support: 4, nozzle: "195–220°C", bed: "60°C",
    note: { tr: "0.4mm+ sertleştirilmiş nozul önerilir", en: "Hardened nozzle (0.4mm+) recommended" },
  },
  "PLA Glow": {
    label: "PLA Glow (Fosforlu)",
    use: { tr: "Karanlıkta parlayan dekoratif modeller, gece lambaları, işaret levhaları ve aksesuarlar.", en: "Glow-in-the-dark decorative prints, night lamps, signage, and props." },
    ease: 4, heat: "60°C", load: 3, impact: 2, uv: 3, tough: 3, warp: 1, odor: 2, surface: 4, dissolve: 2, flex: 2, speed: 4, abrasion: { tr: "Yüksek", en: "High" }, support: 4, nozzle: "200–225°C", bed: "60°C",
    note: { tr: "Sertleştirilmiş çelik nozul önerilir (pirinç nozulu aşındırır)", en: "Hardened steel nozzle recommended (abrasive pigment)" },
  },
  PP: {
    label: "PP (Polipropilen)",
    use: { tr: "Kimyasal dayanımlı kaplar, canlı menteşeler (living hinge) ve su geçirmez hafif parçalar.", en: "Chemical-resistant containers, living hinges, and waterproof lightweight parts." },
    ease: 2, heat: "100°C", load: 3, impact: 5, uv: 3, tough: 5, warp: 5, odor: 1, surface: 3, dissolve: 1, flex: 4, speed: 3, abrasion: { tr: "Yok / GF: Yüksek", en: "None / GF: High" }, support: 2, nozzle: "220–250°C", bed: "80–100°C",
    note: { tr: "PP tabla yapıştırıcısı + kapalı kabin önerilir", en: "PP bed adhesive & enclosure recommended" },
  },
  "PET-CF": {
    label: "PET-CF",
    use: { tr: "Düşük nem çeken, yüksek rijitlik ve ısı dayanımlı endüstriyel karbon fiber parçalar.", en: "Low-moisture, high-stiffness heat-resistant carbon-fiber engineering parts." },
    ease: 3, heat: "125°C", load: 5, impact: 3, uv: 4, tough: 4, warp: 1, odor: 1, surface: 5, dissolve: 1, flex: 1, speed: 3, abrasion: { tr: "Yüksek", en: "High" }, support: 4, nozzle: "270–300°C", bed: "80–100°C",
    note: { tr: "Sertleştirilmiş çelik nozul + kurutma zorunludur", en: "Hardened steel nozzle & drying required" },
  },
  PPS: {
    label: "PPS (CF/GF)",
    use: { tr: "200°C+ ısı ve alev dayanımı gereken otomotiv, havacılık ve yüksek sıcaklık mühendislik parçaları.", en: "200°C+ heat- and flame-resistant aerospace/automotive engineering parts." },
    ease: 1, heat: "220°C", load: 5, impact: 3, uv: 5, tough: 4, warp: 2, odor: 2, surface: 4, dissolve: 1, flex: 1, speed: 2, abrasion: { tr: "Yüksek", en: "High" }, support: 3, nozzle: "310–350°C", bed: "100–120°C",
    note: { tr: "Yüksek sıcaklık hotend (320°C+) ve sertleştirilmiş nozul gerekir", en: "High-temp hotend (320°C+) & hardened nozzle required" },
  },
  CoPE: {
    label: "CoPE / CPE",
    use: { tr: "Hızlı basılabilen, düşük çarpılmalı ve kimyasal dayanımlı fonksiyonel prototipler.", en: "Fast-printing, low-warp, chemical-resistant functional prototypes." },
    ease: 4, heat: "75°C", load: 4, impact: 4, uv: 4, tough: 4, warp: 1, odor: 1, surface: 4, dissolve: 1, flex: 3, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "210–245°C", bed: "50–75°C",
  },
  PEEK: {
    label: "PEEK",
    use: { tr: "Havacılık, medikal ve aşırı sıcaklık/kimyasal ortamlar için üst düzey süper polimer.", en: "Ultra-performance aerospace & medical super-polymer for extreme heat." },
    ease: 1, heat: "250°C", load: 5, impact: 5, uv: 5, tough: 5, warp: 5, odor: 2, surface: 4, dissolve: 1, flex: 2, speed: 2, abrasion: { tr: "Yok", en: "None" }, support: 2, nozzle: "380–420°C", bed: "130–160°C",
    note: { tr: "Isıtmalı kabin (90°C+) ve endüstriyel yazıcı gerekir", en: "Heated chamber (90°C+) & industrial printer required" },
  },
  Metal: {
    label: "Metal (316L / 17-4 PH)",
    use: { tr: "Sinterleme sonrası %100 paslanmaz çelik parçaya dönüşen metal toz dolgulu filament.", en: "Metal-filled filament sintered into solid stainless steel parts." },
    ease: 1, heat: "1000°C+", load: 5, impact: 5, uv: 5, tough: 5, warp: 2, odor: 2, surface: 4, dissolve: 1, flex: 1, speed: 2, abrasion: { tr: "Çok Yüksek", en: "Very High" }, support: 3, nozzle: "230–250°C", bed: "100–120°C",
    note: { tr: "Sertleştirilmiş nozul + baskı sonrası debinding/sinterleme gerekir", en: "Hardened nozzle + post-print debinding/sintering required" },
  },
  "PLA-CF": {
    label: "PLA-CF",
    use: { tr: "Karbon fiber katkılı, mat yüzeyli, yüksek rijitlik ve hafiflik gerektiren teknik parçalar.", en: "Carbon-fiber reinforced PLA for stiff, lightweight matte-finish structural parts." },
    ease: 4, heat: "65°C", load: 5, impact: 3, uv: 3, tough: 3, warp: 1, odor: 2, surface: 5, dissolve: 2, flex: 1, speed: 4, abrasion: { tr: "Yüksek", en: "High" }, support: 4, nozzle: "210–235°C", bed: "60–70°C",
    note: { tr: "Sertleştirilmiş çelik nozul zorunludur", en: "Hardened steel nozzle required" },
  },
  "PETG-CF": {
    label: "PETG-CF",
    use: { tr: "Karbon fiber destekli yüksek sertlikte, ısı ve dış ortam dayanımlı mekanik parçalar.", en: "Carbon-fiber reinforced PETG for stiff, heat- and weather-resistant mechanical parts." },
    ease: 3, heat: "90°C", load: 5, impact: 3, uv: 4, tough: 4, warp: 1, odor: 1, surface: 5, dissolve: 1, flex: 2, speed: 4, abrasion: { tr: "Yüksek", en: "High" }, support: 4, nozzle: "240–265°C", bed: "75–90°C",
    note: { tr: "Sertleştirilmiş çelik nozul zorunludur", en: "Hardened steel nozzle required" },
  },
  PA: {
    label: "PA (Nylon)",
    use: { tr: "Dişli, rulman yatağı ve aşınmaya maruz kalan yüksek mukavemetli endüstriyel parçalar.", en: "Industrial gears, bearings, and wear-resistant high-strength mechanical parts." },
    ease: 1, heat: "110°C", load: 5, impact: 5, uv: 3, tough: 5, warp: 5, odor: 3, surface: 4, dissolve: 3, flex: 4, speed: 3, abrasion: { tr: "Yok / CF: Yüksek", en: "None / CF: High" }, support: 3, nozzle: "250–285°C", bed: "80–110°C",
    note: { tr: "Baskı öncesi kurutma + kapalı kabin gerekli", en: "Filament drying & enclosure required" },
  },
  HIPS: {
    label: "HIPS",
    use: { tr: "ABS için D-Limonen'de eriyen destek malzemesi veya hafif darbe dayanımlı parçalar.", en: "Dissolvable support material for ABS (in D-Limonene) or lightweight parts." },
    ease: 2, heat: "95°C", load: 3, impact: 4, uv: 2, tough: 3, warp: 4, odor: 3, surface: 4, dissolve: 5, flex: 3, speed: 4, abrasion: { tr: "Yok", en: "None" }, support: 5, nozzle: "220–245°C", bed: "90–110°C",
    note: { tr: "Kapalı kabin önerilir", en: "Enclosed chamber recommended" },
  },
};

function getMaterialSpec(mat) {
  if (!mat) return null;
  if (MATERIAL_SPECS[mat]) return MATERIAL_SPECS[mat];
  const up = String(mat).toUpperCase();
  if (up.includes("PLA-CF") || up.includes("PLA CF")) return MATERIAL_SPECS["PLA-CF"];
  if (up.includes("PETG-CF") || up.includes("PETG CF")) return MATERIAL_SPECS["PETG-CF"];
  if (up.includes("PET-CF") || up.includes("PET CF")) return MATERIAL_SPECS["PET-CF"];
  if (up.includes("GLOW")) return MATERIAL_SPECS["PLA Glow"];
  if (up.includes("SILK")) return MATERIAL_SPECS["PLA Silk"];
  if (up.includes("WOOD")) return MATERIAL_SPECS["PLA Wood"];
  if (up.includes("PEEK")) return MATERIAL_SPECS.PEEK;
  if (up.includes("PPS")) return MATERIAL_SPECS.PPS;
  if (up.includes("COPE") || up.includes("CPE")) return MATERIAL_SPECS.CoPE;
  if (up.includes("METAL")) return MATERIAL_SPECS.Metal;
  if (up === "PP" || up.startsWith("PP-")) return MATERIAL_SPECS.PP;
  if (up.includes("PC")) return MATERIAL_SPECS.PC;
  if (up.includes("PA") || up.includes("NYLON")) return MATERIAL_SPECS.PA;
  if (up.includes("TPU") || up.includes("TPE") || up.includes("FLEX")) return MATERIAL_SPECS.TPU;
  if (up.includes("ASA")) return MATERIAL_SPECS.ASA;
  if (up.includes("ABS")) return MATERIAL_SPECS.ABS;
  if (up.includes("PETG")) return MATERIAL_SPECS.PETG;
  if (up.includes("PLA+")) return MATERIAL_SPECS["PLA+"];
  if (up.includes("PLA")) return MATERIAL_SPECS.PLA;
  if (up.includes("HIPS")) return MATERIAL_SPECS.HIPS;
  return null;
}

function makeStarText(n) {
  const c = Math.max(0, Math.min(5, Number(n) || 0));
  return "★".repeat(c) + "☆".repeat(5 - c);
}

let mipHideTimer = null;

function hideMaterialPopover() {
  if (mipHideTimer) {
    clearTimeout(mipHideTimer);
    mipHideTimer = null;
  }
  if (els.matInfoPopover) {
    els.matInfoPopover.hidden = true;
  }
}

function scheduleHideMaterialPopover() {
  if (mipHideTimer) clearTimeout(mipHideTimer);
  mipHideTimer = setTimeout(hideMaterialPopover, 90);
}

function showMaterialPopover(mat, anchorEl) {
  const spec = getMaterialSpec(mat);
  if (!spec || !els.matInfoPopover || !anchorEl) return;
  if (mipHideTimer) {
    clearTimeout(mipHideTimer);
    mipHideTimer = null;
  }

  const lang = state.lang === "en" ? "en" : "tr";
  const pop = els.matInfoPopover;
  pop.textContent = "";

  const head = document.createElement("div");
  head.className = "mip-head";
  const nameEl = document.createElement("span");
  nameEl.className = "mip-name";
  nameEl.textContent = spec.label;
  const heatEl = document.createElement("span");
  heatEl.className = "mip-heat";
  heatEl.textContent = `${t("matHeat")}: ${spec.heat}`;
  head.append(nameEl, heatEl);
  pop.appendChild(head);

  const useEl = document.createElement("p");
  useEl.className = "mip-use";
  useEl.textContent = spec.use[lang] || spec.use.tr;
  pop.appendChild(useEl);

  const metrics = document.createElement("div");
  metrics.className = "mip-metrics";
  [
    [t("matEase"), spec.ease],
    [t("matImpact"), spec.impact],
    [t("matUv"), spec.uv],
    [t("matFlex"), spec.flex],
  ].forEach(([lbl, val]) => {
    const row = document.createElement("div");
    row.className = "mip-metric";
    const l = document.createElement("span");
    l.className = "mip-metric-lbl";
    l.textContent = lbl;
    const s = document.createElement("span");
    s.className = "mip-stars";
    s.textContent = makeStarText(val);
    row.append(l, s);
    metrics.appendChild(row);
  });
  pop.appendChild(metrics);

  const temps = document.createElement("div");
  temps.className = "mip-temps";
  [
    [t("matNozzle"), spec.nozzle],
    [t("matBed"), spec.bed],
  ].forEach(([lbl, val]) => {
    const box = document.createElement("div");
    box.className = "mip-temp-box";
    const l = document.createElement("span");
    l.className = "mip-temp-lbl";
    l.textContent = lbl;
    const v = document.createElement("span");
    v.className = "mip-temp-val tabular";
    v.textContent = val;
    box.append(l, v);
    temps.appendChild(box);
  });
  pop.appendChild(temps);

  if (spec.note) {
    const noteEl = document.createElement("div");
    noteEl.className = "mip-note";
    noteEl.textContent = `⚠ ${spec.note[lang] || spec.note.tr}`;
    pop.appendChild(noteEl);
  }

  pop.style.visibility = "hidden";
  pop.hidden = false;
  requestAnimationFrame(() => {
    if (pop.hidden) return;
    const rect = anchorEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - popRect.width - 12, left));
    let top = rect.bottom + 10;
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(72, rect.top - popRect.height - 10);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.visibility = "";
  });
}

function renderMaterialMatrix() {
  if (!els.matMatrixTable) return;
  const lang = state.lang === "en" ? "en" : "tr";
  const cols = ["PLA", "PLA+", "PETG", "ABS", "ASA", "PC", "TPU"];
  const rowsDef = [
    { key: "ease", type: "stars", tr: "Yazdırma Kolaylığı", en: "Print Ease" },
    { key: "heat", type: "text", tr: "Sıcaklık Dayanımı", en: "Heat Resistance" },
    { key: "load", type: "stars", tr: "Yük Taşıyabilme", en: "Load Bearing" },
    { key: "impact", type: "stars", tr: "Darbe Dayanımı", en: "Impact Resistance" },
    { key: "uv", type: "stars", tr: "UV Dayanımı", en: "UV Resistance" },
    { key: "tough", type: "stars", tr: "Tokluk", en: "Toughness" },
    { key: "warp", type: "stars", tr: "Çarpılma Eğilimi", en: "Warping Tendency" },
    { key: "odor", type: "stars", tr: "Koku", en: "Odor" },
    { key: "surface", type: "stars", tr: "Baskı Yüzey İşlemi", en: "Surface Finish" },
    { key: "flex", type: "stars", tr: "Esneklik", en: "Flexibility" },
    { key: "speed", type: "stars", tr: "Baskı Hızı", en: "Print Speed" },
    { key: "abrasion", type: "i18n", tr: "Nozül Aşındırma", en: "Nozzle Abrasion" },
    { key: "support", type: "stars", tr: "Destek Ayrılması", en: "Support Removal" },
    { key: "nozzle", type: "text", tr: "Ekstrüder Sıcaklığı", en: "Extruder Temp" },
    { key: "bed", type: "text", tr: "Tabla Sıcaklığı", en: "Bed Temp" },
  ];

  els.matMatrixTable.textContent = "";
  const thead = document.createElement("thead");
  const headTr = document.createElement("tr");
  const firstTh = document.createElement("th");
  firstTh.textContent = lang === "en" ? "Property" : "Özellik";
  headTr.appendChild(firstTh);

  cols.forEach((c) => {
    const th = document.createElement("th");
    th.textContent = MATERIAL_SPECS[c].label;
    headTr.appendChild(th);
  });
  thead.appendChild(headTr);
  els.matMatrixTable.appendChild(thead);

  const tbody = document.createElement("tbody");
  rowsDef.forEach((r) => {
    const tr = document.createElement("tr");
    const tdLbl = document.createElement("td");
    tdLbl.textContent = r[lang];
    tr.appendChild(tdLbl);

    cols.forEach((c) => {
      const spec = MATERIAL_SPECS[c];
      const td = document.createElement("td");
      const val = spec[r.key];
      if (r.type === "stars") {
        td.className = "mat-matrix-stars";
        td.textContent = "★".repeat(val);
        td.title = `${val} / 5`;
      } else if (r.type === "i18n") {
        td.textContent = val[lang] || val.tr;
      } else {
        td.className = "tabular";
        td.textContent = String(val);
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  els.matMatrixTable.appendChild(tbody);
}

init();
