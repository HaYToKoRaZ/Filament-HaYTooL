"use strict";

const CONTACT_EMAIL = "korazhayto@gmail.com";

const I18N = {
  tr: {
    pageTitle: "Filament HaYTooL — Türkiye 3D Filament Fiyat Karşılaştırma (TL/kg)",
    skipToContent: "İçeriğe geç",
    brandTag: "TL/kg Karşılaştırma",
    suggestBtn: "Bildir & Öner",
    suggestTitle: "Geri Bildirim, Hata & Öneri",
    suggestDesc:
      "Yanlış fiyat, kırık link, yeni satıcı önerisi veya gözden kaçan bir detay varsa buradan hemen iletebilirsiniz.",
    fbTopicBug: "Hata / Yanlış Fiyat",
    fbTopicStore: "Yeni Satıcı Öner",
    fbTopicIdea: "Fikir & İletişim",
    fbRefLabel: "İlgili link veya ürün adı (isteğe bağlı)",
    fbRefPlaceholder: "Örn: https://... veya marka / ürün adı",
    fbNoteLabel: "Kısa notunuz",
    fbNotePlaceholder: "Fiyat farkı, eksik satıcı, renk geçiş hatası veya önerinizi yazın...",
    fbGithubBtn: "GitHub'da Bildir ↗",
    copyEmail: "Kopyala",
    copiedEmail: "Kopyalandı",
    sendEmail: "E-posta ile Gönder",
    mailSubject: "Filament HaYTooL - Geri Bildirim",
    heroTitle: "Türkiye 3D Filament Fiyatları",
    heroDesc:
      "Satıcılar arası gerçek birim maliyeti tek tabloda görün. Tüm ürünler ağırlığa göre otomatik olarak TL/kg cinsinden hesaplanır.",
    kpiCheapest: "En Ucuz Stokta (TL/kg)",
    kpiInStock: "Stokta Ürün",
    kpiTotalOf: "Toplam {total} kayıt",
    kpiSellers: "Aktif Satıcı",
    kpiSellersSub: "Doğrulanmış kaynak",
    kpiUpdated: "Son Güncelleme",
    kpiUpdatedLive: "Güncel veri",
    kpiUpdatedSample: "Örnek veri",
    allMaterials: "Tümü",
    allSellers: "Tüm Satıcılar",
    searchPlaceholder: "Marka, ürün veya renk ara...",
    sortKgAsc: "TL/kg (En Ucuz)",
    sortKgDesc: "TL/kg (En Pahalı)",
    sortPriceAsc: "Fiyat (En Ucuz)",
    sortPriceDesc: "Fiyat (En Pahalı)",
    inStockOnly: "Sadece stokta",
    includeTransition: "Renk Geçiş / Outlet dahil",
    resetFilters: "Sıfırla",
    resultsCount: "{shown} / {total} ürün gösteriliyor",
    colProduct: "Ürün",
    colSeller: "Satıcı",
    colMaterial: "Malzeme",
    colWeight: "Ağırlık",
    colPrice: "Fiyat",
    colPriceKg: "TL / kg",
    colRating: "Puan",
    colStock: "Durum",
    colLink: "Satıcı",
    inStock: "Stokta",
    outOfStock: "Tükendi",
    bestBadge: "En İyi",
    goToSeller: "Siteye Git",
    loading: "Veriler yükleniyor...",
    emptyResults: "Seçili filtrelere uygun ürün bulunamadı. Filtreleri sıfırlamayı deneyin.",
    loadError: "Veriler yüklenemedi. Sayfayı yerel sunucu veya GitHub Pages üzerinden açın.",
    themeToggleLabel: "Koyu / Açık tema değiştir",
    footerDisclaimer:
      "Filament HaYTooL • Fiyatlar bilgi amaçlıdır; satın almadan önce satıcı sayfasını kontrol edin.",
    ecoTitle: "HaYTooL Ekosistemi",
    ecoSub: "Ücretsiz ve gizlilik odaklı diğer araçlarım ve projelerim",
    ecoPortalBtn: "HaYTooL PoRTaL ↗",
    ecoBadgeSite: "Web Sitesi",
    ecoBadgeCode: "Açık Kaynak",
    ecoPortalDesc: "Tüm HaYTooL yazılımları, araçları ve projeleri tek merkezde.",
    ecoGithubDesc: "Yeni sürümler, kaynak kodlar ve geliştirilen diğer projeleri takip edin.",
    rail3dTag: "3D Araç",
    railGolgeTitle: "Gölge Lambası",
    railGolgeDesc: "Tarayıcıda çalışan, %100 çevrimdışı 3B Gölge Lambası & STL/3MF/SVG tasarım stüdyosu.",
    railCalibDesc: "Orca Slicer & Bambu Studio için hassas XY Kontur ve Delik Telafisi kalibrasyon stüdyosu.",
    railOpenBtn: "Ücretsiz Aç ↗",
    shareFilter: "Filtre Linkini Kopyala",
    shareCopied: "Link Kopyalandı ✓",
    scrollTopLabel: "Yukarı çık",
  },
  en: {
    pageTitle: "Filament HaYTooL — Turkey 3D Filament Price Comparison (TRY/kg)",
    skipToContent: "Skip to content",
    brandTag: "TRY/kg Comparison",
    suggestBtn: "Feedback & Report",
    suggestTitle: "Feedback, Bug Report & Suggestions",
    suggestDesc:
      "Spotted a wrong price, broken link, missing store, or have an idea? Let us know directly from here.",
    fbTopicBug: "Bug / Wrong Price",
    fbTopicStore: "Suggest Store",
    fbTopicIdea: "Idea & Contact",
    fbRefLabel: "Related URL or product name (optional)",
    fbRefPlaceholder: "e.g. https://... or brand / product name",
    fbNoteLabel: "Your message",
    fbNotePlaceholder: "Describe the price mismatch, missing store, or suggestion...",
    fbGithubBtn: "Report on GitHub ↗",
    copyEmail: "Copy",
    copiedEmail: "Copied",
    sendEmail: "Send via Email",
    mailSubject: "Filament HaYTooL - Feedback",
    heroTitle: "Turkey 3D Filament Prices",
    heroDesc:
      "Compare real unit costs across Turkish 3D filament sellers in one table. Every listing is normalized to TRY/kg by weight.",
    kpiCheapest: "Cheapest In Stock (TRY/kg)",
    kpiInStock: "In Stock",
    kpiTotalOf: "Out of {total} listings",
    kpiSellers: "Active Sellers",
    kpiSellersSub: "Verified sources",
    kpiUpdated: "Last Updated",
    kpiUpdatedLive: "Live data",
    kpiUpdatedSample: "Sample data",
    allMaterials: "All",
    allSellers: "All Sellers",
    searchPlaceholder: "Search brand, product, or color...",
    sortKgAsc: "TRY/kg (Lowest)",
    sortKgDesc: "TRY/kg (Highest)",
    sortPriceAsc: "Price (Lowest)",
    sortPriceDesc: "Price (Highest)",
    inStockOnly: "In stock only",
    includeTransition: "Include Transition / Outlet",
    resetFilters: "Reset",
    resultsCount: "Showing {shown} of {total} listings",
    colProduct: "Product",
    colSeller: "Seller",
    colMaterial: "Material",
    colWeight: "Weight",
    colPrice: "Price",
    colPriceKg: "TRY / kg",
    colRating: "Rating",
    colStock: "Status",
    colLink: "Seller",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    bestBadge: "Best",
    goToSeller: "Visit Store",
    loading: "Loading prices...",
    emptyResults: "No listings match your current filters. Try resetting filters.",
    loadError: "Could not load data. Open this site via a local server or GitHub Pages.",
    themeToggleLabel: "Toggle dark or light theme",
    footerDisclaimer:
      "Filament HaYTooL • Prices are for reference only; verify on the seller's page before purchasing.",
    ecoTitle: "HaYTooL Ecosystem",
    ecoSub: "My other free, privacy-first tools and projects",
    ecoPortalBtn: "HaYTooL PoRTaL ↗",
    ecoBadgeSite: "Website",
    ecoBadgeCode: "Open Source",
    ecoPortalDesc: "All HaYTooL apps, tools, and projects in one portal.",
    ecoGithubDesc: "Follow new releases, source code, and upcoming open-source projects.",
    rail3dTag: "3D Tool",
    railGolgeTitle: "Shadow Lamp Studio",
    railGolgeDesc: "100% offline browser-based 3D Shadow Lamp & STL/3MF/SVG design studio.",
    railCalibDesc: "Precision XY Contour & Hole Compensation calibration studio for Orca & Bambu Studio.",
    railOpenBtn: "Open Free ↗",
    shareFilter: "Copy Filter Link",
    shareCopied: "Link Copied ✓",
    scrollTopLabel: "Back to top",
  },
};

