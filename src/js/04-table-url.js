function renderTable() {
  const query = els.search.value.trim().toLowerCase();
  const material = state.selectedMaterial;
  const sellerId = state.selectedSeller;
  const brandSel = state.selectedBrand;
  const colorSel = state.selectedColor;
  const onlyInStock = els.inStockOnly.checked;
  const onlyDrops = Boolean(els.dropsOnly && els.dropsOnly.checked);
  const onlyLowShip = Boolean(els.lowShipOnly && els.lowShipOnly.checked);

  const baseItems = getBaseItems();
  const filtered = baseItems.filter((item) => {
    if (material && item.material !== material) return false;
    if (sellerId && item.seller_id !== sellerId) return false;
    if (brandSel && getCanonicalBrand(item) !== brandSel) return false;
    if (onlyLowShip) {
      const sObj = state.sellersById[item.seller_id];
      const fmin = sObj?.free_shipping_min_try != null && sObj.free_shipping_min_try !== "" ? Number(sObj.free_shipping_min_try) : NaN;
      if (!Number.isFinite(fmin) || fmin < 0 || fmin > 1500) return false;
    }
    if (colorSel) {
      const cols = getItemColors(item);
      if (colorSel === "__OTHER__") {
        if (!cols.some((c) => singletonColorSet.has(c))) return false;
      } else if (!cols.includes(colorSel)) {
        return false;
      }
    }
    if (onlyInStock && !item.in_stock) return false;
    if (els.testedOnly && els.testedOnly.checked && !getItemReview(item)) return false;
    if (onlyDrops && getItemDropPct(item) < 2) return false;
    if (query) {
      const sellerName = state.sellersById[item.seller_id]?.name || "";
      const hay = `${item.brand || ""} ${item.name || ""} ${cleanDisplayName(item.name)} ${item.color || ""} ${item.material || ""} ${sellerName}`.toLocaleLowerCase("tr");
      const tokens = query.toLocaleLowerCase("tr").split(/\s+/).filter(Boolean);
      if (!tokens.every((tok) => hay.includes(tok))) return false;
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
  state.filteredRows = filtered;
  state.renderedCount = 0;

  if (filtered.length === 0) {
    if (els.loadMoreWrap) els.loadMoreWrap.hidden = true;
    els.tbody.appendChild(createEmptyRow(t("emptyResults")));
    syncUrlParams();
    return;
  }

  // Best TL/kg among visible in-stock rows
  const inStockVisible = filtered.filter((i) => i.in_stock);
  state.bestVisibleKg =
    inStockVisible.length > 0
      ? Math.min(...inStockVisible.map((i) => calcPricePerKg(i)))
      : Number.POSITIVE_INFINITY;

  appendNextRows(80);
  syncUrlParams();
}

function appendNextRows(chunkSize) {
  const total = state.filteredRows.length;
  if (state.renderedCount >= total) {
    if (els.loadMoreWrap) els.loadMoreWrap.hidden = true;
    return;
  }

  const end = Math.min(total, state.renderedCount + chunkSize);
  const slice = state.filteredRows.slice(state.renderedCount, end);
  const bestKg = state.bestVisibleKg;
  const fragment = document.createDocumentFragment();

  slice.forEach((item) => {
    const tr = document.createElement("tr");
    const sellerObj = state.sellersById[item.seller_id];
    const sellerFullName = sellerObj?.name || item.seller_id || "—";
    const sellerName = sellerObj?.short_name || sellerFullName;
    const perKg = calcPricePerKg(item);
    const isBest = item.in_stock && Math.abs(perKg - bestKg) < 0.01;

    // 1. Product cell (name + color/variant subtext)
    const tdProd = document.createElement("td");
    const titleSpan = document.createElement("span");
    titleSpan.className = "product-title";
    titleSpan.textContent = cleanDisplayName(item.name, item.seller_id);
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
    const sellerHomeUrl = appendUtm(sellerObj?.url || "");
    const sellerWrap = document.createElement(sellerHomeUrl !== "#" ? "a" : "span");
    sellerWrap.className = "seller-cell seller-link";
    if (sellerHomeUrl !== "#") {
      sellerWrap.href = sellerHomeUrl;
      sellerWrap.target = "_blank";
      sellerWrap.rel = "nofollow noopener noreferrer";
      sellerWrap.title = sellerFullName;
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
    if (sellerObj && (sellerObj.free_shipping_min_try != null || sellerObj.shipping_fee_try)) {
      const sIco = document.createElement("span");
      sIco.className = "seller-ship-ico";
      sIco.setAttribute("aria-hidden", "true");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("width", "13");
      svg.setAttribute("height", "13");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2.2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      const p1 = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      p1.setAttribute("x", "1"); p1.setAttribute("y", "3"); p1.setAttribute("width", "15"); p1.setAttribute("height", "13");
      const p2 = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
      p2.setAttribute("points", "16 8 20 8 23 11 23 16 16 16 16 8");
      const c1 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c1.setAttribute("cx", "5.5"); c1.setAttribute("cy", "18.5"); c1.setAttribute("r", "2.5");
      const c2 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c2.setAttribute("cx", "18.5"); c2.setAttribute("cy", "18.5"); c2.setAttribute("r", "2.5");
      svg.append(p1, p2, c1, c2);
      sIco.appendChild(svg);
      sellerWrap.appendChild(sIco);
    }
    if (sellerObj && (sellerObj.free_shipping_min_try != null || sellerObj.shipping_fee_try || sellerObj.city || sellerObj.whatsapp)) {
      sellerWrap.addEventListener("mouseenter", (e) => {
        e.stopPropagation();
        hideItemHistoryPopover();
        showSellerInfoPopover(sellerObj, item, sellerWrap);
      });
      sellerWrap.addEventListener("mouseleave", scheduleHideSellerInfoPopover);
    }
    tdSeller.appendChild(sellerWrap);
    tr.appendChild(tdSeller);

    // 3. Material
    const tdMat = document.createElement("td");
    tdMat.setAttribute("data-label", t("colMaterial"));
    const matTag = document.createElement("span");
    matTag.className = "material-tag";
    matTag.textContent = item.material || "—";
    if (item.material && getMaterialSpec(item.material)) {
      matTag.addEventListener("mouseenter", (e) => {
        e.stopPropagation();
        hideItemHistoryPopover();
        showMaterialPopover(item.material, matTag);
      });
      matTag.addEventListener("mouseleave", scheduleHideMaterialPopover);
    }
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
    const dropPct = getItemDropPct(item);
    if (dropPct >= 2) {
      const dBadge = document.createElement("span");
      dBadge.className = "drop-badge";
      dBadge.textContent = `▼ -%${dropPct}`;
      dBadge.title = state.lang === "en" ? `${dropPct}% below logged peak` : `Kayıtlı en yüksek fiyattan %${dropPct} ucuz`;
      tdKg.appendChild(dBadge);
    }
    tr.appendChild(tdKg);

    // 7. Test Rating (compact clickable score pill)
    const tdRating = document.createElement("td");
    tdRating.className = "num-col tabular";
    tdRating.setAttribute("data-label", t("colRating"));
    const rev = getItemReview(item);
    const ratingVal = getRatingValue(item);
    if (ratingVal !== null && rev) {
      const tBtn = document.createElement("button");
      tBtn.type = "button";
      const tone = ratingVal < 5 ? " test-badge-low" : ratingVal < 7.5 ? " test-badge-mid" : "";
      tBtn.className = `test-verified-badge${tone}`;
      const scoreText = Number.isInteger(ratingVal) ? `${ratingVal}.0` : ratingVal.toFixed(1);
      tBtn.textContent = `★ ${scoreText}`;
      tBtn.title = `${t("testBadgeLabel")} (${scoreText}/10) — ${rev.summary || ""}`;
      tBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openReviewModal(item, rev);
      });
      tdRating.appendChild(tBtn);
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

    // 8. Link + Compare toggle
    const tdLink = document.createElement("td");
    tdLink.className = "action-col";
    const actWrap = document.createElement("div");
    actWrap.className = "action-col-wrap";

    const cmpKey = getCompareKey(item);
    const isCmp = state.compareKeys.includes(cmpKey);
    const cmpBtn = document.createElement("button");
    cmpBtn.type = "button";
    cmpBtn.className = "cmp-toggle-btn";
    cmpBtn.setAttribute("data-cmp-key", cmpKey);
    cmpBtn.setAttribute("aria-pressed", String(isCmp));
    cmpBtn.textContent = isCmp ? "✓" : "+";
    cmpBtn.title = state.lang === "en" ? "Add to compare (max 3)" : "Kıyaslamaya ekle (en fazla 3)";
    cmpBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleCompareItem(item);
    });

    const alertBtn = document.createElement("button");
    alertBtn.type = "button";
    alertBtn.className = "cmp-toggle-btn";
    alertBtn.textContent = "🔔";
    alertBtn.title = state.lang === "en" ? "Set price drop alert" : "Fiyat düşünce e-posta ile haber ver";
    alertBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (window.FTAuth && typeof window.FTAuth.openAlertModal === "function") {
        const perKg = item.weight_g > 0 ? Math.round((item.price_try / item.weight_g) * 1000) : Math.round(item.price_try || 0);
        window.FTAuth.openAlertModal({
          itemType: "filament",
          itemId: cmpKey,
          itemName: cleanDisplayName(item.name),
          sellerName,
          currentPrice: perKg,
          unit: "TL/kg",
        });
      }
    });

    const link = document.createElement("a");
    link.className = "visit-btn";
    link.href = appendUtm(item.url);
    link.target = "_blank";
    link.rel = "nofollow noopener noreferrer";
    link.title = `${cleanDisplayName(item.name)} — ${sellerName}`;
    link.textContent = t("goToSeller");
    actWrap.append(cmpBtn, alertBtn, link);
    tdLink.appendChild(actWrap);
    tr.appendChild(tdLink);

    tr.addEventListener("mouseenter", () => showItemHistoryPopover(item, tdKg));
    tr.addEventListener("mouseleave", () => {
      if (ihpHideTimer) clearTimeout(ihpHideTimer);
      ihpHideTimer = setTimeout(hideItemHistoryPopover, 110);
    });
    tdKg.addEventListener("click", (e) => {
      e.stopPropagation();
      showItemHistoryPopover(item, tdKg);
    });

    fragment.appendChild(tr);
  });

  els.tbody.appendChild(fragment);
  state.renderedCount = end;

  if (els.loadMoreWrap && els.loadMoreBtn) {
    const remaining = total - state.renderedCount;
    els.loadMoreWrap.hidden = remaining <= 0;
    if (remaining > 0) {
      els.loadMoreBtn.textContent = t("loadMore", { shown: state.renderedCount, total });
    }
  }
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

    const brand = params.get("brand");
    if (brand) state.selectedBrand = brand;

    const color = params.get("color");
    if (color) state.selectedColor = color;

    if (params.get("tested") === "1" && els.testedOnly) {
      els.testedOnly.checked = true;
    }

    if (params.get("drops") === "1" && els.dropsOnly) {
      els.dropsOnly.checked = true;
    }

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
    if (params.get("tr") === "only" && els.transitionOnly) {
      els.transitionOnly.checked = true;
      els.includeTransition.checked = false;
    } else if (params.get("tr") === "1") {
      els.includeTransition.checked = true;
    }
  } catch (e) {}
}

