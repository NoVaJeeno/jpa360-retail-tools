(function () {
  "use strict";

  if (document.getElementById("jpa-astro-root")) return;

  const SAAS_URL = "./saas-abloesung-entwickler.html#rechner";
  const WA_BASE = "https://wa.me/491708957669";
  const reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const isSaasPage = /saas-abloesung|crm-saas/i.test(window.location.pathname || "");

  const css = [
    "#jpa-astro-root{position:fixed;inset:0;z-index:120;pointer-events:none;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display','Inter',system-ui,sans-serif}",
    "#jpa-astro-root *{box-sizing:border-box}",
    "#astro3dCanvas{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;display:block;user-select:none;-webkit-user-select:none}",
    "#astroHitbox{position:fixed;left:0;top:0;width:104px;height:112px;margin-left:-52px;margin-top:-56px;pointer-events:auto;cursor:pointer;border-radius:50%;background:transparent;-webkit-tap-highlight-color:transparent;touch-action:manipulation;z-index:122;user-select:none}",
    "#astroHitbox:focus-visible{outline:2px solid #F59E0B;outline-offset:4px}",
    ".astro-bubble{position:fixed;left:0;top:0;z-index:123;pointer-events:auto;width:min(336px,calc(100vw - 24px));background:rgba(15,17,22,0.94);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);color:#F8FAFC;border:1px solid rgba(245,158,11,0.42);border-radius:18px;padding:13px 15px;box-shadow:0 24px 60px rgba(0,0,0,0.58),0 0 0 1px rgba(255,255,255,0.06) inset;transition:opacity .24s ease,transform .26s cubic-bezier(.22,1,.36,1)}",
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
    "  #astroHitbox{width:76px;height:84px;margin-left:-38px;margin-top:-42px}",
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
    '<div id="astroHitbox" role="button" tabindex="0" aria-label="JPA 3D Bot anklicken" title="JPA 3D-Bot"></div>',
    '<div class="astro-bubble hidden" id="astroBubble" role="dialog" aria-label="JPA 3D Assistent">',
    '  <div class="astro-head-row">',
    '    <span class="astro-badge"><span class="astro-dot" id="astroLiveDot"></span>JPA 3D-BOT</span>',
    '    <div class="astro-controls">',
    '      <button type="button" class="astro-icon-btn" id="astroClose" title="Sprechblase schließen" aria-label="Sprechblase schließen">',
    '        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    '      </button>',
    '    </div>',
    '  </div>',
    '  <div class="astro-msg" id="astroMsg">Ich bin dein <strong>3D JPA-Bot</strong>. Bewege die Regler im Rechner: Ich analysiere Rabatt, Mietquote und Kabinen-UPT live mit dir mit.</div>',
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
  const outfitTagEl = null; // Intentionally omitted: autonomous wardrobe transitions without UI text
  const OUTFIT_LABELS = ["", "", "", "", ""];

  canvasEl.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  hitboxEl.addEventListener("contextmenu", function (e) { e.preventDefault(); });

  function readNum(id, fallback) {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : fallback;
  }

  function fmtEur(v, plus) {
    const n = Math.round(Number(v) || 0);
    const abs = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(Math.abs(n));
    if (n < 0) return "-" + abs + " €";
    if (plus && n > 0) return "+" + abs + " €";
    return abs + " €";
  }

  function fmtNegEur(v) {
    const abs = Math.round(Math.abs(Number(v) || 0));
    if (abs === 0) return "0 €";
    return "-" + new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(abs) + " €";
  }

  function fmtPct1(v) {
    return new Intl.NumberFormat("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Number(v) || 0);
  }

  function fmtNum2(v) {
    return new Intl.NumberFormat("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(v) || 0);
  }

  function getMetrics() {
    const ums = readNum("nUmsatz", 100000);
    const rab = readNum("nRabatt", 10);
    const mar = Math.max(1, readNum("nMarge", 50));
    const miete = readNum("nMiete", 6500);
    const ums2 = Math.max(1, readNum("nUmsatz2", 75000));
    const bons = readNum("nBons", 280);
    const preis = readNum("nPreis", 69);
    const upt = readNum("nUpt", 0.3);

    const discountLoss = ums * (rab / 100);
    const onePercentDiscountValue = ums * 0.01;
    const rentRatioPct = (miete / ums2) * 100;
    const uptRevenueUplift = bons * upt * preis * (52 / 12);
    const uptYearlyDb = bons * upt * preis * 52 * 0.5;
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
      this.targetX = window.innerWidth - (mobile ? 48 : 86);
      this.targetY = window.innerHeight - (mobile ? 96 : 138);
    },
    flyTo: function (x, y) {
      if (this.sequence) return;
      const mobile = window.innerWidth < 640;
      if (mobile) {
        this.parkCorner();
        return;
      }
      const padX = 76;
      this.targetX = Math.max(padX, Math.min(window.innerWidth - padX, x));
      this.targetY = Math.max(92, Math.min(window.innerHeight - 126, y));
    },
    flyNearElement: function (el) {
      if (!el || this.sequence || window.innerWidth < 640) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const tx = rect.right + 82 < window.innerWidth ? rect.right + 46 : Math.max(68, rect.left - 46);
      const ty = Math.max(98, Math.min(window.innerHeight - 134, rect.top + Math.min(86, rect.height * 0.35)));
      this.flyTo(tx, ty);
    },
    /* Autonomous silent Golden Retriever visit — zero chat announcement */
    startDogSequence: function () {
      if (this.sequence || reducedMotion) return;
      this.activity = "none";
      this.sequence = "dog";
      this.seqStart = performance.now();
      this.seqPhase = 0;
      dogShownOnce = true;
      lastDogAt = Date.now();
    },
    /* Autonomous silent Outfit change — zero chat announcement */
    startWardrobeSequence: function (targetIdx) {
      const nextIdx = typeof targetIdx === "number" ? ((targetIdx % 5) + 5) % 5 : (this.outfit + 1) % 5;
      if (nextIdx === this.outfit) return;
      if (this.sequence) {
        setOutfitInternal(nextIdx);
        return;
      }
      if (reducedMotion) {
        setOutfitInternal(nextIdx);
        return;
      }
      this.pendingOutfit = nextIdx;
      this.activity = "none";
      this.sequence = "wardrobe";
      this.seqStart = performance.now();
      this.seqPhase = 0;
    },
    /* Autonomous Spider-Pro rappel — zero mention of outfits in chat */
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
    const norm = ((targetIdx % 5) + 5) % 5;
    if (norm === bot.outfit) return;
    const now = Date.now();
    if (now - lastOutfitAutoAt < 14000) return;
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
      by = Math.max(76, bot.y - bh - 54);
    } else {
      bx = bot.x - bw - 60;
      if (bx < 14) bx = bot.x + 60;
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
     AUTONOMOUS CONTEXT ENGINE: Outfits & Golden Retriever driven purely by logic
     ========================================================================== */
  let calcDebounce = null;
  function handleCalculatorChange(sourceId, targetEl) {
    const m = getMetrics();
    syncReactorStatus(m);
    lastInteractionAt = Date.now();
    if (!bot.sequence) bot.setActivity("laptop", 5500);

    // 1. Complete 3/3 Store-Check -> Executive Tuxedo or celebratory Golden Retriever
    if (m.isComplete && !dogShownOnce && !bot.sequence) {
      setTimeout(function () {
        if (!bot.sequence && !dogShownOnce) bot.startDogSequence();
      }, 1400);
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
          requestAutonomousOutfit(3, true); // Spider-Pro autonomously reacts to high discount
          if (!dentistShownOnce) {
            setTimeout(function () {
              if (!bot.sequence && !dentistShownOnce) {
                bot.startDentistSequence("<strong>" + fmtNegEur(m.discountLoss) + " Rabatt-Verlust pro Monat</strong>");
              }
            }, 8600);
          }
        } else {
          showBubble(
            "Bei <strong>" + fmtPct1(m.discountPct) + " % Rabatt</strong> fließen <strong>" + fmtNegEur(m.discountLoss) + "/Monat</strong> direkt aus dem Deckungsbeitrag. Schon 1 % weniger Rabatt sichert <strong>" + fmtEur(m.onePercentDiscountValue, true) + "</strong>.",
            m.discountPct >= 10 ? "shake" : "happy",
            defaultChips()
          );
        }
      } else if (/Miete|Flaeche|Umsatz2/i.test(sourceId)) {
        if (m.rentRatioPct > 12) {
          requestAutonomousOutfit(4, false); // Batman-Pro autonomously hunts critical rent ratio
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
        requestAutonomousOutfit(1, false); // Streetwear autonomously matches Kabinen-UPT floor mode
        showKabinenInsight();
      } else if (/Personal/i.test(sourceId)) {
        requestAutonomousOutfit(4, false); // Batman-Pro for BWA Autopsie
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
    // When user opens PDF Lead Modal -> Executive Tuxedo autonomously
    document.querySelectorAll("[data-pdf], #openLeadModalBtn, #jpaDiagPdfBtn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lastInteractionAt = Date.now();
        requestAutonomousOutfit(2, false);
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
    const studioKabineEl = document.getElementById("studio-act-kabine");
    const studioMarmorEl = document.getElementById("studio-act-marmor");

    // Subtle edge-gliding on desktop
    if (vw >= 640) {
      if (y < vh * 0.8) {
        bot.flyTo(vw - 88, vh - 138);
      } else if (studioMarmorEl && Math.abs(studioMarmorEl.getBoundingClientRect().top) < vh * 0.65) {
        bot.flyTo(84, vh - 136);
      } else {
        bot.flyTo(vw - 86, vh - 136);
      }
    }

    // Autonomous outfit selection by section
    const m = getMetrics();
    if (quickCheckEl && quickCheckEl.getBoundingClientRect().top < vh * 0.75) {
      requestAutonomousOutfit(2, false); // Executive Tuxedo for 360 Quick-Check / PDF Finale
    } else if (autopsieEl && autopsieEl.getBoundingClientRect().top < vh * 0.75 && autopsieEl.getBoundingClientRect().bottom > 120) {
      requestAutonomousOutfit(4, false); // Batman-Pro for 12-Month BWA Autopsie
      if (!dogShownOnce && (Date.now() - lastInteractionAt) > 6000 && y > vh * 2.2) {
        bot.startDogSequence();
      }
    } else if (studioKabineEl && studioKabineEl.getBoundingClientRect().top < vh * 0.65 && studioKabineEl.getBoundingClientRect().bottom > 120) {
      requestAutonomousOutfit(1, false); // Urban Streetwear on Kabine / Store-Floor
    } else if (rechnerEl && rechnerEl.getBoundingClientRect().top < vh * 0.65 && m.discountPct >= 15) {
      requestAutonomousOutfit(3, true); // Spider-Pro when discount is high
    } else if (y < vh * 0.35) {
      requestAutonomousOutfit(0, false); // Signature Classic Porcelain & Gold at Hero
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
      if (idleSecs < 16) return;
      const step = idleStep % 4;
      idleStep++;
      if (step === 0) {
        bot.setActivity("tea", 8500);
        bot.setMood("happy", 4200);
      } else if (step === 1 && (Date.now() - lastDogAt > 75000) && window.scrollY > window.innerHeight * 0.9) {
        bot.startDogSequence();
      } else if (step === 2) {
        bot.setActivity("book", 8000);
        bot.setMood("nod", 4200);
      } else {
        bot.parkCorner();
      }
    }, 16000);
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
      return;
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
     STUDIO-UPGRADED THREE.JS 3D ENGINE (v240 - 1024px Textures & 5 Pro Outfits)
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5));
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

    /* 3-Point Studio Lighting + Warm Champagne-Gold Rim Light */
    scene.add(new THREE.HemisphereLight(0xFFFDF8, 0x1E293B, 1.35));
    const keyLight = new THREE.DirectionalLight(0xFFF8EB, 1.72);
    keyLight.position.set(280, 440, 540);
    scene.add(keyLight);

    const cyanFill = new THREE.DirectionalLight(0x67E8F9, 0.92);
    cyanFill.position.set(-360, 190, -160);
    scene.add(cyanFill);

    const goldRim = new THREE.DirectionalLight(0xF59E0B, 1.18);
    goldRim.position.set(140, -280, -260);
    scene.add(goldRim);

    const reactorLight = new THREE.PointLight(0x22C55E, 0.9, 520);
    reactorLight.position.set(0, -12, 95);
    scene.add(reactorLight);

    /* Base Studio Materials */
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xF8FAFC,
      roughness: 0.12,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08
    });
    const brushedGoldMat = new THREE.MeshStandardMaterial({
      color: 0xD9A441,
      roughness: 0.22,
      metalness: 0.84
    });
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x0D1017,
      roughness: 0.16,
      metalness: 0.32,
      clearcoat: 0.95
    });
    const reactorCoreMat = new THREE.MeshBasicMaterial({
      color: 0x22C55E,
      transparent: true,
      opacity: 0.95,
      toneMapped: false
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xD8DEE9,
      roughness: 0.16,
      metalness: 0.88
    });
    const leatherMat = new THREE.MeshPhysicalMaterial({
      color: 0x991B1B,
      roughness: 0.34,
      clearcoat: 0.5
    });

    /* High-DPI 1024x512 OLED Visor CanvasTexture */
    const visorCanvas = document.createElement("canvas");
    visorCanvas.width = 512;
    visorCanvas.height = 256;
    vctx.scale(0.5, 0.5);
    const vctx = visorCanvas.getContext("2d");
    const visorTex = new THREE.CanvasTexture(visorCanvas);
    visorTex.colorSpace = THREE.SRGBColorSpace;
    let lastVisorKey = "";

    function drawVisor(mood, blink, lookX, lookY) {
      const key = bot.outfit + "|" + mood + "|" + blink.toFixed(1) + "|" + lookX.toFixed(1) + "|" + lookY.toFixed(1);
      if (key === lastVisorKey) return;
      lastVisorKey = key;

      vctx.clearRect(0, 0, 1024, 512);

      if (bot.outfit === 3) {
        /* Outfit 3: High-Res Astro Spider-Man Pro Visor with Honeycomb & Mechanical Shutter Rims */
        const grd = vctx.createRadialGradient(512, 256, 40, 512, 256, 560);
        grd.addColorStop(0, "#F4252D");
        grd.addColorStop(1, "#9E0E14");
        vctx.fillStyle = grd;
        vctx.fillRect(0, 0, 1024, 512);

        vctx.strokeStyle = "rgba(9,11,16,0.52)";
        vctx.lineWidth = 4.5;
        for (let ang = 0; ang < Math.PI * 2; ang += Math.PI / 8) {
          vctx.beginPath();
          vctx.moveTo(512, 256);
          vctx.lineTo(512 + Math.cos(ang) * 640, 256 + Math.sin(ang) * 440);
          vctx.stroke();
        }
        for (let rad = 84; rad <= 540; rad += 92) {
          vctx.beginPath();
          vctx.ellipse(512, 256, rad * 1.15, rad * 0.78, 0, 0, Math.PI * 2);
          vctx.stroke();
        }

        const bx = lookX * 24;
        const by = lookY * 16;
        const squint = Math.max(0.2, (mood === "point" ? 0.78 : 1) - blink * 0.85);
        [[-1, 336 + bx, 256 + by], [1, 688 + bx, 256 + by]].forEach(function (pair) {
          const dir = pair[0];
          const cx = pair[1];
          const cy = pair[2];
          vctx.save();
          vctx.translate(cx, cy);
          vctx.rotate(dir * -0.24);
          vctx.scale(1, squint);
          vctx.beginPath();
          vctx.moveTo(-dir * 128, 22);
          vctx.quadraticCurveTo(-dir * 38, -98, dir * 118, -56);
          vctx.quadraticCurveTo(dir * 96, 82, -dir * 32, 74);
          vctx.closePath();
          const lensGrd = vctx.createLinearGradient(0, -80, 0, 80);
          lensGrd.addColorStop(0, "#FFFFFF");
          lensGrd.addColorStop(1, "#DCE7F5");
          vctx.fillStyle = lensGrd;
          vctx.shadowColor = "rgba(255,255,255,0.75)";
          vctx.shadowBlur = 24;
          vctx.fill();
          vctx.shadowBlur = 0;
          vctx.lineWidth = 26;
          vctx.strokeStyle = "#090B10";
          vctx.stroke();
          vctx.restore();
        });
        visorTex.needsUpdate = true;
        return;
      }

      if (bot.outfit === 4) {
        /* Outfit 4: High-Res Astro Dark-Knight Batman Pro Armored Cowl Visor */
        const grd = vctx.createLinearGradient(0, 0, 0, 512);
        grd.addColorStop(0, "#1C2029");
        grd.addColorStop(0.55, "#0D1016");
        grd.addColorStop(1, "#06070A");
        vctx.fillStyle = grd;
        vctx.fillRect(0, 0, 1024, 512);

        /* Armored brow ridge contours */
        vctx.strokeStyle = "rgba(245,158,11,0.22)";
        vctx.lineWidth = 6;
        vctx.beginPath();
        vctx.moveTo(160, 138);
        vctx.lineTo(448, 206);
        vctx.moveTo(864, 138);
        vctx.lineTo(576, 206);
        vctx.stroke();

        const bx = lookX * 22;
        const by = lookY * 14;
        const squint = Math.max(0.2, 1 - blink * 0.85);
        [[-1, 344 + bx, 258 + by], [1, 680 + bx, 258 + by]].forEach(function (pair) {
          const dir = pair[0];
          const cx = pair[1];
          const cy = pair[2];
          vctx.save();
          vctx.translate(cx, cy);
          vctx.scale(1, squint);
          vctx.beginPath();
          vctx.moveTo(-dir * 108, -20);
          vctx.lineTo(dir * 92, 22);
          vctx.lineTo(dir * 58, 56);
          vctx.lineTo(-dir * 90, 26);
          vctx.closePath();
          vctx.fillStyle = "#F8FAFC";
          vctx.shadowColor = "#67E8F9";
          vctx.shadowBlur = 38;
          vctx.fill();
          vctx.restore();
        });
        visorTex.needsUpdate = true;
        return;
      }

      /* Standard OLED Glass Visor (Outfits 0, 1, 2) */
      const bg = vctx.createLinearGradient(0, 0, 0, 512);
      bg.addColorStop(0, "#141924");
      bg.addColorStop(1, "#07090D");
      vctx.fillStyle = bg;
      vctx.fillRect(0, 0, 1024, 512);

      /* Subtle OLED scanlines */
      vctx.fillStyle = "rgba(103,232,249,0.025)";
      for (let y = 0; y < 512; y += 8) {
        vctx.fillRect(0, y, 1024, 2);
      }

      /* Upper curved specular highlight */
      vctx.fillStyle = "rgba(255,255,255,0.075)";
      vctx.beginPath();
      vctx.ellipse(512, 70, 410, 58, 0, 0, Math.PI * 2);
      vctx.fill();

      const ox = lookX * 36;
      const oy = lookY * 24;
      const lx = 356 + ox;
      const rx = 668 + ox;
      const ey = 244 + oy;

      /* Subtle warm cheek LEDs */
      const cheekAlpha = mood === "love" || mood === "happy" ? 0.48 : 0.22;
      vctx.fillStyle = "rgba(245, 158, 11, " + cheekAlpha + ")";
      vctx.beginPath();
      vctx.ellipse(238 + ox * 0.5, 326 + oy * 0.5, 48, 22, 0, 0, Math.PI * 2);
      vctx.ellipse(786 + ox * 0.5, 326 + oy * 0.5, 48, 22, 0, 0, Math.PI * 2);
      vctx.fill();

      vctx.save();
      vctx.shadowBlur = 36;
      if (mood === "love") {
        vctx.fillStyle = "#F59E0B";
        vctx.shadowColor = "#FACC15";
        [lx, rx].forEach(function (cx) {
          vctx.save();
          vctx.translate(cx, ey);
          vctx.beginPath();
          vctx.moveTo(0, 46);
          vctx.bezierCurveTo(-70, -12, -62, -74, 0, -28);
          vctx.bezierCurveTo(62, -74, 70, -12, 0, 46);
          vctx.fill();
          vctx.restore();
        });
        vctx.strokeStyle = "#67E8F9";
        vctx.shadowColor = "#67E8F9";
        vctx.lineWidth = 18;
        vctx.lineCap = "round";
        vctx.beginPath();
        vctx.arc(512 + ox * 0.6, 338 + oy * 0.6, 48, 0.15 * Math.PI, 0.85 * Math.PI);
        vctx.stroke();
      } else if (mood === "sad") {
        vctx.fillStyle = "#93C5FD";
        vctx.shadowColor = "#60A5FA";
        [lx, rx].forEach(function (cx) {
          vctx.beginPath();
          vctx.ellipse(cx, ey + 14, 48, 42, 0, 0, Math.PI * 2);
          vctx.fill();
          vctx.fillStyle = "#FFFFFF";
          vctx.shadowBlur = 0;
          vctx.beginPath();
          vctx.arc(cx + 14, ey + 2, 13, 0, Math.PI * 2);
          vctx.fill();
          vctx.fillStyle = "#93C5FD";
          vctx.shadowBlur = 32;
        });
        vctx.strokeStyle = "#93C5FD";
        vctx.lineWidth = 18;
        vctx.lineCap = "round";
        vctx.beginPath();
        vctx.moveTo(lx - 50, ey - 34);
        vctx.lineTo(lx + 40, ey - 54);
        vctx.moveTo(rx + 50, ey - 34);
        vctx.lineTo(rx - 40, ey - 54);
        vctx.stroke();
        vctx.beginPath();
        vctx.arc(512, 404, 38, Math.PI * 1.18, Math.PI * 1.82);
        vctx.stroke();
      } else if (mood === "happy" || mood === "nod") {
        vctx.strokeStyle = "#67E8F9";
        vctx.shadowColor = "#22D3EE";
        vctx.lineWidth = 28;
        vctx.lineCap = "round";
        [lx, rx].forEach(function (cx) {
          vctx.beginPath();
          vctx.arc(cx, ey + 26, 58, Math.PI * 1.15, Math.PI * 1.85);
          vctx.stroke();
        });
        vctx.lineWidth = 18;
        vctx.beginPath();
        vctx.arc(512 + ox * 0.6, 334 + oy * 0.6, 48, 0.15 * Math.PI, 0.85 * Math.PI);
        vctx.stroke();
      } else if (mood === "shake") {
        vctx.fillStyle = "#FCA5A5";
        vctx.shadowColor = "#EF4444";
        [lx, rx].forEach(function (cx) {
          vctx.beginPath();
          vctx.ellipse(cx, ey + 8, 48, 48, 0, 0, Math.PI * 2);
          vctx.fill();
        });
        vctx.strokeStyle = "#FCA5A5";
        vctx.lineWidth = 20;
        vctx.lineCap = "round";
        vctx.beginPath();
        vctx.moveTo(lx - 52, ey - 62);
        vctx.lineTo(lx + 46, ey - 34);
        vctx.moveTo(rx + 52, ey - 62);
        vctx.lineTo(rx - 46, ey - 34);
        vctx.stroke();
        vctx.beginPath();
        vctx.arc(512 + ox * 0.5, 396 + oy * 0.5, 38, Math.PI * 1.2, Math.PI * 1.8);
        vctx.stroke();
      } else if (mood === "surprised") {
        vctx.fillStyle = "#FDE68A";
        vctx.shadowColor = "#F59E0B";
        [lx, rx].forEach(function (cx) {
          vctx.beginPath();
          vctx.ellipse(cx, ey, 60, 68, 0, 0, Math.PI * 2);
          vctx.fill();
          vctx.fillStyle = "#FFFFFF";
          vctx.beginPath();
          vctx.arc(cx + 18, ey - 22, 18, 0, Math.PI * 2);
          vctx.fill();
          vctx.fillStyle = "#FDE68A";
        });
        vctx.strokeStyle = "#FDE68A";
        vctx.lineWidth = 16;
        vctx.beginPath();
        vctx.arc(512 + ox * 0.6, 368 + oy * 0.6, 26, 0, Math.PI * 2);
        vctx.stroke();
      } else {
        const ry = Math.max(6, 68 * (1 - blink));
        vctx.fillStyle = "#67E8F9";
        vctx.shadowColor = "#22D3EE";
        [lx, rx].forEach(function (cx) {
          vctx.beginPath();
          vctx.ellipse(cx, ey, 52, ry, 0, 0, Math.PI * 2);
          vctx.fill();
          if (blink < 0.5) {
            vctx.fillStyle = "#FFFFFF";
            vctx.shadowBlur = 0;
            vctx.beginPath();
            vctx.arc(cx + 16, ey - 22, 17, 0, Math.PI * 2);
            vctx.arc(cx - 14, ey + 18, 8, 0, Math.PI * 2);
            vctx.fill();
            vctx.fillStyle = "#67E8F9";
            vctx.shadowBlur = 36;
          }
        });
        vctx.strokeStyle = "#67E8F9";
        vctx.lineWidth = 17;
        vctx.lineCap = "round";
        vctx.beginPath();
        vctx.arc(512 + ox * 0.6, 338 + oy * 0.6, 40, 0.2 * Math.PI, 0.8 * Math.PI);
        vctx.stroke();
      }
      vctx.restore();
      visorTex.needsUpdate = true;
    }

    drawVisor("normal", 0, 0, 0);

    /* Root Actor Group */
    const actorRoot = new THREE.Group();
    const baseScale = window.innerWidth < 640 ? 0.72 : 0.94;
    actorRoot.scale.setScalar(baseScale);
    scene.add(actorRoot);

    const bodyRig = new THREE.Group();
    actorRoot.add(bodyRig);

    /* Hover Floor Halo */
    const hoverHaloMat = new THREE.MeshBasicMaterial({
      color: 0x67E8F9,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide
    });
    const hoverHalo = new THREE.Mesh(new THREE.RingGeometry(11, 18, 32), hoverHaloMat);
    hoverHalo.rotation.x = Math.PI / 2;
    hoverHalo.position.set(0, -48, 0);
    bodyRig.add(hoverHalo);

    /* Torso + Cloned Dynamic Costume Materials */
    const torsoGeo = new THREE.SphereGeometry(20, 36, 30, -Math.PI / 2, Math.PI * 2);
    torsoGeo.scale(1, 1.08, 0.88);
    const torsoMat = porcelainMat.clone();
    const headMat = porcelainMat.clone();
    const limbMat = porcelainMat.clone();
    const accentMat = brushedGoldMat.clone();
    const earPodMat = brushedGoldMat.clone();
    const visorRimMat = obsidianMat.clone();

    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
    torsoMesh.position.set(0, -14, 0);
    bodyRig.add(torsoMesh);

    /* Sculpted Collar Ring & Articulated Shoulder Rings */
    const collarRing = new THREE.Mesh(new THREE.TorusGeometry(14.6, 2.35, 16, 36), brushedGoldMat);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.set(0, 3.2, 0);
    bodyRig.add(collarRing);

    const shoulderRingL = new THREE.Mesh(new THREE.TorusGeometry(5.6, 1.25, 12, 24), brushedGoldMat);
    shoulderRingL.rotation.y = Math.PI / 2;
    shoulderRingL.position.set(-19.5, -4, 1);
    bodyRig.add(shoulderRingL);
    const shoulderRingR = shoulderRingL.clone();
    shoulderRingR.position.x = 19.5;
    bodyRig.add(shoulderRingR);

    /* JPA-360° Chest Reactor Core */
    const chestBezel = new THREE.Mesh(new THREE.TorusGeometry(7.0, 1.45, 14, 28), brushedGoldMat);
    chestBezel.position.set(0, -12, 18.2);
    bodyRig.add(chestBezel);
    const chestInnerRing = new THREE.Mesh(new THREE.TorusGeometry(5.3, 0.6, 10, 24), obsidianMat);
    chestInnerRing.position.set(0, -12, 18.5);
    bodyRig.add(chestInnerRing);
    const chestCore = new THREE.Mesh(new THREE.CircleGeometry(5.1, 24), reactorCoreMat);
    chestCore.position.set(0, -12, 18.7);
    bodyRig.add(chestCore);

    /* Dual-Core Plasma Jetpack */
    const jetpack = new THREE.Group();
    jetpack.position.set(0, -13, -17);
    bodyRig.add(jetpack);
    jetpack.add(new THREE.Mesh(new THREE.BoxGeometry(19.5, 18.5, 9.2), obsidianMat));
    const jetGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(20.2, 2.2, 9.6), brushedGoldMat);
    jetGoldTrim.position.set(0, 5, 0);
    jetpack.add(jetGoldTrim);

    const nozzleL = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 4.5, 7.2, 18), brushedGoldMat);
    nozzleL.position.set(-5.6, -10.2, 0);
    jetpack.add(nozzleL);
    const nozzleR = nozzleL.clone();
    nozzleR.position.x = 5.6;
    jetpack.add(nozzleR);

    const flameOuterMat = new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.78 });
    const flameInnerMat = new THREE.MeshBasicMaterial({ color: 0xFEF08A, transparent: true, opacity: 0.95 });
    const flameL = new THREE.Group();
    flameL.position.set(-5.6, -19.5, 0);
    const flameOuterL = new THREE.Mesh(new THREE.ConeGeometry(3.8, 15.5, 16), flameOuterMat);
    flameOuterL.rotation.x = Math.PI;
    const flameInnerL = new THREE.Mesh(new THREE.ConeGeometry(2.0, 10.5, 12), flameInnerMat);
    flameInnerL.rotation.x = Math.PI;
    flameInnerL.position.y = 2;
    flameL.add(flameOuterL, flameInnerL);
    jetpack.add(flameL);

    const flameR = flameL.clone();
    flameR.position.x = 5.6;
    jetpack.add(flameR);

    /* Head + Physical Clearcoat Glass Visor Dome */
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 21, 0);
    bodyRig.add(headGroup);

    const headGeo = new THREE.SphereGeometry(26, 38, 32, -Math.PI / 2, Math.PI * 2);
    headGeo.scale(1.12, 0.94, 0.98);
    headGroup.add(new THREE.Mesh(headGeo, headMat));

    const visorBezelGeo = new THREE.SphereGeometry(26.55, 36, 28, Math.PI * 0.12, Math.PI * 0.76, Math.PI * 0.25, Math.PI * 0.5);
    visorBezelGeo.scale(1.12, 0.94, 0.995);
    headGroup.add(new THREE.Mesh(visorBezelGeo, visorRimMat));

    const visorScreenGeo = new THREE.SphereGeometry(27.0, 36, 28, Math.PI * 0.16, Math.PI * 0.68, Math.PI * 0.28, Math.PI * 0.44);
    visorScreenGeo.scale(1.11, 0.93, 1);
    headGroup.add(new THREE.Mesh(visorScreenGeo, new THREE.MeshBasicMaterial({ map: visorTex, toneMapped: false })));

    const visorGlassGeo = new THREE.SphereGeometry(27.32, 36, 28, Math.PI * 0.16, Math.PI * 0.68, Math.PI * 0.28, Math.PI * 0.44);
    visorGlassGeo.scale(1.11, 0.93, 1);
    const visorGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      transparent: true,
      opacity: 0.14,
      roughness: 0.04,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04
    });
    headGroup.add(new THREE.Mesh(visorGlassGeo, visorGlassMat));

    /* Ear Pods with Glowing LED Accent Rings */
    const earGeo = new THREE.CylinderGeometry(7.4, 7.4, 5.4, 24);
    const earL = new THREE.Mesh(earGeo, earPodMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(-29.6, 0, 0);
    headGroup.add(earL);
    const earR = earL.clone();
    earR.position.x = 29.6;
    headGroup.add(earR);

    const earGlowL = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.65, 10, 24), reactorCoreMat);
    earGlowL.rotation.y = Math.PI / 2;
    earGlowL.position.set(-32.4, 0, 0);
    headGroup.add(earGlowL);
    const earGlowR = earGlowL.clone();
    earGlowR.position.x = 32.4;
    headGroup.add(earGlowR);

    /* Signature Antenna */
    const antennaGroup = new THREE.Group();
    antennaGroup.position.set(0, 24, 0);
    headGroup.add(antennaGroup);
    const antStem = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.9, 10.5, 14), obsidianMat);
    antStem.position.y = 4.2;
    antennaGroup.add(antStem);
    const antTip = new THREE.Mesh(new THREE.SphereGeometry(4.6, 20, 20), brushedGoldMat);
    antTip.position.y = 11.4;
    antennaGroup.add(antTip);

    /* ========================================================================
       1024x1024 HIGH-RESOLUTION PROCEDURAL OUTFIT TEXTURES (ALL 5 UPGRADED)
       ======================================================================== */
    function makeStreetHoodieTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024;
      cv.height = 1024;
      const cx = cv.getContext("2d");
      const grd = cx.createLinearGradient(0, 0, 0, 1024);
      grd.addColorStop(0, "#232732");
      grd.addColorStop(1, "#12151C");
      cx.fillStyle = grd;
      cx.fillRect(0, 0, 1024, 1024);

      /* Subtle cotton fleece weave */
      cx.fillStyle = "rgba(255,255,255,0.022)";
      for (let y = 0; y < 1024; y += 6) {
        cx.fillRect(0, y, 1024, 2);
      }

      /* Kangaroo pocket & ribbed hem */
      cx.fillStyle = "#181C24";
      cx.strokeStyle = "rgba(245,158,11,0.35)";
      cx.lineWidth = 5;
      cx.beginPath();
      cx.moveTo(356, 560);
      cx.lineTo(668, 560);
      cx.lineTo(712, 740);
      cx.lineTo(312, 740);
      cx.closePath();
      cx.fill();
      cx.stroke();

      /* Ribbed bottom waistband */
      cx.fillStyle = "#0D1016";
      cx.fillRect(0, 760, 1024, 96);
      cx.strokeStyle = "rgba(255,255,255,0.06)";
      cx.lineWidth = 3;
      for (let x = 16; x < 1024; x += 20) {
        cx.beginPath();
        cx.moveTo(x, 760);
        cx.lineTo(x, 856);
        cx.stroke();
      }

      /* Brushed Gold JPA 360° Chest Stencil Tag */
      cx.fillStyle = "#F59E0B";
      cx.font = "900 54px Inter, sans-serif";
      cx.textAlign = "center";
      cx.fillText("JPA 360°", 512, 468);
      cx.fillStyle = "#94A3B8";
      cx.font = "700 22px monospace";
      cx.fillText("FLOOR OPS // NO DISCOUNT", 512, 506);

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeTuxedoTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024;
      cv.height = 1024;
      const cx = cv.getContext("2d");
      cx.fillStyle = "#0B0D13";
      cx.fillRect(0, 0, 1024, 1024);

      /* White pleated dress shirt V-bib */
      cx.fillStyle = "#F8FAFC";
      cx.beginPath();
      cx.moveTo(392, 180);
      cx.lineTo(632, 180);
      cx.lineTo(542, 680);
      cx.lineTo(482, 680);
      cx.closePath();
      cx.fill();

      /* Pleat lines */
      cx.strokeStyle = "rgba(15,23,42,0.14)";
      cx.lineWidth = 3;
      for (let x = 442; x <= 582; x += 20) {
        cx.beginPath();
        cx.moveTo(x, 200);
        cx.lineTo(512 + (x - 512) * 0.35, 670);
        cx.stroke();
      }

      /* Satin peak lapels */
      cx.fillStyle = "#1A1F2B";
      cx.strokeStyle = "rgba(245,158,11,0.45)";
      cx.lineWidth = 4;
      cx.beginPath();
      cx.moveTo(392, 180);
      cx.lineTo(316, 350);
      cx.lineTo(476, 680);
      cx.closePath();
      cx.fill();
      cx.stroke();

      cx.beginPath();
      cx.moveTo(632, 180);
      cx.lineTo(708, 350);
      cx.lineTo(548, 680);
      cx.closePath();
      cx.fill();
      cx.stroke();

      /* Gold shirt studs & satin cummerbund */
      cx.fillStyle = "#F59E0B";
      [340, 430, 520, 610].forEach(function (y) {
        cx.beginPath();
        cx.arc(512, y, 10, 0, Math.PI * 2);
        cx.fill();
      });
      cx.fillStyle = "#141821";
      cx.fillRect(0, 685, 1024, 90);
      cx.strokeStyle = "#F59E0B";
      cx.lineWidth = 5;
      cx.strokeRect(0, 685, 1024, 90);

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeSpiderHeadTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024;
      cv.height = 1024;
      const cx = cv.getContext("2d");
      const grd = cx.createRadialGradient(512, 460, 60, 512, 512, 620);
      grd.addColorStop(0, "#EF232A");
      grd.addColorStop(1, "#A50F15");
      cx.fillStyle = grd;
      cx.fillRect(0, 0, 1024, 1024);

      /* Honeycomb micro-pattern */
      cx.fillStyle = "rgba(0,0,0,0.08)";
      for (let y = 0; y < 1024; y += 16) {
        for (let x = (y % 32 === 0 ? 0 : 8); x < 1024; x += 16) {
          cx.fillRect(x, y, 5, 5);
        }
      }

      /* Shaded 3D raised gunmetal webbing */
      cx.strokeStyle = "rgba(10,12,18,0.68)";
      cx.lineWidth = 6;
      for (let ang = 0; ang < Math.PI * 2; ang += Math.PI / 10) {
        cx.beginPath();
        cx.moveTo(512, 512);
        cx.lineTo(512 + Math.cos(ang) * 760, 512 + Math.sin(ang) * 760);
        cx.stroke();
      }
      for (let rad = 76; rad <= 720; rad += 82) {
        cx.beginPath();
        cx.arc(512, 512, rad, 0, Math.PI * 2);
        cx.stroke();
      }
      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeSpiderTorsoTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024;
      cv.height = 1024;
      const cx = cv.getContext("2d");

      /* Deep metallic Spider-Blue flanks */
      const blueGrd = cx.createLinearGradient(0, 0, 0, 1024);
      blueGrd.addColorStop(0, "#1D4ED8");
      blueGrd.addColorStop(1, "#0F297A");
      cx.fillStyle = blueGrd;
      cx.fillRect(0, 0, 1024, 1024);

      /* Red shoulders & sculpted V-chest panel */
      cx.fillStyle = "#DC1F26";
      cx.fillRect(0, 0, 1024, 290);
      cx.beginPath();
      cx.moveTo(312, 280);
      cx.lineTo(712, 280);
      cx.lineTo(644, 790);
      cx.lineTo(512, 875);
      cx.lineTo(380, 790);
      cx.closePath();
      cx.fill();

      /* Raised webbing across red chest & shoulders */
      cx.strokeStyle = "rgba(11,13,18,0.55)";
      cx.lineWidth = 5;
      for (let y = 52; y < 850; y += 68) {
        cx.beginPath();
        cx.moveTo(295, y);
        cx.quadraticCurveTo(512, y + 22, 729, y);
        cx.stroke();
      }
      for (let x = 340; x <= 684; x += 56) {
        cx.beginPath();
        cx.moveTo(x, 0);
        cx.lineTo(512 + (x - 512) * 0.62, 855);
        cx.stroke();
      }

      /* Front 8-legged Black Spider Emblem (UV center x=512, y=470) */
      function drawSpiderEmblem(cxPos, cyPos, color, scale) {
        cx.save();
        cx.translate(cxPos, cyPos);
        cx.scale(scale, scale);
        cx.fillStyle = color;
        cx.strokeStyle = color;
        cx.lineWidth = 8.5;
        cx.lineCap = "round";
        cx.beginPath();
        cx.ellipse(0, 10, 22, 32, 0, 0, Math.PI * 2);
        cx.fill();
        cx.beginPath();
        cx.arc(0, -34, 15, 0, Math.PI * 2);
        cx.fill();
        [
          [-54, -56], [-72, -14], [-68, 36], [-46, 78],
          [54, -56], [72, -14], [68, 36], [46, 78]
        ].forEach(function (lg) {
          cx.beginPath();
          cx.moveTo(0, -4);
          cx.quadraticCurveTo(lg[0], lg[1] * 0.35, lg[0] * 1.28, lg[1] * 1.35);
          cx.stroke();
        });
        cx.restore();
      }
      drawSpiderEmblem(512, 470, "#090B10", 1.05);
      /* Classic Red Back Spider Emblem (UV wrap edges x=48 & x=976) */
      drawSpiderEmblem(32, 470, "#EF232A", 0.9);
      drawSpiderEmblem(992, 470, "#EF232A", 0.9);

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeBatmanTorsoTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024;
      cv.height = 1024;
      const cx = cv.getContext("2d");

      const armorGrd = cx.createLinearGradient(0, 0, 0, 1024);
      armorGrd.addColorStop(0, "#323846");
      armorGrd.addColorStop(1, "#171A22");
      cx.fillStyle = armorGrd;
      cx.fillRect(0, 0, 1024, 1024);

      /* Beveled Carbon-Kevlar Chest & Ab Armor Plates */
      cx.strokeStyle = "#0B0D12";
      cx.lineWidth = 10;
      cx.fillStyle = "#262B36";
      [[350, 500, 150, 86], [524, 500, 150, 86], [362, 602, 138, 80], [524, 602, 138, 80]].forEach(function (pl) {
        cx.fillRect(pl[0], pl[1], pl[2], pl[3]);
        cx.strokeRect(pl[0], pl[1], pl[2], pl[3]);
      });

      /* Gold-Rimmed Tactical Black Bat Emblem (UV center x=512, y=396) */
      cx.fillStyle = "#090B10";
      cx.strokeStyle = "#F59E0B";
      cx.lineWidth = 9;
      cx.beginPath();
      cx.moveTo(512, 342);
      cx.lineTo(528, 364);
      cx.lineTo(540, 340);
      cx.lineTo(554, 366);
      cx.quadraticCurveTo(610, 348, 636, 396);
      cx.quadraticCurveTo(588, 402, 574, 434);
      cx.quadraticCurveTo(540, 414, 512, 444);
      cx.quadraticCurveTo(484, 414, 450, 434);
      cx.quadraticCurveTo(436, 402, 388, 396);
      cx.quadraticCurveTo(414, 348, 470, 366);
      cx.lineTo(484, 340);
      cx.lineTo(496, 364);
      cx.closePath();
      cx.fill();
      cx.stroke();

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    const streetHoodieTex = makeStreetHoodieTex();
    const tuxedoTex = makeTuxedoTex();
    const spHeadTex = makeSpiderHeadTex();
    const spTorsoTex = makeSpiderTorsoTex();
    const batTorsoTex = makeBatmanTorsoTex();

    /* ========================================================================
       UPGRADED 3D COSTUME ACCESSORIES (OUTFITS 1, 2, 3, 4)
       ======================================================================== */
    /* Outfit 1: Gold Glasses with Tinted Lenses + Ribbed Beanie + Gold-Tipped Hoodie Cords */
    const glassesGroup = new THREE.Group();
    glassesGroup.visible = false;
    const lensTintMat = new THREE.MeshPhysicalMaterial({
      color: 0xF59E0B,
      transparent: true,
      opacity: 0.22,
      roughness: 0.08,
      metalness: 0.1
    });
    [-9.6, 9.6].forEach(function (gx) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(7.3, 1.2, 12, 28), brushedGoldMat);
      rim.position.set(gx, 1, 27.8);
      glassesGroup.add(rim);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(6.6, 24), lensTintMat);
      lens.position.set(gx, 1, 27.9);
      glassesGroup.add(lens);
      const temple = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.2, 24), brushedGoldMat);
      temple.position.set(gx > 0 ? 17.2 : -17.2, 1.5, 16);
      glassesGroup.add(temple);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.3, 1.3), brushedGoldMat);
    bridge.position.set(0, 1.4, 28.0);
    glassesGroup.add(bridge);
    headGroup.add(glassesGroup);

    const hoodCollar = new THREE.Group();
    hoodCollar.visible = false;
    const hoodTorus = new THREE.Mesh(new THREE.TorusGeometry(17.6, 4.4, 16, 32), new THREE.MeshStandardMaterial({ color: 0x1A1E27, roughness: 0.82 }));
    hoodTorus.rotation.x = Math.PI / 2;
    hoodTorus.position.set(0, 1.6, 0);
    hoodCollar.add(hoodTorus);
    [-5.2, 5.2].forEach(function (cxPos) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 11.5, 10), new THREE.MeshStandardMaterial({ color: 0xE2E8F0, roughness: 0.7 }));
      cord.position.set(cxPos, -5.8, 18.9);
      hoodCollar.add(cord);
      const aglet = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.85, 3.2, 10), brushedGoldMat);
      aglet.position.set(cxPos, -12.2, 18.9);
      hoodCollar.add(aglet);
    });
    bodyRig.add(hoodCollar);

    const beanieGroup = new THREE.Group();
    beanieGroup.visible = false;
    const beanieKnitMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.88 });
    const beanieGoldRibMat = new THREE.MeshStandardMaterial({ color: 0xC8963E, roughness: 0.55, metalness: 0.35 });
    const bCuff = new THREE.Mesh(new THREE.TorusGeometry(23.4, 3.8, 16, 36), beanieKnitMat);
    bCuff.scale.set(1.1, 1, 0.96);
    bCuff.rotation.x = Math.PI / 2 + 0.12;
    bCuff.position.set(0, 15.5, -1);
    beanieGroup.add(bCuff);
    const bStripe = new THREE.Mesh(new THREE.TorusGeometry(23.6, 1.1, 12, 36), beanieGoldRibMat);
    bStripe.scale.set(1.1, 1, 0.96);
    bStripe.rotation.x = Math.PI / 2 + 0.12;
    bStripe.position.set(0, 18.2, -1.2);
    beanieGroup.add(bStripe);
    const bDome = new THREE.Mesh(new THREE.SphereGeometry(24.4, 30, 22, 0, Math.PI * 2, 0, Math.PI * 0.48), beanieKnitMat);
    bDome.scale.set(1.1, 0.92, 0.98);
    bDome.rotation.x = 0.12;
    bDome.position.set(0, 13.6, -1);
    beanieGroup.add(bDome);
    const bPom = new THREE.Mesh(new THREE.SphereGeometry(4.8, 18, 18), beanieGoldRibMat);
    bPom.position.set(0, 36.6, -4);
    beanieGroup.add(bPom);
    headGroup.add(beanieGroup);

    /* Outfit 2: Executive Silk Top Hat + 3D Silk Bow-Tie */
    const topHatGroup = new THREE.Group();
    topHatGroup.visible = false;
    const silkHatMat = new THREE.MeshPhysicalMaterial({ color: 0x0B0D13, roughness: 0.26, clearcoat: 0.7 });
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(19.2, 19.2, 2.2, 32), silkHatMat);
    hatBrim.position.set(0, 25, 0);
    topHatGroup.add(hatBrim);
    const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(13.2, 12.2, 17.5, 32), silkHatMat);
    hatCrown.position.set(0, 34, 0);
    topHatGroup.add(hatCrown);
    const hatRibbon = new THREE.Mesh(new THREE.CylinderGeometry(12.55, 12.4, 3.4, 32), brushedGoldMat);
    hatRibbon.position.set(0, 27.6, 0);
    topHatGroup.add(hatRibbon);
    headGroup.add(topHatGroup);

    const bowTieGroup = new THREE.Group();
    bowTieGroup.visible = false;
    const leftBow = new THREE.Mesh(new THREE.ConeGeometry(5.2, 8.6, 12), brushedGoldMat);
    leftBow.rotation.z = -Math.PI / 2;
    leftBow.position.set(-4.3, 2, 16.8);
    bowTieGroup.add(leftBow);
    const rightBow = new THREE.Mesh(new THREE.ConeGeometry(5.2, 8.6, 12), brushedGoldMat);
    rightBow.rotation.z = Math.PI / 2;
    rightBow.position.set(4.3, 2, 16.8);
    bowTieGroup.add(rightBow);
    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(2.7, 14, 14), obsidianMat);
    bowKnot.position.set(0, 2, 17.3);
    bowTieGroup.add(bowKnot);
    bodyRig.add(bowTieGroup);

    /* Arms, Legs & Outfit 3 Web-Shooters + Outfit 4 Batman Gauntlet Fins */
    const webShooters = [];
    const batGauntletFins = [];

    function makeArm(dir) {
      const arm = new THREE.Group();
      arm.position.set(dir * 22, -4, 1);
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(4.6, 9, 12, 18), limbMat);
      upper.position.set(dir * 2, -8, 0);
      arm.add(upper);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(5.3, 18, 18), accentMat);
      hand.position.set(dir * 2.5, -16, 1);
      arm.add(hand);

      /* Outfit 3: 3D Metallic Wrist Web-Shooters */
      const shooter = new THREE.Group();
      shooter.visible = false;
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(4.7, 1.05, 10, 20), chromeMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(dir * 2.3, -12.6, 0.5);
      shooter.add(cuff);
      const barrel = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.2, 2.6), new THREE.MeshStandardMaterial({ color: 0xDC1F26, metalness: 0.5, roughness: 0.3 }));
      barrel.position.set(dir * 2.3, -12.8, 5.2);
      shooter.add(barrel);
      arm.add(shooter);
      webShooters.push(shooter);

      /* Outfit 4: 3-Fin Tactical Dark-Knight Forearm Gauntlet Blades */
      const fins = new THREE.Group();
      fins.visible = false;
      const finMat = new THREE.MeshPhysicalMaterial({ color: 0x0B0D12, roughness: 0.25, metalness: 0.45, clearcoat: 0.6 });
      [-5.8, -8.6, -11.4].forEach(function (fy, idx) {
        const fin = new THREE.Mesh(new THREE.ConeGeometry(1.4, 5.4 - idx * 0.5, 4), finMat);
        fin.rotation.z = dir * -1.15;
        fin.position.set(dir * 7.2, fy, -0.5);
        fins.add(fin);
      });
      arm.add(fins);
      batGauntletFins.push(fins);

      bodyRig.add(arm);
      return arm;
    }

    const armL = makeArm(-1);
    const armR = makeArm(1);
    const pointFinger = new THREE.Mesh(new THREE.CapsuleGeometry(1.75, 7.5, 8, 12), accentMat);
    pointFinger.position.set(-4.5, -22, 2);
    pointFinger.rotation.z = 0.25;
    pointFinger.visible = false;
    armL.add(pointFinger);

    function makeLeg(dir) {
      const leg = new THREE.Group();
      leg.position.set(dir * 8.5, -31, 0);
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(4.8, 5, 10, 16), limbMat);
      shin.position.set(0, -6, 1);
      leg.add(shin);
      const boot = new THREE.Mesh(new THREE.SphereGeometry(5.2, 16, 16), accentMat);
      boot.scale.set(1, 0.56, 1.28);
      boot.position.set(0, -11, 2.5);
      leg.add(boot);
      bodyRig.add(leg);
      return leg;
    }
    const legL = makeLeg(-1);
    const legR = makeLeg(1);

    /* Outfit 3: 3D Braided Spider-Web Rappel Line */
    const spWeb = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 0.9, 980, 10),
      new THREE.MeshBasicMaterial({ color: 0xF8FAFC, transparent: true, opacity: 0.92 })
    );
    spWeb.visible = false;
    scene.add(spWeb);

    /* Outfit 4: Sculpted Cowl Ears + 3D Gold Utility Belt + Multi-Segment Billowing Bat-Cape */
    const batEars = new THREE.Group();
    batEars.visible = false;
    const batCowlMat = new THREE.MeshPhysicalMaterial({ color: 0x11141B, roughness: 0.24, metalness: 0.28, clearcoat: 0.7 });
    const earConeGeo = new THREE.ConeGeometry(4.4, 21, 4);
    const batEarL = new THREE.Mesh(earConeGeo, batCowlMat);
    batEarL.position.set(-15.8, 28.5, -1);
    batEarL.rotation.set(-0.1, 0.25, 0.07);
    const batEarR = new THREE.Mesh(earConeGeo, batCowlMat);
    batEarR.position.set(15.8, 28.5, -1);
    batEarR.rotation.set(-0.1, -0.25, -0.07);
    batEars.add(batEarL, batEarR);
    headGroup.add(batEars);

    const batBelt3D = new THREE.Group();
    batBelt3D.visible = false;
    const beltGoldMat = new THREE.MeshStandardMaterial({ color: 0xF59E0B, roughness: 0.24, metalness: 0.86 });
    const beltRing = new THREE.Mesh(new THREE.TorusGeometry(17.8, 2.1, 14, 36), beltGoldMat);
    beltRing.scale.set(1.02, 0.88, 1);
    beltRing.rotation.x = Math.PI / 2;
    beltRing.position.set(0, -23.5, 0);
    batBelt3D.add(beltRing);
    const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(7.2, 5.2, 3.2), beltGoldMat);
    beltBuckle.position.set(0, -23.5, 16.5);
    batBelt3D.add(beltBuckle);
    [-0.95, -0.55, 0.55, 0.95, -1.5, 1.5].forEach(function (ang) {
      const pouch = new THREE.Mesh(new THREE.CapsuleGeometry(1.7, 2.8, 8, 12), beltGoldMat);
      pouch.position.set(Math.sin(ang) * 18.2, -23.5, Math.cos(ang) * 16.0);
      batBelt3D.add(pouch);
    });
    bodyRig.add(batBelt3D);

    const batCapeGrp = new THREE.Group();
    batCapeGrp.visible = false;
    batCapeGrp.position.set(0, 2, -15.5);
    const capeMat = new THREE.MeshStandardMaterial({
      color: 0x0A0C11,
      roughness: 0.58,
      metalness: 0.14,
      side: THREE.DoubleSide
    });
    const upperCape = new THREE.Mesh(new THREE.PlaneGeometry(34, 20, 8, 2), capeMat);
    upperCape.position.set(0, -10, 0);
    batCapeGrp.add(upperCape);

    const lowerCapePivot = new THREE.Group();
    lowerCapePivot.position.set(0, -19.5, 0);
    const scallopShape = new THREE.Shape();
    scallopShape.moveTo(-17, 0);
    scallopShape.lineTo(17, 0);
    scallopShape.lineTo(29, -25);
    scallopShape.quadraticCurveTo(21, -16, 14, -27);
    scallopShape.quadraticCurveTo(7, -16, 0, -30);
    scallopShape.quadraticCurveTo(-7, -16, -14, -27);
    scallopShape.quadraticCurveTo(-21, -16, -29, -25);
    scallopShape.closePath();
    const lowerCapeMesh = new THREE.Mesh(new THREE.ShapeGeometry(scallopShape), capeMat);
    lowerCapePivot.add(lowerCapeMesh);
    batCapeGrp.add(lowerCapePivot);
    bodyRig.add(batCapeGrp);
    const capeSegments = [batCapeGrp, lowerCapePivot];

    /* Props: 3D Laptop, Benchmark Book, Tea Cup, Dentist Chair, 3D Golden Retriever */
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

    /* Dentist Chair Prop */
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

    /* Upgraded 3D Golden Retriever Companion */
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

    /* Shiny Gold JPA Collar Tag on Golden Retriever */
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

    /* Outfit Switcher Engine (0..4) */
    function applyOutfit(idx) {
      bot.outfit = ((idx % 5) + 5) % 5;
      if (outfitTagEl) outfitTagEl.textContent = OUTFIT_LABELS[bot.outfit];

      /* Reset base materials */
      headMat.map = null;
      torsoMat.map = null;
      headMat.color.setHex(0xF8FAFC);
      torsoMat.color.setHex(0xF8FAFC);
      limbMat.color.setHex(0xF8FAFC);
      accentMat.color.setHex(0xD9A441);
      earPodMat.color.setHex(0xD9A441);
      visorRimMat.color.setHex(0x0D1017);

      collarRing.visible = true;
      shoulderRingL.visible = true;
      shoulderRingR.visible = true;
      chestBezel.visible = true;
      chestInnerRing.visible = true;
      chestCore.visible = true;
      jetpack.visible = true;

      if (bot.outfit === 1) {
        /* Outfit 1: Urban Store-Floor Streetwear */
        torsoMat.color.setHex(0xFFFFFF);
        torsoMat.map = streetHoodieTex;
        limbMat.color.setHex(0x1C202B);
        accentMat.color.setHex(0xD9A441);
        chestBezel.visible = false;
        chestInnerRing.visible = false;
        chestCore.visible = false;
      } else if (bot.outfit === 2) {
        /* Outfit 2: Boardroom Executive Tuxedo */
        torsoMat.color.setHex(0xFFFFFF);
        torsoMat.map = tuxedoTex;
        limbMat.color.setHex(0x0B0D13);
        accentMat.color.setHex(0xD9A441);
        chestBezel.visible = false;
        chestInnerRing.visible = false;
        chestCore.visible = false;
      } else if (bot.outfit === 3) {
        /* Outfit 3: Astro Spider-Man Pro */
        headMat.color.setHex(0xFFFFFF);
        headMat.map = spHeadTex;
        torsoMat.color.setHex(0xFFFFFF);
        torsoMat.map = spTorsoTex;
        limbMat.color.setHex(0x163FA8);
        accentMat.color.setHex(0xDC1F26);
        earPodMat.color.setHex(0xDC1F26);
        visorRimMat.color.setHex(0x090B10);
        collarRing.visible = false;
        chestBezel.visible = false;
        chestInnerRing.visible = false;
        chestCore.visible = false;
        jetpack.visible = false;
      } else if (bot.outfit === 4) {
        /* Outfit 4: Astro Dark-Knight Batman Pro */
        headMat.color.setHex(0x11141B);
        torsoMat.color.setHex(0xFFFFFF);
        torsoMat.map = batTorsoTex;
        limbMat.color.setHex(0x282D39);
        accentMat.color.setHex(0x0B0D12);
        earPodMat.color.setHex(0x11141B);
        visorRimMat.color.setHex(0x090B10);
        collarRing.visible = false;
        chestBezel.visible = false;
        chestInnerRing.visible = false;
        chestCore.visible = false;
        jetpack.visible = false;
      }

      headMat.needsUpdate = true;
      torsoMat.needsUpdate = true;

      glassesGroup.visible = bot.outfit === 1;
      hoodCollar.visible = bot.outfit === 1;
      beanieGroup.visible = bot.outfit === 1;
      topHatGroup.visible = bot.outfit === 2;
      bowTieGroup.visible = bot.outfit === 2;
      webShooters[0].visible = bot.outfit === 3;
      webShooters[1].visible = bot.outfit === 3;
      batEars.visible = bot.outfit === 4;
      batBelt3D.visible = bot.outfit === 4;
      batCapeGrp.visible = bot.outfit === 4;
      batGauntletFins[0].visible = bot.outfit === 4;
      batGauntletFins[1].visible = bot.outfit === 4;
      antennaGroup.visible = bot.outfit === 0;

      lastVisorKey = "";
      drawVisor(bot.mood, 0, 0, 0);
    }
    setOutfitInternal = applyOutfit;

    /* Particles (Sparks, Steam, Gold Hearts) */
    const particles = [];
    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, -3);
    heartShape.bezierCurveTo(-5, 2, -4, 7, 0, 3);
    heartShape.bezierCurveTo(4, 7, 5, 2, 0, -3);
    const heartGeo = new THREE.ShapeGeometry(heartShape);
    const sparkGeo = new THREE.SphereGeometry(2.2, 8, 8);
    const steamGeo = new THREE.SphereGeometry(3.4, 8, 8);

    function spawnParticle(wx, wy, wz, kind) {
      if (particles.length > 36) return;
      const isHeart = kind === "heart";
      const isSteam = kind === "steam";
      const mat = new THREE.MeshBasicMaterial({
        color: isHeart ? 0xF59E0B : (isSteam ? 0xF8FAFC : 0x67E8F9),
        transparent: true,
        opacity: isSteam ? 0.45 : 0.92,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(isHeart ? heartGeo : (isSteam ? steamGeo : sparkGeo), mat);
      mesh.position.set(wx + (Math.random() - 0.5) * 14, wy + (Math.random() - 0.5) * 10, wz + 20);
      if (isHeart) mesh.scale.setScalar(1.35 + Math.random() * 0.45);
      scene.add(mesh);
      particles.push({
        mesh: mesh,
        vx: (Math.random() - 0.5) * (isSteam ? 9 : 16),
        vy: isHeart ? 32 + Math.random() * 20 : (isSteam ? 20 + Math.random() * 12 : -28 - Math.random() * 16),
        life: 0,
        maxLife: isHeart ? 1.45 : (isSteam ? 1.25 : 0.6)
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

      /* Reactor Color Sync */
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

      /* Dynamic Billowing Bat-Cape Physics */
      if (batCapeGrp.visible) {
        const speedFactor = Math.min(1.4, Math.hypot(bot.vx, bot.vy) * 0.012);
        capeSegments[0].rotation.x = 0.22 + speedFactor * 0.36 + Math.sin(sec * 5.2) * 0.08;
        capeSegments[1].rotation.x = 0.14 + speedFactor * 0.28 + Math.sin(sec * 6.8 - 0.9) * 0.14;
      }

      if (bot.sequence === "dog") {
        dentistGroup.visible = false;
        spWeb.visible = false;
        const elapsed = (now - bot.seqStart) / 1000;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const groundY = vh - (vw < 640 ? 102 : 114);
        const stopX = vw * (vw < 640 ? 0.52 : 0.62);
        bodyRig.position.y = 0;
        headGroup.position.y = 21;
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
      } else if (bot.sequence === "spiderman") {
        dogGroup.visible = false;
        dentistGroup.visible = false;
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
      } else if (bot.sequence === "wardrobe") {
        /* 100 % silent autonomous wardrobe swap — zero chat bubble text */
        dogGroup.visible = false;
        dentistGroup.visible = false;
        spWeb.visible = false;
        const elapsed = (now - bot.seqStart) / 1000;
        const vw = window.innerWidth;
        bodyRig.position.y = 0;
        if (elapsed < 0.85) {
          bot.x += (vw + 105 - bot.x) * Math.min(1, dt * 5.8);
          bodyRig.rotation.z = -0.34;
          bodyRig.rotation.y = 0.65;
          flyingFast = true;
        } else if (elapsed < 2.05) {
          if (bot.seqPhase < 2) {
            bot.seqPhase = 2;
            const target = typeof bot.pendingOutfit === "number" ? bot.pendingOutfit : (bot.outfit + 1);
            bot.pendingOutfit = null;
            applyOutfit(target);
          }
          const targetRight = vw - (vw < 640 ? 48 : 88);
          bot.x += (targetRight - bot.x) * Math.min(1, dt * 5.0);
          bodyRig.rotation.z = 0.16;
          bodyRig.rotation.y = Math.sin(sec * 8) * 0.36;
          armR.rotation.z = 2.1 + Math.sin(sec * 14) * 0.35;
          flyingFast = true;
        } else {
          bot.sequence = null;
          bot.parkCorner();
          bot.mood = "happy";
        }

      } else if (bot.sequence === "dentist") {
        dogGroup.visible = false;
        spWeb.visible = false;
        const elapsed = (now - bot.seqStart) / 1000;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cx = vw * (vw < 640 ? 0.5 : 0.68);
        const cy = vh - (vw < 640 ? 112 : 132);
        const wp = toWorld(cx, cy);
        bodyRig.position.y = 0;
        headGroup.position.y = 21;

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
      } else {
        /* Smooth Free-Flight & Hover Physics */
        dogGroup.visible = false;
        dentistGroup.visible = false;
        spWeb.visible = false;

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

        const bob = reducedMotion ? 0 : Math.sin(sec * 3.2) * (onLaptop || onBook ? 2.4 : 5.8);
        bodyRig.position.y = bob;
        hoverHalo.scale.setScalar(0.92 + Math.sin(sec * 3.2) * 0.08);
        hoverHaloMat.opacity = jetpack.visible ? 0.26 : 0.1;

        headGroup.rotation.x = onLaptop || onBook ? 0.24 : lookY * 0.16;
        headGroup.rotation.y = onBook ? Math.sin(sec * 2.2) * 0.24 : lookX * 0.24;
        headGroup.rotation.z = Math.sin(sec * 2.1) * 0.04;
        antennaGroup.rotation.z = -bodyRig.rotation.z * 1.35 + Math.sin(sec * 5.2) * 0.11;

        let targetArmRZ = 0.22 + Math.sin(sec * 3.2) * 0.08;
        let targetArmLZ = -0.22 - Math.sin(sec * 3.2) * 0.08;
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
            headGroup.rotation.x = Math.sin(sec * 12) * 0.25;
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
          const legAmp = flyingFast ? 0.4 : 0.11;
          legL.rotation.x = Math.sin(sec * legFreq) * legAmp;
          legR.rotation.x = -Math.sin(sec * legFreq) * legAmp;
        }

        if (bot.mood !== "surprised") headGroup.position.y = 21;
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

    setTimeout(function () {
      if (window.innerWidth >= 768) {
        showBubble(
          isSaasPage
            ? "Hi! Ich bin dein <strong>3D JPA-Bot</strong>. Spiel kurz mit den SaaS-Reglern — ich rechne deine Ersparnis direkt live mit."
            : "Hi! Ich bin dein <strong>3D JPA-Bot</strong>. Dreh gern an den Reglern — ich analysiere Marge, Mietquote und Kabinen-UPT live mit dir mit.",
          "wave",
          defaultChips()
        );
      }
      startIdleCycle();
    }, 950);
  }

  window.JPA_ASTRO_BOT = {
    setOutfit: function (idx) {
      setOutfitInternal(idx);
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