const state = {
  lang: "tr",
  theme: "dark",
  sellersById: {},
  items: [],
  updatedAt: null,
  isSampleData: false,
  selectedMaterial: "",
  selectedSeller: "",
  sortKey: "price_per_kg",
  sortDir: "asc",
  urlReady: false,
  fbTopic: "bug",
};

const els = {
  langButtons: document.querySelectorAll(".lang-btn"),
  themeToggle: document.getElementById("theme-toggle"),
  kpiCheapest: document.getElementById("kpi-cheapest"),
  kpiCheapestName: document.getElementById("kpi-cheapest-name"),
  kpiInStock: document.getElementById("kpi-instock"),
  kpiTotalMeta: document.getElementById("kpi-total-meta"),
  kpiSellers: document.getElementById("kpi-sellers"),
  kpiUpdated: document.getElementById("kpi-updated"),
  kpiUpdatedSub: document.getElementById("kpi-updated-sub"),
  materialPills: document.getElementById("material-pills"),
  search: document.getElementById("search-input"),
  sellerWrap: document.getElementById("seller-filter"),
  sellerBtn: document.getElementById("seller-filter-btn"),
  sellerLabel: document.getElementById("seller-filter-label"),
  sellerMenu: document.getElementById("seller-filter-menu"),
  sort: document.getElementById("sort-select"),
  inStockOnly: document.getElementById("instock-only"),
  includeTransition: document.getElementById("include-transition"),
  resetBtn: document.getElementById("reset-filters"),
  resultsCount: document.getElementById("results-count"),
  shareLinkBtn: document.getElementById("share-link-btn"),
  scrollTopBtn: document.getElementById("scroll-top-btn"),
  tbody: document.getElementById("price-tbody"),
  sortHeaders: document.querySelectorAll("thead th.sortable"),
  suggestBtn: document.getElementById("suggest-btn"),
  suggestModal: document.getElementById("suggest-modal"),
  suggestClose: document.getElementById("suggest-close"),
  contactEmailText: document.getElementById("contact-email-text"),
  copyEmailBtn: document.getElementById("copy-email-btn"),
  mailtoLink: document.getElementById("mailto-link"),
  githubIssueLink: document.getElementById("github-issue-link"),
  fbTopicBtns: document.querySelectorAll("[data-fb-topic]"),
  fbRefInput: document.getElementById("fb-ref-input"),
  fbNoteInput: document.getElementById("fb-note-input"),
};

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

