function bindEvents() {
  if (els.kpiUpdated) {
    const updCard = els.kpiUpdated.closest(".kpi-card");
    if (updCard) {
      updCard.addEventListener("click", () => {
        state.showUpdatedTime = !state.showUpdatedTime;
        els.kpiUpdated.textContent = formatDate(state.updatedAt, state.showUpdatedTime);
      });
    }
  }

  [
    [els.kpiPlaBtn, "PLA"],
    [els.kpiPetgBtn, "PETG"],
    [els.kpiAbsBtn, "ABS"],
    [els.kpiAsaBtn, "ASA"],
    [els.kpiTpuBtn, "TPU"],
  ].forEach(([btn, mat]) => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      state.selectedMaterial = state.selectedMaterial === mat ? "" : mat;
      renderMaterialPills();
      renderTable();
      const tbl = document.getElementById("price-table");
      if (tbl) tbl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const toolsDdBtn = document.getElementById("tools-dd-btn");
  const toolsDdMenu = document.getElementById("tools-dd-menu");
  if (toolsDdBtn && toolsDdMenu) {
    toolsDdBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = toolsDdMenu.hidden;
      toolsDdMenu.hidden = !opening;
      toolsDdBtn.setAttribute("aria-expanded", String(opening));
    });
    document.addEventListener("click", (e) => {
      if (!toolsDdMenu.hidden && !toolsDdMenu.contains(e.target) && e.target !== toolsDdBtn) {
        toolsDdMenu.hidden = true;
        toolsDdBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !toolsDdMenu.hidden) {
        toolsDdMenu.hidden = true;
        toolsDdBtn.setAttribute("aria-expanded", "false");
      }
    });
    if (els.calcBtn) {
      els.calcBtn.addEventListener("click", () => {
        toolsDdMenu.hidden = true;
        toolsDdBtn.setAttribute("aria-expanded", "false");
      });
    }
  }

  const langDdBtn = document.getElementById("lang-dd-btn");
  const langDdMenu = document.getElementById("lang-dd-menu");
  if (langDdBtn && langDdMenu) {
    langDdBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = langDdMenu.hidden;
      langDdMenu.hidden = !opening;
      langDdBtn.setAttribute("aria-expanded", String(opening));
    });
    document.addEventListener("click", (e) => {
      if (!langDdMenu.hidden && !langDdMenu.contains(e.target) && e.target !== langDdBtn) {
        langDdMenu.hidden = true;
        langDdBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  els.langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
      if (langDdMenu && langDdBtn) {
        langDdMenu.hidden = true;
        langDdBtn.setAttribute("aria-expanded", "false");
      }
    });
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
      if (opening && els.sellerSearch) {
        els.sellerSearch.value = "";
        populateSellerSelect();
        requestAnimationFrame(() => els.sellerSearch.focus());
      }
    });

    if (els.sellerSearch) {
      els.sellerSearch.addEventListener("input", populateSellerSelect);
      els.sellerSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const firstOpt = (els.sellerOptionsList || els.sellerMenu).querySelector(".seller-option");
          if (firstOpt) firstOpt.click();
        }
      });
    }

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

  if (els.brandSelect) {
    els.brandSelect.addEventListener("change", () => {
      state.selectedBrand = els.brandSelect.value;
      updateBrandTrigger();
      renderTable();
    });
  }

  if (els.brandBtn && els.brandMenu) {
    els.brandBtn.addEventListener("click", () => {
      const willOpen = els.brandMenu.hidden;
      els.brandMenu.hidden = !willOpen;
      els.brandBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && els.brandSearch) {
        els.brandSearch.value = "";
        populateBrandSelect();
        requestAnimationFrame(() => els.brandSearch.focus());
      }
    });
    if (els.brandSearch) {
      els.brandSearch.addEventListener("input", populateBrandSelect);
      els.brandSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const firstOpt = (els.brandList || els.brandMenu).querySelector(".seller-option");
          if (firstOpt) firstOpt.click();
        }
      });
    }
    document.addEventListener("click", (e) => {
      if (!els.brandMenu.hidden && els.brandWrap && !els.brandWrap.contains(e.target)) {
        els.brandMenu.hidden = true;
        els.brandBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.brandMenu.hidden) {
        els.brandMenu.hidden = true;
        els.brandBtn.setAttribute("aria-expanded", "false");
        els.brandBtn.focus();
      }
    });
  }

  if (els.colorBtn && els.colorMenu) {
    els.colorBtn.addEventListener("click", () => {
      const willOpen = els.colorMenu.hidden;
      els.colorMenu.hidden = !willOpen;
      els.colorBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && els.colorSearch) {
        els.colorSearch.value = "";
        populateColorSelect();
        requestAnimationFrame(() => els.colorSearch.focus());
      }
    });
    if (els.colorSearch) {
      els.colorSearch.addEventListener("input", populateColorSelect);
      els.colorSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const firstOpt = (els.colorList || els.colorMenu).querySelector(".seller-option");
          if (firstOpt) firstOpt.click();
        }
      });
    }
    document.addEventListener("click", (e) => {
      if (!els.colorMenu.hidden && els.colorWrap && !els.colorWrap.contains(e.target)) {
        els.colorMenu.hidden = true;
        els.colorBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.colorMenu.hidden) {
        els.colorMenu.hidden = true;
        els.colorBtn.setAttribute("aria-expanded", "false");
        els.colorBtn.focus();
      }
    });
  }

  if (els.testedOnly) {
    els.testedOnly.addEventListener("change", renderTable);
  }
  if (els.reviewModal) {
    const closeRev = () => { els.reviewModal.hidden = true; };
    if (els.reviewClose) els.reviewClose.addEventListener("click", closeRev);
    els.reviewModal.addEventListener("click", (e) => { if (e.target === els.reviewModal) closeRev(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !els.reviewModal.hidden) closeRev(); });
  }

  if (els.dropsOnly) {
    els.dropsOnly.addEventListener("change", renderTable);
  }
  if (els.lowShipOnly) {
    els.lowShipOnly.addEventListener("change", renderTable);
  }

  els.includeTransition.addEventListener("change", () => {
    if (els.includeTransition.checked && els.transitionOnly) els.transitionOnly.checked = false;
    populateBrandSelect();
    populateColorSelect();
    renderMaterialPills();
    renderKpis();
    renderTable();
  });

  if (els.transitionOnly) {
    els.transitionOnly.addEventListener("change", () => {
      if (els.transitionOnly.checked && els.includeTransition) els.includeTransition.checked = false;
      populateBrandSelect();
      populateColorSelect();
      renderMaterialPills();
      renderKpis();
      renderTable();
    });
  }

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
    state.selectedBrand = "";
    state.selectedColor = "";
    state.sortKey = "price_per_kg";
    state.sortDir = "asc";
    els.search.value = "";
    if (els.sellerSearch) els.sellerSearch.value = "";
    if (els.brandSearch) els.brandSearch.value = "";
    if (els.colorSearch) els.colorSearch.value = "";
    els.sort.value = "price_per_kg_asc";
    els.inStockOnly.checked = true;
    if (els.testedOnly) els.testedOnly.checked = false;
    if (els.dropsOnly) els.dropsOnly.checked = false;
    if (els.lowShipOnly) els.lowShipOnly.checked = false;
    els.includeTransition.checked = false;
    if (els.transitionOnly) els.transitionOnly.checked = false;
    populateSellerSelect();
    populateBrandSelect();
    populateColorSelect();
    renderMaterialPills();
    renderKpis();
    renderTable();
  });

  // 3D Print Cost Calculator Modal
  if (els.calcBtn && els.calcModal) {
    const computeCalc = () => {
      const kgPrice = Math.max(0, Number(els.calcKgPrice?.value) || 0);
      const grams = Math.max(0, Number(els.calcGrams?.value) || 0);
      const hours = Math.max(0, Number(els.calcHours?.value) || 0);
      const watts = Math.max(0, Number(els.calcWatts?.value) || 0);
      const kwh = Math.max(0, Number(els.calcKwh?.value) || 0);
      const waste = Math.max(0, Number(els.calcWaste?.value) || 0);
      const margin = Math.max(0, Number(els.calcMargin?.value) || 0);

      const filCost = (grams / 1000) * kgPrice * (1 + waste / 100);
      const elecCost = (watts / 1000) * hours * kwh;
      const totalCost = filCost + elecCost;
      const salePrice = totalCost * (1 + margin / 100);

      if (els.calcOutFil) els.calcOutFil.textContent = formatTRY(filCost);
      if (els.calcOutElec) els.calcOutElec.textContent = formatTRY(elecCost);
      if (els.calcOutTotal) els.calcOutTotal.textContent = formatTRY(totalCost);
      if (els.calcOutSale) els.calcOutSale.textContent = formatTRY(salePrice);
    };

    const closeCalc = () => {
      els.calcModal.hidden = true;
    };

    els.calcBtn.addEventListener("click", () => {
      // Auto-fill live cheapest PLA on first open if still default
      const plaItems = getBaseItems().filter((i) => i.in_stock && i.material === "PLA");
      if (plaItems.length > 0 && els.calcKgPrice && Number(els.calcKgPrice.value) === 450) {
        const minPla = Math.min(...plaItems.map((i) => calcPricePerKg(i)));
        if (Number.isFinite(minPla) && minPla > 0) els.calcKgPrice.value = String(Math.round(minPla));
      }
      computeCalc();
      els.calcModal.hidden = false;
      if (els.calcGrams) els.calcGrams.focus();
    });

    if (els.calcClose) els.calcClose.addEventListener("click", closeCalc);
    els.calcModal.addEventListener("click", (e) => {
      if (e.target === els.calcModal) closeCalc();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.calcModal.hidden) closeCalc();
    });

    [els.calcKgPrice, els.calcGrams, els.calcHours, els.calcWatts, els.calcKwh, els.calcWaste, els.calcMargin].forEach((inp) => {
      if (inp) inp.addEventListener("input", computeCalc);
    });

    if (els.calcPrinter && els.calcWatts) {
      els.calcPrinter.addEventListener("change", () => {
        const w = els.calcPrinter.value;
        if (w) {
          els.calcWatts.value = w;
          computeCalc();
        }
      });
      els.calcWatts.addEventListener("input", () => {
        if (els.calcPrinter.value && els.calcPrinter.value !== String(els.calcWatts.value).trim()) {
          els.calcPrinter.value = "";
        }
      });
    }

    if (els.calcPresets) {
      els.calcPresets.querySelectorAll("[data-calc-mat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mat = btn.getAttribute("data-calc-mat");
          const pool = getBaseItems().filter((i) => i.in_stock && i.material === mat);
          if (pool.length > 0 && els.calcKgPrice) {
            const cheapest = Math.min(...pool.map((i) => calcPricePerKg(i)));
            if (Number.isFinite(cheapest) && cheapest > 0) {
              els.calcKgPrice.value = String(Math.round(cheapest));
              computeCalc();
            }
          }
        });
      });
    }
  }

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
    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        els.scrollTopBtn.hidden = window.scrollY < 420;
        hideItemHistoryPopover();
        hideMaterialPopover();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    els.scrollTopBtn.addEventListener("click", () => {
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  document.addEventListener("click", () => {
    hideItemHistoryPopover();
    hideMaterialPopover();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideItemHistoryPopover();
      hideMaterialPopover();
    }
  });

  if (els.historyToggle && els.historyBody) {
    els.historyToggle.addEventListener("click", () => {
      const opening = els.historyBody.hidden;
      els.historyBody.hidden = !opening;
      els.historyToggle.setAttribute("aria-expanded", String(opening));
      if (opening) renderHistoryPanel();
    });
  }

  if (els.historyShowMax) {
    els.historyShowMax.addEventListener("change", () => {
      state.historyShowMax = els.historyShowMax.checked;
      renderHistoryPanel();
    });
  }

  if (els.loadMoreBtn) {
    els.loadMoreBtn.addEventListener("click", () => appendNextRows(100));
  }
  if (els.loadMoreWrap && typeof IntersectionObserver === "function") {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && state.renderedCount < state.filteredRows.length) {
          appendNextRows(100);
        }
      },
      { rootMargin: "350px 0px" }
    );
    io.observe(els.loadMoreWrap);
  }
}

