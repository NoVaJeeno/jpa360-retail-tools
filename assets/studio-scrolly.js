(function () {
  "use strict";

  const reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function readNum(id, fallback) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const v = parseFloat(el.value);
    if (!Number.isFinite(v)) return fallback;
    const min = Number.isFinite(parseFloat(el.min)) ? parseFloat(el.min) : 0;
    const max = Number.isFinite(parseFloat(el.max)) ? parseFloat(el.max) : 1e9;
    return Math.min(max, Math.max(min, v));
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
    const mar = Math.max(5, readNum("nMarge", 50));
    const miete = readNum("nMiete", 6500);
    const ums2 = Math.max(1000, readNum("nUmsatz2", 75000));
    const bons = readNum("nBons", 280);
    const preis = readNum("nPreis", 69);
    const upt = readNum("nUpt", 0.3);

    const discLossMo = ums * (rab / 100);
    const discLossYr = discLossMo * 12;
    const mq = (miete / ums2) * 100;
    const uptRevMo = bons * upt * preis * (52 / 12);
    const uptDbYr = bons * upt * preis * 52 * (mar / 100);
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

  /* 5-Chapter Cinema Sticky Timeline (100% native scroll + GPU GSAP ScrollTrigger) */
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
          if (p < 0.23) hudChapter.textContent = "01 / 05 · JEDER STEIN";
          else if (p < 0.44) hudChapter.textContent = "02 / 05 · 90° BWA-SPLIT";
          else if (p < 0.67) hudChapter.textContent = "03 / 05 · LIVE AUF DER FLÄCHE";
          else if (p < 0.84) hudChapter.textContent = "04 / 05 · 19+ JAHRE PRAXIS";
          else hudChapter.textContent = "05 / 05 · JEENO PAULO ARING";
        }
      }
    });

    /* --- CHAPTER 1 (0.00 -> 0.24): 100% Legible "JEDER STEIN WIRD UMGEDREHT." -> Glides behind Rack --- */
    // Starts 100% unobstructed above the brass bar so every single letter is readable, then glides behind the rack on scroll!
    tl.fromTo(
      ".cinema-s1-giant",
      { xPercent: -50, yPercent: -50, y: 0, scale: 1.0, color: "rgba(9, 11, 16, 0.86)" },
      { xPercent: -50, yPercent: -50, y: 145, scale: 1.08, color: "rgba(9, 11, 16, 0.16)", duration: 0.18 },
      0.03
    )
      .fromTo(".cinema-s1-actor", { scale: 0.98, y: 0 }, { scale: 1.05, y: -26, duration: 0.18 }, 0.02)
      .fromTo(".cinema-horizon", { yPercent: 100 }, { yPercent: 0, duration: 0.10 }, 0.09)
      .to(".cinema-s1", { opacity: 0, duration: 0.05 }, 0.20)
      .to(".cinema-horizon", { yPercent: 100, duration: 0.05 }, 0.20);

    /* --- CHAPTER 2 (0.21 -> 0.44): Signature 90° Top-Down Pitch-Black Corridor --- */
    tl.set(".cinema-corridor-mask", { clipPath: corridorStartClip }, 0)
      .fromTo(".cinema-s2-sides", { opacity: 0 }, { opacity: 1, duration: 0.07 }, 0.21)
      .fromTo(".cinema-corridor-mask", { opacity: 0 }, { opacity: 1, duration: 0.07 }, 0.21)
      .fromTo(".cinema-bon-actor", { y: -85, scale: 0.92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.12 }, 0.23)
      .to(".cinema-bon-actor", { y: 38, duration: 0.10 }, 0.35);

    /* --- CHAPTER 3 (0.44 -> 0.67): Clip-Path Expansion into Jeeno 3-Panel Store Triptych --- */
    tl.to(".cinema-corridor-mask", { clipPath: "inset(0 0% 0 0%)", duration: 0.10, ease: "power2.inOut" }, 0.44)
      .to(".cinema-s2-sides", { opacity: 0, duration: 0.05 }, 0.44)
      .to(".cinema-spine-dashes", { opacity: 0, duration: 0.06 }, 0.45)
      .to(".cinema-bon-actor", { y: -165, scale: 0.80, opacity: 0, duration: 0.07 }, 0.44)
      .to(".cinema-triptych", { opacity: 1, duration: 0.10 }, 0.46)
      .fromTo(".cinema-trip-left img", { yPercent: 3, scale: 1.05 }, { yPercent: -3, scale: 1.0, duration: 0.20 }, 0.46)
      .fromTo(".cinema-trip-right img", { yPercent: -3, scale: 1.05 }, { yPercent: 3, scale: 1.0, duration: 0.20 }, 0.46)
      .fromTo(".cinema-s3-headline", { opacity: 0, scale: 0.94, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.08 }, 0.49)
      .to(".cinema-s3-headline", { opacity: 0, y: -22, duration: 0.05 }, 0.63);

    /* --- CHAPTER 4 (0.65 -> 0.84): Crisp White Cut + 19+ JAHRE Graffiti Spray-Wipe + Flyover --- */
    tl.fromTo(".cinema-s4", { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.65)
      .fromTo(
        ".cinema-s4-graffiti-wrap",
        { clipPath: "inset(0 100% 0 0)", scale: 0.94 },
        { clipPath: "inset(0 0% 0 0)", scale: 1, duration: 0.10, ease: "power2.out" },
        0.66
      )
      .fromTo(
        ".cinema-flyover-tag",
        { x: "78vw", y: "-42vh", rotation: -26, scale: 0.86 },
        { x: "-78vw", y: "40vh", rotation: -12, scale: 1.08, duration: 0.17 },
        0.67
      )
      .to(".cinema-s4", { opacity: 0, duration: 0.05 }, 0.82);

    /* --- CHAPTER 5 (0.83 -> 1.00): Founder Editorial Split (QuickTime 00:12 DNA!) --- */
    tl.fromTo(".cinema-s5", { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.83)
      .fromTo(".cinema-s5-portrait-card", { y: 32, scale: 0.96 }, { y: 0, scale: 1, duration: 0.10, ease: "power2.out" }, 0.84)
      .fromTo(".cinema-s5-quote-col", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.10, ease: "power2.out" }, 0.85);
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
