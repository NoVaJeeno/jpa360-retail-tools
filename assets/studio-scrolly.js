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

  /* Live-Sync Studio Masterpiece readouts with real R1 / R2 / R3 inputs */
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
    setTxt("studioRentLive", fmtPct1(mq));

    setTxt("studioRecRev", fmtEur(ums));
    setTxt("studioRecDisc", "-" + fmtEur(discLossMo).replace(/^-/, ""));
    setTxt("studioRecRent", fmtPct1(mq));
    setTxt("studioRecUpt", fmtEur(uptRevMo, true));
    setTxt("studioRecSpread", fmtEur(spreadYr, true));
    setTxt("studioFinaleSpread", fmtEur(spreadYr, true));
  }

  function bindSyncInputs() {
    const ids = ["rUmsatz","nUmsatz","rRabatt","nRabatt","rMarge","nMarge","rFlaeche","nFlaeche","rMiete","nMiete","rUmsatz2","nUmsatz2","rBons","nBons","rPreis","nPreis","rUpt","nUpt"];
    ids.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", syncStudioPreviews);
    });
    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { setTimeout(syncStudioPreviews, 40); });
    });
    syncStudioPreviews();
  }

  /* Pure Native Hardware Momentum Scroll + GPU-only GSAP ScrollTrigger (0% scroll hijacking, 0% lag) */
  function initScrollChoreography() {
    // Smooth anchor jumps without fighting native scroll
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (ev) {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        ev.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 68;
        window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? "auto" : "smooth" });
      });
    });

    if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.config({ ignoreMobileResize: true });

    const isDesktop = window.innerWidth >= 960;

    // Beat 1: Subtle GPU horizontal glide of giant background typography behind focal object
    const giantBg = document.querySelector(".qt-giant-bg");
    if (giantBg) {
      window.gsap.fromTo(
        giantBg,
        { xPercent: -4 },
        {
          xPercent: 4,
          ease: "none",
          force3D: true,
          immediateRender: false,
          scrollTrigger: {
            trigger: "#studio-act-hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.4
          }
        }
      );
    }

    // Beat 3: Signature 90° Top-Down BWA-Bon gliding smoothly down the pitch-black center spine
    const bon = document.querySelector(".qt-topdown-bon");
    if (bon && isDesktop) {
      window.gsap.fromTo(
        bon,
        { y: -32 },
        {
          y: 32,
          ease: "none",
          force3D: true,
          immediateRender: false,
          scrollTrigger: {
            trigger: "#studio-act-kabine",
            start: "top 80%",
            end: "bottom 20%",
            scrub: 0.45
          }
        }
      );
    }

    // Beat 4: Finale image subtle zoom on scroll
    const finaleImg = document.querySelector(".qt-finale-bg img");
    if (finaleImg) {
      window.gsap.fromTo(
        finaleImg,
        { scale: 1.0 },
        {
          scale: 1.08,
          ease: "none",
          force3D: true,
          immediateRender: false,
          scrollTrigger: {
            trigger: "#studio-act-marmor",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5
          }
        }
      );
    }
  }

  function boot() {
    bindSyncInputs();
    initScrollChoreography();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
