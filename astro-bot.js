(function () {
  "use strict";

  if (document.getElementById("jpa-astro-root")) return;

  const SAAS_URL = "./saas-abloesung-entwickler.html#rechner";
  const WA_BASE = "https://wa.me/491708957669";
  const reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const isSaasPage = /saas-abloesung|crm-saas/i.test(window.location.pathname || "");

  const css = [
    "#jpa-astro-root{position:fixed;inset:0;z-index:950;pointer-events:none;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display','Inter',system-ui,sans-serif}",
    "#jpa-astro-root *{box-sizing:border-box}",
    "#astro3dCanvas{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;display:block;user-select:none;-webkit-user-select:none}",
    "#astroHitbox{position:fixed;left:0;top:0;width:104px;height:112px;margin-left:-52px;margin-top:-56px;pointer-events:auto;cursor:pointer;border-radius:50%;background:transparent;-webkit-tap-highlight-color:transparent;touch-action:manipulation;z-index:952;user-select:none}",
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
    if (!Number.isFinite(v)) return fallback;
    const min = Number.isFinite(parseFloat(el.min)) ? parseFloat(el.min) : 0;
    const max = Number.isFinite(parseFloat(el.max)) ? parseFloat(el.max) : 1e9;
    return Math.min(max, Math.max(min, v));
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

    /* Warm Pixar-Plush Studio Lighting + Golden Rim Backlight for Velvet Fur Sheen */
    scene.add(new THREE.HemisphereLight(0xFFFBF5, 0x33272A, 1.55));
    const keyLight = new THREE.DirectionalLight(0xFFF7ED, 1.85);
    keyLight.position.set(260, 420, 560);
    scene.add(keyLight);

    const peachFill = new THREE.DirectionalLight(0xFED7AA, 1.05);
    peachFill.position.set(-340, 180, 220);
    scene.add(peachFill);

    const furRimLight = new THREE.DirectionalLight(0xFDE68A, 1.65);
    furRimLight.position.set(80, 260, -340);
    scene.add(furRimLight);

    const reactorLight = new THREE.PointLight(0xF59E0B, 0.75, 480);
    reactorLight.position.set(0, -12, 95);
    scene.add(reactorLight);

    /* ========================================================================
       PROCEDURAL 3D FLUFFY MICRO-FUR TEXTURE, BUMP MAP & NORMAL MAP (V2 ULTRA)
       Rich visible teddy/Pomeranian hair-tuft locks + soft velvet rim sheen!
       ======================================================================== */
    function makeFluffyFurMaps() {
      const size = 512;
      const colCv = document.createElement("canvas");
      const bmpCv = document.createElement("canvas");
      colCv.width = bmpCv.width = size;
      colCv.height = bmpCv.height = size;
      const cc = colCv.getContext("2d");
      const bc = bmpCv.getContext("2d");

      // Warm golden-biscuit / toasted-cream undercoat so bright ivory fur locks pop visually!
      const baseGrd = cc.createLinearGradient(0, 0, 0, size);
      baseGrd.addColorStop(0, "#F3DFC6");
      baseGrd.addColorStop(0.5, "#E8CCA8");
      baseGrd.addColorStop(1, "#DCB98E");
      cc.fillStyle = baseGrd;
      cc.fillRect(0, 0, size, size);

      bc.fillStyle = "#383838";
      bc.fillRect(0, 0, size, size);

      let seed = 77360;
      function rnd() {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      }

      // Multi-layered plush fur tufts (undercoat shadow strands -> mid honey -> bright cream tips)
      const layers = [
        { count: 2200, lenMin: 11, lenMax: 20, wMin: 2.2, wMax: 3.8, col: "rgba(196,154,108,0.55)", bMin: 60, bMax: 120 },
        { count: 2800, lenMin: 9,  lenMax: 17, wMin: 1.6, wMax: 2.8, col: "rgba(247,232,210,0.78)", bMin: 140, bMax: 205 },
        { count: 2600, lenMin: 7,  lenMax: 14, wMin: 1.1, wMax: 2.1, col: "rgba(255,252,247,0.90)", bMin: 205, bMax: 255 }
      ];

      cc.lineCap = "round";
      bc.lineCap = "round";
      layers.forEach(function (L) {
        for (let i = 0; i < L.count; i++) {
          const x = rnd() * size;
          const y = rnd() * size;
          const len = L.lenMin + rnd() * (L.lenMax - L.lenMin);
          const wave = Math.sin(x * 0.045 + y * 0.02) * 0.44 + (rnd() - 0.5) * 0.42;
          const ang = Math.PI * 0.5 + wave;
          const ex = x + Math.cos(ang) * len;
          const ey = y + Math.sin(ang) * len;
          const mx = (x + ex) * 0.5 + (rnd() - 0.5) * 5.2;
          const my = (y + ey) * 0.5 + (rnd() - 0.5) * 3.5;
          const w = L.wMin + rnd() * (L.wMax - L.wMin);

          // Wrap seamlessly across tile edges so there is zero UV seam!
          [[0, 0], [x > size - 24 ? -size : (x < 24 ? size : 0), 0]].forEach(function (ofs) {
            if (ofs[0] === 0 || Math.abs(ofs[0]) === size) {
              if (ofs[0] !== 0 && x >= 24 && x <= size - 24) return;
              cc.strokeStyle = L.col;
              cc.lineWidth = w;
              cc.beginPath();
              cc.moveTo(x + ofs[0], y);
              cc.quadraticCurveTo(mx + ofs[0], my, ex + ofs[0], ey);
              cc.stroke();

              const bv = Math.round(L.bMin + rnd() * (L.bMax - L.bMin));
              bc.strokeStyle = "rgba(" + bv + "," + bv + "," + bv + ",0.82)";
              bc.lineWidth = w;
              bc.beginPath();
              bc.moveTo(x + ofs[0], y);
              bc.quadraticCurveTo(mx + ofs[0], my, ex + ofs[0], ey);
              bc.stroke();
            }
          });
        }
      });

      const bData = bc.getImageData(0, 0, size, size).data;
      const nrmCv = document.createElement("canvas");
      nrmCv.width = nrmCv.height = size;
      const nc = nrmCv.getContext("2d");
      const nImg = nc.createImageData(size, size);
      const nd = nImg.data;
      const strength = 3.2;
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

      const colorTex = new THREE.CanvasTexture(colCv);
      colorTex.colorSpace = THREE.SRGBColorSpace;
      colorTex.wrapS = colorTex.wrapT = THREE.RepeatWrapping;
      colorTex.repeat.set(2.2, 2.0);

      const bumpTex = new THREE.CanvasTexture(bmpCv);
      bumpTex.wrapS = bumpTex.wrapT = THREE.RepeatWrapping;
      bumpTex.repeat.set(2.2, 2.0);

      const normalTex = new THREE.CanvasTexture(nrmCv);
      normalTex.wrapS = normalTex.wrapT = THREE.RepeatWrapping;
      normalTex.repeat.set(2.2, 2.0);

      return { colorTex: colorTex, bumpTex: bumpTex, normalTex: normalTex };
    }

    const furMaps = makeFluffyFurMaps();

    /* Ultra-Tactile Velvet-Sheen Plush Fur Materials */
    const plushFurMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFF9F2,
      map: furMaps.colorTex,
      bumpMap: furMaps.bumpTex,
      bumpScale: 3.4,
      normalMap: furMaps.normalTex,
      normalScale: new THREE.Vector2(1.75, 1.75),
      roughness: 0.90,
      metalness: 0.0,
      sheen: 1.0,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color(0xFFF5E1)
    });

    const creamFluffMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFDF9,
      bumpMap: furMaps.bumpTex,
      bumpScale: 3.2,
      normalMap: furMaps.normalTex,
      normalScale: new THREE.Vector2(1.55, 1.55),
      roughness: 0.92,
      metalness: 0.0,
      sheen: 1.0,
      sheenRoughness: 0.30,
      sheenColor: new THREE.Color(0xFFFFFF)
    });

    const honeyFurMat = new THREE.MeshPhysicalMaterial({
      color: 0xE0B884,
      map: furMaps.colorTex,
      bumpMap: furMaps.bumpTex,
      bumpScale: 3.1,
      normalMap: furMaps.normalTex,
      normalScale: new THREE.Vector2(1.6, 1.6),
      roughness: 0.88,
      metalness: 0.0,
      sheen: 1.0,
      sheenRoughness: 0.38,
      sheenColor: new THREE.Color(0xFDE68A)
    });

    const pinkBeanMat = new THREE.MeshPhysicalMaterial({
      color: 0xFB7185,
      roughness: 0.46,
      metalness: 0.0,
      clearcoat: 0.3,
      sheen: 0.6,
      sheenColor: new THREE.Color(0xFFE4E6)
    });

    const softNoseMat = new THREE.MeshPhysicalMaterial({
      color: 0x261714,
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.75,
      clearcoatRoughness: 0.18
    });

    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFDF9,
      roughness: 0.14,
      clearcoat: 0.9
    });
    const brushedGoldMat = new THREE.MeshStandardMaterial({
      color: 0xE5AE47,
      roughness: 0.22,
      metalness: 0.86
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
      opacity: 0.95,
      toneMapped: false
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xD8DEE9,
      roughness: 0.18,
      metalness: 0.86
    });
    const leatherMat = new THREE.MeshPhysicalMaterial({
      color: 0xB91C1C,
      roughness: 0.38,
      clearcoat: 0.45
    });

    /* ========================================================================
       SEAMLESS ALPHA-BLENDED KAWAII PIXAR EYES & BLUSH OVERLAY
       Zero rectangular visor border! Eyes & blush blend directly onto 3D fur!
       ======================================================================== */
    const visorCanvas = document.createElement("canvas");
    visorCanvas.width = 512;
    visorCanvas.height = 256;
    const vctx = visorCanvas.getContext("2d");
    vctx.scale(0.5, 0.5);
    const visorTex = new THREE.CanvasTexture(visorCanvas);
    visorTex.colorSpace = THREE.SRGBColorSpace;
    let lastVisorKey = "";

    function drawKawaiiEye(cx, cy, rx, ry, blink, mood) {
      vctx.save();
      const openRy = Math.max(8, ry * (1 - blink));
      if (blink > 0.72) {
        vctx.strokeStyle = "#241612";
        vctx.lineWidth = 20;
        vctx.lineCap = "round";
        vctx.beginPath();
        vctx.arc(cx, cy + 8, rx * 0.86, 0.15 * Math.PI, 0.85 * Math.PI);
        vctx.stroke();
        vctx.restore();
        return;
      }

      // Soft warm fur socket shadow around the big glossy eye
      vctx.fillStyle = "rgba(138, 92, 58, 0.28)";
      vctx.beginPath();
      vctx.ellipse(cx, cy + 2, rx + 10, openRy + 10, 0, 0, Math.PI * 2);
      vctx.fill();

      // Deep glossy espresso-amber Pixar iris
      const eyeGrd = vctx.createLinearGradient(cx, cy - openRy, cx, cy + openRy);
      eyeGrd.addColorStop(0, "#120B09");
      eyeGrd.addColorStop(0.52, "#291813");
      eyeGrd.addColorStop(1, mood === "surprised" ? "#F59E0B" : "#854D27");
      vctx.fillStyle = eyeGrd;
      vctx.beginPath();
      vctx.ellipse(cx, cy, rx, openRy, 0, 0, Math.PI * 2);
      vctx.fill();

      // Golden-honey lower crescent iris shimmer
      const glowGrd = vctx.createRadialGradient(cx, cy + openRy * 0.44, 4, cx, cy + openRy * 0.35, rx * 0.82);
      glowGrd.addColorStop(0, "rgba(252, 211, 77, 0.78)");
      glowGrd.addColorStop(1, "rgba(252, 211, 77, 0)");
      vctx.fillStyle = glowGrd;
      vctx.beginPath();
      vctx.ellipse(cx, cy + openRy * 0.26, rx * 0.78, openRy * 0.56, 0, 0, Math.PI * 2);
      vctx.fill();

      // Deep velvety pupil
      vctx.fillStyle = "#090605";
      vctx.beginPath();
      vctx.ellipse(cx, cy - openRy * 0.04, rx * 0.55, openRy * 0.57, 0, 0, Math.PI * 2);
      vctx.fill();

      // Adorable curved upper eyelash wing
      const dir = cx < 512 ? -1 : 1;
      vctx.strokeStyle = "#1A100D";
      vctx.lineWidth = 15;
      vctx.lineCap = "round";
      vctx.beginPath();
      vctx.moveTo(cx - dir * (rx * 0.45), cy - openRy * 0.86);
      vctx.quadraticCurveTo(cx + dir * (rx * 0.45), cy - openRy * 1.04, cx + dir * (rx * 1.14), cy - openRy * 0.72);
      vctx.stroke();

      // Triple Big Sparkling Pixar Catchlights!
      vctx.fillStyle = "#FFFFFF";
      vctx.beginPath();
      vctx.ellipse(cx + 24, cy - openRy * 0.36, 26, Math.max(10, openRy * 0.28), -0.25, 0, Math.PI * 2);
      vctx.fill();
      vctx.beginPath();
      vctx.arc(cx - 26, cy + openRy * 0.34, 12.5, 0, Math.PI * 2);
      vctx.fill();
      vctx.beginPath();
      vctx.arc(cx + 30, cy + openRy * 0.16, 6.5, 0, Math.PI * 2);
      vctx.fill();

      vctx.restore();
    }

    function drawVisor(mood, blink, lookX, lookY) {
      const key = bot.outfit + "|" + mood + "|" + blink.toFixed(1) + "|" + lookX.toFixed(1) + "|" + lookY.toFixed(1);
      if (key === lastVisorKey) return;
      lastVisorKey = key;

      vctx.clearRect(0, 0, 1024, 512);

      const ox = lookX * 30;
      const oy = lookY * 18;
      const lx = 324 + ox;
      const rx = 700 + ox;
      const ey = 232 + oy;

      if (bot.outfit === 3) {
        /* Cute Spider-Cub Big Expressive Lenses */
        const squint = Math.max(0.25, 1 - blink * 0.85);
        [[-1, lx, ey + 10], [1, rx, ey + 10]].forEach(function (pair) {
          const dir = pair[0], cx = pair[1], cy = pair[2];
          vctx.save();
          vctx.translate(cx, cy);
          vctx.rotate(dir * -0.16);
          vctx.scale(1, squint);
          vctx.beginPath();
          vctx.ellipse(0, 0, 112, 92, 0, 0, Math.PI * 2);
          vctx.fillStyle = "#FFFFFF";
          vctx.fill();
          vctx.lineWidth = 26;
          vctx.strokeStyle = "#090B10";
          vctx.stroke();
          vctx.restore();
        });
        visorTex.needsUpdate = true;
        return;
      }

      /* Soft Feathered Cream Face Patch (alpha fades smoothly to 0 at edges -> ZERO seam!) */
      if (bot.outfit !== 4) {
        vctx.save();
        vctx.translate(512, 260);
        vctx.scale(1.95, 1.0);
        const softFace = vctx.createRadialGradient(0, 0, 35, 0, 0, 205);
        softFace.addColorStop(0, "rgba(255, 252, 246, 0.88)");
        softFace.addColorStop(0.58, "rgba(255, 247, 235, 0.48)");
        softFace.addColorStop(1, "rgba(255, 245, 230, 0)");
        vctx.fillStyle = softFace;
        vctx.beginPath();
        vctx.arc(0, 0, 205, 0, Math.PI * 2);
        vctx.fill();
        vctx.restore();
      } else {
        // Cute plush muzzle lower glow under Batman mask
        const batMuzzle = vctx.createRadialGradient(512, 370, 30, 512, 370, 250);
        batMuzzle.addColorStop(0, "rgba(255, 246, 232, 0.96)");
        batMuzzle.addColorStop(0.75, "rgba(245, 224, 198, 0.85)");
        batMuzzle.addColorStop(1, "rgba(245, 224, 198, 0)");
        vctx.fillStyle = batMuzzle;
        vctx.beginPath();
        vctx.ellipse(512, 375, 260, 125, 0, 0, Math.PI * 2);
        vctx.fill();
      }

      /* Rosy Airbrushed Kawaii Plush Blush Cheeks */
      const blushBoost = (mood === "love" || mood === "happy" || mood === "wave") ? 0.72 : 0.52;
      [[188 + ox * 0.55, 344 + oy * 0.5], [836 + ox * 0.55, 344 + oy * 0.5]].forEach(function (pt) {
        const bGrd = vctx.createRadialGradient(pt[0], pt[1], 6, pt[0], pt[1], 88);
        bGrd.addColorStop(0, "rgba(251, 113, 133, " + blushBoost + ")");
        bGrd.addColorStop(1, "rgba(251, 113, 133, 0)");
        vctx.fillStyle = bGrd;
        vctx.beginPath();
        vctx.ellipse(pt[0], pt[1], 88, 52, 0, 0, Math.PI * 2);
        vctx.fill();

        // Tiny white kawaii cheek sparkle dot
        vctx.fillStyle = "rgba(255,255,255,0.75)";
        vctx.beginPath();
        vctx.arc(pt[0] - 18, pt[1] - 8, 7, 0, Math.PI * 2);
        vctx.fill();
      });

      /* Expressive Big Pixar Eyes */
      if (mood === "love") {
        [lx, rx].forEach(function (cx) {
          drawKawaiiEye(cx, ey, 86, 94, 0, "normal");
          vctx.save();
          vctx.translate(cx, ey + 6);
          vctx.fillStyle = "#FB7185";
          vctx.beginPath();
          vctx.moveTo(0, 34);
          vctx.bezierCurveTo(-48, -8, -42, -52, 0, -18);
          vctx.bezierCurveTo(42, -52, 48, -8, 0, 34);
          vctx.fill();
          vctx.restore();
        });
      } else if (mood === "happy" || mood === "nod") {
        vctx.strokeStyle = bot.outfit === 4 ? "#FFFFFF" : "#241612";
        vctx.lineWidth = 24;
        vctx.lineCap = "round";
        [lx, rx].forEach(function (cx) {
          vctx.beginPath();
          vctx.arc(cx, ey + 28, 66, Math.PI * 1.15, Math.PI * 1.85);
          vctx.stroke();
        });
      } else if (mood === "sad" || mood === "shake") {
        [lx, rx].forEach(function (cx) {
          drawKawaiiEye(cx, ey + 6, 86, 92, blink * 0.4, "normal");
        });
        vctx.strokeStyle = bot.outfit === 4 ? "#FDE68A" : "#5C3D2E";
        vctx.lineWidth = 14;
        vctx.lineCap = "round";
        vctx.beginPath();
        vctx.moveTo(lx - 56, ey - 84);
        vctx.quadraticCurveTo(lx, ey - 100, lx + 46, ey - 112);
        vctx.moveTo(rx + 56, ey - 84);
        vctx.quadraticCurveTo(rx, ey - 100, rx - 46, ey - 112);
        vctx.stroke();
      } else if (mood === "surprised") {
        [lx, rx].forEach(function (cx) {
          drawKawaiiEye(cx, ey, 90, 100, 0, "surprised");
        });
      } else {
        if (bot.outfit === 4) {
          // Cute glowing white Pixar Bat-eyes with big dark pupils!
          [lx, rx].forEach(function (cx) {
            vctx.fillStyle = "#FFFFFF";
            vctx.beginPath();
            vctx.ellipse(cx, ey, 80, Math.max(10, 72 * (1 - blink)), 0, 0, Math.PI * 2);
            vctx.fill();
            if (blink < 0.6) {
              vctx.fillStyle = "#090B10";
              vctx.beginPath();
              vctx.arc(cx, ey, 36, 0, Math.PI * 2);
              vctx.fill();
              vctx.fillStyle = "#FFFFFF";
              vctx.beginPath();
              vctx.arc(cx + 14, ey - 14, 13, 0, Math.PI * 2);
              vctx.fill();
            }
          });
        } else {
          [lx, rx].forEach(function (cx) {
            drawKawaiiEye(cx, ey, 86, 96, blink, mood);
          });
        }
      }

      /* Cute Puppy/Teddy "ω" Smile positioned neatly under the 3D sculptural nose! */
      const mx = 512 + ox * 0.5;
      const my = 366 + oy * 0.5;
      vctx.strokeStyle = "#3B231C";
      vctx.lineWidth = 13;
      vctx.lineCap = "round";
      vctx.lineJoin = "round";
      if (mood === "surprised") {
        vctx.fillStyle = "#FB7185";
        vctx.beginPath();
        vctx.ellipse(mx, my + 8, 18, 22, 0, 0, Math.PI * 2);
        vctx.fill();
        vctx.stroke();
      } else if (mood === "sad" || mood === "shake") {
        vctx.beginPath();
        vctx.arc(mx, my + 26, 26, Math.PI * 1.2, Math.PI * 1.8);
        vctx.stroke();
      } else {
        if (mood === "happy" || mood === "love" || mood === "wave") {
          vctx.fillStyle = "#FB7185";
          vctx.beginPath();
          vctx.arc(mx, my + 4, 22, 0, Math.PI);
          vctx.fill();
        }
        vctx.beginPath();
        vctx.moveTo(mx - 42, my - 2);
        vctx.quadraticCurveTo(mx - 21, my + 22, mx, my - 2);
        vctx.quadraticCurveTo(mx + 21, my + 22, mx + 42, my - 2);
        vctx.stroke();
      }

      visorTex.needsUpdate = true;
    }

    drawVisor("normal", 0, 0, 0);

    /* Root Actor Group — Chubby Adorable Baby-Cub Proportions */
    const actorRoot = new THREE.Group();
    const baseScale = window.innerWidth < 640 ? 0.78 : 1.02;
    actorRoot.scale.setScalar(baseScale);
    scene.add(actorRoot);

    const bodyRig = new THREE.Group();
    actorRoot.add(bodyRig);

    /* Warm Golden-Cream Soft Hover Halo */
    const hoverHaloMat = new THREE.MeshBasicMaterial({
      color: 0xFCD34D,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide
    });
    const hoverHalo = new THREE.Mesh(new THREE.RingGeometry(12, 19, 32), hoverHaloMat);
    hoverHalo.rotation.x = Math.PI / 2;
    hoverHalo.position.set(0, -48, 0);
    bodyRig.add(hoverHalo);

    /* Plump Fluffy Plush Tummy + Soft Cream Belly Patch */
    const torsoGeo = new THREE.SphereGeometry(21.4, 40, 34, -Math.PI / 2, Math.PI * 2);
    torsoGeo.scale(1.05, 1.03, 0.95);
    const torsoMat = plushFurMat.clone();
    const headMat = plushFurMat.clone();
    const limbMat = plushFurMat.clone();
    const accentMat = honeyFurMat.clone();
    const earPodMat = honeyFurMat.clone();
    const visorRimMat = creamFluffMat.clone();

    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
    torsoMesh.position.set(0, -14, 0);
    bodyRig.add(torsoMesh);

    const bellyPatch = new THREE.Mesh(new THREE.SphereGeometry(15.2, 30, 24), creamFluffMat);
    bellyPatch.scale.set(0.96, 1.04, 0.42);
    bellyPatch.position.set(0, -15.2, 16.5);
    bodyRig.add(bellyPatch);

    /* Tapered Fluffy Chest Fur-Ruff under Chin */
    const chestFluffGroup = new THREE.Group();
    chestFluffGroup.position.set(0, 0.8, 15.6);
    [[-7.2, 0.5, -0.5, 0.45], [-3.6, -0.8, 0.8, 0.22], [0, -1.6, 1.6, 0], [3.6, -0.8, 0.8, -0.22], [7.2, 0.5, -0.5, -0.45]].forEach(function (t) {
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(4.6, 9.2, 14), creamFluffMat);
      tuft.rotation.x = Math.PI + 0.35;
      tuft.rotation.z = t[3];
      tuft.scale.set(1.1, 1, 0.65);
      tuft.position.set(t[0], t[1], t[2]);
      chestFluffGroup.add(tuft);
    });
    bodyRig.add(chestFluffGroup);

    const collarRing = new THREE.Mesh(new THREE.TorusGeometry(15.2, 1.9, 16, 36), leatherMat);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.set(0, 3.0, 0);
    bodyRig.add(collarRing);

    const shoulderRingL = new THREE.Mesh(new THREE.SphereGeometry(5.2, 16, 16), plushFurMat);
    shoulderRingL.position.set(-19.5, -4, 1);
    bodyRig.add(shoulderRingL);
    const shoulderRingR = shoulderRingL.clone();
    shoulderRingR.position.x = 19.5;
    bodyRig.add(shoulderRingR);

    /* Tiny Polished Golden JPA Bell Charm on Collar */
    const chestBezel = new THREE.Mesh(new THREE.SphereGeometry(4.4, 22, 20), brushedGoldMat);
    chestBezel.position.set(0, -1.6, 19.2);
    bodyRig.add(chestBezel);
    const chestInnerRing = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.1, 1.4), obsidianMat);
    chestInnerRing.position.set(0, -2.6, 22.8);
    bodyRig.add(chestInnerRing);
    const chestCore = new THREE.Mesh(new THREE.CircleGeometry(1.4, 16), reactorCoreMat);
    chestCore.position.set(0, -0.2, 23.4);
    bodyRig.add(chestCore);

    /* Cute Fluffy Pom-Pom Tail at the back */
    const pomTail = new THREE.Group();
    pomTail.position.set(0, -24, -19.5);
    const mainPom = new THREE.Mesh(new THREE.SphereGeometry(7.8, 22, 20), creamFluffMat);
    const subPomL = new THREE.Mesh(new THREE.SphereGeometry(5.2, 16, 16), creamFluffMat);
    subPomL.position.set(-3.5, 2.2, -1.5);
    const subPomR = new THREE.Mesh(new THREE.SphereGeometry(5.2, 16, 16), creamFluffMat);
    subPomR.position.set(3.5, 2.2, -1.5);
    pomTail.add(mainPom, subPomL, subPomR);
    bodyRig.add(pomTail);

    /* Mini Cloud-Wing Boosters */
    const jetpack = new THREE.Group();
    jetpack.position.set(0, -11, -17.5);
    bodyRig.add(jetpack);
    [-9.8, 9.8].forEach(function (wx) {
      const dir = wx < 0 ? -1 : 1;
      const wing = new THREE.Group();
      wing.position.set(wx, 3, 0);
      wing.rotation.z = dir * -0.24;
      const f1 = new THREE.Mesh(new THREE.CapsuleGeometry(3.6, 9.5, 10, 14), creamFluffMat);
      f1.rotation.z = dir * 0.48;
      const f2 = new THREE.Mesh(new THREE.CapsuleGeometry(3.0, 7.5, 10, 14), creamFluffMat);
      f2.position.set(dir * 3.5, -3.5, 0);
      f2.rotation.z = dir * 0.62;
      wing.add(f1, f2);
      jetpack.add(wing);
    });

    const nozzleL = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.2, 4.8, 16), brushedGoldMat);
    nozzleL.position.set(-5.6, -9.2, 0);
    jetpack.add(nozzleL);
    const nozzleR = nozzleL.clone();
    nozzleR.position.x = 5.6;
    jetpack.add(nozzleR);

    const flameOuterMat = new THREE.MeshBasicMaterial({ color: 0xFDE68A, transparent: true, opacity: 0.65 });
    const flameInnerMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.9 });
    const flameL = new THREE.Group();
    flameL.position.set(-5.6, -16.2, 0);
    const flameOuterL = new THREE.Mesh(new THREE.ConeGeometry(3.0, 11.5, 16), flameOuterMat);
    flameOuterL.rotation.x = Math.PI;
    const flameInnerL = new THREE.Mesh(new THREE.ConeGeometry(1.7, 7.8, 12), flameInnerMat);
    flameInnerL.rotation.x = Math.PI;
    flameInnerL.position.y = 1.5;
    flameL.add(flameOuterL, flameInnerL);
    jetpack.add(flameL);
    const flameR = flameL.clone();
    flameR.position.x = 5.6;
    jetpack.add(flameR);

    /* ========================================================================
       SQUISHY PLUSH HEAD + TAPERED FUR CHEEK TUFTS + 3D SNOUT & NOSE + EARS
       ======================================================================== */
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 22.5, 0);
    bodyRig.add(headGroup);

    const headGeo = new THREE.SphereGeometry(27.5, 44, 38, -Math.PI / 2, Math.PI * 2);
    headGeo.scale(1.16, 0.99, 1.03);
    headGroup.add(new THREE.Mesh(headGeo, headMat));

    // Tapered Pomeranian/Eevee Cheek Fur-Locks (soft outward fur tufts — zero earmuff balls!)
    const cheekFluffGroup = new THREE.Group();
    [-1, 1].forEach(function (dir) {
      [
        { y: -2.0, z: 7.0, rz: dir * -1.25, ry: dir * 0.28, r: 5.4, h: 12.5 },
        { y: -6.8, z: 6.5, rz: dir * -1.48, ry: dir * 0.24, r: 5.8, h: 13.5 },
        { y: -11.0, z: 5.5, rz: dir * -1.72, ry: dir * 0.20, r: 4.6, h: 10.5 }
      ].forEach(function (tf) {
        const lock = new THREE.Mesh(new THREE.CapsuleGeometry(tf.r * 0.58, tf.h * 0.42, 10, 16), headMat);
        lock.scale.set(1.0, 1.0, 0.62);
        lock.position.set(dir * 27.2, tf.y, tf.z);
        lock.rotation.z = tf.rz;
        lock.rotation.y = tf.ry;
        cheekFluffGroup.add(lock);
      });
    });
    headGroup.add(cheekFluffGroup);

    // Seamless Lit Fur-Blended Face Layer (transparent feathered edges + real fur bump!)
    const visorScreenGeo = new THREE.SphereGeometry(27.85, 42, 34, Math.PI * 0.14, Math.PI * 0.72, Math.PI * 0.23, Math.PI * 0.54);
    visorScreenGeo.scale(1.16, 0.99, 1.03);
    const faceOverlayMat = new THREE.MeshPhysicalMaterial({
      map: visorTex,
      transparent: true,
      bumpMap: furMaps.bumpTex,
      bumpScale: 1.15,
      roughness: 0.82,
      metalness: 0.0,
      sheen: 0.85,
      sheenRoughness: 0.4,
      sheenColor: new THREE.Color(0xFFF5E1),
      depthWrite: false
    });
    headGroup.add(new THREE.Mesh(visorScreenGeo, faceOverlayMat));

    // Real 3D Protruding Plush Snout Puff + Glossy Chocolate-Heart Button Nose!
    const snoutGroup = new THREE.Group();
    const muzzlePuff = new THREE.Mesh(new THREE.SphereGeometry(7.2, 24, 20), creamFluffMat);
    muzzlePuff.scale.set(1.26, 0.88, 0.52);
    muzzlePuff.position.set(0, -4.4, 27.2);
    snoutGroup.add(muzzlePuff);

    const nose3D = new THREE.Mesh(new THREE.SphereGeometry(2.45, 20, 18), softNoseMat);
    nose3D.scale.set(1.28, 0.92, 0.78);
    nose3D.position.set(0, -2.0, 30.8);
    snoutGroup.add(nose3D);

    // Cute 3D "ω" puppy-teddy smile & tiny pink tongue right on the 3D plush muzzle!
    [-1.95, 1.95].forEach(function (mxPos) {
      const smileArc = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.48, 10, 20, Math.PI), softNoseMat);
      smileArc.rotation.z = Math.PI;
      smileArc.position.set(mxPos, -4.6, 30.2);
      snoutGroup.add(smileArc);
    });
    const tinyTongue = new THREE.Mesh(new THREE.SphereGeometry(1.45, 14, 12), pinkBeanMat);
    tinyTongue.scale.set(1.05, 0.85, 0.45);
    tinyTongue.position.set(0, -6.3, 29.8);
    snoutGroup.add(tinyTongue);
    headGroup.add(snoutGroup);

    /* Ultra-Cute Round Plush Teddy/Puppy Ears with Fluffy Base & Rosy Pink Hollow */
    function makeFluffyEar(dir) {
      const earPivot = new THREE.Group();
      earPivot.position.set(dir * 22.8, 19.8, -1.0);
      earPivot.rotation.z = dir * -0.34;
      earPivot.rotation.y = dir * -0.14;

      const outerEar = new THREE.Mesh(new THREE.SphereGeometry(11.4, 28, 24), earPodMat);
      outerEar.scale.set(1.08, 1.14, 0.64);
      earPivot.add(outerEar);

      const innerEar = new THREE.Mesh(new THREE.SphereGeometry(7.2, 22, 18), pinkBeanMat);
      innerEar.scale.set(0.94, 1.0, 0.34);
      innerEar.position.set(0, -0.6, 5.4);
      earPivot.add(innerEar);

      headGroup.add(earPivot);
      return earPivot;
    }
    const earL = makeFluffyEar(-1);
    const earR = makeFluffyEar(1);

    /* Cute Soft Plump Cloud-Fur Forehead Floof on Top of Head */
    const antennaGroup = new THREE.Group();
    antennaGroup.position.set(0, 25.8, 5.5);
    headGroup.add(antennaGroup);
    [
      { x: 0.4, y: 2.2, z: 0.6, sx: 1.15, sy: 1.25, sz: 0.9, r: 4.4, rz: -0.28, mat: creamFluffMat },
      { x: -3.4, y: 1.2, z: -0.4, sx: 1.05, sy: 1.1, sz: 0.85, r: 3.6, rz: 0.35, mat: honeyFurMat },
      { x: 3.6, y: 1.0, z: -0.2, sx: 1.0, sy: 1.05, sz: 0.85, r: 3.4, rz: -0.42, mat: creamFluffMat }
    ].forEach(function (ft) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(ft.r, 18, 16), ft.mat);
      puff.scale.set(ft.sx, ft.sy, ft.sz);
      puff.position.set(ft.x, ft.y, ft.z);
      puff.rotation.z = ft.rz;
      antennaGroup.add(puff);
    });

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

      cx.fillStyle = "rgba(255,255,255,0.025)";
      for (let y = 0; y < 1024; y += 6) cx.fillRect(0, y, 1024, 2);

      cx.fillStyle = "#181C24";
      cx.strokeStyle = "rgba(245,158,11,0.35)";
      cx.lineWidth = 5;
      cx.beginPath();
      cx.moveTo(356, 560); cx.lineTo(668, 560); cx.lineTo(712, 740); cx.lineTo(312, 740);
      cx.closePath();
      cx.fill(); cx.stroke();

      cx.fillStyle = "#0D1016";
      cx.fillRect(0, 760, 1024, 96);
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
      cv.width = 1024; cv.height = 1024;
      const cx = cv.getContext("2d");
      cx.fillStyle = "#0B0D13";
      cx.fillRect(0, 0, 1024, 1024);

      cx.fillStyle = "#F8FAFC";
      cx.beginPath();
      cx.moveTo(392, 180); cx.lineTo(632, 180); cx.lineTo(542, 680); cx.lineTo(482, 680);
      cx.closePath();
      cx.fill();

      cx.fillStyle = "#1A1F2B";
      cx.strokeStyle = "rgba(245,158,11,0.45)";
      cx.lineWidth = 4;
      cx.beginPath(); cx.moveTo(392, 180); cx.lineTo(316, 350); cx.lineTo(476, 680); cx.closePath(); cx.fill(); cx.stroke();
      cx.beginPath(); cx.moveTo(632, 180); cx.lineTo(708, 350); cx.lineTo(548, 680); cx.closePath(); cx.fill(); cx.stroke();

      cx.fillStyle = "#F59E0B";
      [340, 430, 520, 610].forEach(function (y) { cx.beginPath(); cx.arc(512, y, 10, 0, Math.PI * 2); cx.fill(); });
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
      cv.width = 1024; cv.height = 1024;
      const cx = cv.getContext("2d");
      const grd = cx.createRadialGradient(512, 460, 60, 512, 512, 620);
      grd.addColorStop(0, "#F43F5E");
      grd.addColorStop(1, "#BE123C");
      cx.fillStyle = grd;
      cx.fillRect(0, 0, 1024, 1024);

      cx.strokeStyle = "rgba(10,12,18,0.52)";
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
      cx.moveTo(312, 280); cx.lineTo(712, 280); cx.lineTo(644, 790); cx.lineTo(512, 875); cx.lineTo(380, 790);
      cx.closePath();
      cx.fill();

      cx.fillStyle = "#090B10";
      cx.beginPath(); cx.ellipse(512, 480, 22, 32, 0, 0, Math.PI * 2); cx.fill();
      cx.beginPath(); cx.arc(512, 436, 15, 0, Math.PI * 2); cx.fill();

      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeBatmanTorsoTex() {
      const cv = document.createElement("canvas");
      cv.width = 1024; cv.height = 1024;
      const cx = cv.getContext("2d");
      const armorGrd = cx.createLinearGradient(0, 0, 0, 1024);
      armorGrd.addColorStop(0, "#323846"); armorGrd.addColorStop(1, "#171A22");
      cx.fillStyle = armorGrd;
      cx.fillRect(0, 0, 1024, 1024);

      cx.fillStyle = "#090B10";
      cx.strokeStyle = "#F59E0B";
      cx.lineWidth = 9;
      cx.beginPath();
      cx.moveTo(512, 342); cx.lineTo(528, 364); cx.lineTo(540, 340); cx.lineTo(554, 366);
      cx.quadraticCurveTo(610, 348, 636, 396); cx.quadraticCurveTo(588, 402, 574, 434);
      cx.quadraticCurveTo(540, 414, 512, 444); cx.quadraticCurveTo(484, 414, 450, 434);
      cx.quadraticCurveTo(436, 402, 388, 396); cx.quadraticCurveTo(414, 348, 470, 366);
      cx.lineTo(484, 340); cx.lineTo(496, 364); cx.closePath();
      cx.fill(); cx.stroke();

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
       UPGRADED 3D COSTUME ACCESSORIES FOR OUR FLUFFY CUB (OUTFITS 1, 2, 3, 4)
       ======================================================================== */
    const glassesGroup = new THREE.Group();
    glassesGroup.visible = false;
    const lensTintMat = new THREE.MeshPhysicalMaterial({ color: 0xF59E0B, transparent: true, opacity: 0.2, roughness: 0.08 });
    [-10.2, 10.2].forEach(function (gx) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(7.8, 1.15, 12, 28), brushedGoldMat);
      rim.position.set(gx, 1.5, 29.2);
      glassesGroup.add(rim);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(7.1, 24), lensTintMat);
      lens.position.set(gx, 1.5, 29.3);
      glassesGroup.add(lens);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.3, 1.3), brushedGoldMat);
    bridge.position.set(0, 1.9, 29.4);
    glassesGroup.add(bridge);
    headGroup.add(glassesGroup);

    const hoodCollar = new THREE.Group();
    hoodCollar.visible = false;
    const hoodTorus = new THREE.Mesh(new THREE.TorusGeometry(18.0, 4.2, 16, 32), new THREE.MeshStandardMaterial({ color: 0x1A1E27, roughness: 0.85 }));
    hoodTorus.rotation.x = Math.PI / 2;
    hoodTorus.position.set(0, 1.6, 0);
    hoodCollar.add(hoodTorus);
    bodyRig.add(hoodCollar);

    const beanieGroup = new THREE.Group();
    beanieGroup.visible = false;
    const beanieKnitMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.9 });
    const beanieGoldRibMat = new THREE.MeshStandardMaterial({ color: 0xD9A441, roughness: 0.55, metalness: 0.35 });
    const bCuff = new THREE.Mesh(new THREE.TorusGeometry(17.5, 3.4, 16, 32), beanieKnitMat);
    bCuff.rotation.x = Math.PI / 2 + 0.14;
    bCuff.position.set(0, 22.0, -1);
    beanieGroup.add(bCuff);
    const bDome = new THREE.Mesh(new THREE.SphereGeometry(18.0, 26, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), beanieKnitMat);
    bDome.rotation.x = 0.14;
    bDome.position.set(0, 20.5, -1);
    beanieGroup.add(bDome);
    const bPom = new THREE.Mesh(new THREE.SphereGeometry(5.2, 18, 18), beanieGoldRibMat);
    bPom.position.set(0, 39.5, -3.5);
    beanieGroup.add(bPom);
    headGroup.add(beanieGroup);

    const topHatGroup = new THREE.Group();
    topHatGroup.visible = false;
    const silkHatMat = new THREE.MeshPhysicalMaterial({ color: 0x0B0D13, roughness: 0.26, clearcoat: 0.7 });
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(16.8, 16.8, 2.2, 32), silkHatMat);
    hatBrim.position.set(0, 26.2, 0);
    topHatGroup.add(hatBrim);
    const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(11.6, 10.8, 16.5, 32), silkHatMat);
    hatCrown.position.set(0, 34.8, 0);
    topHatGroup.add(hatCrown);
    const hatRibbon = new THREE.Mesh(new THREE.CylinderGeometry(11.1, 10.95, 3.2, 32), brushedGoldMat);
    hatRibbon.position.set(0, 28.6, 0);
    topHatGroup.add(hatRibbon);
    headGroup.add(topHatGroup);

    const bowTieGroup = new THREE.Group();
    bowTieGroup.visible = false;
    const leftBow = new THREE.Mesh(new THREE.ConeGeometry(5.2, 8.6, 12), brushedGoldMat);
    leftBow.rotation.z = -Math.PI / 2;
    leftBow.position.set(-4.3, 2, 17.6);
    bowTieGroup.add(leftBow);
    const rightBow = new THREE.Mesh(new THREE.ConeGeometry(5.2, 8.6, 12), brushedGoldMat);
    rightBow.rotation.z = Math.PI / 2;
    rightBow.position.set(4.3, 2, 17.6);
    bowTieGroup.add(rightBow);
    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(2.7, 14, 14), obsidianMat);
    bowKnot.position.set(0, 2, 18.1);
    bowTieGroup.add(bowKnot);
    bodyRig.add(bowTieGroup);

    /* Chubby Plush Arms & Legs with Adorable Pink Toe-Bean Paws! */
    const webShooters = [];
    const batGauntletFins = [];

    function makeArm(dir) {
      const arm = new THREE.Group();
      arm.position.set(dir * 22.5, -4, 1.5);
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(5.4, 8.5, 14, 20), limbMat);
      upper.position.set(dir * 2, -7.8, 0);
      arm.add(upper);

      // Plump fluffy round paw
      const hand = new THREE.Mesh(new THREE.SphereGeometry(6.0, 20, 20), creamFluffMat);
      hand.scale.set(1.04, 0.95, 0.92);
      hand.position.set(dir * 2.5, -15.5, 1.2);
      arm.add(hand);

      // Squishy Pink Paw Pad + 3 Tiny Toe Beans!
      const mainPad = new THREE.Mesh(new THREE.SphereGeometry(2.5, 14, 12), pinkBeanMat);
      mainPad.scale.set(1.1, 0.95, 0.45);
      mainPad.position.set(dir * 2.5, -16.0, 6.2);
      arm.add(mainPad);
      [[-1.8, 2.3], [0, 2.8], [1.8, 2.3]].forEach(function (b) {
        const bean = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 10), pinkBeanMat);
        bean.scale.set(1, 1.15, 0.45);
        bean.position.set(dir * 2.5 + b[0], -15.8 + b[1], 6.1);
        arm.add(bean);
      });

      const shooter = new THREE.Group();
      shooter.visible = false;
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(5.3, 1.05, 10, 20), chromeMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(dir * 2.3, -12.2, 0.5);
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
    const pointFinger = new THREE.Mesh(new THREE.CapsuleGeometry(1.9, 6.5, 8, 12), creamFluffMat);
    pointFinger.position.set(-4.5, -21, 2);
    pointFinger.rotation.z = 0.25;
    pointFinger.visible = false;
    armL.add(pointFinger);

    function makeLeg(dir) {
      const leg = new THREE.Group();
      leg.position.set(dir * 9.0, -31, 0);
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(5.5, 4.8, 12, 18), limbMat);
      shin.position.set(0, -5.8, 1);
      leg.add(shin);

      // Plump fluffy foot paw + pink sole pad
      const boot = new THREE.Mesh(new THREE.SphereGeometry(6.0, 18, 18), creamFluffMat);
      boot.scale.set(1.05, 0.65, 1.28);
      boot.position.set(0, -10.8, 2.8);
      leg.add(boot);

      const footBean = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 12), pinkBeanMat);
      footBean.scale.set(1.0, 0.35, 1.1);
      footBean.position.set(0, -13.9, 3.2);
      leg.add(footBean);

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
    const batCowlMat = new THREE.MeshPhysicalMaterial({ color: 0x151821, roughness: 0.45 });
    const earConeGeo = new THREE.ConeGeometry(4.6, 20, 12);
    const batEarL = new THREE.Mesh(earConeGeo, batCowlMat);
    batEarL.position.set(-16.2, 29.5, -1);
    batEarL.rotation.set(-0.1, 0.25, 0.12);
    const batEarR = new THREE.Mesh(earConeGeo, batCowlMat);
    batEarR.position.set(16.2, 29.5, -1);
    batEarR.rotation.set(-0.1, -0.25, -0.12);
    batEars.add(batEarL, batEarR);
    headGroup.add(batEars);

    const batBelt3D = new THREE.Group();
    batBelt3D.visible = false;
    const beltGoldMat = new THREE.MeshStandardMaterial({ color: 0xF59E0B, roughness: 0.24, metalness: 0.86 });
    const beltRing = new THREE.Mesh(new THREE.TorusGeometry(18.5, 2.1, 14, 36), beltGoldMat);
    beltRing.scale.set(1.04, 0.94, 1);
    beltRing.rotation.x = Math.PI / 2;
    beltRing.position.set(0, -23.5, 0);
    batBelt3D.add(beltRing);
    const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(7.2, 5.2, 3.2), beltGoldMat);
    beltBuckle.position.set(0, -23.5, 17.8);
    batBelt3D.add(beltBuckle);
    bodyRig.add(batBelt3D);

    const batCapeGrp = new THREE.Group();
    batCapeGrp.visible = false;
    batCapeGrp.position.set(0, 2, -16.5);
    const capeMat = new THREE.MeshStandardMaterial({ color: 0x0A0C11, roughness: 0.62, side: THREE.DoubleSide });
    const upperCape = new THREE.Mesh(new THREE.PlaneGeometry(34, 20, 8, 2), capeMat);
    upperCape.position.set(0, -10, 0);
    batCapeGrp.add(upperCape);
    const lowerCapePivot = new THREE.Group();
    lowerCapePivot.position.set(0, -19.5, 0);
    const scallopShape = new THREE.Shape();
    scallopShape.moveTo(-17, 0); scallopShape.lineTo(17, 0); scallopShape.lineTo(29, -25);
    scallopShape.quadraticCurveTo(21, -16, 14, -27); scallopShape.quadraticCurveTo(7, -16, 0, -30);
    scallopShape.quadraticCurveTo(-7, -16, -14, -27); scallopShape.quadraticCurveTo(-21, -16, -29, -25);
    scallopShape.closePath();
    lowerCapePivot.add(new THREE.Mesh(new THREE.ShapeGeometry(scallopShape), capeMat));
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

    /* Outfit Switcher Engine (0..4) — Preserves Fluffy Plush Fur Coat & Cute Ears! */
    function applyOutfit(idx) {
      bot.outfit = ((idx % 5) + 5) % 5;

      headMat.map = furMaps.colorTex;
      headMat.bumpMap = furMaps.bumpTex;
      headMat.normalMap = furMaps.normalTex;
      torsoMat.map = furMaps.colorTex;
      torsoMat.bumpMap = furMaps.bumpTex;
      torsoMat.normalMap = furMaps.normalTex;

      headMat.color.setHex(0xFFFBF5);
      torsoMat.color.setHex(0xFFFBF5);
      limbMat.color.setHex(0xFFFBF5);
      accentMat.color.setHex(0xE7C697);
      earPodMat.color.setHex(0xE7C697);
      visorRimMat.color.setHex(0xFFFDF9);

      bellyPatch.visible = bot.outfit === 0;
      snoutGroup.visible = bot.outfit !== 3;
      torsoMat.bumpScale = bot.outfit === 0 ? 3.4 : 0.3;
      torsoMat.normalMap = bot.outfit === 0 ? furMaps.normalTex : null;
      headMat.bumpScale = bot.outfit === 3 || bot.outfit === 4 ? 0.35 : 3.4;
      headMat.normalMap = bot.outfit === 3 || bot.outfit === 4 ? null : furMaps.normalTex;
      chestFluffGroup.visible = bot.outfit === 0;
      cheekFluffGroup.visible = bot.outfit !== 3;
      earL.visible = bot.outfit !== 3 && bot.outfit !== 4;
      earR.visible = bot.outfit !== 3 && bot.outfit !== 4;
      pomTail.visible = bot.outfit !== 4;

      collarRing.visible = bot.outfit === 0;
      shoulderRingL.visible = bot.outfit === 0;
      shoulderRingR.visible = bot.outfit === 0;
      chestBezel.visible = bot.outfit === 0;
      chestInnerRing.visible = bot.outfit === 0;
      chestCore.visible = bot.outfit === 0;
      jetpack.visible = bot.outfit !== 3 && bot.outfit !== 4;

      if (bot.outfit === 1) {
        /* Outfit 1: Fluffy Cub in Urban Store-Floor Hoodie & Beanie */
        torsoMat.color.setHex(0xFFFFFF);
        torsoMat.map = streetHoodieTex;
        limbMat.color.setHex(0x232732);
      } else if (bot.outfit === 2) {
        /* Outfit 2: Fluffy Cub in Boardroom Tuxedo & Top Hat */
        torsoMat.color.setHex(0xFFFFFF);
        torsoMat.map = tuxedoTex;
        limbMat.color.setHex(0x141821);
      } else if (bot.outfit === 3) {
        /* Outfit 3: Fluffy Spider-Cub */
        headMat.color.setHex(0xFFFFFF);
        headMat.map = spHeadTex;
        torsoMat.color.setHex(0xFFFFFF);
        torsoMat.map = spTorsoTex;
        limbMat.color.setHex(0x2563EB);
        visorRimMat.color.setHex(0x111318);
      } else if (bot.outfit === 4) {
        /* Outfit 4: Fluffy Batman-Cub */
        headMat.color.setHex(0x1A1E28);
        torsoMat.color.setHex(0xFFFFFF);
        torsoMat.map = batTorsoTex;
        limbMat.color.setHex(0x282D39);
        visorRimMat.color.setHex(0x151821);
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
        antennaGroup.rotation.z = -bodyRig.rotation.z * 1.2 + Math.sin(sec * 5.2) * 0.14;
        const earWiggle = (bot.mood === "happy" || bot.mood === "love" || bot.mood === "wave") ? Math.sin(sec * 13) * 0.16 : Math.sin(sec * 3.1) * 0.06;
        earL.rotation.z = 0.34 + earWiggle;
        earR.rotation.z = -0.34 - earWiggle;
        pomTail.rotation.y = Math.sin(sec * (flyingFast ? 18 : 9.5)) * 0.28;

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
