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
  const listEl = els.sellerOptionsList || els.sellerMenu;
  if (!listEl) return;
  listEl.textContent = "";

  const countsBySeller = {};
  state.items.forEach((i) => {
    countsBySeller[i.seller_id] = (countsBySeller[i.seller_id] || 0) + 1;
  });

  if (state.selectedSeller && !countsBySeller[state.selectedSeller]) {
    state.selectedSeller = "";
  }

  const filterQ = (els.sellerSearch ? els.sellerSearch.value : "").trim().toLocaleLowerCase("tr-TR");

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
      if (els.sellerSearch) els.sellerSearch.value = "";
      populateSellerSelect();
      renderTable();
    });
    return btn;
  };

  if (!filterQ) {
    listEl.appendChild(makeOption("", t("allSellers"), "", state.items.length));
  }

  const sellers = Object.values(state.sellersById)
    .filter((s) => countsBySeller[s.id])
    .filter((s) => {
      if (!filterQ) return true;
      const hay = `${s.name || ""} ${s.short_name || ""} ${s.id || ""}`.toLocaleLowerCase("tr-TR");
      return hay.includes(filterQ);
    })
    .sort((a, b) => a.name.localeCompare(b.name, "tr"));

  if (sellers.length === 0) {
    const empty = document.createElement("div");
    empty.className = "seller-empty";
    empty.textContent = t("sellerNoMatch");
    listEl.appendChild(empty);
  } else {
    sellers.forEach((s) => {
      listEl.appendChild(makeOption(s.id, s.name, s.url, countsBySeller[s.id]));
    });
  }

  updateSellerTriggerLabel();
}