function formatShortDay(ymd) {
  const parts = String(ymd || "").split("-");
  if (parts.length !== 3) return ymd;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  const locale = state.lang === "en" ? "en-GB" : "tr-TR";
  return new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short" }).format(d);
}

function renderHistoryPanel() {
  if (!els.historyChartBox || !els.historyDaysBadge) return;
  const doc = state.historyData;
  const days = doc && Array.isArray(doc.days) ? doc.days : [];
  els.historyDaysBadge.textContent = t("historyDays", { n: days.length });

  if (!days.length) {
    els.historyChartBox.textContent = "";
    if (els.historyNote) els.historyNote.textContent = t("historyEmpty");
    return;
  }

  const mats = Array.isArray(doc.materials) && doc.materials.length ? doc.materials : ["ALL", "PLA", "PLA+", "PETG", "ABS", "ASA", "TPU"];
  if (els.historyMatPills) {
    els.historyMatPills.textContent = "";
    mats.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn";
      btn.setAttribute("aria-pressed", String(state.historyMat === m));
      btn.textContent = m === "ALL" ? t("allMaterials") : m;
      btn.addEventListener("click", () => {
        state.historyMat = m;
        renderHistoryPanel();
      });
      els.historyMatPills.appendChild(btn);
    });
  }

  const series = days
    .map((d) => ({ date: d.date, stat: d.stats ? d.stats[state.historyMat] : null }))
    .filter((entry) => entry.stat && Number.isFinite(entry.stat.min));

  if (!series.length) {
    els.historyChartBox.textContent = "";
    if (els.historyNote) els.historyNote.textContent = t("historyEmpty");
    return;
  }

  const bestMin = series.reduce((a, b) => (b.stat.min < a.stat.min ? b : a));
  const bestMax = series.reduce((a, b) => (b.stat.max > a.stat.max ? b : a));
  const latest = series[series.length - 1];

  if (els.histMinVal) els.histMinVal.textContent = formatTRY(bestMin.stat.min);
  if (els.histMinMeta) {
    els.histMinMeta.textContent = `${formatShortDay(bestMin.date)} • ${bestMin.stat.cheapest_seller || ""}`;
  }
  if (els.histAvgVal) els.histAvgVal.textContent = formatTRY(latest.stat.avg);
  if (els.histAvgMeta) {
    els.histAvgMeta.textContent = `${formatShortDay(latest.date)} • ${latest.stat.count} ${state.lang === "en" ? "listings" : "ürün"}`;
  }
  if (els.histMaxVal) els.histMaxVal.textContent = formatTRY(bestMax.stat.max);
  if (els.histMaxMeta) {
    els.histMaxMeta.textContent = `${formatShortDay(bestMax.date)} • ${bestMax.stat.priciest_seller || ""}`;
  }

  // Build responsive pure-SVG chart (XSS-safe createElementNS)
  const SVG_NS = "http://www.w3.org/2000/svg";
  const W = 760;
  const H = 210;
  const pad = { top: 20, right: 24, bottom: 32, left: 62 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const allVals = [];
  series.forEach((p) => {
    allVals.push(p.stat.min, p.stat.avg);
    if (state.historyShowMax) allVals.push(p.stat.max);
  });
  const rawMin = Math.min(...allVals);
  const rawMax = Math.max(...allVals);
  const yMin = Math.max(0, Math.floor((rawMin * 0.85) / 50) * 50);
  const yMax = Math.ceil(((rawMax === rawMin ? rawMax + 200 : rawMax * 1.12)) / 50) * 50;
  const ySpan = Math.max(1, yMax - yMin);

  const xFor = (i) => (series.length === 1 ? pad.left + plotW / 2 : pad.left + (i / (series.length - 1)) * plotW);
  const yFor = (val) => pad.top + plotH - ((val - yMin) / ySpan) * plotH;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", t("historyTitle"));

  // Horizontal grid lines + Y axis labels
  for (let g = 0; g <= 4; g += 1) {
    const val = yMin + (ySpan * g) / 4;
    const y = yFor(val);
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", String(pad.left));
    line.setAttribute("x2", String(W - pad.right));
    line.setAttribute("y1", y.toFixed(1));
    line.setAttribute("y2", y.toFixed(1));
    line.setAttribute("stroke", "var(--border)");
    line.setAttribute("stroke-dasharray", g === 0 ? "" : "3 4");
    svg.appendChild(line);

    const lbl = document.createElementNS(SVG_NS, "text");
    lbl.setAttribute("x", String(pad.left - 8));
    lbl.setAttribute("y", (y + 4).toFixed(1));
    lbl.setAttribute("text-anchor", "end");
    lbl.setAttribute("fill", "var(--muted)");
    lbl.setAttribute("font-size", "11");
    lbl.textContent = `${Math.round(val)} ₺`;
    svg.appendChild(lbl);
  }

  const addLine = (key, strokeVar) => {
    if (series.length < 2) return;
    const pts = series.map((p, i) => `${xFor(i).toFixed(1)},${yFor(p.stat[key]).toFixed(1)}`).join(" ");
    const poly = document.createElementNS(SVG_NS, "polyline");
    poly.setAttribute("fill", "none");
    poly.setAttribute("stroke", strokeVar);
    poly.setAttribute("stroke-width", "2.6");
    poly.setAttribute("stroke-linejoin", "round");
    poly.setAttribute("stroke-linecap", "round");
    poly.setAttribute("points", pts);
    svg.appendChild(poly);
  };

  if (state.historyShowMax) addLine("max", "var(--danger)");
  addLine("avg", "var(--accent)");
  addLine("min", "var(--ok)");

  const showTip = (p) => {
    if (!els.historyTooltip) return;
    els.historyTooltip.textContent = "";
    const dLine = document.createElement("div");
    dLine.style.fontWeight = "700";
    dLine.textContent = `${formatShortDay(p.date)} (${p.date})`;
    const mLine = document.createElement("div");
    mLine.textContent = `${t("historyTooltipMin")}: ${formatTRY(p.stat.min)} (${p.stat.cheapest_seller || "—"})`;
    const aLine = document.createElement("div");
    aLine.textContent = `${t("historyTooltipAvg")}: ${formatTRY(p.stat.avg)}`;
    const xLine = document.createElement("div");
    xLine.textContent = `${t("historyTooltipMax")}: ${formatTRY(p.stat.max)}`;
    els.historyTooltip.append(dLine, mLine, aLine, xLine);
    els.historyTooltip.hidden = false;
  };

  const labelStep = Math.max(1, Math.ceil(series.length / 7));
  series.forEach((p, i) => {
    const cx = xFor(i);
    const drawDot = (val, fillVar) => {
      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", cx.toFixed(1));
      c.setAttribute("cy", yFor(val).toFixed(1));
      c.setAttribute("r", series.length === 1 ? "6" : "4.2");
      c.setAttribute("fill", fillVar);
      c.setAttribute("stroke", "var(--surface)");
      c.setAttribute("stroke-width", "1.6");
      c.style.cursor = "pointer";
      c.addEventListener("mouseenter", () => showTip(p));
      c.addEventListener("click", () => showTip(p));
      svg.appendChild(c);
    };

    if (state.historyShowMax) drawDot(p.stat.max, "var(--danger)");
    drawDot(p.stat.avg, "var(--accent)");
    drawDot(p.stat.min, "var(--ok)");

    if (i % labelStep === 0 || i === series.length - 1) {
      const xLbl = document.createElementNS(SVG_NS, "text");
      xLbl.setAttribute("x", cx.toFixed(1));
      xLbl.setAttribute("y", String(H - 8));
      xLbl.setAttribute("text-anchor", "middle");
      xLbl.setAttribute("fill", "var(--muted)");
      xLbl.setAttribute("font-size", "11");
      xLbl.textContent = formatShortDay(p.date);
      svg.appendChild(xLbl);
    }
  });

  svg.addEventListener("mouseleave", () => {
    if (els.historyTooltip) els.historyTooltip.hidden = true;
  });

  els.historyChartBox.textContent = "";
  els.historyChartBox.appendChild(svg);
  if (els.historyNote) {
    els.historyNote.textContent = series.length === 1 ? t("historySingleDayNote") : t("historyMultiDayNote");
  }
}

let sipHideTimer = null;
