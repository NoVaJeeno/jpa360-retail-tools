(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.JPACalcCore = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DEFAULT_STATE = Object.freeze({
    monthlyRevenue: 60000,
    grossMarginPct: 52,
    discountPct: 12,
    fixedCosts: 24000,
    rentCosts: 7200,
    currentUpt: 1.45,
    targetUptUplift: 0.30,
    avgPiecePrice: 45,
    singleItemReceiptPct: 58
  });

  const STORE_PRESETS = Object.freeze({
    standard: DEFAULT_STATE,
    boutique: Object.freeze({
      monthlyRevenue: 45000,
      grossMarginPct: 56,
      discountPct: 14,
      fixedCosts: 18500,
      rentCosts: 6300,
      currentUpt: 1.35,
      targetUptUplift: 0.30,
      avgPiecePrice: 68,
      singleItemReceiptPct: 62
    }),
    modehaus: Object.freeze({
      monthlyRevenue: 140000,
      grossMarginPct: 51,
      discountPct: 13,
      fixedCosts: 56000,
      rentCosts: 17500,
      currentUpt: 1.55,
      targetUptUplift: 0.30,
      avgPiecePrice: 54,
      singleItemReceiptPct: 54
    }),
    filialist: Object.freeze({
      monthlyRevenue: 220000,
      grossMarginPct: 50,
      discountPct: 15,
      fixedCosts: 86000,
      rentCosts: 28600,
      currentUpt: 1.50,
      targetUptUplift: 0.30,
      avgPiecePrice: 42,
      singleItemReceiptPct: 57
    })
  });

  const eurFmt = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  });

  const pct1Fmt = new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  });

  const num2Fmt = new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  function fmtEur(val, showPlus) {
    const safe = Number.isFinite(val) ? Math.round(val) : 0;
    const normalized = Object.is(safe, -0) ? 0 : safe;
    const formatted = eurFmt.format(normalized);
    if (showPlus && normalized > 0) {
      return "+" + formatted;
    }
    return formatted;
  }

  function fmtNegEur(val) {
    const safe = Number.isFinite(val) ? Math.round(Math.abs(val)) : 0;
    return safe === 0 ? eurFmt.format(0) : eurFmt.format(-safe);
  }

  function fmtPct1(val) {
    const safe = Number.isFinite(val) ? val : 0;
    const normalized = Math.abs(safe) < 0.05 ? 0 : safe;
    return pct1Fmt.format(normalized);
  }

  function fmtNum2(val) {
    const safe = Number.isFinite(val) ? val : 0;
    const normalized = Math.abs(safe) < 0.005 ? 0 : safe;
    return num2Fmt.format(normalized);
  }

  function clampNumber(raw, min, max, fallback) {
    if (raw === "" || raw === null || raw === undefined || typeof raw === "boolean") {
      return fallback;
    }
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return fallback;
    if (parsed < min) return min;
    if (parsed > max) return max;
    return parsed;
  }

  function sanitizeState(st) {
    const input = st || DEFAULT_STATE;
    return {
      monthlyRevenue: clampNumber(input.monthlyRevenue, 1, 10000000, DEFAULT_STATE.monthlyRevenue),
      grossMarginPct: clampNumber(input.grossMarginPct, 0, 100, DEFAULT_STATE.grossMarginPct),
      discountPct: clampNumber(input.discountPct, 0, 100, DEFAULT_STATE.discountPct),
      fixedCosts: clampNumber(input.fixedCosts, 0, 10000000, DEFAULT_STATE.fixedCosts),
      rentCosts: clampNumber(input.rentCosts, 0, 10000000, DEFAULT_STATE.rentCosts),
      currentUpt: clampNumber(input.currentUpt, 0.1, 50, DEFAULT_STATE.currentUpt),
      targetUptUplift: clampNumber(input.targetUptUplift, 0, 20, DEFAULT_STATE.targetUptUplift),
      avgPiecePrice: clampNumber(input.avgPiecePrice, 1, 100000, DEFAULT_STATE.avgPiecePrice),
      singleItemReceiptPct: clampNumber(input.singleItemReceiptPct, 0, 100, DEFAULT_STATE.singleItemReceiptPct)
    };
  }

  function computeMetrics(st) {
    const clean = sanitizeState(st);
    const monthlyRevenue = clean.monthlyRevenue;
    const grossMarginPct = clean.grossMarginPct;
    const discountPct = clean.discountPct;
    const fixedCosts = clean.fixedCosts;
    const rentCosts = clean.rentCosts;
    const currentUpt = clean.currentUpt;
    const targetUptUplift = clean.targetUptUplift;
    const avgPiecePrice = clean.avgPiecePrice;
    const singleItemReceiptPct = clean.singleItemReceiptPct;

    /* 9 deterministische Pflichtformeln */
    const grossProfitBeforeDiscount = monthlyRevenue * (grossMarginPct / 100);
    const discountLoss = monthlyRevenue * (discountPct / 100);
    const grossProfitAfterDiscount = grossProfitBeforeDiscount - discountLoss;
    const ebitdaCurrent = grossProfitAfterDiscount - fixedCosts;
    const ebitdaWithoutDiscount = grossProfitBeforeDiscount - fixedCosts;
    const rentRatioPct = (rentCosts / monthlyRevenue) * 100;
    const onePercentDiscountValue = monthlyRevenue * 0.01;
    const receiptsPerMonth = monthlyRevenue / (currentUpt * avgPiecePrice);
    const uptRevenueUplift = receiptsPerMonth * targetUptUplift * avgPiecePrice;
    const uptEbitdaContribution = uptRevenueUplift * (grossMarginPct / 100);

    /* Gekennzeichnete abgeleitete Vergleichswerte */
    const uptFlow88Comparison = uptRevenueUplift * 0.88;
    const revenueNeededFor12PctRent = rentRatioPct > 12 ? (rentCosts / 0.12) - monthlyRevenue : 0;
    const dailyDiscountLoss = discountLoss / 26;

    return {
      monthlyRevenue,
      grossMarginPct,
      discountPct,
      fixedCosts,
      rentCosts,
      currentUpt,
      targetUptUplift,
      avgPiecePrice,
      singleItemReceiptPct,
      grossProfitBeforeDiscount,
      discountLoss,
      grossProfitAfterDiscount,
      ebitdaCurrent,
      ebitdaWithoutDiscount,
      rentRatioPct,
      onePercentDiscountValue,
      receiptsPerMonth,
      uptRevenueUplift,
      uptEbitdaContribution,
      uptFlow88Comparison,
      revenueNeededFor12PctRent,
      dailyDiscountLoss
    };
  }

  function buildInsights(m) {
    const list = [];

    if (m.discountPct >= 10) {
      list.push({
        level: "red",
        badge: "ALARM",
        title: "Rabatt-Erosion frisst dein Ergebnis auf",
        body:
          "Bei " + fmtPct1(m.discountPct) + " % Rabatt verlierst du " +
          fmtEur(m.discountLoss) + " pro Monat (" + fmtEur(m.discountLoss * 12) + " pro Jahr) direkt aus dem Rohertrag. " +
          "Jeder einzelne Prozentpunkt weniger Rabatt bringt dir sofort " + fmtEur(m.onePercentDiscountValue, true) + " pro Monat."
      });
    } else {
      list.push({
        level: "green",
        badge: "STABIL",
        title: "Rabatt-Disziplin unter der 10 %-Schwelle",
        body:
          "Mit " + fmtPct1(m.discountPct) + " % Rabatt liegt dein monatlicher Abfluss bei " + fmtEur(m.discountLoss) +
          ". Halte diese Linie konsequent und nutze gezielte Aktionen statt pauschaler Flächen-Rabatte."
      });
    }

    if (m.rentRatioPct > 12) {
      list.push({
        level: "red",
        badge: "KRITISCH",
        title: "Mietquote über 12 % drückt auf die Liquidität",
        body:
          "Deine Miete bindet " + fmtPct1(m.rentRatioPct) + " % vom Umsatz (" + fmtEur(m.rentCosts) + "). " +
          "Um unter die 12 %-Marke zu kommen, brauchst du " + fmtEur(m.revenueNeededFor12PctRent, true) +
          " zusätzlichen Monatsumsatz oder eine Nachverhandlung der Flächenkonditionen."
      });
    } else {
      list.push({
        level: "green",
        badge: "IM RAHMEN",
        title: "Mietquote liegt im gesunden Zielkorridor",
        body:
          "Mit " + fmtPct1(m.rentRatioPct) + " % (" + fmtEur(m.rentCosts) + ") bleibt die Miete im Limit bis 12,0 %. " +
          "Zusatzumsatz aus der Kabine fließt damit überproportional stark in dein Betriebsergebnis."
      });
    }

    if (m.singleItemReceiptPct >= 50) {
      list.push({
        level: "amber",
        badge: "HEBEL",
        title: "Hohe 1-Teil-Bon-Quote: Potenzial in der Kabine",
        body:
          Math.round(m.singleItemReceiptPct) + " % deiner Bons enthalten nur ein einziges Teil. " +
          "Gelingt über aktive Kabinen-Begleitung ein Uplift von +" + fmtNum2(m.targetUptUplift) + " Teilen pro Bon, " +
          "entstehen " + fmtEur(m.uptRevenueUplift, true) + " Mehrumsatz und " + fmtEur(m.uptEbitdaContribution, true) + " Zusatz-Rohertrag pro Monat."
      });
    } else {
      list.push({
        level: "green",
        badge: "STARK",
        title: "Mehrteil-Verkäufe auf der Fläche greifen",
        body:
          "Nur " + Math.round(m.singleItemReceiptPct) + " % deiner Bons sind 1-Teil-Bons. " +
          "Ein weiterer Ausbau um +" + fmtNum2(m.targetUptUplift) + " Teile pro Bon hebt deinen Rohertrag zusätzlich um " +
          fmtEur(m.uptEbitdaContribution, true) + " pro Monat."
      });
    }

    return list;
  }

  function buildMarkdownReport(m, insights) {
    const ins = insights || buildInsights(m);
    return [
      "# JPA 360° Store Quick-Check Report",
      "",
      "## Eingaben (Monatswerte)",
      "- Monatsumsatz: " + fmtEur(m.monthlyRevenue),
      "- Rohertragsmarge (vor Rabatt): " + fmtPct1(m.grossMarginPct) + " %",
      "- Durchschnittliche Rabattquote: " + fmtPct1(m.discountPct) + " %",
      "- Fixkosten gesamt: " + fmtEur(m.fixedCosts),
      "- Davon Miete/NK: " + fmtEur(m.rentCosts) + " (Mietquote: " + fmtPct1(m.rentRatioPct) + " %)",
      "- Aktuelle Teile pro Bon (UPT): " + fmtNum2(m.currentUpt),
      "- Ziel-Uplift Teile/Bon: +" + fmtNum2(m.targetUptUplift),
      "- Durchschnittlicher Teilpreis: " + fmtEur(m.avgPiecePrice),
      "- 1-Teil-Bon-Quote: " + Math.round(m.singleItemReceiptPct) + " %",
      "",
      "## Ergebnisse & Hebel",
      "- Rohertrag vor Rabatt: " + fmtEur(m.grossProfitBeforeDiscount),
      "- Rabatt-Erosion pro Monat: " + fmtNegEur(m.discountLoss) + " (Jahr: " + fmtNegEur(m.discountLoss * 12) + ")",
      "- Rohertrag nach Rabatt: " + fmtEur(m.grossProfitAfterDiscount),
      "- EBITDA Ist (Monat): " + fmtEur(m.ebitdaCurrent, true) + " (Jahr: " + fmtEur(m.ebitdaCurrent * 12, true) + ")",
      "- EBITDA ohne Rabatt (Monat): " + fmtEur(m.ebitdaWithoutDiscount, true),
      "- Hebel pro 1 % weniger Rabatt: " + fmtEur(m.onePercentDiscountValue, true) + " / Monat",
      "- UPT Zusatzumsatz: " + fmtEur(m.uptRevenueUplift, true) + " / Monat",
      "- UPT Deckungsbeitrag (" + fmtPct1(m.grossMarginPct) + " % Marge): " + fmtEur(m.uptEbitdaContribution, true) + " / Monat",
      "- Vergleichswert bis zu 88 % Durchfluss bei bestehenden Fixkosten: " + fmtEur(m.uptFlow88Comparison, true) + " / Monat",
      "",
      "## Shop-Floor-Diagnose",
      ins.map(function (item) {
        return "- [" + item.badge + "] " + item.title + ": " + item.body;
      }).join("\n"),
      "",
      "Quelle: JPA 360° Retail Advisory (rechner.jp-aring-advisory.de)"
    ].join("\n");
  }

  function buildWhatsAppUrl(m) {
    const text = [
      "Hallo Jeeno, hier sind meine Zahlen aus dem 360° Store Quick-Check:",
      "Monatsumsatz: " + fmtEur(m.monthlyRevenue) + " | Marge: " + fmtPct1(m.grossMarginPct) + " % | Rabattquote: " + fmtPct1(m.discountPct) + " %",
      "Rabatt-Erosion: " + fmtNegEur(m.discountLoss) + "/Monat | Mietquote: " + fmtPct1(m.rentRatioPct) + " %",
      "Kabinen-Hebel (+" + fmtNum2(m.targetUptUplift) + " Teile/Bon): " + fmtEur(m.uptEbitdaContribution, true) + "/Monat | EBITDA Ist: " + fmtEur(m.ebitdaCurrent, true),
      "Lass uns kurz unverbindlich auf die größten Flächen-Hebel schauen."
    ].join("\n");
    return "https://wa.me/491708957669?text=" + encodeURIComponent(text);
  }

  return {
    DEFAULT_STATE: DEFAULT_STATE,
    STORE_PRESETS: STORE_PRESETS,
    sanitizeState: sanitizeState,
    computeMetrics: computeMetrics,
    fmtEur: fmtEur,
    fmtNegEur: fmtNegEur,
    fmtPct1: fmtPct1,
    fmtNum2: fmtNum2,
    buildInsights: buildInsights,
    buildMarkdownReport: buildMarkdownReport,
    buildWhatsAppUrl: buildWhatsAppUrl
  };
});