function isTransitionOrOutlet(item) {
  const text = `${item.name || ""} ${item.color || ""}`.toLocaleLowerCase("tr-TR");
  const url = String(item.url || "").toLowerCase();
  return (
    /(colorshift|renk\s*ge[çc]i[şs]|[üu]retim\s*ge[çc]i[şs]|ge[çc]i[şs]\s*filament|karma\s*renk|kar[ıi][şs][ıi]k\s*renk|s[üu]rpriz\s*renk|rastgele\s*renk|transition|prototip|outlet|defolu|kelepir|2\.\s*kalite)/i.test(text) ||
    /(?:^|\/|-)(?:renk-gecisi|prototip-filament)(?:$|[/?#-])/i.test(url)
  );
}

function getBaseItems() {
  if (els.transitionOnly && els.transitionOnly.checked) {
    return state.items.filter((item) => isTransitionOrOutlet(item));
  }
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

  const materials = Object.keys(counts).sort((a, b) => {
    if (a === "Diğer") return 1;
    if (b === "Diğer") return -1;
    return counts[b] - counts[a] || a.localeCompare(b, "tr");
  });

  const makePill = (value, label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn";
    btn.setAttribute("aria-pressed", String(state.selectedMaterial === value));
    btn.textContent = label;
    btn.addEventListener("click", () => {
      state.selectedMaterial = value;
      hideMaterialPopover();
      renderMaterialPills();
      renderTable();
    });
    if (value && getMaterialSpec(value)) {
      btn.addEventListener("mouseenter", () => showMaterialPopover(value, btn));
      btn.addEventListener("mouseleave", scheduleHideMaterialPopover);
    }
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

  const setMatBest = (mat, priceEl, metaEl) => {
    if (!priceEl || !metaEl) return;
    const pool = inStockItems.filter((i) => i.material === mat);
    if (pool.length > 0) {
      const best = pool.reduce((min, cur) =>
        calcPricePerKg(cur) < calcPricePerKg(min) ? cur : min
      );
      const seller = state.sellersById[best.seller_id];
      const sellerLabel = seller ? (seller.short_name || seller.name) : best.seller_id;
      priceEl.textContent = formatTRY(calcPricePerKg(best));
      metaEl.textContent = sellerLabel;
      metaEl.title = `${sellerLabel} • ${cleanDisplayName(best.name, best.seller_id)}`;
    } else {
      priceEl.textContent = "—";
      metaEl.textContent = "—";
    }
  };

  setMatBest("PLA", els.kpiCheapestPla, els.kpiCheapestPlaMeta);
  setMatBest("PETG", els.kpiCheapestPetg, els.kpiCheapestPetgMeta);
  setMatBest("ABS", els.kpiCheapestAbs, els.kpiCheapestAbsMeta);
  setMatBest("ASA", els.kpiCheapestAsa, els.kpiCheapestAsaMeta);
  setMatBest("TPU", els.kpiCheapestTpu, els.kpiCheapestTpuMeta);

  els.kpiInStock.textContent = String(inStockItems.length);
  els.kpiTotalMeta.textContent = t("kpiTotalOf", { total: baseItems.length });
  els.kpiSellers.textContent = String(activeSellerCount);
  els.kpiUpdated.textContent = formatDate(state.updatedAt, state.showUpdatedTime);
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

function getItemReview(item) {
  if (!state.reviews || state.reviews.length === 0) return null;
  const itemBrand = getCanonicalBrand(item).toLowerCase();
  const itemMat = String(item.material || "").toLowerCase();
  const itemName = String(item.name || "").toLowerCase();
  for (const rev of state.reviews) {
    if (!rev || rev.active === false) continue;
    if (rev.brand && itemBrand !== String(rev.brand).toLowerCase()) continue;
    if (rev.material && itemMat !== String(rev.material).toLowerCase()) continue;
    if (rev.series_match && !itemName.includes(String(rev.series_match).toLowerCase())) continue;
    return rev;
  }
  return null;
}

function openReviewModal(item, rev) {
  if (!els.reviewModal || !rev) return;
  if (els.reviewTitle) els.reviewTitle.textContent = `${rev.brand || getCanonicalBrand(item)} ${rev.material || item.material || ""}`.trim();
  if (els.reviewSub) els.reviewSub.textContent = cleanDisplayName(item.name, item.seller_id);
  if (els.reviewPhotoWrap && els.reviewPhotoImg) {
    const rawPhoto = typeof rev.photo === "string" ? rev.photo.trim() : "";
    if (rawPhoto && /^media\/[a-zA-Z0-9._/-]+$/.test(rawPhoto)) {
      els.reviewPhotoImg.src = rawPhoto;
      els.reviewPhotoImg.alt = `${rev.brand || getCanonicalBrand(item)} ${rev.material || ""} — Baskı Test Fotoğrafı`.trim();
      els.reviewPhotoWrap.hidden = false;
    } else {
      els.reviewPhotoImg.removeAttribute("src");
      els.reviewPhotoWrap.hidden = true;
    }
  }
  if (els.reviewSpecs) {
    els.reviewSpecs.textContent = "";
    const pairs = [
      [state.lang === "en" ? "Test Score" : "Test Puanı", `${rev.rating}/10`],
      [state.lang === "en" ? "Test Printer" : "Test Yazıcısı", rev.printer || "—"],
      [state.lang === "en" ? "Nozzle / Bed" : "Nozul / Tabla", `${rev.nozzle_temp || "—"} / ${rev.bed_temp || "—"}`],
      [state.lang === "en" ? "Winding / Stringing" : "Sarım / İpliklenme", `${rev.winding || "—"} / ${rev.stringing || "—"}`],
      [state.lang === "en" ? "Bed Adhesion" : "Tabla Yapışması", rev.adhesion || "—"],
      [state.lang === "en" ? "Warping / Shrinkage" : "Tablada Büzüşme", rev.warping || "—"],
    ];
    pairs.forEach(([lbl, val]) => {
      const box = document.createElement("div");
      box.className = "review-spec-box";
      const l = document.createElement("span");
      l.className = "review-spec-lbl";
      l.textContent = lbl;
      const v = document.createElement("strong");
      v.className = "review-spec-val";
      v.textContent = val;
      box.append(l, v);
      els.reviewSpecs.appendChild(box);
    });
  }
  if (els.reviewSummary) els.reviewSummary.textContent = rev.summary || "";
  if (els.reviewFoot) {
    els.reviewFoot.textContent = "";
    const dtSpan = document.createElement("span");
    dtSpan.textContent = rev.tested_at
      ? `${state.lang === "en" ? "Tested on" : "Test tarihi"}: ${formatDate(rev.tested_at, false)}`
      : "";
    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "review-share-btn";
    const defaultLbl = state.lang === "en" ? "Copy Test Link" : "Test Linkini Kopyala";
    shareBtn.textContent = defaultLbl;
    shareBtn.addEventListener("click", () => {
      const q = encodeURIComponent(rev.brand || getCanonicalBrand(item) || "");
      const shareUrl = `https://filamenttest.tr/?q=${q}&tested=1`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          shareBtn.textContent = state.lang === "en" ? "Copied ✓" : "Kopyalandı ✓";
          setTimeout(() => { shareBtn.textContent = defaultLbl; }, 1800);
        }).catch(() => {});
      }
    });
    els.reviewFoot.append(dtSpan, shareBtn);
  }
  els.reviewModal.hidden = false;
  if (els.reviewClose) els.reviewClose.focus();
}

function getRatingValue(item) {
  const rev = getItemReview(item);
  if (rev && Number.isFinite(Number(rev.rating))) {
    return Math.min(10, Math.max(0, Number(rev.rating)));
  }
  return null;
}

const BRAND_CANON_RULES = [
  [/\bsoleyin\b/i, "Soleyin"],
  [/\bpanchroma\b/i, "Panchroma"],
  [/\besun\b/i, "eSUN"],
  [/\bcreality\b/i, "Creality"],
  [/\bbambu\s*lab\b|\bbambu\b/i, "Bambu Lab"],
  [/\bpolymaker\b/i, "Polymaker"],
  [/\bsunlu\b/i, "Sunlu"],
  [/\belegoo\b/i, "Elegoo"],
  [/\bfilamix\b/i, "Filamix"],
  [/\bporima\b/i, "Porima"],
  [/\belas\b/i, "Elas 3D"],
  [/\bbeta\b/i, "Beta"],
  [/\bfilenta\b/i, "Filenta"],
  [/\bkingroon\b/i, "Kingroon"],
  [/\bmicrozey\b/i, "Microzey"],
  [/\bfibromast\b/i, "Fibromast"],
  [/\bflashforge\b/i, "Flashforge"],
  [/\banycubic\b/i, "Anycubic"],
  [/\braise3d\b/i, "Raise3D"],
  [/\bultimaker\b/i, "Ultimaker"],
  [/\bbasf\b|\bultrafuse\b/i, "BASF"],
  [/\br3d\b/i, "R3D"],
  [/\bnanelab\b/i, "Nanelab"],
  [/\bvalment\b/i, "Valment"],
  [/\bmarka\s*filament\b/i, "Marka Filament"],
  [/\brevo\b/i, "Revo"],
  [/\bapex(?:3d)?\b/i, "Apex 3D"],
  [/\bfiletto\b/i, "Filetto"],
  [/\bfilamer\b/i, "Filamer"],
  [/\brhinolab\b/i, "RhinoLab"],
  [/\btinylab\b/i, "Tinylab"],
  [/\buzaras\b/i, "Uzaras 3D"],
  [/\bzaxe\b/i, "Zaxe"],
  [/\brobo90\b/i, "Robo90"],
  [/\bbiqu\b/i, "BIQU"],
  [/\bsnapmaker\b/i, "Snapmaker"],
];

function getCanonicalBrand(item) {
  const txt = `${item.name || ""} ${item.brand || ""}`;
  for (const [re, label] of BRAND_CANON_RULES) {
    if (re.test(txt)) return label;
  }
  const b = String(item.brand || "").trim();
  if (b && b.length >= 2 && b.split(/\s+/).length <= 2) return b;
  return "";
}

function getItemDropPct(item) {
  const itemsMap = state.historyData && state.historyData.items ? state.historyData.items : null;
  if (!itemsMap) return 0;
  const rec = itemsMap[itemHistoryKey(item)];
  if (!rec || !Number.isFinite(rec.max) || rec.max <= 0) return 0;
  const perKg = calcPricePerKg(item);
  if (!Number.isFinite(perKg) || perKg >= rec.max) return 0;
  const pct = Math.round(((rec.max - perKg) / rec.max) * 100);
  return pct >= 2 ? pct : 0;
}

function updateBrandTrigger() {
  if (!els.brandLabel) return;
  els.brandLabel.textContent = state.selectedBrand || t("allBrands");
}

function setBrandSelection(value) {
  state.selectedBrand = value;
  if (els.brandSelect) els.brandSelect.value = value;
  if (els.brandMenu) els.brandMenu.hidden = true;
  if (els.brandBtn) els.brandBtn.setAttribute("aria-expanded", "false");
  if (els.brandSearch) els.brandSearch.value = "";
  populateBrandSelect();
  renderTable();
}

function populateBrandSelect() {
  if (!els.brandSelect && !els.brandList) return;
  const counts = {};
  const baseItems = getBaseItems();
  baseItems.forEach((item) => {
    const b = getCanonicalBrand(item);
    if (b) counts[b] = (counts[b] || 0) + 1;
  });
  const brands = Object.keys(counts)
    .filter((b) => counts[b] >= 3 || b === state.selectedBrand)
    .sort((a, b) => a.localeCompare(b, "tr"));

  if (els.brandSelect) {
    els.brandSelect.textContent = "";
    const allOpt = document.createElement("option");
    allOpt.value = "";
    allOpt.textContent = t("allBrands");
    els.brandSelect.appendChild(allOpt);

    brands.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = `${b} (${counts[b]})`;
      els.brandSelect.appendChild(opt);
    });
    els.brandSelect.value = state.selectedBrand || "";
  }

  if (els.brandList) {
    els.brandList.textContent = "";
    const filterQ = (els.brandSearch ? els.brandSearch.value : "").trim().toLocaleLowerCase("tr-TR");
    const addRow = (value, label, count) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seller-option";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String((state.selectedBrand || "") === value));
      btn.dataset.value = value;
      const left = document.createElement("span");
      left.className = "seller-option-left";
      const name = document.createElement("span");
      name.textContent = label;
      left.appendChild(name);
      btn.appendChild(left);
      if (count !== null) {
        const cnt = document.createElement("span");
        cnt.className = "seller-option-count";
        cnt.textContent = String(count);
        btn.appendChild(cnt);
      }
      btn.addEventListener("click", () => setBrandSelection(value));
      els.brandList.appendChild(btn);
    };

    if (!filterQ) {
      addRow("", t("allBrands"), baseItems.length);
    }
    const visibleBrands = brands.filter((b) => !filterQ || b.toLocaleLowerCase("tr-TR").includes(filterQ));
    if (visibleBrands.length === 0) {
      const empty = document.createElement("div");
      empty.className = "seller-empty";
      empty.textContent = t("brandNoMatch");
      els.brandList.appendChild(empty);
    } else {
      visibleBrands.forEach((b) => addRow(b, b, counts[b]));
    }
  }
  updateBrandTrigger();
}

