(function () {
  "use strict";

  const reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function readNum(id, fallback) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : fallback;
  }

  function fmtEur(n, plus) {
    const r = Math.round(Number(n) || 0);
    const abs = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(Math.abs(r));
    if (r < 0) return "-" + abs + " €";
    if (plus && r > 0) return "+" + abs + " €";
    return abs + " €";
  }

  function fmtPct1(n) {
    return new Intl.NumberFormat("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Number(n) || 0) + " %";
  }

  function fmtDec2(n) {
    return new Intl.NumberFormat("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(n) || 0);
  }

  /* Live-Sync Studio Scrollytelling previews with real R1 / R2 / R3 inputs */
  function syncStudioPreviews() {
    const ums = readNum("nUmsatz", 100000);
    const rab = readNum("nRabatt", 10);
    const miete = readNum("nMiete", 6500);
    const ums2 = Math.max(1, readNum("nUmsatz2", 75000));
    const bons = readNum("nBons", 280);
    const preis = readNum("nPreis", 69);
    const upt = readNum("nUpt", 0.3);

    const discLossMo = ums * (rab / 100);
    const discLossYr = discLossMo * 12;
    const mq = (miete / ums2) * 100;
    const uptRevMo = bons * upt * preis * (52 / 12);
    const uptDbYr = bons * upt * preis * 52 * 0.5;
    const spreadYr = discLossYr + uptDbYr;

    const setTxt = function (id, txt) {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setTxt("studioUptLabel", "+" + fmtDec2(upt) + " Teile/Bon");
    setTxt("studioUptRevMo", fmtEur(uptRevMo, true));
    setTxt("studioUptDbYr", fmtEur(uptDbYr, true));

    setTxt("studioRecRev", fmtEur(ums));
    setTxt("studioRecDisc", "-" + fmtEur(discLossMo).replace(/^-/, ""));
    setTxt("studioRecRent", fmtPct1(mq));
    setTxt("studioRecUpt", fmtEur(uptRevMo, true));
    setTxt("studioRecSpread", fmtEur(spreadYr, true));
  }

  function bindSyncInputs() {
    const ids = ["rUmsatz","nUmsatz","rRabatt","nRabatt","rMarge","nMarge","rMiete","nMiete","rUmsatz2","nUmsatz2","rBons","nBons","rPreis","nPreis","rUpt","nUpt"];
    ids.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", syncStudioPreviews);
    });
    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { setTimeout(syncStudioPreviews, 40); });
    });
    syncStudioPreviews();
  }

  /* Smooth Scroll (Lenis) + GSAP ScrollTrigger Choreography */
  let lenisInstance = null;

  function initScrollEngine() {
    if (reducedMotion) return;

    if (window.Lenis && window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      lenisInstance = new window.Lenis({
        duration: 1.05,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true,
        touchMultiplier: 1.5
      });

      lenisInstance.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);

      // Subtle parallax on giant background typography
      document.querySelectorAll(".studio-giant-type").forEach(function (el) {
        window.gsap.fromTo(
          el,
          { yPercent: -12, scale: 0.96 },
          {
            yPercent: 12,
            scale: 1.04,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: el.closest(".studio-act"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          }
        );
      });

      // Golden scanner line sweeping across Fitting Room card
      const scanLine = document.querySelector(".studio-scan-line");
      if (scanLine) {
        window.gsap.fromTo(
          scanLine,
          { top: "10%" },
          {
            top: "88%",
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: "#studio-act-kabine",
              start: "top 80%",
              end: "bottom 20%",
              scrub: 1
            }
          }
        );
      }

      // Top-Down BWA Receipt gentle perspective unroll on Marble Counter
      const receipt = document.querySelector(".studio-receipt");
      if (receipt) {
        window.gsap.fromTo(
          receipt,
          { y: 36, rotateX: 10, opacity: 0.85 },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: "#studio-act-marmor",
              start: "top 82%",
              end: "center center",
              scrub: 1
            }
          }
        );
      }
    }

    // Bind smooth anchor jumps (including "Direkt zum Rechner")
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (ev) {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        ev.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: -64, duration: 1.0 });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  function boot() {
    bindSyncInputs();
    initScrollEngine();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
