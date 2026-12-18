function t(key, vars) {
  const dict = I18N[state.lang] || I18N.tr;
  let text = dict[key] || I18N.tr[key] || key;
  if (vars) {
    Object.keys(vars).forEach((k) => {
      text = text.replace(`{${k}}`, String(vars[k]));
    });
  }
  return text;
}

function safeUrl(raw) {
  try {
    const parsed = new URL(String(raw || ""));
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch (e) {}
  return "#";
}

function appendUtm(raw) {
  const clean = safeUrl(raw);
  if (clean === "#") return "#";
  try {
    const u = new URL(clean);
    if (!u.searchParams.has("utm_source")) {
      u.searchParams.set("utm_source", "filamenttest.tr");
    }
    return u.toString();
  } catch (e) {
    return clean;
  }
}

const CUSTOM_FAVICON_URLS = {
  "refilfilament.com":
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0ea5e9"/><text x="16" y="22.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="19" fill="#ffffff">R</text></svg>'
    ),
  "solvix.com.tr":
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#6366f1"/><text x="16" y="22.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="19" fill="#ffffff">S</text></svg>'
    ),
};

function getFaviconUrl(sellerUrl) {
  try {
    const parsed = new URL(String(sellerUrl || ""));
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    if (CUSTOM_FAVICON_URLS[host]) return CUSTOM_FAVICON_URLS[host];
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(parsed.hostname)}&sz=32`;
    }
  } catch (e) {}
  return "";
}

function calcPricePerKg(item) {
  const weight = Number(item.weight_g);
  const price = Number(item.price_try);
  if (!Number.isFinite(weight) || weight <= 0 || !Number.isFinite(price)) {
    return Number.POSITIVE_INFINITY;
  }
  return (price / weight) * 1000;
}

function formatTRY(value) {
  const locale = state.lang === "en" ? "en-US" : "tr-TR";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatWeight(grams) {
  const g = Number(grams);
  if (!Number.isFinite(g) || g <= 0) return "—";
  if (g >= 1000 && g % 1000 === 0) return `${g / 1000} kg`;
  return `${g} g`;
}

const OWN_BRAND_PREFIX = {
  porima: /^porima(?:\s*3d)?\b[\s™®\-–|:/]*/i,
  uzaras3d: /^uzaras(?:\s*3d)?\b[\s™®\-–|:/]*/i,
  robo90: /^robo90\b[\s™®\-–|:/]*/i,
  elas3d: /^elas(?:\s*3d)?\b[\s™®\-–|:/]*/i,
  fibromast: /^fibromast(?:\s*3d)?\b[\s™®\-–|:/]*/i,
  basfilament: /^bas(?:\s*filament)?\b[\s™®\-–|:/]*/i,
  solvix: /^solvix\b[\s™®\-–|:/]*/i,
  valment: /^valment\b[\s™®\-–|:/]*/i,
  filameon: /^filameon\b[\s™®\-–|:/]*/i,
  zaxe: /^zaxe\b[\s™®\-–|:/]*/i,
  ccfilament: /^(?:cc\s*filament|ccf)\b[\s™®\-–|:/]*/i,
  robolink: /^robolink(?:\s*filament)?\b[\s™®\-–|:/]*/i,
  microzey: /^microzey\b[\s™®\-–|:/]*/i,
  revofilament: /^revo(?:\s*filament)?\b[\s™®\-–|:/]*/i,
  apex3dtech: /^apex(?:\s*3d(?:\s*tech)?)?\b[\s™®\-–|:/]*/i,
  filamentsan: /^filamentsan\b[\s™®\-–|:/]*/i,
};

const KEEP_UPPER_TOKENS = new Set([
  "PLA", "PLA+", "PETG", "PETG+", "ABS", "ABS+", "ASA", "TPU", "TPE", "PA", "PA6", "PA12", "PPA",
  "PC", "CF", "GF", "PEEK", "PEI", "PEBA", "PVA", "HIPS", "PET", "PP", "HS", "HF", "HT", "UV",
  "3D", "AMS", "RFID", "BASF", "SAVA", "LW", "HR", "FR", "PRO", "MAX", "XL", "SE", "RGB", "XY",
  "95A", "92A", "90A", "85A", "82A", "75A", "60A", "100A", "CF15", "GF30", "CF08", "V60",
]);
const BRAND_CASE_TOKENS = { esun: "eSUN", epla: "ePLA", epc: "ePC", etpu: "eTPU", epetg: "ePETG" };
const LOWER_CONJUNCTIONS = new Set(["ve", "ile", "için", "icin", "de", "da"]);

function normalizeShoutyCase(text) {
  const letters = text.match(/[A-Za-zÇĞİÖŞÜçğıöşü]/g);
  if (!letters || letters.length < 6) return text;
  const upperCount = letters.filter((ch) => ch === ch.toLocaleUpperCase("tr-TR") && ch !== ch.toLocaleLowerCase("tr-TR")).length;
  if (upperCount / letters.length < 0.72) return text;

  const lower = text.toLocaleLowerCase("tr-TR");
  return lower.replace(/[A-Za-zÇĞİÖŞÜçğıöşü0-9+]+/g, (word, offset) => {
    const upAscii = word.replace(/ı/g, "I").replace(/i/g, "I").toUpperCase();
    if (KEEP_UPPER_TOKENS.has(upAscii)) return upAscii;
    if (BRAND_CASE_TOKENS[word]) return BRAND_CASE_TOKENS[word];
    if (offset > 0 && LOWER_CONJUNCTIONS.has(word)) return word;
    if (/^\d+(?:[a-z]+)?$/i.test(word)) {
      if (/^\d+a$/i.test(word)) return word.toUpperCase();
      return word;
    }
    return word.charAt(0).toLocaleUpperCase("tr-TR") + word.slice(1);
  });
}

function cleanDisplayName(rawName, sellerId) {
  const original = String(rawName || "").trim();
  if (!original) return "—";
  let s = original;
  // Remove redundant 1.75mm diameter (keep 2.85mm since it is non-standard)
  s = s.replace(/[\[(]?\s*1[.,]75\s*mm\s*[\])]?/gi, " ");
  // Remove redundant weight tokens (already shown in Weight column)
  s = s.replace(/[\[(]\s*\d+(?:[.,]\d+)?\s*(?:kg|gr|g|gram)\s*[\])]/gi, " ");
  s = s.replace(/(?:^|[\s\-–|,])(?:\d+(?:[.,]\d+)?\s*(?:kg|gr|gram)\b|(?:1000|750|500|300|250|200|100)\s*g\b)/gi, " ");
  // Clean empty brackets and dangling separators
  s = s.replace(/\(\s*\)|\[\s*\]/g, " ");
  s = s.replace(/\s*[-–|/,]\s*(?=[-–|/,]|$)/g, " ");
  s = s.replace(/^\s*[-–|/,]+\s*|\s*[-–|/,]+\s*$/g, "");
  s = s.replace(/\s{2,}/g, " ").trim();
  // Strip redundant own-brand prefix when seller column already names the same brand
  if (sellerId && OWN_BRAND_PREFIX[sellerId]) {
    const stripped = s.replace(OWN_BRAND_PREFIX[sellerId], "").trim();
    if (stripped && stripped.toLowerCase() !== "filament") {
      s = stripped;
    }
  }
  return normalizeShoutyCase(s || original);
}

const TR_ASCII_MAP = {
  Ç: "c", ç: "c",
  Ğ: "g", ğ: "g",
  İ: "i", I: "i", ı: "i",
  Ö: "o", ö: "o",
  Ş: "s", ş: "s",
  Ü: "u", ü: "u",
};

function itemHistoryKey(item) {
  const seller = String(item.seller_id || "").trim().toLowerCase();
  const rawName = String(item.name || "").replace(/[ÇçĞğİIıÖöŞşÜü]/g, (ch) => TR_ASCII_MAP[ch] || ch).toLowerCase();
  const normName = rawName.replace(/[^a-z0-9]+/g, " ").trim();
  const weightG = Math.round(Number(item.weight_g) || 0);
  return `${seller}|${normName}|${weightG}`;
}

let ihpHideTimer = null;

function hideItemHistoryPopover() {
  if (ihpHideTimer) {
    clearTimeout(ihpHideTimer);
    ihpHideTimer = null;
  }
  if (els.itemHistPopover) {
    els.itemHistPopover.hidden = true;
  }
}

function showItemHistoryPopover(item, anchorEl) {
  if (!els.itemHistPopover || !anchorEl) return;
  if (ihpHideTimer) {
    clearTimeout(ihpHideTimer);
    ihpHideTimer = null;
  }

  const perKg = calcPricePerKg(item);
  if (!Number.isFinite(perKg)) return;

  const itemsMap = state.historyData && state.historyData.items ? state.historyData.items : null;
  const rec = itemsMap ? itemsMap[itemHistoryKey(item)] : null;

  const todayDate = state.updatedAt ? String(state.updatedAt).slice(0, 10) : "";
  const minVal = rec && Number.isFinite(rec.min) ? Math.min(rec.min, perKg) : perKg;
  const maxVal = rec && Number.isFinite(rec.max) ? Math.max(rec.max, perKg) : perKg;
  const minDate = rec && rec.min_d ? rec.min_d : todayDate;
  const maxDate = rec && rec.max_d ? rec.max_d : todayDate;
  const pts = rec && Array.isArray(rec.pts) ? rec.pts : [];

  const pop = els.itemHistPopover;
  pop.textContent = "";

  // Header: title + status badge
  const head = document.createElement("div");
  head.className = "ihp-head";
  const title = document.createElement("span");
  title.className = "ihp-title";
  title.textContent = cleanDisplayName(item.name);
  head.appendChild(title);

  const badge = document.createElement("span");
  badge.className = "ihp-badge";
  if (pts.length <= 1 || Math.abs(maxVal - minVal) < 0.01) {
    badge.classList.add("ihp-badge-base");
    badge.textContent = t("ihpFirstBadge");
  } else if (perKg <= minVal + 0.01) {
    badge.classList.add("ihp-badge-low");
    badge.textContent = t("ihpLowestBadge");
  } else if (perKg >= maxVal - 0.01) {
    badge.classList.add("ihp-badge-high");
    badge.textContent = t("ihpHighestBadge");
  } else {
    badge.classList.add("ihp-badge-base");
    badge.textContent = t("ihpMidBadge");
  }
  head.appendChild(badge);
  pop.appendChild(head);

  // Min / Max boxes
  const grid = document.createElement("div");
  grid.className = "ihp-grid";

  const makeBox = (labelText, val, dateStr, valClass) => {
    const box = document.createElement("div");
    box.className = "ihp-box";
    const lbl = document.createElement("span");
    lbl.className = "ihp-lbl";
    lbl.textContent = labelText;
    const v = document.createElement("strong");
    v.className = `ihp-val tabular ${valClass}`;
    v.textContent = formatTRY(val);
    const d = document.createElement("span");
    d.className = "ihp-date";
    d.textContent = dateStr ? formatShortDay(dateStr) : "—";
    box.append(lbl, v, d);
    return box;
  };

  grid.appendChild(makeBox(t("historyTooltipMin"), minVal, minDate, "ihp-val-min"));
  grid.appendChild(makeBox(t("historyTooltipMax"), maxVal, maxDate, "ihp-val-max"));
  pop.appendChild(grid);

  // Price position gauge
  const gauge = document.createElement("div");
  gauge.className = "ihp-gauge";
  const dot = document.createElement("span");
  dot.className = "ihp-dot";
  const pct = maxVal > minVal ? Math.min(100, Math.max(0, ((perKg - minVal) / (maxVal - minVal)) * 100)) : 50;
  dot.style.left = `${pct.toFixed(1)}%`;
  gauge.appendChild(dot);
  pop.appendChild(gauge);

  // Mini SVG Sparkline when 2+ days exist
  if (pts.length >= 2) {
    const sparkWrap = document.createElement("div");
    sparkWrap.className = "ihp-spark";
    const SVG_NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 240 36");
    const vals = pts.map((p) => Number(p[1]));
    const sMin = Math.min(...vals);
    const sMax = Math.max(...vals);
    const sSpan = Math.max(1, sMax - sMin);
    const coords = pts
      .map((p, idx) => {
        const x = 6 + (idx / (pts.length - 1)) * 228;
        const y = 30 - ((Number(p[1]) - sMin) / sSpan) * 24;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    const poly = document.createElementNS(SVG_NS, "polyline");
    poly.setAttribute("fill", "none");
    poly.setAttribute("stroke", "var(--ok)");
    poly.setAttribute("stroke-width", "2.2");
    poly.setAttribute("stroke-linecap", "round");
    poly.setAttribute("stroke-linejoin", "round");
    poly.setAttribute("points", coords);
    svg.appendChild(poly);
    sparkWrap.appendChild(svg);
    pop.appendChild(sparkWrap);
  }

  // Footer
  const foot = document.createElement("div");
  foot.className = "ihp-foot";
  const curSpan = document.createElement("span");
  curSpan.textContent = `${t("ihpCurrent")}: ${formatTRY(perKg)}/kg`;
  foot.appendChild(curSpan);
  if (pts.length <= 1) {
    const hint = document.createElement("span");
    hint.textContent = `${pts.length || 1} ${state.lang === "en" ? "day" : "gün"}`;
    foot.appendChild(hint);
  }
  pop.appendChild(foot);

  // Position cleanly near anchorEl in next animation frame (avoids forced reflow)
  pop.style.visibility = "hidden";
  pop.hidden = false;
  requestAnimationFrame(() => {
    if (pop.hidden) return;
    const rect = anchorEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - popRect.width - 12, left));
    let top = rect.top - popRect.height - 10;
    if (top < 72) {
      top = rect.bottom + 10;
    }
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(72, window.innerHeight - popRect.height - 12);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.visibility = "";
  });
}

function formatDate(isoStr, withTime = false) {
  if (!isoStr) return "—";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return isoStr;
  const locale = state.lang === "en" ? "en-GB" : "tr-TR";
  const opts = withTime
    ? { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }
    : { day: "2-digit", month: "short", year: "numeric" };
  return new Intl.DateTimeFormat(locale, opts).format(d);
}

function applyTheme(theme, silent = false) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", state.theme === "light" ? "#F8FAFC" : "#0D1117");
  }
  try {
    localStorage.setItem("fh_theme", state.theme);
  } catch (e) {}
  if (!silent) {
    window.dispatchEvent(new CustomEvent("ft-pref-changed", { detail: { theme: state.theme } }));
  }
}

function updateLangDropdownUI() {
  const codeEl = document.getElementById("lang-dd-code");
  const flagEl = document.getElementById("lang-dd-flag");
  if (codeEl) codeEl.textContent = state.lang.toUpperCase();
  if (flagEl) {
    const activeBtn = document.querySelector(`.lang-btn[data-lang="${state.lang}"] svg.flag-icon`);
    if (activeBtn) {
      flagEl.textContent = "";
      flagEl.appendChild(activeBtn.cloneNode(true));
    }
  }
}

function applyLanguage(lang, silent = false) {
  state.lang = lang === "en" ? "en" : "tr";
  document.documentElement.lang = state.lang;
  document.title = t("pageTitle");

  els.langButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  });
  updateLangDropdownUI();

  const suggestBtn = document.getElementById("suggest-btn");
  if (suggestBtn) {
    const sbLbl = t("suggestBtn");
    suggestBtn.setAttribute("title", sbLbl);
    suggestBtn.setAttribute("aria-label", sbLbl);
  }

  if (els.themeToggle) {
    const label = t("themeToggleLabel");
    els.themeToggle.setAttribute("aria-label", label);
    els.themeToggle.setAttribute("title", label);
  }

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.getAttribute("data-i18n"));
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.getAttribute("data-i18n-placeholder")));
  });

  if (els.contactEmailText) {
    els.contactEmailText.textContent = CONTACT_EMAIL;
  }
  if (els.mailtoLink) {
    updateFeedbackLinks();
  }
  if (els.scrollTopBtn) {
    els.scrollTopBtn.setAttribute("aria-label", t("scrollTopLabel"));
    els.scrollTopBtn.setAttribute("title", t("scrollTopLabel"));
  }

  try {
    localStorage.setItem("fh_lang", state.lang);
  } catch (e) {}
  if (!silent) {
    window.dispatchEvent(new CustomEvent("ft-pref-changed", { detail: { lang: state.lang } }));
  }

  populateSellerSelect();
  populateBrandSelect();
  populateColorSelect();
  renderMaterialPills();
  renderKpis();
  renderHistoryPanel();
  renderMaterialMatrix();
  renderTable();
}