const COLOR_CANON_RULES = [
  [/\bsiyah\b|\bblack\b|\bantrasit\b|\bcharcoal\b/i, "Siyah"],
  [/\bbeyaz\b|\bwhite\b|\bfildi[şs]i\b|\bivory\b|\bkemik\b/i, "Beyaz"],
  [/\bk[ıi]rm[ıi]z[ıi]\b|\bred\b|\bcrimson\b/i, "Kırmızı"],
  [/\blacivert\b|\bnavy\b/i, "Lacivert"],
  [/\bturkuaz\b|\bturquoise\b|\bcyan\b|\baqua\b|\bteal\b/i, "Turkuaz"],
  [/\bmavi\b|\bblue\b/i, "Mavi"],
  [/\bmint\b|\bnane\b/i, "Mint"],
  [/\bye[şs]il\b|\bgreen\b|\bzeytin\b|\bolive\b|\bhaki\b|\bkhaki\b|\bemerald\b/i, "Yeşil"],
  [/\bsar[ıi]\b|\byellow\b|\blimon\b|\blemon\b/i, "Sarı"],
  [/\bturuncu\b|\borange\b|\b[şs]eftali\b|\bpeach\b|\bmercan\b|\bcoral\b|\bsomon\b/i, "Turuncu"],
  [/\blila\b|\blilac\b|\blavanta\b|\blavender\b/i, "Lila"],
  [/\bmor\b|\bpurple\b|\bviolet\b|\bmagenta\b|\beflatun\b/i, "Mor"],
  [/\bpembe\b|\bpink\b|\bfu[şs]ya\b|\bfuchsia\b|\brose\b/i, "Pembe"],
  [/\bbordo\b|\bburgundy\b|\bvi[şs]ne\b|\bmaroon\b/i, "Bordo"],
  [/\bg[üu]m[üu][şs]\b|\bsilver\b/i, "Gümüş"],
  [/\bgri\b|\bgr[ae]y\b|\bash\b|\bslate\b/i, "Gri"],
  [/\bkahverengi\b|\bkahve\b|\bbrown\b|\b[çc]ikolata\b|\bterracotta\b|\bkiremit\b/i, "Kahverengi"],
  [/\balt[ıi]n\b|\bgold\b/i, "Altın"],
  [/\bbak[ıi]r\b|\bcopper\b/i, "Bakır"],
  [/\bbronz\b|\bbronze\b/i, "Bronz"],
  [/\bbej\b|\bbeige\b|\bkum\b|\bsand\b|\bkraft\b/i, "Bej"],
  [/\bkrem\b|\bcream\b|\bskin\b/i, "Krem"],
  [/\b[şs]effaf\b|\btransparan\b|\btransparent\b|\bclear\b|\btranslucent\b|\bcrystal\b/i, "Şeffaf"],
  [/\bnat[üu]rel\b|\bnatural\b/i, "Natürel"],
  [/\bg[öo]kku[şs]a[ğg][ıi]\b|\brainbow\b|\bmulticolor\b/i, "Gökkuşağı"],
  [/\bmermer\b|\bmarble\b/i, "Mermer"],
];