function getFaviconUrl(sellerUrl) {
  try {
    const parsed = new URL(String(sellerUrl || ""));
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

function formatDate(isoStr) {
  if (!isoStr) return "—";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return isoStr;
  const locale = state.lang === "en" ? "en-GB" : "tr-TR";
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", state.theme === "light" ? "#F8FAFC" : "#0D1117");
  }
  try {
    localStorage.setItem("fh_theme", state.theme);
  } catch (e) {}
}

function applyLanguage(lang) {
  state.lang = lang === "en" ? "en" : "tr";
  document.documentElement.lang = state.lang;
  document.title = t("pageTitle");

  els.langButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  });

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

  populateSellerSelect();
  renderMaterialPills();
  renderKpis();
  renderTable();
}

function makeFaviconImg(sellerUrl) {
  const favUrl = getFaviconUrl(sellerUrl);
  if (!favUrl) return null;
  const img = document.createElement("img");
  img.className = "seller-favicon";
  img.src = favUrl;
  img.alt = "";
  img.width = 18;
  img.height = 18;
  img.loading = "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => {
    img.style.display = "none";
  });
  return img;
}

function updateSellerTriggerLabel() {
  if (!els.sellerLabel) return;
  els.sellerLabel.textContent = "";
  if (!state.selectedSeller || !state.sellersById[state.selectedSeller]) {
    els.sellerLabel.textContent = t("allSellers");
    return;
  }
  const s = state.sellersById[state.selectedSeller];
  const img = makeFaviconImg(s.url);
  if (img) els.sellerLabel.appendChild(img);
  const span = document.createElement("span");
  span.textContent = s.name;
  els.sellerLabel.appendChild(span);
}

