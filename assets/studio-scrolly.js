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

  /* Live-Sync Cinema Story readouts with real R1 / R2 / R3 inputs */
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

  /* 4-Chapter Cinema Sticky Timeline (100% native scroll + GPU GSAP ScrollTrigger) */
  function initCinemaTimeline() {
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

    const storyEl = document.getElementById("jpa-cinema-story");
    if (!storyEl || reducedMotion || !window.gsap || !window.ScrollTrigger) return;

    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.config({ ignoreMobileResize: true });

    const isMobile = window.innerWidth <= 820;
    const corridorStartClip = isMobile ? "inset(0 18% 0 18%)" : "inset(0 36% 0 36%)";
    const hudChapter = document.getElementById("cinemaHudStep");

    const tl = gsap.timeline({
      defaults: { ease: "none", force3D: true },
      scrollTrigger: {
        trigger: storyEl,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        onUpdate: function (self) {
          if (!hudChapter) return;
          const p = self.progress;
          if (p < 0.25) hudChapter.textContent = "01 / 04 · FLÄCHE";
          else if (p < 0.56) hudChapter.textContent = "02 / 04 · 90° BWA-SPLIT";
          else if (p < 0.80) hudChapter.textContent = "03 / 04 · MARGE SCHLÄGT RABATT";
          else hudChapter.textContent = "04 / 04 · 19+ JAHRE DACH";
        }
      }
    });

    /* --- CHAPTER 1 (0.00 -> 0.26): Pure White Opening + Horizon Rise --- */
    tl.fromTo(".cinema-s1-giant", { xPercent: -55, yPercent: -50 }, { xPercent: -45, yPercent: -50, duration: 0.26 }, 0)
      .fromTo(".cinema-s1-actor", { scale: 0.96, y: 0 }, { scale: 1.07, y: -22, duration: 0.20 }, 0)
      .fromTo(".cinema-horizon", { yPercent: 100 }, { yPercent: 0, duration: 0.14 }, 0.08)
      .to(".cinema-s1", { opacity: 0, duration: 0.08 }, 0.22)
      .to(".cinema-horizon", { yPercent: 100, duration: 0.08 }, 0.22);

    /* --- CHAPTER 2 (0.24 -> 0.55): Signature 90° Top-Down Pitch-Black Corridor --- */
    tl.set(".cinema-corridor-mask", { clipPath: corridorStartClip }, 0)
      .fromTo(".cinema-s2-sides", { opacity: 0 }, { opacity: 1, duration: 0.09 }, 0.24)
      .fromTo(".cinema-corridor-mask", { opacity: 0 }, { opacity: 1, duration: 0.09 }, 0.24)
      .fromTo(".cinema-bon-actor", { y: -90, scale: 0.92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.16 }, 0.26)
      .to(".cinema-bon-actor", { y: 42, duration: 0.16 }, 0.42);

    /* --- CHAPTER 3 (0.55 -> 0.80): Magic Clip-Path Expansion to 100% Full-Bleed Dark --- */
    tl.to(".cinema-corridor-mask", { clipPath: "inset(0 0% 0 0%)", duration: 0.14, ease: "power2.inOut" }, 0.54)
      .to(".cinema-s2-sides", { opacity: 0, duration: 0.08 }, 0.54)
      .to(".cinema-marble-bg", { opacity: 0.42, scale: 1.06, duration: 0.20 }, 0.56)
      .to(".cinema-bon-actor", { y: -150, scale: 0.84, opacity: 0.15, duration: 0.16 }, 0.56)
      .fromTo(".cinema-s3-headline", { opacity: 0, scale: 0.92, y: 24 }, { opacity: 1, scale: 1, y: 0, duration: 0.14 }, 0.60)
      .to(".cinema-s3-headline", { opacity: 0, y: -24, duration: 0.08 }, 0.76);

    /* --- CHAPTER 4 (0.78 -> 1.00): Crisp White Cut + Live Graffiti Tag Spray-Wipe + Hangtag Flyover --- */
    tl.fromTo(".cinema-s4", { opacity: 0 }, { opacity: 1, duration: 0.07 }, 0.78)
      .fromTo(
        ".cinema-s4-graffiti-wrap",
        { clipPath: "inset(0 100% 0 0)", scale: 0.94 },
        { clipPath: "inset(0 0% 0 0)", scale: 1, duration: 0.12, ease: "power2.out" },
        0.79
      )
      .fromTo(
        ".cinema-flyover-tag",
        { x: "78vw", y: "-42vh", rotation: -26, scale: 0.86 },
        { x: "-78vw", y: "40vh", rotation: -12, scale: 1.08, duration: 0.21 },
        0.80
      );
  }

  function boot() {
    bindSyncInputs();
    initCinemaTimeline();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