let singletonColorSet = new Set();

function getItemColors(item) {
  if (Array.isArray(item.colors) && item.colors.length > 0) return item.colors;
  const txt = `${item.name || ""} ${item.color || ""}`;
  const found = [];
  for (const [re, label] of COLOR_CANON_RULES) {
    if (re.test(txt) && !found.includes(label)) found.push(label);
  }
  return found;
}

const COLOR_SWATCH = {
  Siyah: "#15171c",
  Beyaz: "#ffffff",
  Kırmızı: "#e53935",
  Lacivert: "#1a2a6c",
  Turkuaz: "#1cc5c5",
  Mavi: "#1e88e5",
  Mint: "#8be3b5",
  Yeşil: "#43a047",
  Sarı: "#fdd835",
  Turuncu: "#fb8c00",
  Lila: "#c9a8ee",
  Mor: "#8e24aa",
  Pembe: "#ec407a",
  Bordo: "#7b1b2e",
  Gümüş: "linear-gradient(135deg, #f2f2f2, #9a9a9a 55%, #e6e6e6)",
  Gri: "#9e9e9e",
  Kahverengi: "#6d4c41",
  Altın: "linear-gradient(135deg, #f6e27a, #c79a1b 55%, #f1d36b)",
  Bakır: "linear-gradient(135deg, #e8a073, #b4591f 60%, #e39a66)",
  Bronz: "linear-gradient(135deg, #d9a55f, #8c5a1e 60%, #cf9a52)",
  Bej: "#e6d3ae",
  Krem: "#fff1cf",
  Şeffaf: "repeating-conic-gradient(#c9ced6 0% 25%, #ffffff 0% 50%) 50% / 8px 8px",
  Natürel: "#e9dfc6",
  Gökkuşağı: "conic-gradient(#e53935, #fb8c00, #fdd835, #43a047, #1e88e5, #8e24aa, #e53935)",
  Mermer: "linear-gradient(135deg, #ffffff 0%, #b9bec7 35%, #f4f4f4 60%, #8d939e 100%)",
  __OTHER__: "conic-gradient(#7e57c2, #26a69a, #ffa726, #ec407a, #7e57c2)",
  __ALL__: "conic-gradient(#e53935, #fdd835, #43a047, #1e88e5, #8e24aa, #e53935)",
};