function populateSellerSelect() {
  if (!els.sellerMenu) return;
  els.sellerMenu.textContent = "";

  const countsBySeller = {};
  state.items.forEach((i) => {
    countsBySeller[i.seller_id] = (countsBySeller[i.seller_id] || 0) + 1;
  });

  if (state.selectedSeller && !countsBySeller[state.selectedSeller]) {
    state.selectedSeller = "";
  }

  const makeOption = (value, label, url, count) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seller-option";
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(state.selectedSeller === value));

    const left = document.createElement("span");
    left.className = "seller-option-left";
    if (url) {
      const img = makeFaviconImg(url);
      if (img) left.appendChild(img);
    }
    const text = document.createElement("span");
    text.textContent = label;
    left.appendChild(text);
    btn.appendChild(left);

    const cnt = document.createElement("span");
    cnt.className = "seller-option-count";
    cnt.textContent = String(count);
    btn.appendChild(cnt);

    btn.addEventListener("click", () => {
      state.selectedSeller = value;
      els.sellerMenu.hidden = true;
      els.sellerBtn.setAttribute("aria-expanded", "false");
      populateSellerSelect();
      renderTable();
    });
    return btn;
  };

  els.sellerMenu.appendChild(makeOption("", t("allSellers"), "", state.items.length));

  const sellers = Object.values(state.sellersById)
    .filter((s) => countsBySeller[s.id])
    .sort((a, b) => a.name.localeCompare(b.name, "tr"));

  sellers.forEach((s) => {
    els.sellerMenu.appendChild(makeOption(s.id, s.name, s.url, countsBySeller[s.id]));
  });

  updateSellerTriggerLabel();
}

