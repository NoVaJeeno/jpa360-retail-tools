(function () {
  "use strict";

  if (document.getElementById("jpa-astro-root")) return;

  const SAAS_URL = "./saas-abloesung-entwickler.html#rechner";
  const WA_BASE = "https://wa.me/491708957669";
  const OUTFIT_COUNT = 6;
  const reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const isSaasPage = /saas-abloesung|crm-saas/i.test(window.location.pathname || "");

  const css = [
    "#jpa-astro-root{position:fixed;inset:0;z-index:950;pointer-events:none;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display','Inter',system-ui,sans-serif}",
    "#jpa-astro-root *{box-sizing:border-box}",
    "#astro3dCanvas{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;display:block;user-select:none;-webkit-user-select:none}",
    "#astroHitbox{position:fixed;left:0;top:0;width:108px;height:116px;margin-left:-54px;margin-top:-58px;pointer-events:auto;cursor:pointer;border-radius:50%;background:transparent;-webkit-tap-highlight-color:transparent;touch-action:manipulation;z-index:952;user-select:none}",
    "#astroHitbox:focus-visible{outline:2px solid #F59E0B;outline-offset:4px}",
    ".astro-bubble{position:fixed;left:0;top:0;z-index:953;pointer-events:auto;width:min(336px,calc(100vw - 24px));background:rgba(15,17,22,0.94);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);color:#F8FAFC;border:1px solid rgba(245,158,11,0.42);border-radius:18px;padding:13px 15px;box-shadow:0 24px 60px rgba(0,0,0,0.58),0 0 0 1px rgba(255,255,255,0.06) inset;transition:opacity .24s ease,transform .26s cubic-bezier(.22,1,.36,1)}",
    ".astro-bubble.hidden{opacity:0;transform:scale(.92) translateY(8px);pointer-events:none;visibility:hidden}",
    ".astro-head-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;padding-bottom:7px;border-bottom:1px solid rgba(255,255,255,0.08)}",
    ".astro-badge{font-size:10px;font-weight:800;letter-spacing:0.11em;text-transform:uppercase;color:#FACC15;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}",
    ".astro-dot{width:7px;height:7px;border-radius:50%;background:#22C55E;box-shadow:0 0 9px #22C55E}",
    ".astro-controls{display:inline-flex;align-items:center;gap:4px;flex-shrink:0}",
    ".astro-icon-btn{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:#CBD5E1;cursor:pointer;width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;transition:all .16s ease;padding:0}",
    ".astro-icon-btn:hover{background:rgba(245,158,11,0.22);border-color:#F59E0B;color:#FACC15}",
    ".astro-msg{font-size:12.8px;line-height:1.5;color:#CBD5E1;margin-bottom:10px;max-height:150px;overflow-y:auto;-webkit-overflow-scrolling:touch;font-variant-numeric:tabular-nums}",
    ".astro-msg strong{color:#F8FAFC;font-weight:800}",
    ".astro-chips{display:flex;flex-wrap:wrap;gap:6px}",
    ".astro-chip{background:#181B22;color:#F8FAFC;border:1px solid rgba(255,255,255,0.13);border-radius:999px;padding:6px 11px;min-height:30px;font-family:inherit;font-size:11.2px;font-weight:700;cursor:pointer;transition:all .18s ease;text-decoration:none;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}",
    ".astro-chip:hover{background:#232834;border-color:#F59E0B;color:#FACC15;transform:translateY(-1px)}",
    ".astro-chip.gold{background:linear-gradient(135deg,#F59E0B,#FACC15);color:#090B10;border-color:transparent;font-weight:800}",
    ".astro-chip.gold:hover{filter:brightness(1.06);color:#090B10}",
    "@media (max-width:640px){",
    "  #astroHitbox{width:80px;height:88px;margin-left:-40px;margin-top:-44px}",
    "  .astro-bubble{width:min(308px,calc(100vw - 20px));padding:11px 12px}",
    "  .astro-msg{font-size:12px;max-height:108px;margin-bottom:8px}",
    "  .astro-chips{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:3px;scrollbar-width:thin}",
    "  .astro-chip{flex:0 0 auto;font-size:10.8px;padding:5px 10px}",
    "}",
    "@media print{#jpa-astro-root{display:none!important}}"
  ].join("\n");

  const styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  const rootEl = document.createElement("div");
  rootEl.id = "jpa-astro-root";
  rootEl.innerHTML = [
    '<canvas id="astro3dCanvas" aria-hidden="true"></canvas>',
    '<div id="astroHitbox" role="button" tabindex="0" aria-label="JPA 3D Ninja-Bot anklicken" title="JPA 3D-Bot"></div>',
    '<div class="astro-bubble hidden" id="astroBubble" role="dialog" aria-label="JPA 3D Assistent">',
    '  <div class="astro-head-row">',
    '    <span class="astro-badge"><span class="astro-dot" id="astroLiveDot"></span>JPA 3D-NINJA</span>',
    '    <div class="astro-controls">',
    '      <button type="button" class="astro-icon-btn" id="astroClose" title="Sprechblase schließen" aria-label="Sprechblase schließen">',
    '        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    '      </button>',
    '    </div>',
    '  </div>',
    '  <div class="astro-msg" id="astroMsg">Ich bin dein <strong>3D JPA-Ninja</strong>. Bewege die Regler im Rechner: Ich analysiere Rabatt, Mietquote und Kabinen-UPT live mit dir mit.</div>',
    '  <div class="astro-chips" id="astroChips"></div>',
    '</div>'
  ].join("");
  document.body.appendChild(rootEl);

  const canvasEl = document.getElementById("astro3dCanvas");
  const hitboxEl = document.getElementById("astroHitbox");
  const bubbleEl = document.getElementById("astroBubble");
  const msgEl = document.getElementById("astroMsg");
  const chipsEl = document.getElementById("astroChips");
  const closeBtn = document.getElementById("astroClose");
  const liveDotEl = document.getElementById("astroLiveDot");

  function fmtEur(n, forcePlus) {
    const rounded = Math.round(Number(n) || 0);
    const absStr = Math.abs(rounded).toLocaleString("de-DE") + " €";
    if (rounded < 0) return "−" + absStr;
    if (forcePlus && rounded > 0) return "+" + absStr;
    return absStr;
  }

  function fmtNegEur(n) {
    return "−" + Math.round(Math.abs(Number(n) || 0)).toLocaleString("de-DE") + " €";
  }

  function fmtPct1(n) {
    return (Number(n) || 0).toFixed(1).replace(".", ",");
  }

  function fmtNum2(n) {
    return (Number(n) || 0).toFixed(2).replace(".", ",");
  }

  function readInputNum(id, fallback) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const v = parseFloat(el.value);
    return isFinite(v) ? v : fallback;
  }

  function getMetrics() {
    if (window.storeState && typeof window.storeState.monthlyRevenue === "number") {
      return window.storeState;
    }
    const ums = Math.max(1000, readInputNum("nUmsatz", readInputNum("rUmsatz", 100000)));
    const rab = Math.max(0, readInputNum("nRabatt", readInputNum("rRabatt", 10)));
    const mar = Math.max(5, readInputNum("nMarge", readInputNum("rMarge", 50)));
    const miete = Math.max(0, readInputNum("nMiete", readInputNum("rMiete", 6500)));
    const ums2 = Math.max(1000, readInputNum("nUmsatz2", readInputNum("rUmsatz2", 75000)));
    const bons = Math.max(1, readInputNum("nBons", readInputNum("rBons", 280)));
    const preis = Math.max(1, readInputNum("nPreis", readInputNum("rPreis", 69)));
    const upt = Math.max(0, readInputNum("nUpt", readInputNum("rUpt", 0.30)));

    const discountLoss = ums * (rab / 100);
    const onePercentDiscountValue = ums * 0.01;
    const rentRatioPct = (miete / ums2) * 100;
    const uptRevenueUplift = bons * upt * preis * (52 / 12);
    const uptYearlyDb = bons * upt * preis * 52 * (mar / 100);
    const uptMonthlyDb = uptYearlyDb / 12;
    const progressEl = document.getElementById("jpaProgressText");
    const isComplete = !!(progressEl && /100\s*%/.test(progressEl.textContent || ""));
    const scoreEl = document.getElementById("jpaFitnessScoreBadge");
    const fitnessScore = scoreEl ? parseInt(scoreEl.textContent || "70", 10) || 70 : 70;

    return {
      monthlyRevenue: ums,
      discountPct: rab,
      grossMarginPct: mar,
      discountLoss: discountLoss,
      onePercentDiscountValue: onePercentDiscountValue,
      rentCosts: miete,
      rentRevenue: ums2,
      rentRatioPct: rentRatioPct,
      targetUptUplift: upt,
      uptRevenueUplift: uptRevenueUplift,
      uptEbitdaContribution: uptMonthlyDb,
      uptYearlyDb: uptYearlyDb,
      isComplete: isComplete,
      fitnessScore: fitnessScore
    };
  }

  function currentWaUrl() {
    const m = getMetrics();
    const txt = "Hallo Jeeno, ich nutze gerade deinen Retail-Rechner (" +
      fmtPct1(m.discountPct) + " % Rabatt, " +
      fmtPct1(m.rentRatioPct) + " % Mietquote, +" +
      fmtNum2(m.targetUptUplift) + " UPT) und möchte gern den kostenlosen 2-Fotos-Check starten.";
    return WA_BASE + "?text=" + encodeURIComponent(txt);
  }

  function triggerPdfModal() {
    const btn = document.getElementById("openLeadModalBtn") || document.querySelector("[data-pdf]");
    if (btn) {
      btn.click();
    } else {
      const target = document.getElementById("rechner");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  }

  let bubbleOpen = false;
  let clickCount = 0;
  let idleTimer = null;
  let dogShownOnce = false;
  let lastDogAt = 0;
  let spiderShownOnce = false;
  let dentistShownOnce = false;
  let breakdanceShownOnce = false;
  let shellSpinShownOnce = false;
  let idleStep = 0;
  let lastInteractionAt = Date.now();
  let lastOutfitAutoAt = 0;
  let desiredOutfit = 0;
  let setOutfitInternal = function () {};

  const bot = {
    ready: false,
    mood: "normal",
    moodUntil: 0,
    activity: "none",
    activityUntil: 0,
    outfit: 0,
    pendingOutfit: null,
    reactorHex: 0x22C55E,
    x: window.innerWidth - 82,
    y: window.innerHeight - 138,
    targetX: window.innerWidth - 82,
    targetY: window.innerHeight - 138,
    vx: 0,
    vy: 0,
    pointerX: window.innerWidth * 0.5,
    pointerY: window.innerHeight * 0.5,
    sequence: null,
    seqStart: 0,
    seqPhase: 0,
    dentistReason: "",
    setMood: function (m, dur) {
      this.mood = m || "normal";
      this.moodUntil = performance.now() + (dur || 4200);
    },
    setActivity: function (act, dur) {
      this.activity = act || "none";
      this.activityUntil = performance.now() + (dur || 7500);
    },
    parkCorner: function () {
      const mobile = window.innerWidth < 640;
      this.targetX = window.innerWidth - (mobile ? 52 : 90);
      this.targetY = window.innerHeight - (mobile ? 98 : 140);
    },
    flyTo: function (x, y) {
      if (this.sequence) return;
      const mobile = window.innerWidth < 640;
      if (mobile) {
        this.parkCorner();
        return;
      }
      const padX = 78;
      this.targetX = Math.max(padX, Math.min(window.innerWidth - padX, x));
      this.targetY = Math.max(94, Math.min(window.innerHeight - 128, y));
    },
    flyNearElement: function (el) {
      if (!el || this.sequence || window.innerWidth < 640) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const tx = rect.right + 84 < window.innerWidth ? rect.right + 48 : Math.max(70, rect.left - 48);
      const ty = Math.max(98, Math.min(window.innerHeight - 136, rect.top + Math.min(86, rect.height * 0.35)));
      this.flyTo(tx, ty);
    },
    /* Turbo Panzer-Spin Sequence: retracts into 3D turtle carapace, spins at 28 rad/s with sparks, pops out heroically */
    startShellSpinSequence: function () {
      if (this.sequence || reducedMotion) return;
      this.activity = "none";
      this.sequence = "shellspin";
      this.seqStart = performance.now();
      this.seqPhase = 0;
      shellSpinShownOnce = true;
    },
    /* B-Boy Breakdance Sequence: Toprock -> Shell-Windmill Backspin -> 1-Hand Air Freeze */
    startBreakdanceSequence: function () {
      if (this.sequence || reducedMotion) return;
      this.activity = "none";
      this.sequence = "breakdance";
      this.seqStart = performance.now();
      this.seqPhase = 0;
      breakdanceShownOnce = true;
    },
    /* Autonomous silent companion visit — zero chat announcement */
    startDogSequence: function () {
      if (this.sequence || reducedMotion) return;
      this.activity = "none";
      this.sequence = "dog";
      this.seqStart = performance.now();
      this.seqPhase = 0;
      dogShownOnce = true;
      lastDogAt = Date.now();
    },
    /* On-screen 3D Energy-Tornado Superhero Transformation — zero chat announcement */
    startWardrobeSequence: function (targetIdx) {
      const nextIdx = typeof targetIdx === "number"
        ? ((targetIdx % OUTFIT_COUNT) + OUTFIT_COUNT) % OUTFIT_COUNT
        : (this.outfit + 1) % OUTFIT_COUNT;
      if (nextIdx === this.outfit) return;
      if (this.sequence || reducedMotion) {
        setOutfitInternal(nextIdx);
        return;
      }
      this.pendingOutfit = nextIdx;
      this.activity = "none";
      this.sequence = "wardrobe";
      this.seqStart = performance.now();
      this.seqPhase = 0;
    },
    /* Autonomous Spider-Turtle ceiling rappel */
    startSpidermanSequence: function () {
      if (this.sequence || reducedMotion) return;
      this.activity = "none";
      this.sequence = "spiderman";
      this.seqStart = performance.now();
      this.seqPhase = 0;
      spiderShownOnce = true;
    },
    startDentistSequence: function (reasonHtml) {
      if (this.sequence || reducedMotion) return;
      this.activity = "none";
      this.sequence = "dentist";
      this.seqStart = performance.now();
      this.seqPhase = 0;
      dentistShownOnce = true;
      this.dentistReason = reasonHtml || "diesem monatlichen Rohertrags-Abfluss";
      showBubble(
        "Offen gesprochen: <strong>Bei Zahnschmerzen wartet niemand, bis der Zahn von selbst heilt</strong>. Bei " +
          this.dentistReason +
          " gilt auf der Fläche exakt dasselbe.",
        "sad",
        [
          { label: "PDF-Auswertung sichern", onClick: triggerPdfModal, gold: true },
          { label: "2-Fotos-Check (0 €)", href: currentWaUrl(), external: true }
        ]
      );
    }
  };

  function requestAutonomousOutfit(targetIdx, useSpiderRappel) {
    if (!bot.ready || bot.sequence) return;
    const norm = ((targetIdx % OUTFIT_COUNT) + OUTFIT_COUNT) % OUTFIT_COUNT;
    if (norm === bot.outfit) return;
    const now = Date.now();
    if (now - lastOutfitAutoAt < 11000) return;
    lastOutfitAutoAt = now;
    desiredOutfit = norm;
    if (norm === 3 && useSpiderRappel && !spiderShownOnce) {
      bot.startSpidermanSequence();
    } else {
      bot.startWardrobeSequence(norm);
    }
  }

  function positionBubble() {
    if (!bubbleOpen) return;
    const bw = bubbleEl.offsetWidth || 320;
    const bh = bubbleEl.offsetHeight || 140;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let bx;
    let by;
    if (vw < 640) {
      bx = Math.max(10, vw - bw - 10);
      by = Math.max(76, bot.y - bh - 56);
    } else {
      bx = bot.x - bw - 62;
      if (bx < 14) bx = bot.x + 62;
      if (bx + bw > vw - 14) bx = Math.max(14, vw - bw - 14);
      by = bot.y - bh * 0.55;
      if (by < 76) by = 76;
      if (by + bh > vh - 24) by = Math.max(76, vh - bh - 24);
    }
    bubbleEl.style.transform = "translate3d(" + Math.round(bx) + "px," + Math.round(by) + "px,0)";
  }

  function renderChips(items) {
    chipsEl.innerHTML = "";
    items.forEach(function (item) {
      if (item.href) {
        const a = document.createElement("a");
        a.className = "astro-chip" + (item.gold ? " gold" : "");
        a.href = item.href;
        if (item.external) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.textContent = item.label;
        chipsEl.appendChild(a);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "astro-chip" + (item.gold ? " gold" : "");
        btn.textContent = item.label;
        btn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          lastInteractionAt = Date.now();
          item.onClick();
        });
        chipsEl.appendChild(btn);
      }
    });
  }

  function showBubble(html, mood, chips) {
    bubbleOpen = true;
    bubbleEl.classList.remove("hidden");
    msgEl.innerHTML = html;
    if (mood) bot.setMood(mood);
    if (chips) renderChips(chips);
    requestAnimationFrame(positionBubble);
  }

  function defaultChips() {
    if (isSaasPage) {
      return [
        { label: "Zum Retail-Rechner", href: "./index.html#rechner", gold: true },
        { label: "WhatsApp Austausch", href: WA_BASE, external: true }
      ];
    }
    return [
      { label: "Zahlen prüfen", onClick: checkLiveNumbers, gold: true },
      { label: "PDF-Auswertung", onClick: triggerPdfModal },
      { label: "2-Fotos-Check (0 €)", href: currentWaUrl(), external: true },
      { label: "SaaS-Ablösung", href: SAAS_URL }
    ];
  }

  function showSaasPitch() {
    bot.setActivity("laptop", 5500);
    showBubble(
      "Praxis-Fakt neben der Fläche: Viele Händler zahlen <strong>1.000 bis 4.000 € pro Monat</strong> für starre SaaS-Abos. Ein <strong>eigenes System</strong> gehört dauerhaft dir — mit 0 € Seat-Gebühren.",
      "point",
      [
        { label: "SaaS-Ersparnis rechnen", href: SAAS_URL, gold: true },
        { label: "PDF-Auswertung", onClick: triggerPdfModal },
        { label: "Zurück zum Store", onClick: checkLiveNumbers }
      ]
    );
  }

  function showKabinenInsight() {
    const m = getMetrics();
    bot.setActivity("laptop", 5500);
    showBubble(
      "Kabinen-Hebel live: <strong>+" +
        fmtNum2(m.targetUptUplift) +
        " Teile pro Bon</strong> bringen <strong>" +
        fmtEur(m.uptRevenueUplift, true) +
        " Zusatzumsatz/Monat</strong> und <strong>" +
        fmtEur(m.uptYearlyDb, true) +
        " Rohertrag/Jahr</strong> ohne 1 % Rabatt.",
      "happy",
      defaultChips()
    );
  }

  function checkLiveNumbers() {
    if (isSaasPage) {
      showSaasPitch();
      return;
    }
    const m = getMetrics();
    if (m.discountPct >= 15 && !dentistShownOnce) {
      bot.startDentistSequence("<strong>" + fmtNegEur(m.discountLoss) + " Rabatt-Erosion jeden Monat</strong>");
      return;
    }
    if (m.rentRatioPct > 12 && !dentistShownOnce) {
      bot.startDentistSequence("einer kritischen <strong>Mietquote von " + fmtPct1(m.rentRatioPct) + " %</strong>");
      return;
    }
    bot.setActivity("laptop", 5500);
    showBubble(
      "Deine Live-Zahlen: <strong>" +
        fmtNegEur(m.discountLoss) +
        "/Monat</strong> Rabatt-Verlust stehen gegen <strong>" +
        fmtEur(m.uptRevenueUplift, true) +
        "/Monat</strong> Kabinen-Uplift. Mietquote: <strong>" +
        fmtPct1(m.rentRatioPct) +
        " %</strong> (Store-Score: <strong>" +
        m.fitnessScore +
        "/100</strong>).",
      m.rentRatioPct > 12 || m.discountPct >= 12 ? "surprised" : "point",
      defaultChips()
    );
  }

  function syncReactorStatus(m) {
    if (!m) return;
    if (m.discountPct >= 15 || m.rentRatioPct > 12) {
      bot.reactorHex = 0xEF4444;
      if (liveDotEl) {
        liveDotEl.style.background = "#EF4444";
        liveDotEl.style.boxShadow = "0 0 9px #EF4444";
      }
    } else if (m.discountPct >= 10 || m.rentRatioPct > 9) {
      bot.reactorHex = 0xF59E0B;
      if (liveDotEl) {
        liveDotEl.style.background = "#F59E0B";
        liveDotEl.style.boxShadow = "0 0 9px #F59E0B";
      }
    } else {
      bot.reactorHex = 0x22C55E;
      if (liveDotEl) {
        liveDotEl.style.background = "#22C55E";
        liveDotEl.style.boxShadow = "0 0 9px #22C55E";
      }
    }
  }

  /* ==========================================================================
     AUTONOMOUS CONTEXT ENGINE: Superhero transformations, Panzer-Spin & Breakdance
     ========================================================================== */
  let calcDebounce = null;
  function handleCalculatorChange(sourceId, targetEl) {
    const m = getMetrics();
    syncReactorStatus(m);
    lastInteractionAt = Date.now();
    if (!bot.sequence) bot.setActivity("laptop", 5500);

    if (m.isComplete && !breakdanceShownOnce && !bot.sequence) {
      setTimeout(function () {
        if (!bot.sequence && !breakdanceShownOnce) bot.startBreakdanceSequence();
      }, 1100);
    } else if (m.isComplete && !dogShownOnce && !bot.sequence) {
      setTimeout(function () {
        if (!bot.sequence && !dogShownOnce) bot.startDogSequence();
      }, 1800);
    }

    clearTimeout(calcDebounce);
    calcDebounce = setTimeout(function () {
      if (bot.sequence) return;
      if (targetEl) {
        const card = targetEl.closest(".calc-card, .autopsie-box, .panel");
        if (card) bot.flyNearElement(card);
      }

      if (/Rabatt|Umsatz$|Marge/i.test(sourceId)) {
        if (m.discountPct >= 15) {
          requestAutonomousOutfit(3, true); // Spider-Turtle Superhero
          if (!dentistShownOnce) {
            setTimeout(function () {
              if (!bot.sequence && !dentistShownOnce) {
                bot.startDentistSequence("<strong>" + fmtNegEur(m.discountLoss) + " Rabatt-Verlust pro Monat</strong>");
              }
            }, 8600);
          }
        } else if (m.discountPct <= 5) {
          requestAutonomousOutfit(5, false); // Iron-Tech Mecha Turtle Superhero for strong margin protection!
          showBubble(
            "Starke Margen-Disziplin: Bei nur <strong>" + fmtPct1(m.discountPct) + " % Rabatt</strong> bleibt dein Deckungsbeitrag geschützt.",
            "happy",
            defaultChips()
          );
        } else {
          showBubble(
            "Bei <strong>" + fmtPct1(m.discountPct) + " % Rabatt</strong> fließen <strong>" + fmtNegEur(m.discountLoss) + "/Monat</strong> direkt aus dem Deckungsbeitrag. Schon 1 % weniger Rabatt sichert <strong>" + fmtEur(m.onePercentDiscountValue, true) + "</strong>.",
            m.discountPct >= 10 ? "shake" : "happy",
            defaultChips()
          );
        }
      } else if (/Miete|Flaeche|Umsatz2/i.test(sourceId)) {
        if (m.rentRatioPct > 12) {
          requestAutonomousOutfit(4, false); // Dark-Knight Cape Crusader Superhero
          showBubble(
            "Achtung bei der Fläche: <strong>" + fmtPct1(m.rentRatioPct) + " % Mietquote</strong> liegt deutlich über der 12-%-Schwelle. Prüfe unten in der Autopsie den Gegenhebel.",
            "surprised",
            defaultChips()
          );
        } else {
          showBubble(
            "Mietquote aktuell bei <strong>" + fmtPct1(m.rentRatioPct) + " %</strong> — ein sauberer Korridor für stabile Flächenproduktivität.",
            "happy",
            defaultChips()
          );
        }
      } else if (/Bons|Preis|Upt/i.test(sourceId)) {
        requestAutonomousOutfit(1, false); // B-Boy Street-Ninja on Kabinen-UPT
        showKabinenInsight();
        if (m.targetUptUplift >= 0.35 && !shellSpinShownOnce && !bot.sequence) {
          setTimeout(function () {
            if (!bot.sequence) bot.startShellSpinSequence();
          }, 900);
        }
      } else if (/Personal/i.test(sourceId)) {
        requestAutonomousOutfit(4, false);
      }
    }, 560);
  }

  function bindRetailInputs() {
    const ids = ["rUmsatz","nUmsatz","rRabatt","nRabatt","rMarge","nMarge","rFlaeche","nFlaeche","rMiete","nMiete","rUmsatz2","nUmsatz2","rBons","nBons","rPreis","nPreis","rUpt","nUpt","rPersonal","nPersonal"];
    ids.forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", function () {
        handleCalculatorChange(id, el);
      });
    });
    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setTimeout(function () { handleCalculatorChange("preset", btn); }, 80);
      });
    });
    document.querySelectorAll("[data-pdf], #openLeadModalBtn, #jpaDiagPdfBtn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lastInteractionAt = Date.now();
        requestAutonomousOutfit(2, false); // Executive Tuxedo Turtle
      });
    });
  }

  /* Scroll-based autonomous section choreography */
  let scrollTick = false;
  function evaluateScrollContext() {
    scrollTick = false;
    if (!bot.ready || bot.sequence || reducedMotion) return;
    const y = window.scrollY || 0;
    const vh = window.innerHeight || 800;
    const vw = window.innerWidth || 1200;

    const rechnerEl = document.getElementById("rechner");
    const autopsieEl = document.getElementById("autopsie-cockpit");
    const quickCheckEl = document.getElementById("quick-check");
    const cinemaEl = document.getElementById("jpa-cinema-story");

    if (vw >= 640) {
      if (y < vh * 0.8) {
        bot.flyTo(vw - 90, vh - 140);
      } else if (y > vh * 1.4 && y < vh * 2.6) {
        bot.flyTo(88, vh - 138);
      } else {
        bot.flyTo(vw - 88, vh - 138);
      }
    }

    const m = getMetrics();
    if (quickCheckEl && quickCheckEl.getBoundingClientRect().top < vh * 0.75) {
      requestAutonomousOutfit(2, false); // Executive Tuxedo Turtle
    } else if (autopsieEl && autopsieEl.getBoundingClientRect().top < vh * 0.75 && autopsieEl.getBoundingClientRect().bottom > 120) {
      requestAutonomousOutfit(4, false); // Dark-Knight Bat-Turtle Superhero
    } else if (rechnerEl && rechnerEl.getBoundingClientRect().top < vh * 0.65) {
      if (m.discountPct >= 15) {
        requestAutonomousOutfit(3, true); // Spider-Turtle Superhero
      } else {
        requestAutonomousOutfit(5, false); // Iron-Tech Mecha Turtle Superhero
      }
    } else if (cinemaEl && y > vh * 1.9 && y < vh * 3.8) {
      requestAutonomousOutfit(1, false); // B-Boy Street-Ninja on Urban Graffiti 19+ Jahre Chapter!
      if (!breakdanceShownOnce && y > vh * 2.4) {
        bot.startBreakdanceSequence();
      }
    } else if (y < vh * 0.35) {
      requestAutonomousOutfit(0, false); // Signature JPA Master Ninja Turtle
    }
  }

  window.addEventListener("scroll", function () {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(evaluateScrollContext);
    }
  }, { passive: true });

  function startIdleCycle() {
    clearInterval(idleTimer);
    if (reducedMotion) return;
    idleTimer = setInterval(function () {
      if (document.hidden || bot.sequence) return;
      const idleSecs = (Date.now() - lastInteractionAt) / 1000;
      if (idleSecs < 12) return;
      const step = idleStep % 5;
      idleStep++;
      if (step === 0) {
        bot.startShellSpinSequence();
      } else if (step === 1) {
        bot.startBreakdanceSequence();
      } else if (step === 2) {
        const nextHero = (bot.outfit + 1) % OUTFIT_COUNT;
        bot.startWardrobeSequence(nextHero);
      } else if (step === 3 && (Date.now() - lastDogAt > 75000) && window.scrollY > window.innerHeight * 0.9) {
        bot.startDogSequence();
      } else {
        bot.setActivity("tea", 7500);
        bot.setMood("happy", 4200);
      }
    }, 14500);
  }

  function handleBotClick() {
    lastInteractionAt = Date.now();
    if (bot.sequence) {
      bot.setMood("love", 2600);
      return;
    }
    clickCount++;
    if (!bubbleOpen) {
      checkLiveNumbers();
      if (clickCount % 2 === 0) {
        bot.startShellSpinSequence();
      }
      return;
    }
    // Interactive showcase cycle on repeated taps: Panzer-Spin -> Breakdance -> Superhero Morph!
    const stuntSlot = clickCount % 3;
    if (stuntSlot === 1) {
      bot.startShellSpinSequence();
    } else if (stuntSlot === 2) {
      bot.startBreakdanceSequence();
    } else {
      bot.startWardrobeSequence((bot.outfit + 1) % OUTFIT_COUNT);
    }
    const variants = [checkLiveNumbers, showKabinenInsight, showSaasPitch];
    variants[clickCount % variants.length]();
  }

  hitboxEl.addEventListener("click", handleBotClick);
  hitboxEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleBotClick();
    }
  });
  closeBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    bubbleOpen = false;
    bubbleEl.classList.add("hidden");
  });
  window.addEventListener("pointermove", function (e) {
    bot.pointerX = e.clientX;
    bot.pointerY = e.clientY;
  }, { passive: true });

  /* ==========================================================================
     ENTERPRISE THREE.JS 3D CHIBI NINJA TURTLE ENGINE (v270)
     Sculpted Carapace + Segmented Plastron + Silk Bandana + 6 Superhero Outfits
     ========================================================================== */
  function initThreeScene(THREE) {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch (_) {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const fov = 36;
    const camera = new THREE.PerspectiveCamera(fov, window.innerWidth / window.innerHeight, 10, 4000);

    function handleResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      const dist = (h / 2) / Math.tan((fov * Math.PI) / 180 / 2);
      camera.position.set(0, 0, dist);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      bot.parkCorner();
    }
    handleResize();
    window.addEventListener("resize", handleResize);

    function toWorld(sx, sy) {
      return { x: sx - window.innerWidth / 2, y: window.innerHeight / 2 - sy };
    }

    /* Pixar-Studio 3-Point + Rim Lighting for Tactile Turtle Skin & Glossy Carapace */
    scene.add(new THREE.HemisphereLight(0xF8FAFC, 0x1E293B, 1.48));
    const keyLight = new THREE.DirectionalLight(0xFFFBEB, 1.92);
    keyLight.position.set(270, 430, 560);
    scene.add(keyLight);

    const emeraldFill = new THREE.DirectionalLight(0xD1FAE5, 0.95);
    emeraldFill.position.set(-340, 180, 240);
    scene.add(emeraldFill);

    const goldRimLight = new THREE.DirectionalLight(0xFDE68A, 1.72);
    goldRimLight.position.set(90, 270, -350);
    scene.add(goldRimLight);

    const reactorLight = new THREE.PointLight(0xF59E0B, 0.85, 480);
    reactorLight.position.set(0, -12, 95);
    scene.add(reactorLight);

    /* ========================================================================
       1. PROCEDURAL PBR ORGANIC TURTLE-SKIN MICRO-PEBBLE MAPS (512x512 SEAMLESS)
       ======================================================================== */
    function buildNormalFromBump(bc, size, strength) {
      const bData = bc.getImageData(0, 0, size, size).data;
      const nrmCv = document.createElement("canvas");
      nrmCv.width = nrmCv.height = size;
      const nc = nrmCv.getContext("2d");
      const nImg = nc.createImageData(size, size);
      const nd = nImg.data;
      for (let y = 0; y < size; y++) {
        const ym = ((y - 1 + size) % size) * size;
        const yp = ((y + 1) % size) * size;
        const yc = y * size;
        for (let x = 0; x < size; x++) {
          const xm = (x - 1 + size) % size;
          const xp = (x + 1) % size;
          const hL = bData[(yc + xm) * 4] / 255;
          const hR = bData[(yc + xp) * 4] / 255;
          const hU = bData[(ym + x) * 4] / 255;
          const hD = bData[(yp + x) * 4] / 255;
          let nx = (hL - hR) * strength;
          let ny = (hU - hD) * strength;
          let nz = 1.0;
          const inv = 1.0 / Math.hypot(nx, ny, nz);
          nx *= inv; ny *= inv; nz *= inv;
          const idx = (yc + x) * 4;
          nd[idx]     = Math.round((nx * 0.5 + 0.5) * 255);
          nd[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
          nd[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
          nd[idx + 3] = 255;
        }
      }
      nc.putImageData(nImg, 0, 0);
      return nrmCv;
    }

    function makeTurtleSkinMaps() {
      const size = 512;
      const colCv = document.createElement("canvas");
      const bmpCv = document.createElement("canvas");
      colCv.width = bmpCv.width = size;
      colCv.height = bmpCv.height = size;
      const cc = colCv.getContext("2d");
      const bc = bmpCv.getContext("2d");

      const skinGrd = cc.createLinearGradient(0, 0, 0, size);
      skinGrd.addColorStop(0, "#5EEAD4");
      skinGrd.addColorStop(0.18, "#4ADE80");
      skinGrd.addColorStop(0.72, "#22C55E");
      skinGrd.addColorStop(1, "#16A34A");
      cc.fillStyle = skinGrd;
      cc.fillRect(0, 0, size, size);

      bc.fillStyle = "#707070";
      bc.fillRect(0, 0, size, size);

      let seed = 36019;
      function rnd() {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      }

      // Soft, tactile Pixar reptile micro-pebbles (subtle & cute, never rough or scary!)
      for (let i = 0; i < 1900; i++) {
        const x = rnd() * size;
        const y = rnd() * size;
        const r = 2.2 + rnd() * 3.4;
        const bright = rnd() > 0.42;
        [[0, 0], [x > size - 12 ? -size : (x < 12 ? size : 0), 0]].forEach(function (ofs) {
          if (ofs[0] !== 0 && x >= 12 && x <= size - 12) return;
          cc.fillStyle = bright ? "rgba(187, 247, 208, 0.16)" : "rgba(21, 128, 61, 0.15)";
          cc.beginPath();
          cc.arc(x + ofs[0], y, r, 0, Math.PI * 2);
          cc.fill();

          const g = bc.createRadialGradient(x + ofs[0] - r * 0.2, y - r * 0.2, 0.4, x + ofs[0], y, r);
          g.addColorStop(0, "rgba(225,225,225,0.65)");
          g.addColorStop(1, "rgba(95,95,95,0)");
          bc.fillStyle = g;
          bc.beginPath();
          bc.arc(x + ofs[0], y, r, 0, Math.PI * 2);
          bc.fill();
        });
      }

      const nrmCv = buildNormalFromBump(bc, size, 1.35);
      const colorTex = new THREE.CanvasTexture(colCv);
      colorTex.colorSpace = THREE.SRGBColorSpace;
      colorTex.wrapS = colorTex.wrapT = THREE.RepeatWrapping;
      colorTex.repeat.set(1.8, 1.6);

      const bumpTex = new THREE.CanvasTexture(bmpCv);
      bumpTex.wrapS = bumpTex.wrapT = THREE.RepeatWrapping;
      bumpTex.repeat.set(1.8, 1.6);

      const normalTex = new THREE.CanvasTexture(nrmCv);
      normalTex.wrapS = normalTex.wrapT = THREE.RepeatWrapping;
      normalTex.repeat.set(1.8, 1.6);

      return { colorTex: colorTex, bumpTex: bumpTex, normalTex: normalTex };
    }

    /* ========================================================================
       2. SCULPTED HEXAGONAL TURTLE CARAPACE (BACK SHELL) PBR TEXTURE + NORMAL
       ======================================================================== */
    function makeCarapaceMaps(primaryHex, ridgeHex, accentHex) {
      const size = 1024;
      const colCv = document.createElement("canvas");
      const bmpCv = document.createElement("canvas");
      colCv.width = bmpCv.width = size;
      colCv.height = bmpCv.height = size;
      const cx = colCv.getContext("2d");
      const bx = bmpCv.getContext("2d");

      const bg = cx.createRadialGradient(512, 512, 40, 512, 512, 520);
      bg.addColorStop(0, primaryHex || "#3F6212");
      bg.addColorStop(0.65, ridgeHex || "#273B09");
      bg.addColorStop(1, "#141E05");
      cx.fillStyle = bg;
      cx.fillRect(0, 0, size, size);

      bx.fillStyle = "#B8B8B8";
      bx.fillRect(0, 0, size, size);

      function drawHexScute(px, py, radius) {
        cx.save();
        bx.save();
        cx.beginPath();
        bx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i + Math.PI / 6;
          const vx = px + Math.cos(a) * radius;
          const vy = py + Math.sin(a) * radius;
          if (i === 0) { cx.moveTo(vx, vy); bx.moveTo(vx, vy); }
          else { cx.lineTo(vx, vy); bx.lineTo(vx, vy); }
        }
        cx.closePath();
        bx.closePath();

        const scGrd = cx.createRadialGradient(px - radius * 0.15, py - radius * 0.15, 6, px, py, radius);
        scGrd.addColorStop(0, accentHex || "#65A30D");
        scGrd.addColorStop(0.7, primaryHex || "#365314");
        scGrd.addColorStop(1, "#1A2E05");
        cx.fillStyle = scGrd;
        cx.fill();
        cx.lineWidth = 14;
        cx.strokeStyle = "#111C04";
        cx.stroke();

        // Concentric turtle scute growth rings
        for (let rStep = 0.72; rStep >= 0.36; rStep -= 0.18) {
          cx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i + Math.PI / 6;
            const vx = px + Math.cos(a) * radius * rStep;
            const vy = py + Math.sin(a) * radius * rStep;
            if (i === 0) cx.moveTo(vx, vy); else cx.lineTo(vx, vy);
          }
          cx.closePath();
          cx.lineWidth = 3;
          cx.strokeStyle = "rgba(254, 240, 138, 0.14)";
          cx.stroke();
        }

        // Deep bevel seam in bump map
        const bGrd = bx.createRadialGradient(px, py, radius * 0.1, px, py, radius);
        bGrd.addColorStop(0, "#FFFFFF");
        bGrd.addColorStop(0.84, "#D4D4D4");
        bGrd.addColorStop(1, "#262626");
        bx.fillStyle = bGrd;
        bx.fill();
        bx.lineWidth = 16;
        bx.strokeStyle = "#181818";
        bx.stroke();

        cx.restore();
        bx.restore();
      }

      // Center vertebral scutes + surrounding costal ring scutes
      drawHexScute(512, 512, 138);
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI / 3) * i;
        drawHexScute(512 + Math.cos(ang) * 238, 512 + Math.sin(ang) * 238, 126);
      }
      for (let i = 0; i < 12; i++) {
        const ang = (Math.PI / 6) * i;
        drawHexScute(512 + Math.cos(ang) * 430, 512 + Math.sin(ang) * 430, 96);
      }

      const nrmCv = buildNormalFromBump(bx, size, 2.6);
      const colorTex = new THREE.CanvasTexture(colCv);
      colorTex.colorSpace = THREE.SRGBColorSpace;
      const bumpTex = new THREE.CanvasTexture(bmpCv);
      const normalTex = new THREE.CanvasTexture(nrmCv);
      return { colorTex: colorTex, bumpTex: bumpTex, normalTex: normalTex };
    }

    /* ========================================================================
       3. SEGMENTED GOLDEN-CREAM TURTLE PLASTRON (FRONT BELLY PLATE) TEXTURE
       ======================================================================== */
    function makePlastronTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024;
      cv.height = 1024;
      const cx = cv.getContext("2d");

      const grd = cx.createRadialGradient(512, 460, 60, 512, 512, 520);
      grd.addColorStop(0, "#FEF3C7");
      grd.addColorStop(0.65, "#FDE68A");
      grd.addColorStop(1, "#D97706");
      cx.fillStyle = grd;
      cx.fillRect(0, 0, 1024, 1024);

      // Outer chamfer frame
      cx.strokeStyle = "#92400E";
      cx.lineWidth = 26;
      cx.beginPath();
      cx.ellipse(512, 512, 410, 445, 0, 0, Math.PI * 2);
      cx.stroke();

      // Center vertical sternum seam + 3 horizontal abdominal plate seams
      cx.strokeStyle = "rgba(146, 64, 14, 0.72)";
      cx.lineWidth = 16;
      cx.lineCap = "round";
      cx.beginPath();
      cx.moveTo(512, 95);
      cx.lineTo(512, 930);
      cx.stroke();

      [295, 512, 725].forEach(function (yy) {
        cx.beginPath();
        cx.moveTo(140, yy);
        cx.quadraticCurveTo(512, yy + 26, 884, yy);
        cx.stroke();
      });

      // Subtle glossy highlight along upper plates
      const hi = cx.createLinearGradient(0, 90, 0, 450);
      hi.addColorStop(0, "rgba(255,255,255,0.42)");
      hi.addColorStop(1, "rgba(255,255,255,0)");
      cx.fillStyle = hi;
      cx.beginPath();
      cx.ellipse(512, 300, 330, 180, 0, 0, Math.PI * 2);
      cx.fill();

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    const skinMaps = makeTurtleSkinMaps();
    const shellMaps = makeCarapaceMaps("#3F6212", "#263C08", "#65A30D");
    const plastronTex = makePlastronTex();

    /* Core Enterprise Materials */
    const turtleSkinMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      map: skinMaps.colorTex,
      bumpMap: skinMaps.bumpTex,
      bumpScale: 0.85,
      normalMap: skinMaps.normalTex,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.46,
      metalness: 0.02,
      clearcoat: 0.24,
      clearcoatRoughness: 0.35,
      sheen: 0.55,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color(0xBBF7D0)
    });

    const carapaceMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      map: shellMaps.colorTex,
      bumpMap: shellMaps.bumpTex,
      bumpScale: 2.2,
      normalMap: shellMaps.normalTex,
      normalScale: new THREE.Vector2(1.45, 1.45),
      roughness: 0.32,
      metalness: 0.14,
      clearcoat: 0.68,
      clearcoatRoughness: 0.22
    });

    const shellRimMat = new THREE.MeshPhysicalMaterial({
      color: 0xD97706,
      roughness: 0.34,
      metalness: 0.28,
      clearcoat: 0.55
    });

    const plastronMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      map: plastronTex,
      roughness: 0.36,
      metalness: 0.05,
      clearcoat: 0.42
    });

    const bandanaMat = new THREE.MeshPhysicalMaterial({
      color: 0xF59E0B,
      roughness: 0.42,
      metalness: 0.08,
      sheen: 0.85,
      sheenRoughness: 0.3,
      sheenColor: new THREE.Color(0xFEF08A)
    });

    const wrapBandMat = new THREE.MeshStandardMaterial({
      color: 0xF59E0B,
      roughness: 0.55,
      metalness: 0.12
    });

    const leatherBeltMat = new THREE.MeshPhysicalMaterial({
      color: 0x451A03,
      roughness: 0.44,
      clearcoat: 0.38
    });

    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFDF9,
      roughness: 0.14,
      clearcoat: 0.9
    });
    const brushedGoldMat = new THREE.MeshStandardMaterial({
      color: 0xE5AE47,
      roughness: 0.22,
      metalness: 0.88
    });
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x141720,
      roughness: 0.22,
      metalness: 0.24,
      clearcoat: 0.85
    });
    const reactorCoreMat = new THREE.MeshBasicMaterial({
      color: 0x22C55E,
      transparent: true,
      opacity: 0.96,
      toneMapped: false
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xE2E8F0,
      roughness: 0.16,
      metalness: 0.88
    });
    const leatherMat = new THREE.MeshPhysicalMaterial({
      color: 0xB91C1C,
      roughness: 0.38,
      clearcoat: 0.45
    });

    /* ========================================================================
       4. KAWAII PIXAR NINJA-TURTLE FACE & SILK BANDANA EYE-MASK CANVAS (1024x512)
       ======================================================================== */
    const visorCanvas = document.createElement("canvas");
    visorCanvas.width = 512;
    visorCanvas.height = 256;
    const vctx = visorCanvas.getContext("2d");
    vctx.scale(0.5, 0.5);
    const visorTex = new THREE.CanvasTexture(visorCanvas);
    visorTex.colorSpace = THREE.SRGBColorSpace;
    let lastVisorKey = "";

    const MASK_PALETTES = [
      { top: "#FBBF24", mid: "#F59E0B", bot: "#B45309", stroke: "#78350F" }, // 0: JPA Gold Master Ninja
      { top: "#22D3EE", mid: "#06B6D4", bot: "#0E7490", stroke: "#164E63" }, // 1: B-Boy Cyan Street Ninja
      { top: "#1E293B", mid: "#0F172A", bot: "#020617", stroke: "#F59E0B" }, // 2: Executive Tuxedo Silk Mask
      { top: "#F43F5E", mid: "#E11D48", bot: "#9F1239", stroke: "#090B10" }, // 3: Spider-Turtle Superhero
      { top: "#27272A", mid: "#18181B", bot: "#09090B", stroke: "#F59E0B" }, // 4: Dark-Knight Bat-Turtle
      { top: "#FACC15", mid: "#EAB308", bot: "#A16207", stroke: "#EF4444" }  // 5: Iron-Turtle Mecha Hero
    ];

    function drawPixarTurtleEye(cx, cy, rx, ry, blink, mood) {
      vctx.save();
      const openRy = Math.max(8, ry * (1 - blink));
      if (blink > 0.72) {
        vctx.strokeStyle = "#064E3B";
        vctx.lineWidth = 20;
        vctx.lineCap = "round";
        vctx.beginPath();
        vctx.arc(cx, cy + 8, rx * 0.85, 0.15 * Math.PI, 0.85 * Math.PI);
        vctx.stroke();
        vctx.restore();
        return;
      }

      // Crisp white Pixar sclera outer rim so Ninja Turtle eyes pop brilliantly against the silk mask!
      vctx.fillStyle = "#FFFFFF";
      vctx.beginPath();
      vctx.ellipse(cx, cy, rx + 14, openRy + 10, 0, 0, Math.PI * 2);
      vctx.fill();
      vctx.lineWidth = 8;
      vctx.strokeStyle = "rgba(9, 11, 16, 0.55)";
      vctx.stroke();

      // Rich Warm Amber-Hazel / Emerald Pixar Iris
      const irisRx = rx * 0.82;
      const irisRy = openRy * 0.88;
      const eyeGrd = vctx.createLinearGradient(cx, cy - irisRy, cx, cy + irisRy);
      eyeGrd.addColorStop(0, "#1C1917");
      eyeGrd.addColorStop(0.45, "#78350F");
      eyeGrd.addColorStop(1, mood === "surprised" ? "#38BDF8" : "#F59E0B");
      vctx.fillStyle = eyeGrd;
      vctx.beginPath();
      vctx.ellipse(cx, cy + 2, irisRx, irisRy, 0, 0, Math.PI * 2);
      vctx.fill();

      // Golden lower crescent sparkle inside iris
      const glowGrd = vctx.createRadialGradient(cx, cy + irisRy * 0.42, 4, cx, cy + irisRy * 0.3, irisRx * 0.8);
      glowGrd.addColorStop(0, "rgba(254, 240, 138, 0.86)");
      glowGrd.addColorStop(1, "rgba(254, 240, 138, 0)");
      vctx.fillStyle = glowGrd;
      vctx.beginPath();
      vctx.ellipse(cx, cy + irisRy * 0.25, irisRx * 0.74, irisRy * 0.52, 0, 0, Math.PI * 2);
      vctx.fill();

      // Deep pupil
      vctx.fillStyle = "#090B10";
      vctx.beginPath();
      vctx.ellipse(cx, cy, irisRx * 0.54, irisRy * 0.56, 0, 0, Math.PI * 2);
      vctx.fill();

      // Triple Pixar Studio Catchlights
      vctx.fillStyle = "#FFFFFF";
      vctx.beginPath();
      vctx.ellipse(cx + 22, cy - irisRy * 0.36, 23, Math.max(9, irisRy * 0.26), -0.25, 0, Math.PI * 2);
      vctx.fill();
      vctx.beginPath();
      vctx.arc(cx - 22, cy + irisRy * 0.32, 11, 0, Math.PI * 2);
      vctx.fill();
      vctx.beginPath();
      vctx.arc(cx + 26, cy + irisRy * 0.16, 5.5, 0, Math.PI * 2);
      vctx.fill();

      vctx.restore();
    }

    function drawVisor(mood, blink, lookX, lookY) {
      const key = bot.outfit + "|" + mood + "|" + blink.toFixed(1) + "|" + lookX.toFixed(1) + "|" + lookY.toFixed(1);
      if (key === lastVisorKey) return;
      lastVisorKey = key;

      vctx.clearRect(0, 0, 1024, 512);

      const ox = lookX * 26;
      const oy = lookY * 15;
      const lx = 330 + ox;
      const rx = 694 + ox;
      const ey = 216 + oy;

      /* Sculpted Wrap-Around Ninja Mask Band across the Eye-Zone (seamless feather into 3D Bandana Ring) */
      const pal = MASK_PALETTES[bot.outfit] || MASK_PALETTES[0];
      vctx.save();
      const maskGrd = vctx.createLinearGradient(0, 96, 0, 324);
      maskGrd.addColorStop(0, pal.top);
      maskGrd.addColorStop(0.5, pal.mid);
      maskGrd.addColorStop(1, pal.bot);
      vctx.fillStyle = maskGrd;
      vctx.beginPath();
      vctx.moveTo(40, 145);
      vctx.quadraticCurveTo(310, 95, 512, 128);
      vctx.quadraticCurveTo(714, 95, 984, 145);
      vctx.quadraticCurveTo(1008, 224, 980, 292);
      vctx.quadraticCurveTo(714, 334, 512, 294);
      vctx.quadraticCurveTo(310, 334, 44, 292);
      vctx.quadraticCurveTo(16, 224, 40, 145);
      vctx.closePath();
      vctx.fill();
      vctx.lineWidth = 8;
      vctx.strokeStyle = pal.stroke;
      vctx.stroke();

      // Subtle silk cloth fold lines on mask bridge
      vctx.strokeStyle = "rgba(255,255,255,0.24)";
      vctx.lineWidth = 5;
      vctx.beginPath();
      vctx.moveTo(458, 178);
      vctx.quadraticCurveTo(512, 165, 566, 178);
      vctx.stroke();
      vctx.restore();

      /* Superhero Special Eyes (Spider-Turtle, Bat-Turtle, Iron-Turtle) */
      if (bot.outfit === 3) {
        const squint = Math.max(0.25, 1 - blink * 0.85);
        [[-1, lx, ey + 4], [1, rx, ey + 4]].forEach(function (pair) {
          const dir = pair[0], cx = pair[1], cy = pair[2];
          vctx.save();
          vctx.translate(cx, cy);
          vctx.rotate(dir * -0.17);
          vctx.scale(1, squint);
          vctx.beginPath();
          vctx.ellipse(0, 0, 108, 86, 0, 0, Math.PI * 2);
          vctx.fillStyle = "#FFFFFF";
          vctx.fill();
          vctx.lineWidth = 24;
          vctx.strokeStyle = "#090B10";
          vctx.stroke();
          vctx.restore();
        });
      } else if (bot.outfit === 5) {
        // Iron-Tech Glowing Cyan-White Hero Visor Eyes!
        const squint = Math.max(0.2, 1 - blink * 0.85);
        [[-1, lx, ey + 4], [1, rx, ey + 4]].forEach(function (pair) {
          const dir = pair[0], cx = pair[1], cy = pair[2];
          vctx.save();
          vctx.translate(cx, cy);
          vctx.rotate(dir * 0.11);
          vctx.scale(1, squint);
          vctx.shadowColor = "#38BDF8";
          vctx.shadowBlur = 28;
          vctx.fillStyle = "#E0F2FE";
          vctx.strokeStyle = "#0284C7";
          vctx.lineWidth = 10;
          vctx.beginPath();
          vctx.roundRect(-96, -42, 192, 84, 24);
          vctx.fill();
          vctx.stroke();
          vctx.restore();
        });
      } else if (bot.outfit === 4 && mood !== "love" && mood !== "happy") {
        // Cute Pixar Dark-Knight glowing white eyes with expressive pupils
        [lx, rx].forEach(function (cx) {
          vctx.fillStyle = "#FFFFFF";
          vctx.beginPath();
          vctx.ellipse(cx, ey, 84, Math.max(10, 70 * (1 - blink)), 0, 0, Math.PI * 2);
          vctx.fill();
          if (blink < 0.6) {
            vctx.fillStyle = "#090B10";
            vctx.beginPath();
            vctx.arc(cx, ey, 34, 0, Math.PI * 2);
            vctx.fill();
            vctx.fillStyle = "#FFFFFF";
            vctx.beginPath();
            vctx.arc(cx + 13, ey - 13, 12, 0, Math.PI * 2);
            vctx.fill();
          }
        });
      } else if (mood === "love") {
        [lx, rx].forEach(function (cx) {
          drawPixarTurtleEye(cx, ey, 82, 88, 0, "normal");
          vctx.save();
          vctx.translate(cx, ey + 5);
          vctx.fillStyle = "#FB7185";
          vctx.beginPath();
          vctx.moveTo(0, 32);
          vctx.bezierCurveTo(-44, -8, -40, -48, 0, -16);
          vctx.bezierCurveTo(40, -48, 44, -8, 0, 32);
          vctx.fill();
          vctx.restore();
        });
      } else if (mood === "happy" || mood === "nod") {
        vctx.strokeStyle = "#FFFFFF";
        vctx.lineWidth = 24;
        vctx.lineCap = "round";
        [lx, rx].forEach(function (cx) {
          vctx.beginPath();
          vctx.arc(cx, ey + 24, 62, Math.PI * 1.15, Math.PI * 1.85);
          vctx.stroke();
        });
      } else if (mood === "sad" || mood === "shake") {
        [lx, rx].forEach(function (cx) {
          drawPixarTurtleEye(cx, ey + 5, 80, 84, blink * 0.4, "normal");
        });
      } else {
        [lx, rx].forEach(function (cx) {
          drawPixarTurtleEye(cx, ey, 84, 90, blink, mood);
        });
      }

      /* Cute Warm Peach-Coral Blush Cheeks on Lower Jade Turtle Cheeks */
      const blushAlpha = (mood === "love" || mood === "happy" || mood === "wave") ? 0.64 : 0.44;
      [[204 + ox * 0.5, 348 + oy * 0.4], [820 + ox * 0.5, 348 + oy * 0.4]].forEach(function (pt) {
        const bGrd = vctx.createRadialGradient(pt[0], pt[1], 6, pt[0], pt[1], 80);
        bGrd.addColorStop(0, "rgba(251, 113, 133, " + blushAlpha + ")");
        bGrd.addColorStop(1, "rgba(251, 113, 133, 0)");
        vctx.fillStyle = bGrd;
        vctx.beginPath();
        vctx.ellipse(pt[0], pt[1], 80, 46, 0, 0, Math.PI * 2);
        vctx.fill();
      });

      /* Cute Tiny Turtle Nostril Dots + Expressive Chibi Ninja Grin! */
      const mx = 512 + ox * 0.45;
      const my = 382 + oy * 0.45;
      if (bot.outfit !== 3) {
        vctx.fillStyle = "rgba(6, 78, 59, 0.72)";
        vctx.beginPath();
        vctx.ellipse(mx - 18, my - 46, 6.5, 4.8, -0.3, 0, Math.PI * 2);
        vctx.ellipse(mx + 18, my - 46, 6.5, 4.8, 0.3, 0, Math.PI * 2);
        vctx.fill();

        vctx.strokeStyle = "#064E3B";
        vctx.lineWidth = 14;
        vctx.lineCap = "round";
        vctx.lineJoin = "round";

        if (mood === "surprised") {
          vctx.fillStyle = "#FB7185";
          vctx.beginPath();
          vctx.ellipse(mx, my + 4, 20, 24, 0, 0, Math.PI * 2);
          vctx.fill();
          vctx.stroke();
        } else if (mood === "sad" || mood === "shake") {
          vctx.beginPath();
          vctx.arc(mx, my + 24, 30, Math.PI * 1.18, Math.PI * 1.82);
          vctx.stroke();
        } else if (mood === "happy" || mood === "love" || mood === "wave") {
          // Big joyful Ninja Turtle D-smile with cute white tooth band & rosy tongue!
          vctx.fillStyle = "#7F1D1D";
          vctx.beginPath();
          vctx.arc(mx, my - 6, 48, 0.06 * Math.PI, 0.94 * Math.PI);
          vctx.closePath();
          vctx.fill();

          vctx.fillStyle = "#FB7185";
          vctx.beginPath();
          vctx.ellipse(mx, my + 24, 26, 14, 0, 0, Math.PI * 2);
          vctx.fill();

          vctx.fillStyle = "#FFFFFF";
          vctx.beginPath();
          vctx.roundRect(mx - 36, my - 7, 72, 14, 5);
          vctx.fill();

          vctx.beginPath();
          vctx.arc(mx, my - 6, 48, 0.06 * Math.PI, 0.94 * Math.PI);
          vctx.stroke();
        } else {
          // Confident cute asymmetric Chibi Ninja Turtle smirk-smile!
          vctx.beginPath();
          vctx.moveTo(mx - 48, my - 4);
          vctx.quadraticCurveTo(mx + 4, my + 28, mx + 54, my - 12);
          vctx.stroke();

          // Cute tiny white ninja fang/tooth glint on the smirk corner
          vctx.fillStyle = "#FFFFFF";
          vctx.beginPath();
          vctx.moveTo(mx + 22, my + 4);
          vctx.lineTo(mx + 38, my - 2);
          vctx.lineTo(mx + 30, my + 14);
          vctx.closePath();
          vctx.fill();
        }
      }

      visorTex.needsUpdate = true;
    }

    drawVisor("normal", 0, 0, 0);

    /* ========================================================================
       5. 3D CHIBI NINJA TURTLE CHARACTER RIG
       ======================================================================== */
    const actorRoot = new THREE.Group();
    const baseScale = window.innerWidth < 640 ? 0.78 : 1.02;
    actorRoot.scale.setScalar(baseScale);
    scene.add(actorRoot);

    const bodyRig = new THREE.Group();
    actorRoot.add(bodyRig);

    /* Ground Hover & Breakdance Spin Floor Halo */
    const hoverHaloMat = new THREE.MeshBasicMaterial({
      color: 0xF59E0B,
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide
    });
    const hoverHalo = new THREE.Mesh(new THREE.RingGeometry(13, 21, 36), hoverHaloMat);
    hoverHalo.rotation.x = Math.PI / 2;
    hoverHalo.position.set(0, -48, 0);
    bodyRig.add(hoverHalo);

    /* Dynamic Cyclone Spin-Ring (lights up during Panzer-Spin, Breakdance & Superhero Morph!) */
    const spinAuraGroup = new THREE.Group();
    spinAuraGroup.visible = false;
    const spinRingOuterMat = new THREE.MeshBasicMaterial({
      color: 0xFACC15,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    const spinRingInnerMat = new THREE.MeshBasicMaterial({
      color: 0x38BDF8,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    const spinRingOuter = new THREE.Mesh(new THREE.TorusGeometry(33, 1.8, 12, 48), spinRingOuterMat);
    spinRingOuter.rotation.x = Math.PI / 2;
    const spinRingInner = new THREE.Mesh(new THREE.TorusGeometry(26, 1.3, 12, 40), spinRingInnerMat);
    spinRingInner.rotation.x = Math.PI / 2 + 0.32;
    spinAuraGroup.add(spinRingOuter, spinRingInner);
    bodyRig.add(spinAuraGroup);

    /* Chubby Jade Turtle Torso + Retractable UpperBody Container (for Panzer-Spin Tuck-In!) */
    const torsoGeo = new THREE.SphereGeometry(20.6, 38, 32, -Math.PI / 2, Math.PI * 2);
    torsoGeo.scale(1.04, 1.05, 0.88);
    const torsoMat = turtleSkinMat.clone();
    const headMat = turtleSkinMat.clone();
    const limbMat = turtleSkinMat.clone();

    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
    torsoMesh.position.set(0, -14, 0);
    bodyRig.add(torsoMesh);

    /* Sculpted 3D Segmented Front Plastron (Belly Armor Plate) */
    const plastronMesh = new THREE.Mesh(new THREE.SphereGeometry(17.4, 34, 28), plastronMat);
    plastronMesh.scale.set(0.98, 1.08, 0.44);
    plastronMesh.position.set(0, -14.2, 13.8);
    bodyRig.add(plastronMesh);

    /* Sculpted 3D Back Carapace (Turtle Shell Dome + Raised Marginal Rim + Crossed Ninja Katana) */
    const shellGroup = new THREE.Group();
    shellGroup.position.set(0, -13.2, -7.2);
    bodyRig.add(shellGroup);

    const carapaceDomeGeo = new THREE.SphereGeometry(24.6, 44, 32, 0, Math.PI * 2, 0, Math.PI * 0.56);
    carapaceDomeGeo.scale(0.98, 1.12, 0.82);
    const carapaceDome = new THREE.Mesh(carapaceDomeGeo, carapaceMat);
    carapaceDome.rotation.x = -Math.PI / 2;
    shellGroup.add(carapaceDome);

    const carapaceRim = new THREE.Mesh(new THREE.TorusGeometry(23.2, 2.55, 16, 44), shellRimMat);
    carapaceRim.scale.set(0.97, 1.12, 1.0);
    carapaceRim.position.set(0, 0, -1.2);
    shellGroup.add(carapaceRim);

    // Solid 3D rounded cream plastron underside closing the shell from every 360° Panzer-Spin angle!
    const shellBackPlate = new THREE.Mesh(new THREE.SphereGeometry(22.8, 32, 18), plastronMat);
    shellBackPlate.scale.set(0.96, 1.11, 0.22);
    shellBackPlate.position.set(0, 0, -1.0);
    shellGroup.add(shellBackPlate);

    /* Twin Crossed Ninja Katana / Nunchaku Hilts Holstered on Back of Carapace */
    const ninjaWeaponsGroup = new THREE.Group();
    ninjaWeaponsGroup.position.set(0, 4, -18.5);
    shellGroup.add(ninjaWeaponsGroup);
    const hiltWrapMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.72 });
    const scabbardMat = new THREE.MeshPhysicalMaterial({ color: 0x0F172A, roughness: 0.32, clearcoat: 0.7 });
    [-1, 1].forEach(function (dir) {
      const sword = new THREE.Group();
      sword.rotation.z = dir * -0.46;
      sword.position.set(dir * 2.2, 0, dir * 0.8);
      const sheath = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.45, 36, 14), scabbardMat);
      sheath.position.y = -4;
      sword.add(sheath);
      const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 1.2, 18), brushedGoldMat);
      tsuba.position.y = 14.2;
      sword.add(tsuba);
      const tsuka = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.65, 12.5, 14), hiltWrapMat);
      tsuka.position.y = 20.8;
      sword.add(tsuka);
      const pommel = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 1.6, 14), brushedGoldMat);
      pommel.position.y = 27.2;
      sword.add(pommel);
      ninjaWeaponsGroup.add(sword);
    });

    /* Leather Ninja Utility Belt + Polished Gold JPA Medallion Buckle */
    const ninjaBeltGroup = new THREE.Group();
    const beltTorus = new THREE.Mesh(new THREE.TorusGeometry(19.2, 2.25, 14, 40), leatherBeltMat);
    beltTorus.scale.set(1.04, 0.92, 1);
    beltTorus.rotation.x = Math.PI / 2;
    beltTorus.position.set(0, -19.5, 0.8);
    ninjaBeltGroup.add(beltTorus);

    // Diagonal leather sword strap across plastron
    const sashTorus = new THREE.Mesh(new THREE.TorusGeometry(19.4, 1.35, 12, 36), leatherBeltMat);
    sashTorus.scale.set(0.96, 1.05, 0.86);
    sashTorus.rotation.set(0.45, 0.55, 0.72);
    sashTorus.position.set(0, -12.5, 0.5);
    ninjaBeltGroup.add(sashTorus);

    const buckleDisc = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 2.4, 24), brushedGoldMat);
    buckleDisc.rotation.x = Math.PI / 2;
    buckleDisc.position.set(0, -19.5, 20.9);
    ninjaBeltGroup.add(buckleDisc);

    const buckleInner = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 2.7, 24), obsidianMat);
    buckleInner.rotation.x = Math.PI / 2;
    buckleInner.position.set(0, -19.5, 21.0);
    ninjaBeltGroup.add(buckleInner);

    const chestCore = new THREE.Mesh(new THREE.CircleGeometry(2.3, 20), reactorCoreMat);
    chestCore.position.set(0, -19.5, 22.45);
    ninjaBeltGroup.add(chestCore);
    bodyRig.add(ninjaBeltGroup);

    /* Cute Stubby Green Turtle Tail under Rear Shell */
    const turtleTail = new THREE.Group();
    turtleTail.position.set(0, -29.5, -13.5);
    const tailCone = new THREE.Mesh(new THREE.ConeGeometry(4.2, 11.5, 16), limbMat);
    tailCone.rotation.x = -1.15;
    tailCone.position.set(0, -2, -4);
    turtleTail.add(tailCone);
    bodyRig.add(turtleTail);

    /* Sleek Shell Micro-Thrusters tucked neatly under Lower Carapace Rim */
    const jetpack = new THREE.Group();
    jetpack.position.set(0, -23.5, -15.5);
    bodyRig.add(jetpack);
    const nozzleL = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 3.1, 4.6, 16), brushedGoldMat);
    nozzleL.position.set(-6.8, -5.0, 0);
    jetpack.add(nozzleL);
    const nozzleR = nozzleL.clone();
    nozzleR.position.x = 6.8;
    jetpack.add(nozzleR);

    const flameOuterMat = new THREE.MeshBasicMaterial({ color: 0xF59E0B, transparent: true, opacity: 0.65 });
    const flameInnerMat = new THREE.MeshBasicMaterial({ color: 0xFEF08A, transparent: true, opacity: 0.92 });
    const flameL = new THREE.Group();
    flameL.position.set(-6.8, -11.5, 0);
    const flameOuterL = new THREE.Mesh(new THREE.ConeGeometry(2.9, 11.0, 16), flameOuterMat);
    flameOuterL.rotation.x = Math.PI;
    const flameInnerL = new THREE.Mesh(new THREE.ConeGeometry(1.6, 7.2, 12), flameInnerMat);
    flameInnerL.rotation.x = Math.PI;
    flameInnerL.position.y = 1.4;
    flameL.add(flameOuterL, flameInnerL);
    jetpack.add(flameL);
    const flameR = flameL.clone();
    flameR.position.x = 6.8;
    jetpack.add(flameR);

    /* ========================================================================
       6. CHIBI NINJA TURTLE HEAD + 3D SILK BANDANA KNOT & FLOWING RIBBON TAILS
       ======================================================================== */
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 21.5, 1.5);
    bodyRig.add(headGroup);

    // Wide chibi turtle head + subtle chubby lower cheek puff
    const headGeo = new THREE.SphereGeometry(26.8, 44, 38, -Math.PI / 2, Math.PI * 2);
    headGeo.scale(1.19, 0.95, 1.04);
    headGroup.add(new THREE.Mesh(headGeo, headMat));

    const lowerCheeksGeo = new THREE.SphereGeometry(22.5, 34, 26, -Math.PI / 2, Math.PI * 2);
    lowerCheeksGeo.scale(1.32, 0.62, 1.05);
    const lowerCheeksMesh = new THREE.Mesh(lowerCheeksGeo, headMat);
    lowerCheeksMesh.position.set(0, -6.5, 3.2);
    headGroup.add(lowerCheeksMesh);

    // 3D Sculpted Silk Bandana Back-Arc Strap (wraps sides & back only so front Pixar eyes are 100% unobstructed!)
    const bandanaGroup = new THREE.Group();
    headGroup.add(bandanaGroup);

    const headbandStrap = new THREE.Mesh(
      new THREE.CylinderGeometry(27.05, 27.25, 9.2, 36, 1, true, Math.PI * 0.44, Math.PI * 1.12),
      bandanaMat
    );
    headbandStrap.scale.set(1.195, 1.0, 1.045);
    headbandStrap.position.set(0, 2.4, 0);
    bandanaGroup.add(headbandStrap);

    const maskKnotPivot = new THREE.Group();
    maskKnotPivot.position.set(13.5, 2.0, -25.5);
    bandanaGroup.add(maskKnotPivot);

    const maskKnot = new THREE.Mesh(new THREE.SphereGeometry(5.2, 18, 16), bandanaMat);
    maskKnot.scale.set(1.15, 0.95, 0.95);
    maskKnotPivot.add(maskKnot);

    function makeRibbonTail(offsetX, spreadZ, len1, len2) {
      const root = new THREE.Group();
      root.position.set(offsetX, -1.0, -2.0);
      root.rotation.z = spreadZ;

      const seg1Geo = new THREE.BoxGeometry(5.4, len1, 1.3);
      seg1Geo.translate(0, -len1 * 0.5, 0);
      const seg1 = new THREE.Mesh(seg1Geo, bandanaMat);
      root.add(seg1);

      const midJoint = new THREE.Group();
      midJoint.position.set(0, -len1 + 0.6, 0);
      root.add(midJoint);

      // Swallow-tail notched ribbon tip
      const tipShape = new THREE.Shape();
      tipShape.moveTo(-2.7, 0);
      tipShape.lineTo(2.7, 0);
      tipShape.lineTo(3.3, -len2);
      tipShape.lineTo(0, -len2 + 3.8);
      tipShape.lineTo(-3.3, -len2);
      tipShape.closePath();
      const tipGeo = new THREE.ExtrudeGeometry(tipShape, { depth: 1.1, bevelEnabled: false });
      tipGeo.translate(0, 0, -0.55);
      const seg2 = new THREE.Mesh(tipGeo, bandanaMat);
      midJoint.add(seg2);

      maskKnotPivot.add(root);
      return { root: root, mid: midJoint };
    }
    const ribbonL = makeRibbonTail(-2.2, -0.32, 16, 17);
    const ribbonR = makeRibbonTail(2.8, 0.36, 14, 15);

    // Front Lit Face & Mask Eye Layer
    const visorScreenGeo = new THREE.SphereGeometry(27.48, 42, 34, Math.PI * 0.12, Math.PI * 0.76, Math.PI * 0.18, Math.PI * 0.62);
    visorScreenGeo.scale(1.19, 0.95, 1.04);
    const faceOverlayMat = new THREE.MeshPhysicalMaterial({
      map: visorTex,
      transparent: true,
      roughness: 0.42,
      metalness: 0.02,
      clearcoat: 0.25,
      depthWrite: false
    });
    headGroup.add(new THREE.Mesh(visorScreenGeo, faceOverlayMat));

    /* ========================================================================
       7. 6 HIGH-RES PROCEDURAL SUPERHERO & ENTERPRISE OUTFIT TEXTURES (1024x1024)
       ======================================================================== */
    function makeStreetNinjaTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024; cv.height = 1024;
      const cx = cv.getContext("2d");
      const grd = cx.createLinearGradient(0, 0, 0, 1024);
      grd.addColorStop(0, "#1E293B");
      grd.addColorStop(1, "#0F172A");
      cx.fillStyle = grd;
      cx.fillRect(0, 0, 1024, 1024);

      cx.strokeStyle = "#06B6D4";
      cx.lineWidth = 10;
      cx.strokeRect(180, 260, 664, 480);

      cx.fillStyle = "#F59E0B";
      cx.font = "900 62px Inter, sans-serif";
      cx.textAlign = "center";
      cx.fillText("JPA B-BOY", 512, 468);
      cx.fillStyle = "#22D3EE";
      cx.font = "800 28px monospace";
      cx.fillText("19+ YRS STREET FLOOR", 512, 522);

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeTuxedoTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024; cv.height = 1024;
      const cx = cv.getContext("2d");
      cx.fillStyle = "#0B0D13";
      cx.fillRect(0, 0, 1024, 1024);

      cx.fillStyle = "#F8FAFC";
      cx.beginPath();
      cx.moveTo(380, 160); cx.lineTo(644, 160); cx.lineTo(546, 700); cx.lineTo(478, 700);
      cx.closePath();
      cx.fill();

      cx.fillStyle = "#1A1F2B";
      cx.strokeStyle = "rgba(245,158,11,0.55)";
      cx.lineWidth = 5;
      cx.beginPath(); cx.moveTo(380, 160); cx.lineTo(304, 350); cx.lineTo(474, 700); cx.closePath(); cx.fill(); cx.stroke();
      cx.beginPath(); cx.moveTo(644, 160); cx.lineTo(720, 350); cx.lineTo(550, 700); cx.closePath(); cx.fill(); cx.stroke();

      cx.fillStyle = "#F59E0B";
      [330, 425, 520, 615].forEach(function (y) { cx.beginPath(); cx.arc(512, y, 11, 0, Math.PI * 2); cx.fill(); });

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeSpiderHeadTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024; cv.height = 1024;
      const cx = cv.getContext("2d");
      const grd = cx.createRadialGradient(512, 460, 60, 512, 512, 620);
      grd.addColorStop(0, "#F43F5E");
      grd.addColorStop(1, "#BE123C");
      cx.fillStyle = grd;
      cx.fillRect(0, 0, 1024, 1024);

      cx.strokeStyle = "rgba(10,12,18,0.55)";
      cx.lineWidth = 6;
      for (let ang = 0; ang < Math.PI * 2; ang += Math.PI / 10) {
        cx.beginPath(); cx.moveTo(512, 512); cx.lineTo(512 + Math.cos(ang) * 760, 512 + Math.sin(ang) * 760); cx.stroke();
      }
      for (let rad = 76; rad <= 720; rad += 82) {
        cx.beginPath(); cx.arc(512, 512, rad, 0, Math.PI * 2); cx.stroke();
      }
      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeSpiderTorsoTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024; cv.height = 1024;
      const cx = cv.getContext("2d");
      const blueGrd = cx.createLinearGradient(0, 0, 0, 1024);
      blueGrd.addColorStop(0, "#2563EB"); blueGrd.addColorStop(1, "#1E3A8A");
      cx.fillStyle = blueGrd;
      cx.fillRect(0, 0, 1024, 1024);

      cx.fillStyle = "#E11D48";
      cx.fillRect(0, 0, 1024, 290);
      cx.beginPath();
      cx.moveTo(290, 280); cx.lineTo(734, 280); cx.lineTo(654, 800); cx.lineTo(512, 885); cx.lineTo(370, 800);
      cx.closePath();
      cx.fill();

      // Crisp black Spider emblem on chest
      cx.fillStyle = "#090B10";
      cx.strokeStyle = "#090B10";
      cx.lineWidth = 10;
      cx.beginPath(); cx.ellipse(512, 490, 26, 38, 0, 0, Math.PI * 2); cx.fill();
      cx.beginPath(); cx.arc(512, 438, 17, 0, Math.PI * 2); cx.fill();
      [-1, 1].forEach(function (d) {
        [-30, -8, 14, 36].forEach(function (ly, idx) {
          cx.beginPath();
          cx.moveTo(512 + d * 20, 475 + ly * 0.6);
          cx.quadraticCurveTo(512 + d * 78, 445 + ly * 1.4, 512 + d * (96 - idx * 6), 495 + ly * 1.9);
          cx.stroke();
        });
      });

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeBatmanTorsoTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024; cv.height = 1024;
      const cx = cv.getContext("2d");
      const armorGrd = cx.createLinearGradient(0, 0, 0, 1024);
      armorGrd.addColorStop(0, "#334155"); armorGrd.addColorStop(1, "#0F172A");
      cx.fillStyle = armorGrd;
      cx.fillRect(0, 0, 1024, 1024);

      cx.fillStyle = "#090B10";
      cx.strokeStyle = "#F59E0B";
      cx.lineWidth = 10;
      cx.beginPath();
      cx.moveTo(512, 342); cx.lineTo(528, 364); cx.lineTo(540, 340); cx.lineTo(554, 366);
      cx.quadraticCurveTo(618, 348, 646, 398); cx.quadraticCurveTo(592, 404, 576, 438);
      cx.quadraticCurveTo(540, 416, 512, 448); cx.quadraticCurveTo(484, 416, 448, 438);
      cx.quadraticCurveTo(432, 404, 378, 398); cx.quadraticCurveTo(406, 348, 470, 366);
      cx.lineTo(484, 340); cx.lineTo(496, 364); cx.closePath();
      cx.fill(); cx.stroke();

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeIronMechaTorsoTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024; cv.height = 1024;
      const cx = cv.getContext("2d");
      const redGrd = cx.createLinearGradient(0, 0, 0, 1024);
      redGrd.addColorStop(0, "#DC2626");
      redGrd.addColorStop(0.55, "#991B1B");
      redGrd.addColorStop(1, "#450A0A");
      cx.fillStyle = redGrd;
      cx.fillRect(0, 0, 1024, 1024);

      // Titanium-Gold Mecha Chest Plates
      cx.fillStyle = "#FACC15";
      cx.strokeStyle = "#78350F";
      cx.lineWidth = 8;
      cx.beginPath();
      cx.moveTo(230, 250); cx.lineTo(794, 250); cx.lineTo(710, 620); cx.lineTo(512, 720); cx.lineTo(314, 620);
      cx.closePath();
      cx.fill(); cx.stroke();

      // Glowing Cyan Arc-Reactor Triangle Core!
      cx.save();
      cx.shadowColor = "#38BDF8";
      cx.shadowBlur = 42;
      cx.fillStyle = "#E0F2FE";
      cx.strokeStyle = "#0284C7";
      cx.lineWidth = 12;
      cx.beginPath();
      cx.arc(512, 435, 86, 0, Math.PI * 2);
      cx.fill(); cx.stroke();
      cx.restore();

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    const streetNinjaTex = makeStreetNinjaTex();
    const tuxedoTex = makeTuxedoTex();
    const spHeadTex = makeSpiderHeadTex();
    const spTorsoTex = makeSpiderTorsoTex();
    const batTorsoTex = makeBatmanTorsoTex();
    const ironMechaTex = makeIronMechaTorsoTex();

    /* ========================================================================
       8. SUPERHERO & B-BOY 3D ACCESSORIES
       ======================================================================== */
    const glassesGroup = new THREE.Group();
    glassesGroup.visible = false;
    const lensTintMat = new THREE.MeshPhysicalMaterial({ color: 0x06B6D4, transparent: true, opacity: 0.34, roughness: 0.08 });
    [-10.6, 10.6].forEach(function (gx) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(8.0, 1.2, 12, 28), brushedGoldMat);
      rim.position.set(gx, 1.8, 29.4);
      glassesGroup.add(rim);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(7.3, 24), lensTintMat);
      lens.position.set(gx, 1.8, 29.5);
      glassesGroup.add(lens);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.3, 1.3), brushedGoldMat);
    bridge.position.set(0, 2.2, 29.6);
    glassesGroup.add(bridge);
    headGroup.add(glassesGroup);

    // B-Boy Backwards Street Cap (Outfit 1)
    const bboyCapGroup = new THREE.Group();
    bboyCapGroup.visible = false;
    const capCrownMat = new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.75 });
    const capVisorMat = new THREE.MeshStandardMaterial({ color: 0xF59E0B, roughness: 0.45, metalness: 0.35 });
    const capDome = new THREE.Mesh(new THREE.SphereGeometry(20.5, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.48), capCrownMat);
    capDome.scale.set(1.16, 0.92, 1.04);
    capDome.rotation.x = -0.16;
    capDome.position.set(0, 17.5, -1.2);
    bboyCapGroup.add(capDome);
    const capBand = new THREE.Mesh(new THREE.TorusGeometry(20.2, 2.2, 12, 32), capVisorMat);
    capBand.scale.set(1.16, 1.04, 1);
    capBand.rotation.x = Math.PI / 2 - 0.16;
    capBand.position.set(0, 18.2, -1.2);
    bboyCapGroup.add(capBand);
    // Backwards flat brim!
    const capBrim = new THREE.Mesh(new THREE.BoxGeometry(20, 1.8, 14), capVisorMat);
    capBrim.position.set(0, 16.5, -24.5);
    capBrim.rotation.x = -0.18;
    bboyCapGroup.add(capBrim);
    headGroup.add(bboyCapGroup);

    // Gold B-Boy Chain (Outfit 1)
    const goldChain = new THREE.Mesh(new THREE.TorusGeometry(15.6, 1.6, 14, 32), brushedGoldMat);
    goldChain.rotation.x = Math.PI / 2 + 0.35;
    goldChain.position.set(0, 1.5, 3.0);
    goldChain.visible = false;
    bodyRig.add(goldChain);

    // Executive Top-Hat & Bow-Tie (Outfit 2)
    const topHatGroup = new THREE.Group();
    topHatGroup.visible = false;
    const silkHatMat = new THREE.MeshPhysicalMaterial({ color: 0x0B0D13, roughness: 0.24, clearcoat: 0.72 });
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(17.2, 17.2, 2.2, 32), silkHatMat);
    hatBrim.position.set(0, 24.8, 0);
    topHatGroup.add(hatBrim);
    const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 11.0, 16.2, 32), silkHatMat);
    hatCrown.position.set(0, 33.4, 0);
    topHatGroup.add(hatCrown);
    const hatRibbon = new THREE.Mesh(new THREE.CylinderGeometry(11.3, 11.15, 3.2, 32), brushedGoldMat);
    hatRibbon.position.set(0, 27.2, 0);
    topHatGroup.add(hatRibbon);
    headGroup.add(topHatGroup);

    const bowTieGroup = new THREE.Group();
    bowTieGroup.visible = false;
    const leftBow = new THREE.Mesh(new THREE.ConeGeometry(5.2, 8.6, 12), brushedGoldMat);
    leftBow.rotation.z = -Math.PI / 2;
    leftBow.position.set(-4.3, 2.2, 17.8);
    bowTieGroup.add(leftBow);
    const rightBow = new THREE.Mesh(new THREE.ConeGeometry(5.2, 8.6, 12), brushedGoldMat);
    rightBow.rotation.z = Math.PI / 2;
    rightBow.position.set(4.3, 2.2, 17.8);
    bowTieGroup.add(rightBow);
    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(2.7, 14, 14), obsidianMat);
    bowKnot.position.set(0, 2.2, 18.3);
    bowTieGroup.add(bowKnot);
    bodyRig.add(bowTieGroup);

    // Iron-Turtle Mecha Crest & Chest Arc Reactor Ring (Outfit 5)
    const mechaCrestGroup = new THREE.Group();
    mechaCrestGroup.visible = false;
    const mechaGoldMat = new THREE.MeshPhysicalMaterial({ color: 0xFACC15, roughness: 0.22, metalness: 0.72, clearcoat: 0.8 });
    [-1, 1].forEach(function (dir) {
      const wingCrest = new THREE.Mesh(new THREE.CapsuleGeometry(2.1, 10.5, 8, 12), mechaGoldMat);
      wingCrest.position.set(dir * 7.2, 15.6, 25.2);
      wingCrest.rotation.z = dir * -0.95;
      wingCrest.rotation.x = -0.25;
      mechaCrestGroup.add(wingCrest);
    });
    const centerGem = new THREE.Mesh(new THREE.SphereGeometry(3.1, 16, 16), new THREE.MeshBasicMaterial({ color: 0x38BDF8, toneMapped: false }));
    centerGem.scale.set(1.0, 1.2, 0.55);
    centerGem.position.set(0, 13.6, 26.8);
    mechaCrestGroup.add(centerGem);
    [-31.2, 31.2].forEach(function (ex) {
      const earPod = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 3.2, 20), mechaGoldMat);
      earPod.rotation.z = Math.PI / 2;
      earPod.position.set(ex, 2.2, 0);
      mechaCrestGroup.add(earPod);
    });
    headGroup.add(mechaCrestGroup);

    const arcReactor3D = new THREE.Group();
    arcReactor3D.visible = false;
    const arcBezel = new THREE.Mesh(new THREE.TorusGeometry(5.6, 1.15, 14, 28), mechaGoldMat);
    arcBezel.position.set(0, -10.5, 20.6);
    arcReactor3D.add(arcBezel);
    const arcGlowMat = new THREE.MeshBasicMaterial({ color: 0x38BDF8, toneMapped: false });
    const arcDisk = new THREE.Mesh(new THREE.CircleGeometry(4.8, 24), arcGlowMat);
    arcDisk.position.set(0, -10.5, 20.8);
    arcReactor3D.add(arcDisk);
    bodyRig.add(arcReactor3D);

    /* Chubby 3-Fingered Ninja Turtle Arms & Legs with Ninja Wrist/Knee Wraps */
    const webShooters = [];
    const batGauntletFins = [];

    function makeArm(dir) {
      const arm = new THREE.Group();
      arm.position.set(dir * 22.0, -4.5, 1.8);
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(5.2, 8.6, 14, 20), limbMat);
      upper.position.set(dir * 2.0, -7.6, 0);
      arm.add(upper);

      // Ninja Wristband Wrap
      const wristWrap = new THREE.Mesh(new THREE.CylinderGeometry(5.45, 5.35, 4.2, 20), wrapBandMat);
      wristWrap.position.set(dir * 2.2, -11.6, 0.3);
      arm.add(wristWrap);

      // Rounded 3-Fingered Chibi Ninja Turtle Hand!
      const palm = new THREE.Mesh(new THREE.SphereGeometry(5.5, 20, 18), limbMat);
      palm.scale.set(1.06, 0.92, 0.88);
      palm.position.set(dir * 2.4, -15.6, 1.0);
      arm.add(palm);

      [[-2.3, -19.2, 2.2, -0.22], [0, -19.8, 2.6, 0], [2.3, -19.2, 2.2, 0.22]].forEach(function (f) {
        const finger = new THREE.Mesh(new THREE.SphereGeometry(2.05, 12, 12), limbMat);
        finger.scale.set(0.92, 1.25, 0.92);
        finger.position.set(dir * 2.4 + f[0], f[1], f[2]);
        finger.rotation.z = f[3];
        arm.add(finger);
      });

      const shooter = new THREE.Group();
      shooter.visible = false;
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(5.5, 1.1, 10, 20), chromeMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(dir * 2.3, -12.0, 0.4);
      shooter.add(cuff);
      arm.add(shooter);
      webShooters.push(shooter);

      const fins = new THREE.Group();
      fins.visible = false;
      const finMat = new THREE.MeshPhysicalMaterial({ color: 0x0B0D12, roughness: 0.25, metalness: 0.45 });
      [-5.8, -8.6, -11.4].forEach(function (fy, idx) {
        const fin = new THREE.Mesh(new THREE.ConeGeometry(1.4, 5.2 - idx * 0.5, 4), finMat);
        fin.rotation.z = dir * -1.15;
        fin.position.set(dir * 7.8, fy, -0.5);
        fins.add(fin);
      });
      arm.add(fins);
      batGauntletFins.push(fins);

      bodyRig.add(arm);
      return arm;
    }

    const armL = makeArm(-1);
    const armR = makeArm(1);
    const pointFinger = new THREE.Mesh(new THREE.CapsuleGeometry(1.8, 6.2, 8, 12), limbMat);
    pointFinger.position.set(-4.4, -21, 2.2);
    pointFinger.rotation.z = 0.25;
    pointFinger.visible = false;
    armL.add(pointFinger);

    function makeLeg(dir) {
      const leg = new THREE.Group();
      leg.position.set(dir * 9.2, -30.5, 0.5);
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(5.4, 5.2, 12, 18), limbMat);
      shin.position.set(0, -5.6, 0.8);
      leg.add(shin);

      // Ninja Knee/Ankle Band
      const kneeWrap = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.5, 3.6, 18), wrapBandMat);
      kneeWrap.position.set(0, -4.6, 0.8);
      leg.add(kneeWrap);

      // Chubby 2-Toed Ninja Turtle Foot!
      const foot = new THREE.Mesh(new THREE.SphereGeometry(5.8, 18, 18), limbMat);
      foot.scale.set(1.08, 0.64, 1.32);
      foot.position.set(0, -10.8, 2.8);
      leg.add(foot);

      [-2.1, 2.1].forEach(function (tx) {
        const toe = new THREE.Mesh(new THREE.SphereGeometry(2.4, 12, 12), limbMat);
        toe.scale.set(0.95, 0.68, 1.25);
        toe.position.set(tx, -11.4, 8.2);
        leg.add(toe);
      });

      bodyRig.add(leg);
      return leg;
    }
    const legL = makeLeg(-1);
    const legR = makeLeg(1);

    const spWeb = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 0.9, 980, 10),
      new THREE.MeshBasicMaterial({ color: 0xF8FAFC, transparent: true, opacity: 0.92 })
    );
    spWeb.visible = false;
    scene.add(spWeb);

    const batEars = new THREE.Group();
    batEars.visible = false;
    const batCowlMat = new THREE.MeshPhysicalMaterial({ color: 0x151821, roughness: 0.42 });
    const earConeGeo = new THREE.ConeGeometry(4.6, 20, 12);
    const batEarL = new THREE.Mesh(earConeGeo, batCowlMat);
    batEarL.position.set(-16.5, 28.5, -1);
    batEarL.rotation.set(-0.1, 0.25, 0.12);
    const batEarR = new THREE.Mesh(earConeGeo, batCowlMat);
    batEarR.position.set(16.5, 28.5, -1);
    batEarR.rotation.set(-0.1, -0.25, -0.12);
    batEars.add(batEarL, batEarR);
    headGroup.add(batEars);

    // Dual-Purpose Superhero Cape (Obsidian for Bat-Turtle Outfit 4, Royal Crimson-Gold for Iron-Mecha / Hero flights)
    const batCapeGrp = new THREE.Group();
    batCapeGrp.visible = false;
    batCapeGrp.position.set(0, 2, -21.5);
    const capeMat = new THREE.MeshStandardMaterial({ color: 0x0A0C11, roughness: 0.58, side: THREE.DoubleSide });
    const upperCape = new THREE.Mesh(new THREE.PlaneGeometry(36, 22, 8, 2), capeMat);
    upperCape.position.set(0, -11, 0);
    batCapeGrp.add(upperCape);
    const lowerCapePivot = new THREE.Group();
    lowerCapePivot.position.set(0, -21.5, 0);
    const scallopShape = new THREE.Shape();
    scallopShape.moveTo(-18, 0); scallopShape.lineTo(18, 0); scallopShape.lineTo(31, -26);
    scallopShape.quadraticCurveTo(22, -16, 14, -28); scallopShape.quadraticCurveTo(7, -16, 0, -31);
    scallopShape.quadraticCurveTo(-7, -16, -14, -28); scallopShape.quadraticCurveTo(-22, -16, -31, -26);
    scallopShape.closePath();
    lowerCapePivot.add(new THREE.Mesh(new THREE.ShapeGeometry(scallopShape), capeMat));
    batCapeGrp.add(lowerCapePivot);
    bodyRig.add(batCapeGrp);
    const capeSegments = [batCapeGrp, lowerCapePivot];

    /* Props: 3D Laptop, Benchmark Book, Tea Cup, Dentist Chair, 3D Companion */
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, -24, 24);
    laptopGroup.visible = false;
    laptopGroup.add(new THREE.Mesh(new THREE.BoxGeometry(26, 2.2, 16), chromeMat));
    const lapLid = new THREE.Mesh(new THREE.BoxGeometry(26, 16, 1.8), obsidianMat);
    lapLid.position.set(0, 7.5, 7.5);
    lapLid.rotation.x = -0.22;
    laptopGroup.add(lapLid);
    const lapScreen = new THREE.Mesh(new THREE.PlaneGeometry(22.5, 13), new THREE.MeshBasicMaterial({ color: 0x38BDF8, toneMapped: false }));
    lapScreen.position.set(0, 7.5, 6.4);
    lapScreen.rotation.y = Math.PI;
    lapScreen.rotation.x = 0.22;
    laptopGroup.add(lapScreen);
    bodyRig.add(laptopGroup);

    const bookGroup = new THREE.Group();
    bookGroup.position.set(0, -22, 24);
    bookGroup.rotation.x = 0.4;
    bookGroup.visible = false;
    const pageMat = new THREE.MeshStandardMaterial({ color: 0xFAF9F5, roughness: 0.85 });
    const coverMat = new THREE.MeshStandardMaterial({ color: 0x7C2D12, roughness: 0.5 });
    [-1, 1].forEach(function (dir) {
      const pg = new THREE.Mesh(new THREE.BoxGeometry(12, 1.6, 16), pageMat);
      pg.position.set(dir * 6, 1, 0);
      pg.rotation.z = dir * 0.22;
      bookGroup.add(pg);
      const cv = new THREE.Mesh(new THREE.BoxGeometry(12.8, 1, 17), coverMat);
      cv.position.set(dir * 6.2, 0, 0);
      cv.rotation.z = dir * 0.22;
      bookGroup.add(cv);
    });
    bodyRig.add(bookGroup);

    const teaGroup = new THREE.Group();
    teaGroup.position.set(4, -20, 12);
    teaGroup.visible = false;
    const saucer = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 6, 1.5, 20), brushedGoldMat);
    saucer.position.y = -5;
    teaGroup.add(saucer);
    teaGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(6.2, 4.6, 8.5, 20), porcelainMat));
    const teaLiq = new THREE.Mesh(new THREE.CircleGeometry(5.5, 18), new THREE.MeshStandardMaterial({ color: 0xB45309, roughness: 0.2 }));
    teaLiq.rotation.x = -Math.PI / 2;
    teaLiq.position.y = 4.35;
    teaGroup.add(teaLiq);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(3.2, 1, 8, 16), brushedGoldMat);
    handle.position.set(6.2, 0, 0);
    teaGroup.add(handle);
    armR.add(teaGroup);

    const dentistGroup = new THREE.Group();
    dentistGroup.visible = false;
    dentistGroup.scale.setScalar(baseScale * 1.05);
    scene.add(dentistGroup);
    const dBase = new THREE.Mesh(new THREE.CylinderGeometry(16, 22, 8, 20), chromeMat);
    dBase.position.set(0, -42, 0);
    const dStem = new THREE.Mesh(new THREE.CylinderGeometry(6, 7, 22, 16), chromeMat);
    dStem.position.set(0, -28, 0);
    const dSeat = new THREE.Mesh(new THREE.BoxGeometry(58, 10, 32), leatherMat);
    dSeat.position.set(4, -14, -4);
    dSeat.rotation.z = 0.14;
    const dBack = new THREE.Mesh(new THREE.BoxGeometry(44, 10, 30), leatherMat);
    dBack.position.set(-28, 4, -4);
    dBack.rotation.z = -0.58;
    const dLampPole = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 62, 12), chromeMat);
    dLampPole.position.set(32, 12, -14);
    const dLampArm = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 34, 12), chromeMat);
    dLampArm.rotation.z = Math.PI / 2;
    dLampArm.position.set(16, 42, -14);
    const dLampHead = new THREE.Mesh(new THREE.ConeGeometry(11, 10, 16), porcelainMat);
    dLampHead.position.set(0, 38, -8);
    dLampHead.rotation.z = 0.25;
    dentistGroup.add(dBase, dStem, dSeat, dBack, dLampPole, dLampArm, dLampHead);

    /* 3D Companion */
    const dogGroup = new THREE.Group();
    dogGroup.visible = false;
    dogGroup.scale.setScalar(baseScale * 1.06);
    scene.add(dogGroup);
    const furGold = new THREE.MeshStandardMaterial({ color: 0xE7AD56, roughness: 0.68, metalness: 0.03 });
    const furCream = new THREE.MeshStandardMaterial({ color: 0xF7DFB3, roughness: 0.74, metalness: 0.02 });
    const furEar = new THREE.MeshStandardMaterial({ color: 0xC68936, roughness: 0.72, metalness: 0.03 });
    const noseMat = new THREE.MeshPhysicalMaterial({ color: 0x1A1A1E, roughness: 0.18, clearcoat: 0.92 });
    const tongueMat = new THREE.MeshStandardMaterial({ color: 0xFB7185, roughness: 0.42 });
    const collarMat = new THREE.MeshStandardMaterial({ color: 0x991B1B, roughness: 0.35, metalness: 0.35 });

    const dogRig = new THREE.Group();
    dogGroup.add(dogRig);
    const dogBodyGeo = new THREE.CapsuleGeometry(19, 34, 16, 24);
    dogBodyGeo.rotateZ(Math.PI / 2);
    const dogBody = new THREE.Mesh(dogBodyGeo, furGold);
    dogBody.position.set(0, 6, 0);
    dogRig.add(dogBody);

    const dogChest = new THREE.Mesh(new THREE.SphereGeometry(18.8, 22, 20), furCream);
    dogChest.scale.set(0.95, 1.06, 0.92);
    dogChest.position.set(18, 4, 0);
    dogRig.add(dogChest);

    const dogCollar = new THREE.Mesh(new THREE.TorusGeometry(13.6, 2.5, 12, 26), collarMat);
    dogCollar.rotation.y = Math.PI / 2;
    dogCollar.rotation.x = 0.25;
    dogCollar.position.set(22, 14, 0);
    dogRig.add(dogCollar);

    const dogMedal = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 1.4, 20), brushedGoldMat);
    dogMedal.rotation.z = Math.PI / 2;
    dogMedal.position.set(29.2, 3.5, 0);
    dogRig.add(dogMedal);

    const dogHead = new THREE.Group();
    dogHead.position.set(28, 22, 0);
    dogRig.add(dogHead);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(16, 24, 22), furGold);
    skull.scale.set(1.06, 0.98, 0.96);
    dogHead.add(skull);
    const snout = new THREE.Mesh(new THREE.SphereGeometry(9.6, 20, 18), furCream);
    snout.scale.set(1.25, 0.85, 0.88);
    snout.position.set(14, -4, 0);
    dogHead.add(snout);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(4.1, 16, 16), noseMat);
    nose.scale.set(0.9, 0.78, 1.15);
    nose.position.set(24.5, -1.5, 0);
    dogHead.add(nose);
    const tongue = new THREE.Mesh(new THREE.CapsuleGeometry(2.8, 5, 8, 12), tongueMat);
    tongue.rotation.z = 0.45;
    tongue.position.set(19, -11, 0);
    dogHead.add(tongue);

    [-1, 1].forEach(function (dir) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(3.1, 16, 16), noseMat);
      eye.position.set(11.5, 4.5, dir * 8.2);
      dogHead.add(eye);
      const catchlight = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 10), porcelainMat);
      catchlight.position.set(13.9, 5.7, dir * 8.9);
      dogHead.add(catchlight);
    });

    function makeDogEar(dir) {
      const eg = new THREE.Group();
      eg.position.set(1, 7, dir * 13);
      const flap = new THREE.Mesh(new THREE.CapsuleGeometry(5.5, 12.5, 10, 16), furEar);
      flap.scale.set(0.85, 1, 0.45);
      flap.position.set(-2, -9, dir * 2);
      flap.rotation.z = -0.18;
      eg.add(flap);
      dogHead.add(eg);
      return eg;
    }
    const dogEarL = makeDogEar(-1);
    const dogEarR = makeDogEar(1);

    const dogTail = new THREE.Group();
    dogTail.position.set(-26, 12, 0);
    dogRig.add(dogTail);
    const tailMesh = new THREE.Mesh(new THREE.CapsuleGeometry(4.6, 19.5, 10, 14), furCream);
    tailMesh.position.set(-8, 8, 0);
    tailMesh.rotation.z = 0.75;
    dogTail.add(tailMesh);

    function makeDogLeg(lx, lz) {
      const lg = new THREE.Group();
      lg.position.set(lx, -6, lz);
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(5, 15, 10, 14), furGold);
      upper.position.set(0, -9, 0);
      lg.add(upper);
      const paw = new THREE.Mesh(new THREE.SphereGeometry(5.5, 14, 14), furCream);
      paw.scale.set(1.25, 0.65, 0.95);
      paw.position.set(2, -18, 0);
      lg.add(paw);
      dogRig.add(lg);
      return lg;
    }
    const dLegFL = makeDogLeg(16, -9);
    const dLegFR = makeDogLeg(16, 9);
    const dLegBL = makeDogLeg(-16, -9);
    const dLegBR = makeDogLeg(-16, 9);

    /* ========================================================================
       9. 6-OUTFIT SUPERHERO & PRO NINJA TURTLE TRANSFORMATION ENGINE
       0: Signature JPA Gold-Emerald Master Ninja Turtle (Katana + Gold Bandana)
       1: B-Boy Street-Ninja Turtle (Backwards Cap, Shades, Gold Chain, Cyan Mask)
       2: Sovereign CEO Tuxedo Turtle (Bespoke Suit, Gold Bow-Tie, Top-Hat)
       3: Spider-Turtle Superhero (Webbed Suit, Spider-Lenses, Web-Shooters)
       4: Dark-Knight Bat-Turtle Superhero (Armored Cowl, Cape, Gauntlet Fins)
       5: Iron-Turtle Mecha Superhero (Crimson-Gold Exo-Armor, Glowing Arc-Reactor)
       ======================================================================== */
    function applyOutfit(idx) {
      bot.outfit = ((idx % OUTFIT_COUNT) + OUTFIT_COUNT) % OUTFIT_COUNT;

      // Base Ninja Turtle skin & sculpted shell defaults
      headMat.map = skinMaps.colorTex;
      headMat.bumpMap = skinMaps.bumpTex;
      headMat.normalMap = skinMaps.normalTex;
      headMat.bumpScale = 0.85;
      headMat.metalness = 0.02;
      headMat.roughness = 0.46;
      headMat.color.setHex(0xFFFFFF);

      torsoMat.map = skinMaps.colorTex;
      torsoMat.bumpMap = skinMaps.bumpTex;
      torsoMat.normalMap = skinMaps.normalTex;
      torsoMat.bumpScale = 0.85;
      torsoMat.metalness = 0.02;
      torsoMat.roughness = 0.46;
      torsoMat.color.setHex(0xFFFFFF);

      limbMat.map = skinMaps.colorTex;
      limbMat.color.setHex(0xFFFFFF);
      limbMat.metalness = 0.02;
      limbMat.roughness = 0.46;

      carapaceMat.color.setHex(0xFFFFFF);
      shellRimMat.color.setHex(0xD97706);
      bandanaMat.color.setHex(0xF59E0B);
      wrapBandMat.color.setHex(0xF59E0B);
      capeMat.color.setHex(0x0A0C11);

      // The Turtle Carapace shell ALWAYS stays proudly on his back (tinted to match his superhero armor!)
      shellGroup.visible = true;
      plastronMesh.visible = bot.outfit === 0;
      ninjaWeaponsGroup.visible = bot.outfit === 0 || bot.outfit === 1;
      ninjaBeltGroup.visible = bot.outfit !== 2;
      sashTorus.visible = bot.outfit === 0;
      bandanaGroup.visible = true;

      if (bot.outfit === 1) {
        /* 1: B-Boy Street-Ninja */
        torsoMat.map = streetNinjaTex;
        torsoMat.bumpScale = 0.2;
        torsoMat.normalMap = null;
        bandanaMat.color.setHex(0x06B6D4);
        wrapBandMat.color.setHex(0x06B6D4);
        shellRimMat.color.setHex(0x06B6D4);
      } else if (bot.outfit === 2) {
        /* 2: Executive Tuxedo Ninja Turtle */
        torsoMat.map = tuxedoTex;
        torsoMat.bumpScale = 0.15;
        torsoMat.normalMap = null;
        limbMat.map = null;
        limbMat.color.setHex(0x141821);
        bandanaMat.color.setHex(0x111827);
        wrapBandMat.color.setHex(0xE5AE47);
        carapaceMat.color.setHex(0x334155);
        shellRimMat.color.setHex(0xE5AE47);
      } else if (bot.outfit === 3) {
        /* 3: Spider-Turtle Superhero */
        headMat.map = spHeadTex;
        headMat.bumpScale = 0.2;
        headMat.normalMap = null;
        torsoMat.map = spTorsoTex;
        torsoMat.bumpScale = 0.2;
        torsoMat.normalMap = null;
        limbMat.map = null;
        limbMat.color.setHex(0x2563EB);
        bandanaMat.color.setHex(0xE11D48);
        wrapBandMat.color.setHex(0xE11D48);
        carapaceMat.color.setHex(0xBE123C);
        shellRimMat.color.setHex(0x1D4ED8);
      } else if (bot.outfit === 4) {
        /* 4: Dark-Knight Bat-Turtle Superhero */
        headMat.map = null;
        headMat.color.setHex(0x181C26);
        torsoMat.map = batTorsoTex;
        torsoMat.bumpScale = 0.2;
        torsoMat.normalMap = null;
        limbMat.map = null;
        limbMat.color.setHex(0x262B38);
        bandanaMat.color.setHex(0x090B10);
        wrapBandMat.color.setHex(0xF59E0B);
        carapaceMat.color.setHex(0x1E293B);
        shellRimMat.color.setHex(0xF59E0B);
      } else if (bot.outfit === 5) {
        /* 5: Iron-Turtle Mecha Superhero */
        headMat.map = null;
        headMat.color.setHex(0xB91C1C);
        headMat.metalness = 0.72;
        headMat.roughness = 0.22;
        torsoMat.map = ironMechaTex;
        torsoMat.metalness = 0.65;
        torsoMat.roughness = 0.24;
        torsoMat.bumpScale = 0.2;
        torsoMat.normalMap = null;
        limbMat.map = null;
        limbMat.color.setHex(0x991B1B);
        limbMat.metalness = 0.68;
        limbMat.roughness = 0.24;
        bandanaMat.color.setHex(0xFACC15);
        wrapBandMat.color.setHex(0xFACC15);
        carapaceMat.color.setHex(0xDC2626);
        shellRimMat.color.setHex(0xFACC15);
      }

      headMat.needsUpdate = true;
      torsoMat.needsUpdate = true;
      limbMat.needsUpdate = true;

      glassesGroup.visible = bot.outfit === 1;
      bboyCapGroup.visible = bot.outfit === 1;
      goldChain.visible = bot.outfit === 1;
      topHatGroup.visible = bot.outfit === 2;
      bowTieGroup.visible = bot.outfit === 2;
      webShooters[0].visible = bot.outfit === 3;
      webShooters[1].visible = bot.outfit === 3;
      batEars.visible = bot.outfit === 4;
      batCapeGrp.visible = bot.outfit === 4;
      batGauntletFins[0].visible = bot.outfit === 4;
      batGauntletFins[1].visible = bot.outfit === 4;
      mechaCrestGroup.visible = bot.outfit === 5;
      arcReactor3D.visible = bot.outfit === 5;
      jetpack.visible = bot.outfit !== 3 && bot.outfit !== 4;

      lastVisorKey = "";
      drawVisor(bot.mood, 0, 0, 0);
    }
    setOutfitInternal = applyOutfit;

    /* Helper to smoothly restore limb transforms & tuck scales after Panzer-Spin / Breakdance */
    function resetLimbScalesAndTransforms() {
      headGroup.scale.setScalar(1);
      armL.scale.setScalar(1);
      armR.scale.setScalar(1);
      legL.scale.setScalar(1);
      legR.scale.setScalar(1);
      turtleTail.scale.setScalar(1);
      torsoMesh.scale.setScalar(1);
      ninjaBeltGroup.visible = bot.outfit !== 2;
      plastronMesh.visible = bot.outfit === 0;
      plastronMesh.scale.set(0.98, 1.08, 0.44);
      shellGroup.position.set(0, -13.2, -7.2);
      shellGroup.rotation.set(0, 0, 0);
      legL.rotation.set(0, 0, 0);
      legR.rotation.set(0, 0, 0);
      bodyRig.rotation.x = 0;
    }

    /* Particles (Golden Sparks, Steam, Gold Hearts) */
    const particles = [];
    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, -3);
    heartShape.bezierCurveTo(-5, 2, -4, 7, 0, 3);
    heartShape.bezierCurveTo(4, 7, 5, 2, 0, -3);
    const heartGeo = new THREE.ShapeGeometry(heartShape);
    const sparkGeo = new THREE.SphereGeometry(2.3, 8, 8);
    const steamGeo = new THREE.SphereGeometry(3.4, 8, 8);

    function spawnParticle(wx, wy, wz, kind) {
      if (particles.length > 42) return;
      const isHeart = kind === "heart";
      const isSteam = kind === "steam";
      const isGoldSpark = kind === "goldspark";
      const mat = new THREE.MeshBasicMaterial({
        color: isHeart || isGoldSpark ? 0xFACC15 : (isSteam ? 0xF8FAFC : 0x38BDF8),
        transparent: true,
        opacity: isSteam ? 0.45 : 0.94,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(isHeart ? heartGeo : (isSteam ? steamGeo : sparkGeo), mat);
      mesh.position.set(wx + (Math.random() - 0.5) * 18, wy + (Math.random() - 0.5) * 12, wz + 20);
      if (isHeart) mesh.scale.setScalar(1.35 + Math.random() * 0.45);
      scene.add(mesh);
      particles.push({
        mesh: mesh,
        vx: (Math.random() - 0.5) * (isGoldSpark ? 54 : (isSteam ? 9 : 18)),
        vy: isHeart ? 32 + Math.random() * 20 : (isGoldSpark ? (Math.random() - 0.25) * 48 : (isSteam ? 20 + Math.random() * 12 : -28 - Math.random() * 16)),
        life: 0,
        maxLife: isHeart ? 1.45 : (isSteam ? 1.25 : 0.62)
      });
    }

    /* Main 60 FPS Render Loop */
    let prevTime = performance.now();
    let nextBlinkAt = prevTime + 2600;
    let blinkPhase = 0;
    let lastHeartAt = 0;
    let lastSparkAt = 0;
    let lastSteamAt = 0;
    let lastVisorAt = 0;

    function animate(now) {
      requestAnimationFrame(animate);
      if (document.hidden) {
        prevTime = now;
        return;
      }
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;
      const sec = now * 0.001;

      reactorCoreMat.color.setHex(bot.reactorHex);
      reactorLight.color.setHex(bot.reactorHex);

      if (bot.mood !== "normal" && now > bot.moodUntil && !bot.sequence) bot.mood = "normal";
      if (bot.activity !== "none" && now > bot.activityUntil && !bot.sequence) bot.activity = "none";

      if (now > nextBlinkAt) {
        blinkPhase += dt * 11;
        if (blinkPhase >= 2) {
          blinkPhase = 0;
          nextBlinkAt = now + 2600 + Math.random() * 2400;
        }
      }
      const blinkVal = blinkPhase > 0 ? Math.sin(Math.min(1, blinkPhase * 0.5) * Math.PI) : 0;
      const lookX = Math.max(-1, Math.min(1, (bot.pointerX - bot.x) / 220));
      const lookY = Math.max(-1, Math.min(1, (bot.pointerY - bot.y) / 220));

      let flyingFast = false;
      const onLaptop = !bot.sequence && bot.activity === "laptop";
      const onBook = !bot.sequence && bot.activity === "book";
      const onTea = !bot.sequence && bot.activity === "tea";

      laptopGroup.visible = onLaptop;
      bookGroup.visible = onBook;
      teaGroup.visible = onTea;
      pointFinger.visible = !bot.sequence && bot.mood === "point" && bot.activity === "none";

      /* Dynamic Silk Ninja Bandana Ribbon Physics (flutters faster during flight, spin & breakdance!) */
      const motionEnergy = bot.sequence === "shellspin" || bot.sequence === "breakdance" || bot.sequence === "wardrobe"
        ? 1.5
        : Math.min(1.2, Math.hypot(bot.vx, bot.vy) * 0.012);
      const waveFreq = 6.2 + motionEnergy * 11.0;
      ribbonL.root.rotation.x = 0.28 + motionEnergy * 0.52 + Math.sin(sec * waveFreq) * (0.16 + motionEnergy * 0.18);
      ribbonL.mid.rotation.x = 0.18 + Math.sin(sec * waveFreq - 1.1) * (0.26 + motionEnergy * 0.22);
      ribbonR.root.rotation.x = 0.24 + motionEnergy * 0.48 + Math.sin(sec * waveFreq + 0.8) * (0.16 + motionEnergy * 0.18);
      ribbonR.mid.rotation.x = 0.16 + Math.sin(sec * waveFreq - 0.4) * (0.26 + motionEnergy * 0.22);

      if (batCapeGrp.visible) {
        capeSegments[0].rotation.x = 0.22 + motionEnergy * 0.36 + Math.sin(sec * 5.4) * 0.08;
        capeSegments[1].rotation.x = 0.14 + motionEnergy * 0.28 + Math.sin(sec * 7.0 - 0.9) * 0.14;
      }

      /* ======================================================================
         SEQUENCE A: TURBO PANZER-SPIN (Retracts into 3D Shell, Spins & Glides!)
         ====================================================================== */
      if (bot.sequence === "shellspin") {
        dogGroup.visible = false;
        dentistGroup.visible = false;
        spWeb.visible = false;
        const elapsed = (now - bot.seqStart) / 1000;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const groundY = vh - (vw < 640 ? 96 : 122);
        const homeX = vw - (vw < 640 ? 52 : 90);
        const dashLeftX = vw < 640 ? Math.max(66, vw * 0.28) : Math.max(160, vw * 0.54);

        if (elapsed < 0.48) {
          // Phase 1: Tuck head, torso & limbs cleanly inside the 3D Hexagonal Turtle Carapace!
          const p = Math.min(1, elapsed / 0.48);
          const tuckScale = Math.max(0.02, 1 - p * 0.98);
          headGroup.scale.setScalar(tuckScale);
          armL.scale.setScalar(tuckScale);
          armR.scale.setScalar(tuckScale);
          legL.scale.setScalar(tuckScale);
          legR.scale.setScalar(tuckScale);
          turtleTail.scale.setScalar(tuckScale);
          torsoMesh.scale.setScalar(Math.max(0.15, 1 - p * 0.85));
          plastronMesh.visible = p < 0.35 && bot.outfit === 0;
          ninjaBeltGroup.visible = p < 0.35 && bot.outfit !== 2;
          shellGroup.position.set(0, -13.2, -7.2 * (1 - p));
          bodyRig.position.y = Math.sin(p * Math.PI) * 22;
          bodyRig.rotation.x = p * 1.12;
          shellGroup.rotation.z = p * 4.0;
          spinAuraGroup.visible = true;
          spinAuraGroup.position.set(0, -13, 0);
          spinAuraGroup.scale.setScalar(0.5 + p * 0.55);
        } else if (elapsed < 3.35) {
          // Phase 2: High-Speed 30 rad/s Turbo Carapace Shell-Spin & Ricochet Dash!
          const p = (elapsed - 0.48) / 2.87;
          headGroup.scale.setScalar(0.01);
          armL.scale.setScalar(0.01);
          armR.scale.setScalar(0.01);
          legL.scale.setScalar(0.01);
          legR.scale.setScalar(0.01);
          turtleTail.scale.setScalar(0.01);
          torsoMesh.scale.setScalar(0.12);
          plastronMesh.visible = false;
          ninjaBeltGroup.visible = false;
          shellGroup.position.set(0, -13.2, 0);

          const sweep = Math.sin(p * Math.PI);
          bot.x = homeX - (homeX - dashLeftX) * sweep;
          const hopBounce = Math.abs(Math.sin(p * Math.PI * 3)) * 18;
          bot.y = groundY - hopBounce;

          // Present the sculpted hexagonal carapace dome angled toward the viewer and spin at 30 rad/s around its shell Z-axis!
          bodyRig.position.y = 4;
          bodyRig.rotation.x = 1.08 + Math.sin(sec * 16) * 0.12;
          bodyRig.rotation.y = Math.cos(p * Math.PI) * 0.25;
          bodyRig.rotation.z = Math.sin(sec * 14) * 0.10;
          shellGroup.rotation.z = (elapsed - 0.48) * 30.0;

          spinAuraGroup.visible = true;
          spinAuraGroup.position.set(0, -13, 0);
          spinAuraGroup.rotation.z = sec * 26;
          spinAuraGroup.scale.setScalar(1.06 + Math.sin(sec * 28) * 0.08);
          hoverHalo.scale.setScalar(1.35);

          if (now - lastSparkAt > 45) {
            lastSparkAt = now;
            const wp = toWorld(bot.x, bot.y);
            spawnParticle(wp.x, wp.y - 18, 8, "goldspark");
          }
        } else if (elapsed < 4.15) {
          // Phase 3: Heroic Pop-Out & Backflip Landing!
          const p = Math.min(1, (elapsed - 3.35) / 0.8);
          const ease = 1 - Math.pow(1 - p, 3);
          const popScale = Math.min(1, 0.02 + ease * 0.98);
          headGroup.scale.setScalar(popScale);
          armL.scale.setScalar(popScale);
          armR.scale.setScalar(popScale);
          legL.scale.setScalar(popScale);
          legR.scale.setScalar(popScale);
          turtleTail.scale.setScalar(popScale);
          torsoMesh.scale.setScalar(0.15 + ease * 0.85);
          plastronMesh.visible = p > 0.45 && bot.outfit === 0;
          ninjaBeltGroup.visible = p > 0.45 && bot.outfit !== 2;
          shellGroup.position.set(0, -13.2, -7.2 * ease);
          shellGroup.rotation.z = (1 - ease) * Math.PI * 2;

          spinAuraGroup.visible = p < 0.4;
          spinAuraGroup.scale.setScalar(1.1 + p * 0.7);

          bot.x += (homeX - bot.x) * Math.min(1, dt * 8);
          bot.y = groundY - Math.sin(p * Math.PI) * 34;
          bodyRig.rotation.x = 1.08 * (1 - ease);
          bodyRig.rotation.y = (1 - ease) * Math.PI * 2;
          bodyRig.rotation.z = 0;
          armR.rotation.z = 2.15 * ease;
          armL.rotation.z = -1.85 * ease;
          bot.mood = "happy";
        } else {
          spinAuraGroup.visible = false;
          resetLimbScalesAndTransforms();
          bot.sequence = null;
          bot.parkCorner();
          bot.setMood("happy", 2800);
        }

      /* ======================================================================
         SEQUENCE B: B-BOY BREAKDANCE (Toprock -> Shell-Windmill -> 1-Hand Freeze)
         ====================================================================== */
      } else if (bot.sequence === "breakdance") {
        dogGroup.visible = false;
        dentistGroup.visible = false;
        spWeb.visible = false;
        resetLimbScalesAndTransforms();

        const elapsed = (now - bot.seqStart) / 1000;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const danceX = vw < 640 ? vw - 66 : vw - 135;
        const danceY = vh - (vw < 640 ? 96 : 126);

        bot.x += (danceX - bot.x) * Math.min(1, dt * 6.5);
        bot.y += (danceY - bot.y) * Math.min(1, dt * 6.5);

        if (elapsed < 1.45) {
          // Phase 1: B-Boy Toprock Groove & Cross-Step!
          spinAuraGroup.visible = false;
          const beat = sec * 11.5;
          bodyRig.position.y = Math.abs(Math.sin(beat)) * 11;
          bodyRig.rotation.x = 0.08;
          bodyRig.rotation.y = Math.sin(beat * 0.5) * 0.52;
          bodyRig.rotation.z = Math.cos(beat * 0.5) * 0.16;
          headGroup.rotation.z = -Math.cos(beat * 0.5) * 0.18;
          headGroup.rotation.x = Math.abs(Math.sin(beat)) * 0.18;

          // B-Boy crossed arms -> wide open groove
          const cross = Math.sin(beat);
          armL.rotation.z = cross > 0 ? 0.55 : -1.45;
          armR.rotation.z = cross > 0 ? -0.55 : 1.45;
          armL.rotation.x = -0.55;
          armR.rotation.x = -0.55;
          legL.rotation.x = Math.sin(beat) * 0.65;
          legR.rotation.x = -Math.sin(beat) * 0.65;
          legL.rotation.z = -0.18;
          legR.rotation.z = 0.18;
          bot.mood = "happy";
        } else if (elapsed < 4.15) {
          // Phase 2: Iconic B-Boy Shell-Windmill & Backspin on his 3D Turtle Carapace!
          const p = (elapsed - 1.45) / 2.7;
          const spinAng = (elapsed - 1.45) * 20.5;
          bodyRig.position.y = -6 + Math.abs(Math.sin(spinAng)) * 4;

          // Tilted onto his back shell with realistic B-Boy windmill nutation wobble!
          bodyRig.rotation.x = -1.26 + Math.sin(spinAng) * 0.22;
          bodyRig.rotation.z = Math.cos(spinAng) * 0.22;
          bodyRig.rotation.y = spinAng;

          // Wide V-straddle windmill legs & flared balance arms!
          legL.rotation.z = -0.96;
          legR.rotation.z = 0.96;
          legL.rotation.x = -0.35 + Math.sin(spinAng * 2) * 0.18;
          legR.rotation.x = -0.35 - Math.sin(spinAng * 2) * 0.18;
          armL.rotation.z = -1.45;
          armR.rotation.z = 1.45;
          headGroup.rotation.x = 0.25;

          spinAuraGroup.visible = true;
          spinAuraGroup.position.set(0, -18, 0);
          spinAuraGroup.rotation.z = -spinAng;
          spinAuraGroup.scale.setScalar(1.08);

          if (now - lastSparkAt > 55 && p < 0.92) {
            lastSparkAt = now;
            const wp = toWorld(bot.x, bot.y);
            spawnParticle(wp.x, wp.y - 24, 6, "goldspark");
          }
          bot.mood = "happy";
        } else if (elapsed < 5.45) {
          // Phase 3: Crisp B-Boy 1-Hand Air-Freeze!
          spinAuraGroup.visible = false;
          const p = Math.min(1, (elapsed - 4.15) / 0.28);
          const ease = 1 - Math.pow(1 - p, 3);
          bodyRig.position.y = 8 * ease;
          bodyRig.rotation.x = 0.08;
          bodyRig.rotation.y = 0.18;
          bodyRig.rotation.z = Math.PI * 0.82 * ease;

          // Right hand planted down supporting the freeze, left arm styled, scissor legs!
          armR.rotation.z = 2.65 * ease;
          armL.rotation.z = -0.95 * ease;
          legL.rotation.z = -0.78 * ease;
          legR.rotation.z = 0.52 * ease;
          legL.rotation.x = 0.42 * ease;
          legR.rotation.x = -0.38 * ease;
          headGroup.rotation.z = -0.35 * ease;
          bot.mood = "love";

          if (p > 0.3 && p < 0.5 && now - lastHeartAt > 260) {
            lastHeartAt = now;
            const wp = toWorld(bot.x, bot.y);
            spawnParticle(wp.x, wp.y + 34, 12, "heart");
          }
        } else if (elapsed < 6.05) {
          // Phase 4: Spring Flip Back Upright!
          const p = Math.min(1, (elapsed - 5.45) / 0.6);
          const ease = 1 - Math.pow(1 - p, 3);
          bodyRig.position.y = Math.sin(p * Math.PI) * 26;
          bodyRig.rotation.z = Math.PI * 0.82 * (1 - ease);
          bodyRig.rotation.y = (1 - ease) * 0.18;
          armR.rotation.z = 2.2 * (1 - ease) + 0.3;
          armL.rotation.z = -0.3;
          legL.rotation.z = -0.78 * (1 - ease);
          legR.rotation.z = 0.52 * (1 - ease);
        } else {
          spinAuraGroup.visible = false;
          resetLimbScalesAndTransforms();
          bot.sequence = null;
          bot.parkCorner();
          bot.setMood("happy", 2600);
        }

      /* ======================================================================
         SEQUENCE C: ON-SCREEN 3D TORNADO SUPERHERO TRANSFORMATION (WARDROBE)
         ====================================================================== */
      } else if (bot.sequence === "wardrobe") {
        dogGroup.visible = false;
        dentistGroup.visible = false;
        spWeb.visible = false;
        resetLimbScalesAndTransforms();

        const elapsed = (now - bot.seqStart) / 1000;
        if (elapsed < 0.72) {
          // Spin up into a dazzling 3D Golden-Cyan Hero Morph Vortex right in view!
          const p = elapsed / 0.72;
          bodyRig.position.y = Math.sin(p * Math.PI * 0.5) * 20;
          bodyRig.rotation.y = p * p * 22.0;
          bodyRig.rotation.z = Math.sin(p * 12) * 0.14;
          armL.rotation.z = -0.25;
          armR.rotation.z = 0.25;

          spinAuraGroup.visible = true;
          spinAuraGroup.position.set(0, -8 + Math.sin(sec * 20) * 14, 0);
          spinAuraGroup.rotation.z = sec * 26;
          spinAuraGroup.scale.setScalar(0.75 + p * 0.5);

          if (now - lastSparkAt > 48) {
            lastSparkAt = now;
            const wp = toWorld(bot.x, bot.y);
            spawnParticle(wp.x, wp.y, 12, "goldspark");
          }
        } else if (elapsed < 1.85) {
          // Mid-vortex instant superhero costume swap + Heroic Flex Reveal!
          if (bot.seqPhase < 2) {
            bot.seqPhase = 2;
            const target = typeof bot.pendingOutfit === "number" ? bot.pendingOutfit : (bot.outfit + 1);
            bot.pendingOutfit = null;
            applyOutfit(target);
            const wp = toWorld(bot.x, bot.y);
            for (let k = 0; k < 6; k++) spawnParticle(wp.x, wp.y + 6, 14, "goldspark");
          }
          const p = Math.min(1, (elapsed - 0.72) / 1.13);
          const ease = 1 - Math.pow(1 - p, 3);
          spinAuraGroup.visible = p < 0.55;
          spinAuraGroup.scale.setScalar(1.25 + p * 0.85);

          bodyRig.position.y = 20 * (1 - ease);
          bodyRig.rotation.y = (1 - ease) * Math.PI * 2;
          bodyRig.rotation.z = 0;

          // Heroic double-arm flex pose in his new superhero suit!
          armR.rotation.z = 1.95 * Math.sin(Math.min(1, p * 1.4) * Math.PI * 0.8);
          armL.rotation.z = -1.95 * Math.sin(Math.min(1, p * 1.4) * Math.PI * 0.8);
          bot.mood = "happy";
        } else {
          spinAuraGroup.visible = false;
          bot.sequence = null;
          bot.parkCorner();
          bot.setMood("happy", 2600);
        }

      /* ======================================================================
         SEQUENCE D: COMPANION VISIT
         ====================================================================== */
      } else if (bot.sequence === "dog") {
        spinAuraGroup.visible = false;
        dentistGroup.visible = false;
        spWeb.visible = false;
        resetLimbScalesAndTransforms();
        const elapsed = (now - bot.seqStart) / 1000;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const groundY = vh - (vw < 640 ? 102 : 114);
        const stopX = vw * (vw < 640 ? 0.52 : 0.62);
        bodyRig.position.y = 0;
        headGroup.position.y = 21.5;
        headGroup.rotation.set(0, 0, 0);

        if (elapsed < 1.3) {
          dogGroup.visible = false;
          bot.seqPhase = 1;
          bot.x += (-110 - bot.x) * Math.min(1, dt * 4.8);
          bot.y += (groundY - 40 - bot.y) * dt * 3;
          bodyRig.rotation.z = 0.34;
          bodyRig.rotation.y = -0.7;
          flyingFast = true;
        } else if (elapsed < 4.4) {
          dogGroup.visible = true;
          const p = Math.min(1, (elapsed - 1.3) / 3.1);
          const ease = 1 - Math.pow(1 - p, 2.2);
          const dx = -110 + (stopX + 110) * ease;
          const wp = toWorld(dx, groundY);
          const bounce = Math.abs(Math.sin(sec * 11)) * 5.5;
          dogGroup.position.set(wp.x, wp.y + bounce, 0);
          dogGroup.rotation.y = 0.16;
          const stride = Math.sin(sec * 11) * 0.65;
          dLegFL.rotation.z = stride;
          dLegBR.rotation.z = stride;
          dLegFR.rotation.z = -stride;
          dLegBL.rotation.z = -stride;
          dogTail.rotation.z = Math.sin(sec * 14) * 0.32;
          dogEarL.rotation.x = Math.sin(sec * 11) * 0.2;
          dogEarR.rotation.x = -Math.sin(sec * 11) * 0.2;
          bot.x = dx - 4;
          bot.y = groundY - 48 - bounce;
          bodyRig.rotation.z = Math.sin(sec * 11) * 0.08;
          bodyRig.rotation.y = 0.22;
          armR.rotation.z = 2.2 + Math.sin(sec * 14) * 0.42;
          armL.rotation.z = -0.35;
          legL.rotation.x = -0.65;
          legR.rotation.x = -0.65;
          bot.mood = "happy";
          if (bot.seqPhase < 2 && p > 0.25) {
            bot.seqPhase = 2;
            bot.setMood("happy", 3200);
          }
        } else if (elapsed < 8.8) {
          dogGroup.visible = true;
          const p = (elapsed - 4.4) / 4.4;
          const wp = toWorld(stopX, groundY);
          dogGroup.position.set(wp.x, wp.y, 0);
          dogGroup.rotation.y = 0.22;
          dLegFL.rotation.z *= 0.85;
          dLegFR.rotation.z *= 0.85;
          dLegBL.rotation.z *= 0.85;
          dLegBR.rotation.z *= 0.85;
          dogTail.rotation.z = Math.sin(sec * 22) * 0.44;
          const hop = Math.min(1, p * 4);
          const arc = Math.sin(hop * Math.PI) * 30;
          bot.x = stopX + 6 + 50 * hop;
          bot.y = groundY - 46 + 18 * hop - arc;
          bodyRig.rotation.y = -0.58;
          bodyRig.rotation.z = 0.08;
          legL.rotation.x = 0;
          legR.rotation.x = 0;
          if (hop >= 0.9) {
            armL.rotation.z = -1.25 + Math.sin(sec * 9.5) * 0.3;
            armL.rotation.x = -0.45;
            armR.rotation.z = 0.35;
            bot.mood = "love";
            if (now - lastHeartAt > 310) {
              lastHeartAt = now;
              spawnParticle(wp.x + 28, wp.y + 42, 10, "heart");
            }
          }
        } else if (elapsed < 11.8) {
          dogGroup.visible = true;
          const p = (elapsed - 8.8) / 3.0;
          const dx = stopX + (vw - stopX + 140) * (p * p * 0.55 + p * 0.45);
          const wp = toWorld(dx, groundY);
          const bounce = Math.abs(Math.sin(sec * 12)) * 5.5;
          dogGroup.position.set(wp.x, wp.y + bounce, 0);
          const stride = Math.sin(sec * 12) * 0.68;
          dLegFL.rotation.z = stride;
          dLegBR.rotation.z = stride;
          dLegFR.rotation.z = -stride;
          dLegBL.rotation.z = -stride;
          bot.y = groundY - 34 - p * 36;
          bodyRig.rotation.y = 0.35;
          bodyRig.rotation.z = 0;
          armR.rotation.z = 2.3 + Math.sin(sec * 15) * 0.45;
          bot.mood = "happy";
        } else {
          dogGroup.visible = false;
          bot.sequence = null;
          bot.parkCorner();
          bot.mood = "normal";
        }

      /* ======================================================================
         SEQUENCE E: SPIDER-TURTLE CEILING WEB RAPPEL
         ====================================================================== */
      } else if (bot.sequence === "spiderman") {
        spinAuraGroup.visible = false;
        dogGroup.visible = false;
        dentistGroup.visible = false;
        resetLimbScalesAndTransforms();
        const elapsed = (now - bot.seqStart) / 1000;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const dropX = vw * (vw < 640 ? 0.78 : 0.83);
        const dropY = Math.min(225, vh * 0.34);

        if (bot.seqPhase < 1) {
          bot.seqPhase = 1;
          applyOutfit(3);
          bot.x = dropX;
          bot.y = -60;
        }
        if (elapsed < 1.5) {
          const pr = Math.min(1, elapsed / 1.5);
          const ease = 1 - Math.pow(1 - pr, 3);
          bot.x = dropX + Math.sin(elapsed * 4) * 10;
          bot.y = -50 + (dropY + 50) * ease;
          bodyRig.rotation.z = Math.PI + Math.sin(elapsed * 3.2) * 0.14;
          bodyRig.rotation.y = Math.sin(elapsed * 2.5) * 0.22;
          armR.rotation.z = 1.5;
          armL.rotation.z = -1.5;
        } else if (elapsed < 6.0) {
          if (bot.seqPhase < 2) {
            bot.seqPhase = 2;
            const m = getMetrics();
            showBubble(
              "<strong>Rabatt-Alarm von oben:</strong> Aktuell fließen <strong>" +
                fmtNegEur(m.discountLoss) +
                "/Monat</strong> direkt aus deiner Marge — die Kabine hält <strong>" +
                fmtEur(m.uptRevenueUplift, true) +
                "/Monat</strong> Vollpreis-Potenzial bereit.",
              "point",
              defaultChips()
            );
          }
          bot.x = dropX + Math.sin(elapsed * 2.2) * 14;
          bot.y = dropY + Math.sin(elapsed * 3.1) * 8;
          bodyRig.rotation.z = Math.PI + Math.sin(elapsed * 2.2) * 0.12;
          bodyRig.rotation.y = Math.sin(elapsed * 2) * 0.28;
          armR.rotation.z = 2.1 + Math.sin(sec * 12) * 0.35;
          armL.rotation.z = -1.2;
        } else if (elapsed < 7.4) {
          const pr = Math.min(1, (elapsed - 6.0) / 1.4);
          bot.y = dropY + (vh - 138 - dropY) * pr;
          bodyRig.rotation.z = Math.PI * (1 - pr);
        } else {
          spWeb.visible = false;
          bodyRig.rotation.z = 0;
          bot.sequence = null;
          bot.parkCorner();
          bot.x = bot.targetX;
          bot.y = bot.targetY;
          bot.mood = "happy";
        }
        const wp = toWorld(bot.x, bot.y);
        spWeb.visible = bot.sequence === "spiderman";
        spWeb.position.set(wp.x, wp.y + 460, 8);

      /* ======================================================================
         SEQUENCE F: DENTIST ANALOGY CHAIR
         ====================================================================== */
      } else if (bot.sequence === "dentist") {
        spinAuraGroup.visible = false;
        dogGroup.visible = false;
        spWeb.visible = false;
        resetLimbScalesAndTransforms();
        const elapsed = (now - bot.seqStart) / 1000;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cx = vw * (vw < 640 ? 0.5 : 0.68);
        const cy = vh - (vw < 640 ? 112 : 132);
        const wp = toWorld(cx, cy);
        bodyRig.position.y = 0;
        headGroup.position.y = 21.5;

        if (elapsed < 5.4) {
          dentistGroup.visible = true;
          const pr = Math.min(1, elapsed / 0.85);
          const ease = 1 - Math.pow(1 - pr, 3);
          dentistGroup.position.set(wp.x + (1 - ease) * 180, wp.y, -10);
          dentistGroup.rotation.y = -0.18;
          bot.x += (cx - 18 - bot.x) * Math.min(1, dt * 6);
          bot.y += (cy - 26 - bot.y) * Math.min(1, dt * 6);
          bodyRig.rotation.z = 0.72;
          bodyRig.rotation.y = 0.15;
          legL.rotation.x = -0.85;
          legR.rotation.x = -0.85;
          bot.mood = "sad";
        } else if (elapsed < 8.4) {
          const pr = Math.min(1, (elapsed - 5.4) / 0.8);
          dentistGroup.position.set(wp.x + pr * 240, wp.y, -10);
          if (pr >= 0.99) dentistGroup.visible = false;
          bot.y += (cy - 44 - bot.y) * Math.min(1, dt * 5);
          bodyRig.rotation.z *= 0.85;
          bodyRig.rotation.y = 0.1;
          legL.rotation.x = 0;
          legR.rotation.x = 0;
          armL.rotation.z = -1.45;
          armL.rotation.x = -0.4;
          pointFinger.visible = true;
          bot.mood = "point";
        } else {
          dentistGroup.visible = false;
          bot.sequence = null;
          bot.parkCorner();
          bot.mood = "normal";
        }

      /* ======================================================================
         DEFAULT HOVER & LIVE INTERACTIVE NINJA STANCE
         ====================================================================== */
      } else {
        spinAuraGroup.visible = false;
        dogGroup.visible = false;
        dentistGroup.visible = false;
        spWeb.visible = false;
        resetLimbScalesAndTransforms();

        const dx = bot.targetX - bot.x;
        const dy = bot.targetY - bot.y;
        const dist = Math.hypot(dx, dy);
        bot.vx = (bot.vx + dx * 4.2 * dt) * Math.pow(0.08, dt);
        bot.vy = (bot.vy + dy * 4.2 * dt) * Math.pow(0.08, dt);
        bot.x += bot.vx * dt * 2.2;
        bot.y += bot.vy * dt * 2.2;
        flyingFast = dist > 28;

        const tiltZ = Math.max(-0.34, Math.min(0.34, -bot.vx * 0.0022));
        const turnY = Math.max(-0.55, Math.min(0.55, lookX * 0.36 + bot.vx * 0.0018));
        bodyRig.rotation.z += (tiltZ - bodyRig.rotation.z) * Math.min(1, dt * 8);
        bodyRig.rotation.y += (turnY - bodyRig.rotation.y) * Math.min(1, dt * 7);

        const bob = reducedMotion ? 0 : Math.sin(sec * 3.2) * (onLaptop || onBook ? 2.4 : 5.6);
        bodyRig.position.y = bob;
        hoverHalo.scale.setScalar(0.92 + Math.sin(sec * 3.2) * 0.08);
        hoverHaloMat.opacity = jetpack.visible ? 0.26 : 0.12;

        headGroup.rotation.x = onLaptop || onBook ? 0.24 : lookY * 0.16;
        headGroup.rotation.y = onBook ? Math.sin(sec * 2.2) * 0.24 : lookX * 0.24;
        headGroup.rotation.z = Math.sin(sec * 2.1) * 0.04;
        turtleTail.rotation.y = Math.sin(sec * (flyingFast ? 16 : 7.5)) * 0.24;

        let targetArmRZ = 0.24 + Math.sin(sec * 3.2) * 0.08;
        let targetArmLZ = -0.24 - Math.sin(sec * 3.2) * 0.08;
        let targetArmLX = 0;
        let targetArmRX = 0;

        if (onLaptop) {
          targetArmLX = -0.95 + Math.sin(sec * 22) * 0.16;
          targetArmRX = -0.95 - Math.sin(sec * 22) * 0.16;
          targetArmLZ = 0.28;
          targetArmRZ = -0.28;
          legL.rotation.x = -0.85;
          legR.rotation.x = -0.85;
        } else if (onBook) {
          targetArmLX = -0.85;
          targetArmRX = -0.85;
          targetArmLZ = 0.3;
          targetArmRZ = -0.3;
          legL.rotation.x = -0.8;
          legR.rotation.x = -0.8;
        } else if (onTea) {
          targetArmRX = -0.85 - Math.max(0, Math.sin(sec * 1.6)) * 0.52;
          targetArmRZ = -0.25;
          legL.rotation.x = -0.45;
          legR.rotation.x = -0.45;
          if (now - lastSteamAt > 380) {
            lastSteamAt = now;
            const wp = toWorld(bot.x, bot.y);
            spawnParticle(wp.x + 22, wp.y - 4, 18, "steam");
          }
        } else {
          if (bot.mood === "wave") {
            targetArmRZ = 2.35 + Math.sin(sec * 15) * 0.45;
            headGroup.rotation.z = 0.12;
          } else if (bot.mood === "nod" || bot.mood === "happy") {
            headGroup.rotation.x = Math.sin(sec * 12) * 0.24;
            targetArmRZ = 1.1;
            targetArmLZ = -1.1;
          } else if (bot.mood === "shake") {
            headGroup.rotation.y = Math.sin(sec * 18) * 0.4;
            targetArmRZ = 0.55;
            targetArmLZ = -0.55;
          } else if (bot.mood === "surprised") {
            headGroup.position.y = 23 + Math.sin(sec * 10) * 1.4;
            targetArmRZ = 1.82;
            targetArmLZ = -1.82;
          } else if (bot.mood === "point") {
            targetArmLZ = -1.45;
            targetArmLX = -0.45;
          } else if (bot.mood === "love") {
            targetArmRZ = 1.35 + Math.sin(sec * 10) * 0.2;
            targetArmLZ = -1.35 - Math.sin(sec * 10) * 0.2;
            if (now - lastHeartAt > 420) {
              lastHeartAt = now;
              const wp = toWorld(bot.x, bot.y);
              spawnParticle(wp.x, wp.y + 32, 10, "heart");
            }
          }
          const legFreq = flyingFast ? 14 : 3.2;
          const legAmp = flyingFast ? 0.38 : 0.11;
          legL.rotation.x = Math.sin(sec * legFreq) * legAmp;
          legR.rotation.x = -Math.sin(sec * legFreq) * legAmp;
        }

        if (bot.mood !== "surprised") headGroup.position.y = 21.5;
        armR.rotation.z += (targetArmRZ - armR.rotation.z) * Math.min(1, dt * 12);
        armL.rotation.z += (targetArmLZ - armL.rotation.z) * Math.min(1, dt * 12);
        armL.rotation.x += (targetArmLX - armL.rotation.x) * Math.min(1, dt * 12);
        armR.rotation.x += (targetArmRX - armR.rotation.x) * Math.min(1, dt * 12);
      }

      const flameScale = flyingFast ? 1.18 + Math.sin(sec * 32) * 0.24 : 0.52 + Math.sin(sec * 12) * 0.12;
      flameL.scale.set(1, flameScale, 1);
      flameR.scale.set(1, flameScale, 1);
      flameOuterMat.opacity = flyingFast ? 0.92 : 0.48;

      const worldPos = toWorld(bot.x, bot.y);
      actorRoot.position.set(worldPos.x, worldPos.y, 12);
      reactorLight.position.set(worldPos.x, worldPos.y - 10, 95);

      if (flyingFast && jetpack.visible && now - lastSparkAt > 70) {
        lastSparkAt = now;
        spawnParticle(worldPos.x, worldPos.y - 34, 4, "spark");
      }

      hitboxEl.style.transform = "translate3d(" + Math.round(bot.x) + "px," + Math.round(bot.y) + "px,0)";
      if (bubbleOpen) positionBubble();
      if (now - lastVisorAt > 55) { lastVisorAt = now; drawVisor(bot.mood, blinkVal, lookX, lookY); }

      for (let idx = particles.length - 1; idx >= 0; idx--) {
        const pt = particles[idx];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          scene.remove(pt.mesh);
          pt.mesh.material.dispose();
          particles.splice(idx, 1);
          continue;
        }
        pt.mesh.position.x += pt.vx * dt;
        pt.mesh.position.y += pt.vy * dt;
        pt.mesh.material.opacity = (1 - pt.life / pt.maxLife) * 0.85;
      }

      renderer.render(scene, camera);
    }

    bot.ready = true;
    bot.x = window.innerWidth + 68;
    bot.y = window.innerHeight - 180;
    bot.parkCorner();
    requestAnimationFrame(animate);

    // Signature opening greeting + autonomous opening Panzer-Spin showcase after arrival!
    setTimeout(function () {
      if (window.innerWidth >= 768) {
        showBubble(
          isSaasPage
            ? "Hi! Ich bin dein <strong>3D JPA-Ninja</strong>. Spiel kurz mit den SaaS-Reglern — ich rechne deine Ersparnis direkt live mit."
            : "Hi! Ich bin dein <strong>3D JPA-Ninja</strong>. Dreh gern an den Reglern — ich analysiere Marge, Mietquote und Kabinen-UPT live mit dir mit.",
          "wave",
          defaultChips()
        );
      }
      startIdleCycle();
    }, 950);

    setTimeout(function () {
      if (!reducedMotion && !bot.sequence && !document.hidden) {
        bot.startShellSpinSequence();
      }
    }, 4200);
  }

  window.JPA_ASTRO_BOT = {
    setOutfit: function (idx) {
      setOutfitInternal(idx);
    },
    transformHero: function (idx) {
      bot.startWardrobeSequence(idx);
    },
    shellSpin: function () {
      bot.startShellSpinSequence();
    },
    breakdance: function () {
      bot.startBreakdanceSequence();
    },
    checkNumbers: checkLiveNumbers,
    openBubble: function () {
      checkLiveNumbers();
    },
    closeBubble: function () {
      bubbleOpen = false;
      bubbleEl.classList.add("hidden");
    }
  };

  function loadThreeAndBoot() {
    if (window.THREE) {
      initThreeScene(window.THREE);
      return;
    }
    const existing = document.querySelector("script[src*='three.min.js']");
    if (!existing) {
      const s = document.createElement("script");
      s.src = "./assets/vendor/three.min.js";
      s.async = true;
      s.onload = function () {
        if (window.THREE) initThreeScene(window.THREE);
      };
      document.head.appendChild(s);
      return;
    }
    let tries = 0;
    const poll = setInterval(function () {
      tries++;
      if (window.THREE) {
        clearInterval(poll);
        initThreeScene(window.THREE);
      } else if (tries > 50) {
        clearInterval(poll);
      }
    }, 100);
  }

  function boot() {
    bindRetailInputs();
    syncReactorStatus(getMetrics());
    loadThreeAndBoot();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