function makeColorSwatch(key) {
  const sw = document.createElement("span");
  sw.className = "color-swatch";
  sw.setAttribute("aria-hidden", "true");
  sw.style.background = COLOR_SWATCH[key] || "#9e9e9e";
  return sw;
}

function updateColorTrigger() {
  if (!els.colorLabel) return;
  const v = state.selectedColor || "";
  const key = v === "" ? "__ALL__" : v;
  const text = v === "" ? t("allColors") : v === "__OTHER__" ? (state.lang === "en" ? "Other" : "Diğer") : v;
  els.colorLabel.textContent = "";
  els.colorLabel.appendChild(makeColorSwatch(key));
  const span = document.createElement("span");
  span.textContent = text;
  els.colorLabel.appendChild(span);
}

function setColorSelection(value) {
  state.selectedColor = value;
  if (els.colorSelect) els.colorSelect.value = value;
  if (els.colorMenu) els.colorMenu.hidden = true;
  if (els.colorBtn) els.colorBtn.setAttribute("aria-expanded", "false");
  if (els.colorSearch) els.colorSearch.value = "";
  populateColorSelect();
  renderTable();
}

function populateColorMenuSelection() {
  if (!els.colorList) return;
  els.colorList.querySelectorAll(".seller-option").forEach((b) => {
    b.setAttribute("aria-selected", String(b.dataset.value === (state.selectedColor || "")));
  });
}