function isTransitionOrOutlet(item) {
  const text = `${item.name || ""} ${item.color || ""}`.toLocaleLowerCase("tr-TR");
  const url = String(item.url || "").toLowerCase();
  return (
    /(colorshift|renk\s*ge[çc]i[şs]|[üu]retim\s*ge[çc]i[şs]|ge[çc]i[şs]\s*filament|karma\s*renk|kar[ıi][şs][ıi]k\s*renk|s[üu]rpriz\s*renk|rastgele\s*renk|transition|outlet|defolu|kelepir|2\.\s*kalite)/i.test(text) ||
    /(?:^|\/|-)renk-gecisi(?:$|[/?#-])/i.test(url)
  );
}

function getBaseItems() {
  if (els.includeTransition && els.includeTransition.checked) {
    return state.items;
  }
  return state.items.filter((item) => !isTransitionOrOutlet(item));
}

function renderMaterialPills() {
  els.materialPills.textContent = "";
  const baseItems = getBaseItems();
  const counts = {};
  baseItems.forEach((item) => {
    const m = item.material || "Diğer";
    counts[m] = (counts[m] || 0) + 1;
  });

  const materials = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

  const makePill = (value, label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn";
    btn.setAttribute("aria-pressed", String(state.selectedMaterial === value));
    btn.textContent = label;
    btn.addEventListener("click", () => {
      state.selectedMaterial = value;
      renderMaterialPills();
      renderTable();
    });
    return btn;
  };

  els.materialPills.appendChild(makePill("", `${t("allMaterials")} (${baseItems.length})`));
  materials.forEach((m) => {
    els.materialPills.appendChild(makePill(m, `${m} (${counts[m]})`));
  });
}

function renderKpis() {
  const baseItems = getBaseItems();
  const inStockItems = baseItems.filter((i) => Boolean(i.in_stock));
  const activeSellerCount = new Set(baseItems.map((i) => i.seller_id)).size;

  if (inStockItems.length > 0) {
    const best = inStockItems.reduce((min, cur) =>
      calcPricePerKg(cur) < calcPricePerKg(min) ? cur : min
    );
    els.kpiCheapest.textContent = formatTRY(calcPricePerKg(best));
    els.kpiCheapestName.textContent = best.name || "—";
  } else {
    els.kpiCheapest.textContent = "—";
    els.kpiCheapestName.textContent = "—";
  }

  els.kpiInStock.textContent = String(inStockItems.length);
  els.kpiTotalMeta.textContent = t("kpiTotalOf", { total: baseItems.length });
  els.kpiSellers.textContent = String(activeSellerCount);
  els.kpiUpdated.textContent = formatDate(state.updatedAt);
  els.kpiUpdatedSub.textContent = state.isSampleData ? t("kpiUpdatedSample") : t("kpiUpdatedLive");
}

function createEmptyRow(message) {
  const tr = document.createElement("tr");
  const td = document.createElement("td");
  td.colSpan = 9;
  td.className = "empty";
  td.textContent = message;
  tr.appendChild(td);
  return tr;
}

function getRatingValue(item) {
  if (item.admin_rating === null || item.admin_rating === undefined || item.admin_rating === "") {
    return null;
  }
  const n = Number(item.admin_rating);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.min(10, Math.max(0, n));
}

function renderTable() {
  const query = els.search.value.trim().toLowerCase();
  const material = state.selectedMaterial;
  const sellerId = state.selectedSeller;
  const onlyInStock = els.inStockOnly.checked;

  const baseItems = getBaseItems();
  const filtered = baseItems.filter((item) => {
    if (material && item.material !== material) return false;
    if (sellerId && item.seller_id !== sellerId) return false;
    if (onlyInStock && !item.in_stock) return false;
    if (query) {
      const sellerName = state.sellersById[item.seller_id]?.name || "";
      const hay = `${item.brand || ""} ${item.name || ""} ${item.color || ""} ${item.material || ""} ${sellerName}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const dir = state.sortDir === "desc" ? -1 : 1;
  const locale = state.lang === "en" ? "en" : "tr";

  filtered.sort((a, b) => {
    switch (state.sortKey) {
      case "name":
        return dir * String(a.name || "").localeCompare(String(b.name || ""), locale);
      case "seller": {
        const sa = state.sellersById[a.seller_id]?.name || a.seller_id || "";
        const sb = state.sellersById[b.seller_id]?.name || b.seller_id || "";
        return dir * sa.localeCompare(sb, locale);
      }
      case "material":
        return dir * String(a.material || "").localeCompare(String(b.material || ""), locale);
      case "weight":
        return dir * ((Number(a.weight_g) || 0) - (Number(b.weight_g) || 0));
      case "price":
        return dir * ((Number(a.price_try) || 0) - (Number(b.price_try) || 0));
      case "rating": {
        const ra = getRatingValue(a) ?? -1;
        const rb = getRatingValue(b) ?? -1;
        return dir * (rb - ra);
      }
      case "stock":
        return dir * (Number(Boolean(b.in_stock)) - Number(Boolean(a.in_stock)));
      case "price_per_kg":
      default:
        return dir * (calcPricePerKg(a) - calcPricePerKg(b));
    }
  });

  syncSortUI();

  els.resultsCount.textContent = t("resultsCount", {
    shown: filtered.length,
    total: baseItems.length,
  });

  els.tbody.textContent = "";

  if (filtered.length === 0) {
    els.tbody.appendChild(createEmptyRow(t("emptyResults")));
    return;
  }

  // Best TL/kg among visible in-stock rows
  const inStockVisible = filtered.filter((i) => i.in_stock);
  const bestKg =
    inStockVisible.length > 0
      ? Math.min(...inStockVisible.map((i) => calcPricePerKg(i)))
      : Number.POSITIVE_INFINITY;

  const fragment = document.createDocumentFragment();

  filtered.forEach((item) => {
    const tr = document.createElement("tr");
    const sellerName = state.sellersById[item.seller_id]?.name || item.seller_id || "—";
    const perKg = calcPricePerKg(item);
    const isBest = item.in_stock && Math.abs(perKg - bestKg) < 0.01;

    // 1. Product cell (name + color/variant subtext)
    const tdProd = document.createElement("td");
    const titleSpan = document.createElement("span");
    titleSpan.className = "product-title";
    titleSpan.textContent = item.name || "—";
    tdProd.appendChild(titleSpan);

    if (item.color && item.color !== "-") {
      const subSpan = document.createElement("span");
      subSpan.className = "product-sub";
      subSpan.textContent = item.color;
      tdProd.appendChild(subSpan);
    }
    tr.appendChild(tdProd);

    // 2. Seller (clickable homepage link with site favicon)
    const tdSeller = document.createElement("td");
    tdSeller.setAttribute("data-label", t("colSeller"));
    const sellerObj = state.sellersById[item.seller_id];
    const sellerHomeUrl = safeUrl(sellerObj?.url || "");
    const sellerWrap = document.createElement(sellerHomeUrl !== "#" ? "a" : "span");
    sellerWrap.className = "seller-cell seller-link";
    if (sellerHomeUrl !== "#") {
      sellerWrap.href = sellerHomeUrl;
      sellerWrap.target = "_blank";
      sellerWrap.rel = "noopener noreferrer";
      sellerWrap.title = sellerName;
    }
    const favUrl = getFaviconUrl(sellerObj?.url || item.url);
    if (favUrl) {
      const img = document.createElement("img");
      img.className = "seller-favicon";
      img.src = favUrl;
      img.alt = "";
      img.width = 18;
      img.height = 18;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        img.style.display = "none";
      });
      sellerWrap.appendChild(img);
    }
    const sellerText = document.createElement("span");
    sellerText.textContent = sellerName;
    sellerWrap.appendChild(sellerText);
    tdSeller.appendChild(sellerWrap);
    tr.appendChild(tdSeller);

    // 3. Material
    const tdMat = document.createElement("td");
    tdMat.setAttribute("data-label", t("colMaterial"));
    const matTag = document.createElement("span");
    matTag.className = "material-tag";
    matTag.textContent = item.material || "—";
    tdMat.appendChild(matTag);
    tr.appendChild(tdMat);

    // 4. Weight
    const tdWeight = document.createElement("td");
    tdWeight.className = "num-col tabular";
    tdWeight.setAttribute("data-label", t("colWeight"));
    tdWeight.textContent = formatWeight(item.weight_g);
    tr.appendChild(tdWeight);

    // 5. Price
    const tdPrice = document.createElement("td");
    tdPrice.className = "num-col tabular";
    tdPrice.setAttribute("data-label", t("colPrice"));
    tdPrice.textContent = formatTRY(item.price_try);
    tr.appendChild(tdPrice);

    // 6. TL / kg
    const tdKg = document.createElement("td");
    tdKg.className = "num-col tabular";
    tdKg.setAttribute("data-label", t("colPriceKg"));
    const kgStrong = document.createElement("span");
    kgStrong.className = isBest ? "price-kg price-kg-best" : "price-kg";
    kgStrong.textContent = formatTRY(perKg);
    if (isBest) {
      kgStrong.title = t("bestBadge");
    }
    tdKg.appendChild(kgStrong);
    tr.appendChild(tdKg);

    // 7. Admin Rating (0-10 stars)
    const tdRating = document.createElement("td");
    tdRating.className = "num-col tabular";
    tdRating.setAttribute("data-label", t("colRating"));
    const ratingVal = getRatingValue(item);
    if (ratingVal !== null) {
      const rWrap = document.createElement("span");
      rWrap.className = "rating-wrap";
      rWrap.title = `${ratingVal} / 10`;

      const starsOuter = document.createElement("span");
      starsOuter.className = "stars-outer";
      starsOuter.setAttribute("aria-hidden", "true");

      const starsInner = document.createElement("span");
      starsInner.className = "stars-inner";
      starsInner.style.width = `${Math.round(ratingVal * 10)}%`;
      starsOuter.appendChild(starsInner);

      const rNum = document.createElement("span");
      rNum.className = "rating-num";
      rNum.textContent = `${Number.isInteger(ratingVal) ? ratingVal : ratingVal.toFixed(1)}/10`;

      rWrap.appendChild(starsOuter);
      rWrap.appendChild(rNum);
      tdRating.appendChild(rWrap);
    } else {
      const emptyR = document.createElement("span");
      emptyR.className = "rating-empty";
      emptyR.textContent = "—";
      tdRating.appendChild(emptyR);
    }
    tr.appendChild(tdRating);

    // 8. Stock
    const tdStock = document.createElement("td");
    tdStock.setAttribute("data-label", t("colStock"));
    const badge = document.createElement("span");
    badge.className = item.in_stock ? "badge badge-ok" : "badge badge-out";
    badge.textContent = item.in_stock ? t("inStock") : t("outOfStock");
    tdStock.appendChild(badge);
    tr.appendChild(tdStock);

    // 8. Link
    const tdLink = document.createElement("td");
    tdLink.className = "action-col";
    const link = document.createElement("a");
    link.className = "visit-btn";
    link.href = safeUrl(item.url);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = t("goToSeller");
    tdLink.appendChild(link);
    tr.appendChild(tdLink);

    fragment.appendChild(tr);
  });

  els.tbody.appendChild(fragment);
  syncUrlParams();
}

function readFiltersFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) els.search.value = q;

    const mat = params.get("mat");
    if (mat) state.selectedMaterial = mat;

    const seller = params.get("seller");
    if (seller) state.selectedSeller = seller;

    const sort = params.get("sort");
    const allowedSorts = new Set(["name", "seller", "material", "weight", "price", "price_per_kg", "rating", "stock"]);
    if (sort && allowedSorts.has(sort)) {
      state.sortKey = sort;
    }

    const dir = params.get("dir");
    if (dir === "asc" || dir === "desc") {
      state.sortDir = dir;
    }

    if (params.get("stock") === "0") {
      els.inStockOnly.checked = false;
    }
    if (params.get("tr") === "1") {
      els.includeTransition.checked = true;
    }
  } catch (e) {}
}

function syncUrlParams() {
  if (!state.urlReady) return;
  try {
    const params = new URLSearchParams();
    const q = els.search.value.trim();
    if (q) params.set("q", q);
    if (state.selectedMaterial) params.set("mat", state.selectedMaterial);
    if (state.selectedSeller) params.set("seller", state.selectedSeller);
    if (state.sortKey !== "price_per_kg") params.set("sort", state.sortKey);
    if (state.sortDir !== "asc") params.set("dir", state.sortDir);
    if (!els.inStockOnly.checked) params.set("stock", "0");
    if (els.includeTransition.checked) params.set("tr", "1");

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    if (nextUrl !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, "", nextUrl);
    }
  } catch (e) {}
}

function initPreferences() {
  const initialTheme = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(initialTheme);

  let savedLang = "tr";
  try {
    const stored = localStorage.getItem("fh_lang");
    if (stored === "en" || stored === "tr") {
      savedLang = stored;
    } else if (navigator.language && navigator.language.toLowerCase().startsWith("en")) {
      savedLang = "en";
    }
  } catch (e) {}
  state.lang = savedLang;
}

function syncSortUI() {
  els.sortHeaders.forEach((th) => {
    const key = th.getAttribute("data-sort");
    if (key === state.sortKey) {
      th.setAttribute("aria-sort", state.sortDir === "desc" ? "descending" : "ascending");
    } else {
      th.setAttribute("aria-sort", "none");
    }
  });

  if (state.sortKey === "price_per_kg") {
    els.sort.value = state.sortDir === "desc" ? "price_per_kg_desc" : "price_per_kg_asc";
  } else if (state.sortKey === "price") {
    els.sort.value = state.sortDir === "desc" ? "price_desc" : "price_asc";
  }
}

function updateFeedbackLinks() {
  const topicLabels = {
    bug: t("fbTopicBug"),
    store: t("fbTopicStore"),
    idea: t("fbTopicIdea"),
  };
  const topicLabel = topicLabels[state.fbTopic] || topicLabels.bug;
  const refVal = els.fbRefInput ? els.fbRefInput.value.trim() : "";
  const noteVal = els.fbNoteInput ? els.fbNoteInput.value.trim() : "";
  const subject = `Filament HaYTooL — ${topicLabel}`;
  const bodyLines = [`Kategori: ${topicLabel}`];
  if (refVal) bodyLines.push(`Link / Ürün: ${refVal}`);
  if (noteVal) bodyLines.push(`Not: ${noteVal}`);
  bodyLines.push(`Sayfa: ${window.location.href}`);
  const bodyText = bodyLines.join("\n");

  if (els.mailtoLink) {
    els.mailtoLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  }
  if (els.githubIssueLink) {
    els.githubIssueLink.href = `https://github.com/HaYToKoRaZ/Filament-HaYTooL/issues/new?title=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  }
}

function bindEvents() {
  els.langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  els.themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  [els.search, els.inStockOnly].forEach((el) => {
    el.addEventListener("input", renderTable);
    el.addEventListener("change", renderTable);
  });

  if (els.sellerBtn && els.sellerMenu) {
    els.sellerBtn.addEventListener("click", () => {
      const opening = els.sellerMenu.hidden;
      els.sellerMenu.hidden = !opening;
      els.sellerBtn.setAttribute("aria-expanded", String(opening));
    });

    document.addEventListener("click", (e) => {
      if (!els.sellerMenu.hidden && els.sellerWrap && !els.sellerWrap.contains(e.target)) {
        els.sellerMenu.hidden = true;
        els.sellerBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.sellerMenu.hidden) {
        els.sellerMenu.hidden = true;
        els.sellerBtn.setAttribute("aria-expanded", "false");
        els.sellerBtn.focus();
      }
    });
  }

  els.includeTransition.addEventListener("change", () => {
    renderMaterialPills();
    renderKpis();
    renderTable();
  });

  els.sort.addEventListener("change", () => {
    const v = els.sort.value;
    if (v === "price_asc") {
      state.sortKey = "price";
      state.sortDir = "asc";
    } else if (v === "price_desc") {
      state.sortKey = "price";
      state.sortDir = "desc";
    } else if (v === "price_per_kg_desc") {
      state.sortKey = "price_per_kg";
      state.sortDir = "desc";
    } else {
      state.sortKey = "price_per_kg";
      state.sortDir = "asc";
    }
    renderTable();
  });

  els.sortHeaders.forEach((th) => {
    const btn = th.querySelector(".sort-header");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const key = th.getAttribute("data-sort");
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = "asc";
      }
      renderTable();
    });
  });

  els.resetBtn.addEventListener("click", () => {
    state.selectedMaterial = "";
    state.selectedSeller = "";
    state.sortKey = "price_per_kg";
    state.sortDir = "asc";
    els.search.value = "";
    els.sort.value = "price_per_kg_asc";
    els.inStockOnly.checked = true;
    els.includeTransition.checked = false;
    populateSellerSelect();
    renderMaterialPills();
    renderKpis();
    renderTable();
  });

  if (els.suggestBtn && els.suggestModal) {
    const closeModal = () => {
      els.suggestModal.hidden = true;
    };
    els.suggestBtn.addEventListener("click", () => {
      updateFeedbackLinks();
      els.suggestModal.hidden = false;
      if (els.fbNoteInput) els.fbNoteInput.focus();
      else if (els.suggestClose) els.suggestClose.focus();
    });
    if (els.suggestClose) {
      els.suggestClose.addEventListener("click", closeModal);
    }
    els.suggestModal.addEventListener("click", (e) => {
      if (e.target === els.suggestModal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.suggestModal.hidden) closeModal();
    });
  }

  if (els.fbTopicBtns && els.fbTopicBtns.length) {
    els.fbTopicBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fbTopic = btn.getAttribute("data-fb-topic") || "bug";
        els.fbTopicBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        updateFeedbackLinks();
      });
    });
  }

  [els.fbRefInput, els.fbNoteInput].forEach((field) => {
    if (field) {
      field.addEventListener("input", updateFeedbackLinks);
    }
  });

  if (els.copyEmailBtn) {
    els.copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        els.copyEmailBtn.textContent = t("copiedEmail");
        setTimeout(() => {
          els.copyEmailBtn.textContent = t("copyEmail");
        }, 1800);
      } catch (e) {}
    });
  }

  document.querySelectorAll("[data-close-rail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close-rail");
      const rail = targetId ? document.getElementById(targetId) : null;
      if (rail) rail.hidden = true;
    });
  });

  if (els.shareLinkBtn) {
    els.shareLinkBtn.addEventListener("click", async () => {
      syncUrlParams();
      try {
        await navigator.clipboard.writeText(window.location.href);
        els.shareLinkBtn.textContent = t("shareCopied");
        els.shareLinkBtn.classList.add("is-copied");
        setTimeout(() => {
          els.shareLinkBtn.textContent = t("shareFilter");
          els.shareLinkBtn.classList.remove("is-copied");
        }, 1800);
      } catch (e) {}
    });
  }

  if (els.scrollTopBtn) {
    const toggleScrollTop = () => {
      els.scrollTopBtn.hidden = window.scrollY < 420;
    };
    window.addEventListener("scroll", toggleScrollTop, { passive: true });
    toggleScrollTop();
    els.scrollTopBtn.addEventListener("click", () => {
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
}

async function init() {
  initPreferences();
  bindEvents();
  applyLanguage(state.lang);

  try {
    const [sellersRes, pricesRes] = await Promise.all([
      fetch("data/sellers.json", { cache: "no-store" }),
      fetch("data/prices.json", { cache: "no-store" }),
    ]);

    if (!sellersRes.ok || !pricesRes.ok) {
      throw new Error("HTTP error loading JSON data");
    }

    const sellers = await sellersRes.json();
    const prices = await pricesRes.json();

    sellers.forEach((s) => {
      state.sellersById[s.id] = s;
    });

    state.items = Array.isArray(prices.items) ? prices.items : [];
    state.updatedAt = prices.updated_at || null;
    state.isSampleData = Boolean(prices.is_sample_data);

    readFiltersFromUrl();
    state.urlReady = true;
    populateSellerSelect();
    renderMaterialPills();
    renderKpis();
    renderTable();
  } catch (err) {
    els.tbody.textContent = "";
    els.tbody.appendChild(createEmptyRow(t("loadError")));
    console.error(err);
  }
}

init();