function syncUrlParams() {
  if (!state.urlReady) return;
  try {
    const params = new URLSearchParams();
    if (state.lang === "en") params.set("lang", "en");
    const q = els.search.value.trim();
    if (q) params.set("q", q);
    if (state.selectedMaterial) params.set("mat", state.selectedMaterial);
    if (state.selectedSeller) params.set("seller", state.selectedSeller);
    if (state.selectedBrand) params.set("brand", state.selectedBrand);
    if (state.selectedColor) params.set("color", state.selectedColor);
    if (els.testedOnly && els.testedOnly.checked) params.set("tested", "1");
    if (els.dropsOnly && els.dropsOnly.checked) params.set("drops", "1");
    if (state.sortKey !== "price_per_kg") params.set("sort", state.sortKey);
    if (state.sortDir !== "asc") params.set("dir", state.sortDir);
    if (!els.inStockOnly.checked) params.set("stock", "0");
    if (els.transitionOnly && els.transitionOnly.checked) params.set("tr", "only");
    else if (els.includeTransition.checked) params.set("tr", "1");

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    if (nextUrl !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, "", nextUrl);
    }
  } catch (e) {}
}

function initPreferences() {
  const initialTheme = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(initialTheme, true);

  let savedLang = "tr";
  try {
    const urlLang = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
    if (urlLang === "en" || urlLang === "tr") {
      savedLang = urlLang;
    } else {
      const stored = localStorage.getItem("fh_lang");
      if (stored === "en" || stored === "tr") {
        savedLang = stored;
      } else {
        const navLang = (navigator.language || (navigator.languages && navigator.languages[0]) || "tr").toLowerCase();
        savedLang = navLang.startsWith("tr") ? "tr" : "en";
      }
    }
  } catch (e) {}
  state.lang = savedLang;
  window.FTPrefs = {
    applyTheme: (th) => applyTheme(th, true),
    applyLanguage: (lg) => applyLanguage(lg, true),
    getTheme: () => state.theme,
    getLang: () => state.lang,
  };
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
  const subject = `FilamentTest.tr — ${topicLabel}`;
  const bodyLines = [`Kategori: ${topicLabel}`];
  if (refVal) bodyLines.push(`Link / Ürün: ${refVal}`);
  if (noteVal) bodyLines.push(`Not: ${noteVal}`);
  bodyLines.push(`Sayfa: ${window.location.href}`);
  const bodyText = bodyLines.join("\n");

  if (els.mailtoLink) {
    els.mailtoLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  }
}