function buildColorMenu(mainColors, counts, otherCount) {
  if (!els.colorList) return;
  els.colorList.textContent = "";
  const filterQ = (els.colorSearch ? els.colorSearch.value : "").trim().toLocaleLowerCase("tr-TR");
  const addRow = (value, key, label, count) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seller-option";
    btn.setAttribute("role", "option");
    btn.dataset.value = value;
    const left = document.createElement("span");
    left.className = "seller-option-left";
    left.appendChild(makeColorSwatch(key));
    const name = document.createElement("span");
    name.textContent = label;
    left.appendChild(name);
    btn.appendChild(left);
    if (count !== null) {
      const cnt = document.createElement("span");
      cnt.className = "seller-option-count";
      cnt.textContent = String(count);
      btn.appendChild(cnt);
    }
    btn.addEventListener("click", () => setColorSelection(value));
    els.colorList.appendChild(btn);
  };
  let shown = 0;
  if (!filterQ) {
    addRow("", "__ALL__", t("allColors"), null);
    shown += 1;
  }
  mainColors.forEach((c) => {
    if (!filterQ || c.toLocaleLowerCase("tr-TR").includes(filterQ)) {
      addRow(c, c, c, counts[c]);
      shown += 1;
    }
  });
  const otherLabel = state.lang === "en" ? "Other" : "Diğer";
  if (otherCount > 0 && (!filterQ || otherLabel.toLocaleLowerCase("tr-TR").includes(filterQ))) {
    addRow("__OTHER__", "__OTHER__", otherLabel, otherCount);
    shown += 1;
  }
  if (shown === 0) {
    const empty = document.createElement("div");
    empty.className = "seller-empty";
    empty.textContent = t("colorNoMatch");
    els.colorList.appendChild(empty);
  }
  populateColorMenuSelection();
  updateColorTrigger();
}

function populateColorSelect() {
  if (!els.colorSelect) return;
  const counts = {};
  getBaseItems().forEach((item) => {
    getItemColors(item).forEach((c) => {
      counts[c] = (counts[c] || 0) + 1;
    });
  });

  // 2+ items -> own color category; 1 item -> grouped into "Diğer"
  const mainColors = [];
  singletonColorSet = new Set();
  let otherCount = 0;
  Object.keys(counts).forEach((c) => {
    if (counts[c] >= 2) {
      mainColors.push(c);
    } else {
      singletonColorSet.add(c);
      otherCount += counts[c];
    }
  });
  mainColors.sort((a, b) => a.localeCompare(b, "tr"));

  els.colorSelect.textContent = "";
  const allOpt = document.createElement("option");
  allOpt.value = "";
  allOpt.textContent = t("allColors");
  els.colorSelect.appendChild(allOpt);

  mainColors.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = `${c} (${counts[c]})`;
    els.colorSelect.appendChild(opt);
  });

  if (otherCount > 0) {
    const oOpt = document.createElement("option");
    oOpt.value = "__OTHER__";
    oOpt.textContent = `${state.lang === "en" ? "Other" : "Diğer"} (${otherCount})`;
    els.colorSelect.appendChild(oOpt);
  }
  els.colorSelect.value = state.selectedColor || "";
  buildColorMenu(mainColors, counts, otherCount);
}

