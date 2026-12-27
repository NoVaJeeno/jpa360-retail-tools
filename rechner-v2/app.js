(function () {
  "use strict";

  const core = window.JPACalcCore;
  if (!core) return;

  const storeState = Object.assign({}, core.DEFAULT_STATE);
  let lastMetrics = core.computeMetrics(storeState);
  let lenisInstance = null;

  function setBound(key, value) {
    const nodes = document.querySelectorAll('[data-bind="' + key + '"]');
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].textContent = value;
    }
  }

  function syncInputsFromState() {
    const controls = document.querySelectorAll("[data-state]");
    for (let i = 0; i < controls.length; i++) {
      const el = controls[i];
      const key = el.getAttribute("data-state");
      if (key in storeState && document.activeElement !== el) {
        el.value = storeState[key];
      }
    }
  }

  function render(sourceKey, activeElement) {
    const m = core.computeMetrics(storeState);
    lastMetrics = m;

    setBound("monthlyRevenueEur", core.fmtEur(m.monthlyRevenue));
    setBound("grossMarginPctStr", core.fmtPct1(m.grossMarginPct) + " %");
    setBound("discountPctStr", core.fmtPct1(m.discountPct) + " %");
    setBound("singleItemPctStr", Math.round(m.singleItemReceiptPct) + " %");
    setBound("grossBeforeEur", core.fmtEur(m.grossProfitBeforeDiscount));
    setBound("discountLossEur", core.fmtEur(m.discountLoss));
    setBound("discountLossNegEur", core.fmtNegEur(m.discountLoss));
    setBound("dailyDiscountLossNegEur", core.fmtNegEur(m.dailyDiscountLoss) + " / Tag");
    setBound("grossAfterEur", core.fmtEur(m.grossProfitAfterDiscount));
    setBound("fixedCostsNegEur", core.fmtNegEur(m.fixedCosts));
    setBound("rentCostsEur", core.fmtEur(m.rentCosts));
    setBound("rentRatioStr", core.fmtPct1(m.rentRatioPct) + " %");
    setBound("ebitdaCurrentEur", core.fmtEur(m.ebitdaCurrent, true));
    setBound("ebitdaCurrentYearEur", core.fmtEur(m.ebitdaCurrent * 12, true));
    setBound("ebitdaNoDiscEur", core.fmtEur(m.ebitdaWithoutDiscount, true));
    setBound("onePctDiscEur", core.fmtEur(m.onePercentDiscountValue, true));
    setBound("targetUptStr", "+" + core.fmtNum2(m.targetUptUplift));
    setBound("uptRevEur", core.fmtEur(m.uptRevenueUplift, true));
    setBound("uptEbitdaEur", core.fmtEur(m.uptEbitdaContribution, true));
    setBound("uptFlow88Eur", core.fmtEur(m.uptFlow88Comparison, true));

    const navEb = document.getElementById("navEbitda");
    const navRent = document.getElementById("navRent");
    if (navEb) {
      navEb.textContent = core.fmtEur(m.ebitdaCurrent, true);
      navEb.style.color = m.ebitdaCurrent < 0 ? "var(--red)" : (m.ebitdaCurrent === 0 ? "var(--gold)" : "var(--green)");
    }
    if (navRent) {
      navRent.textContent = core.fmtPct1(m.rentRatioPct) + " %";
      navRent.style.color = m.rentRatioPct > 12 ? "var(--red)" : "var(--green)";
    }

    ["bonEbitdaIst", "s4EbitdaIst", "scEbitdaIst"].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove("c-green", "c-red", "c-gold", "r-pos", "r-neg", "r-amb");
      if (id === "bonEbitdaIst") {
        el.classList.add(m.ebitdaCurrent < 0 ? "r-neg" : (m.ebitdaCurrent === 0 ? "r-amb" : "r-pos"));
      } else {
        el.classList.add(m.ebitdaCurrent < 0 ? "c-red" : (m.ebitdaCurrent === 0 ? "c-gold" : "c-green"));
      }
    });

    const bonGross = document.getElementById("bonGrossAfter");
    if (bonGross) {
      bonGross.classList.toggle("r-neg", m.grossProfitAfterDiscount < 0);
    }
    const s4Gross = document.getElementById("s4GrossAfter");
    if (s4Gross) {
      s4Gross.classList.toggle("c-red", m.grossProfitAfterDiscount < 0);
    }
    const scGross = document.getElementById("scGrossAfter");
    if (scGross) {
      scGross.classList.toggle("c-red", m.grossProfitAfterDiscount < 0);
      scGross.classList.toggle("c-gold", m.grossProfitAfterDiscount >= 0);
    }
    const barGrossAfterEl = document.getElementById("barGrossAfter");
    if (barGrossAfterEl) {
      barGrossAfterEl.style.background = m.grossProfitAfterDiscount < 0 ? "var(--red)" : "var(--amber)";
    }

    const cockpitRentInline = document.getElementById("cockpitRentInline");
    if (cockpitRentInline) {
      cockpitRentInline.textContent = core.fmtPct1(m.rentRatioPct) + " %";
      cockpitRentInline.style.color = m.rentRatioPct > 12 ? "var(--red)" : "var(--green)";
    }

    const tileRentBadge = document.getElementById("tileRentBadge");
    const tileRentVal = document.getElementById("tileRentVal");
    if (tileRentBadge && tileRentVal) {
      tileRentBadge.className = "pill " + (m.rentRatioPct > 12 ? "pill-red" : "pill-green");
      tileRentBadge.textContent = m.rentRatioPct > 12 ? "ÜBER 12 %" : "IM LIMIT";
      tileRentVal.className = "kpi-val num " + (m.rentRatioPct > 12 ? "c-red" : "c-green");
    }

    const tileDiscBadge = document.getElementById("tileDiscBadge");
    if (tileDiscBadge) {
      tileDiscBadge.className = "pill " + (m.discountPct >= 10 ? "pill-red" : "pill-green");
      tileDiscBadge.textContent = m.discountPct >= 10 ? "EROSION" : "STABIL";
    }

    const tileSingleBadge = document.getElementById("tileSingleBadge");
    if (tileSingleBadge) {
      tileSingleBadge.className = "pill " + (m.singleItemReceiptPct >= 50 ? "pill-amber" : "pill-green");
      tileSingleBadge.textContent = m.singleItemReceiptPct >= 50 ? "HOHES POTENZIAL" : "STARK";
    }

    const maxRef = Math.max(m.grossProfitBeforeDiscount, m.discountLoss, m.uptEbitdaContribution, 1);
    const setBar = function (id, val) {
      const el = document.getElementById(id);
      if (el) {
        const pct = Math.max(2, Math.min(100, (Math.max(0, val) / maxRef) * 100));
        el.style.width = pct.toFixed(1) + "%";
      }
    };
    setBar("barGrossBefore", m.grossProfitBeforeDiscount);
    setBar("barDiscountLoss", m.discountLoss);
    setBar("barGrossAfter", m.grossProfitAfterDiscount);
    setBar("barUptContrib", m.uptEbitdaContribution);

    const insights = core.buildInsights(m);
    const container = document.getElementById("insightsContainer");
    if (container) {
      container.innerHTML = insights
        .map(function (ins) {
          const pillCls = ins.level === "red" ? "pill-red" : (ins.level === "green" ? "pill-green" : "pill-amber");
          return (
            '<div class="insight-card is-' + ins.level + '">' +
            '  <div class="insight-head">' +
            '    <span class="insight-title">' + ins.title + "</span>" +
            '    <span class="pill ' + pillCls + '">' + ins.badge + "</span>" +
            "  </div>" +
            '  <p class="insight-body num">' + ins.body + "</p>" +
            "</div>"
          );
        })
        .join("");
    }

    const waBtn = document.getElementById("btnSmartWa");
    if (waBtn) {
      waBtn.href = core.buildWhatsAppUrl(m);
    }

    syncInputsFromState();

    window.dispatchEvent(
      new CustomEvent("jpa:metrics", {
        detail: {
          state: Object.assign({}, storeState),
          metrics: m,
          sourceKey: sourceKey || null,
          activeElement: activeElement || null
        }
      })
    );
  }

  function setActivePresetButton(presetName) {
    const btns = document.querySelectorAll("[data-preset]");
    for (let i = 0; i < btns.length; i++) {
      const match = btns[i].getAttribute("data-preset") === presetName;
      btns[i].classList.toggle("is-active", match);
    }
  }

  function scrollToSection(selector) {
    if (lenisInstance) {
      lenisInstance.scrollTo(selector, { duration: 1.2 });
    } else {
      const el = document.querySelector(selector);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  window.JPA_STORE = {
    getState: function () {
      return Object.assign({}, storeState);
    },
    getMetrics: function () {
      return lastMetrics || core.computeMetrics(storeState);
    },
    setState: function (patch, sourceKey, activeElement) {
      if (!patch || typeof patch !== "object") return;
      Object.keys(patch).forEach(function (k) {
        if (k in storeState) {
          const parsed = Number(patch[k]);
          if (Number.isFinite(parsed)) {
            storeState[k] = parsed;
          }
        }
      });
      render(sourceKey, activeElement);
    },
    reset: function () {
      Object.assign(storeState, core.DEFAULT_STATE);
      setActivePresetButton("standard");
      syncInputsFromState();
      render("reset", null);
    },
    scrollToCockpit: function () {
      scrollToSection("#cockpit");
    },
    scrollToSection: scrollToSection
  };

  /* Bidirektionale Eingaben aus Sektion 2, 4 und 6 */
  document.addEventListener("input", function (ev) {
    const target = ev.target;
    if (!target || !target.hasAttribute("data-state")) return;
    const key = target.getAttribute("data-state");
    if (!(key in storeState)) return;
    const parsed = parseFloat(target.value);
    if (!Number.isNaN(parsed)) {
      storeState[key] = parsed;
      setActivePresetButton("");
      render(key, target);
    }
  });

  /* Blur stellt sicher, dass leere oder ausserhalb der Grenzen liegende Zahlenfelder sauber geklemmt werden */
  document.addEventListener("focusout", function (ev) {
    const target = ev.target;
    if (target && target.hasAttribute("data-state")) {
      Object.assign(storeState, core.sanitizeState(storeState));
      syncInputsFromState();
      render("clamp", null);
    }
  });

  /* Direkt zum Rechner Button sofort binden (blockiert nie auf window.load oder externe Fonts) */
  const jumpBtn = document.getElementById("jumpToCockpitBtn");
  if (jumpBtn) {
    jumpBtn.addEventListener("click", function () {
      window.JPA_STORE.scrollToCockpit();
    });
  }

  /* 1-Klick Store-Presets */
  document.querySelectorAll("[data-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const name = btn.getAttribute("data-preset");
      const preset = core.STORE_PRESETS[name];
      if (!preset) return;
      Object.assign(storeState, preset);
      setActivePresetButton(name);
      syncInputsFromState();
      render("preset:" + name, btn);
    });
  });

  /* Reset */
  const resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      window.JPA_STORE.reset();
    });
  }

  /* Report kopieren (Markdown) */
  const copyBtn = document.getElementById("copyReportBtn");
  const copyLabel = document.getElementById("copyReportLabel");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const m = lastMetrics || core.computeMetrics(storeState);
      const md = core.buildMarkdownReport(m);
      const done = function () {
        if (!copyLabel) return;
        const orig = copyLabel.textContent;
        copyLabel.textContent = "Report in Zwischenablage kopiert";
        setTimeout(function () {
          copyLabel.textContent = orig;
        }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(md).then(done).catch(function () {
          window.prompt("Markdown-Report kopieren:", md);
        });
      } else {
        window.prompt("Markdown-Report kopieren:", md);
      }
    });
  }

  /* Interaktiver Vorher/Nachher Curtain Slider in Sektion 2 */
  (function initCurtain() {
    const wrap = document.getElementById("curtainCompare");
    const afterLayer = document.getElementById("curtainAfter");
    const divider = document.getElementById("curtainDivider");
    if (!wrap || !afterLayer || !divider) return;

    let dragging = false;
    function setPct(pct) {
      const clamped = Math.max(8, Math.min(92, pct));
      afterLayer.style.clipPath = "inset(0 0 0 " + clamped.toFixed(1) + "%)";
      divider.style.left = clamped.toFixed(1) + "%";
      wrap.setAttribute("aria-valuenow", String(Math.round(clamped)));
    }

    function moveAt(clientX) {
      const rect = wrap.getBoundingClientRect();
      if (rect.width <= 0) return;
      setPct(((clientX - rect.left) / rect.width) * 100);
    }

    wrap.addEventListener("pointerdown", function (e) {
      dragging = true;
      if (wrap.setPointerCapture) {
        try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
      }
      moveAt(e.clientX);
    });
    wrap.addEventListener("pointermove", function (e) {
      if (dragging) moveAt(e.clientX);
    });
    const stop = function () { dragging = false; };
    wrap.addEventListener("pointerup", stop);
    wrap.addEventListener("pointercancel", stop);
    wrap.addEventListener("keydown", function (e) {
      const cur = Number(wrap.getAttribute("aria-valuenow") || 50);
      if (e.key === "ArrowLeft") { e.preventDefault(); setPct(cur - 5); }
      if (e.key === "ArrowRight") { e.preventDefault(); setPct(cur + 5); }
    });
  })();

  /* Sofortiges Initial-Rendering */
  render("init", null);

  /* Scroll-Choreografie: Lenis + GSAP + ScrollTrigger */
  function initScrollytelling() {
    const progressBar = document.getElementById("scrollProgressBar");
    const updateProgress = function () {
      if (!progressBar) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(100, (window.scrollY / maxScroll) * 100));
      progressBar.style.width = pct.toFixed(2) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotion && typeof window.Lenis === "function") {
      lenisInstance = new window.Lenis({
        duration: 1.12,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true,
        touchMultiplier: 1.35
      });
      if (window.gsap && window.ScrollTrigger) {
        lenisInstance.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add(function (time) {
          lenisInstance.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = function (t) {
          lenisInstance.raf(t);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }

    if (!window.gsap || !window.ScrollTrigger) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const rig = document.getElementById("receiptRig");
    const frame = document.getElementById("scannerFrame");
    const win = document.getElementById("receiptWindow");
    const beam = document.getElementById("scanBeam");
    const crane = document.getElementById("uptCraneAssembly");
    const dockSlot = document.getElementById("scannerDockSlot");
    const dockText = document.getElementById("scannerDockText");
    const zonePill = document.getElementById("scannerZonePill");
    const navZone = document.getElementById("navZoneLabel");
    const topdownTrack = document.getElementById("topdownTrack");
    const heroPhoto = document.getElementById("heroPhotoBg");

    function announceZone(sectionId, index, navText, pillText) {
      if (navZone) navZone.textContent = navText;
      if (zonePill && pillText) zonePill.textContent = pillText;
      window.dispatchEvent(new CustomEvent("jpa:section", { detail: { sectionId: sectionId, index: index } }));
    }

    [
      { id: "hero", idx: 1, nav: "01 // VERKAUFSFLÄCHE", pill: "SEITENPROFIL" },
      { id: "secStudio", idx: 2, nav: "02 // KABINEN-BELADUNG", pill: "KABINEN-SCAN" },
      { id: "secLevers", idx: 3, nav: "03 // DIE 4 HEBEL", pill: "360° MATRIX" },
      { id: "secTopdown", idx: 4, nav: "04 // 90° BWA-DRAUFSICHT", pill: "90° TOP-DOWN" },
      { id: "secSignature", idx: 5, nav: "05 // MARGE FIRST", pill: "VOLLBELEG" },
      { id: "cockpit", idx: 6, nav: "06 // QUICK-CHECK COCKPIT", pill: "COCKPIT" }
    ].forEach(function (cfg) {
      ScrollTrigger.create({
        trigger: "#" + cfg.id,
        start: "top 55%",
        end: "bottom 55%",
        onEnter: function () { announceZone(cfg.id, cfg.idx, cfg.nav, cfg.pill); },
        onEnterBack: function () { announceZone(cfg.id, cfg.idx, cfg.nav, cfg.pill); }
      });
    });

    if (reducedMotion) {
      gsap.set(win, { maxHeight: 540 });
      return;
    }

    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: "(min-width: 1080px)",
        isMobile: "(max-width: 1079px)"
      },
      function (context) {
        const isDesktop = context.conditions.isDesktop;

        /* Startpose Sektion 1 (Hero): Plastische 3D-Seitenperspektive vor Mega-Typo */
        gsap.set(frame, { rotateX: 16, rotateY: -26, rotateZ: -3, scale: 0.96 });
        gsap.set(win, { maxHeight: 215 });

        /* Endlose goldene Laser-Scanlinie */
        gsap.to(beam, {
          y: 185,
          duration: 2.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });

        if (heroPhoto) {
          gsap.to(heroPhoto, {
            scale: 1.0,
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: "#hero",
              start: "top top",
              end: "bottom top",
              scrub: 1
            }
          });
        }

        /* Sektion 1 -> Sektion 2 (Studio-Hell & Kran-Beladung +0,30 UPT) */
        gsap.to(rig, {
          xPercent: isDesktop ? 62 : 0,
          scale: isDesktop ? 1.0 : 0.86,
          opacity: isDesktop ? 1 : 0.18,
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: "#secStudio",
            start: "top bottom",
            end: "center center",
            scrub: 1
          }
        });

        gsap.to(frame, {
          rotateX: 8,
          rotateY: -16,
          rotateZ: 1.5,
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: "#secStudio",
            start: "top bottom",
            end: "center center",
            scrub: 1
          }
        });

        if (crane) {
          gsap.fromTo(
            crane,
            { xPercent: isDesktop ? 74 : 0, y: -190, opacity: 0 },
            {
              xPercent: isDesktop ? 74 : 0,
              y: 18,
              opacity: isDesktop ? 1 : 0.25,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#secStudio",
                start: "top 82%",
                end: "center 52%",
                scrub: 1,
                onLeave: function () {
                  if (dockSlot) dockSlot.classList.add("is-docked");
                  if (dockText) dockText.textContent = "DOCKED // +0,30 UPT AKTIV";
                },
                onEnterBack: function () {
                  if (dockSlot) dockSlot.classList.remove("is-docked");
                  if (dockText) dockText.textContent = "KABINEN-SLOT // LÄDT...";
                }
              }
            }
          );
          gsap.to(crane, {
            opacity: 0,
            y: -60,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: "#secLevers",
              start: "top bottom",
              end: "top 62%",
              scrub: 1
            }
          });
        }

        /* Sektion 3 (Dark-Grid / Die 4 Hebel): Zurueck in die Mitte vor DIE VIER HEBEL */
        gsap.to(rig, {
          xPercent: 0,
          scale: isDesktop ? 0.94 : 0.84,
          opacity: isDesktop ? 0.96 : 0.16,
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: "#secLevers",
            start: "top bottom",
            end: "center center",
            scrub: 1
          }
        });

        gsap.to(frame, {
          rotateX: 10,
          rotateY: 12,
          rotateZ: 0,
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: "#secLevers",
            start: "top bottom",
            end: "center center",
            scrub: 1
          }
        });

        gsap.utils.toArray(".kpi-tile").forEach(function (tile, idx) {
          gsap.fromTo(
            tile,
            { y: 56 + idx * 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#secLevers",
                start: "top 84%",
                end: "center 54%",
                scrub: 1
              }
            }
          );
        });

        /* Sektion 4: Nahtloser 90°-Schwenk in die echte Top-Down-Draufsicht & Ausrollen des Bons */
        gsap.to(rig, {
          xPercent: 0,
          scale: isDesktop ? 0.98 : 0.88,
          opacity: isDesktop ? 1 : 0.18,
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: "#secTopdown",
            start: "top bottom",
            end: "top 38%",
            scrub: 1
          }
        });

        gsap.to(frame, {
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: "#secTopdown",
            start: "top bottom",
            end: "top 38%",
            scrub: 1
          }
        });

        if (topdownTrack) {
          gsap.to(topdownTrack, {
            opacity: isDesktop ? 1 : 0.18,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: "#secTopdown",
              start: "top 80%",
              end: "top 35%",
              scrub: 1
            }
          });
          gsap.to(topdownTrack, {
            opacity: 0,
            immediateRender: false,
            ease: "none",
            scrollTrigger: {
              trigger: "#secSignature",
              start: "top 80%",
              end: "top 40%",
              scrub: 1
            }
          });
        }

        gsap.to(win, {
          maxHeight: 545,
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: "#secTopdown",
            start: "top 72%",
            end: "bottom 68%",
            scrub: 1
          }
        });

        /* Sektion 5: Voll ausgerollter Bon sichtbar vor MARGE SCHLÄGT RABATT */
        gsap.to(rig, {
          opacity: 1,
          scale: isDesktop ? 1.0 : 0.94,
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: "#secSignature",
            start: "top 85%",
            end: "center center",
            scrub: 1
          }
        });

        /* Sektion 6: Sanfte Blende ins interaktive Cockpit */
        gsap.to(rig, {
          opacity: 0,
          yPercent: -14,
          scale: 0.92,
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: "#cockpit",
            start: "top bottom",
            end: "top 42%",
            scrub: 1
          }
        });
      }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScrollytelling);
  } else {
    initScrollytelling();
  }
  window.addEventListener("load", function () {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  });
})();
