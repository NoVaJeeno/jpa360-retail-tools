import test from "node:test";
import assert from "node:assert/strict";
import core from "../rechner-v2/calc-core.js";

test("DEFAULT_STATE matches all 9 spec defaults and produces exact deterministic retail BWA metrics", () => {
  assert.deepEqual(core.DEFAULT_STATE, {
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
  const m = core.computeMetrics(core.DEFAULT_STATE);
  assert.equal(m.grossProfitBeforeDiscount, 31200);
  assert.equal(m.discountLoss, 7200);
  assert.equal(m.grossProfitAfterDiscount, 24000);
  assert.equal(m.ebitdaCurrent, 0);
  assert.equal(m.ebitdaWithoutDiscount, 7200);
  assert.equal(m.rentRatioPct, 12);
  assert.equal(m.onePercentDiscountValue, 600);
  assert.equal(Math.round(m.uptRevenueUplift), 12414);
  assert.equal(Math.round(m.uptEbitdaContribution), 6455);
  assert.equal(Math.round(m.uptFlow88Comparison), 10924);
  assert.equal(m.revenueNeededFor12PctRent, 0);
});

test("Review Focus #1 & #2: NaN, zero, and out-of-range inputs clamp safely and negative EBITDA formats cleanly", () => {
  const m = core.computeMetrics({
    monthlyRevenue: 0,
    grossMarginPct: 25,
    discountPct: 35,
    fixedCosts: 20000,
    rentCosts: 5000,
    currentUpt: 0,
    targetUptUplift: -1,
    avgPiecePrice: Number.NaN,
    singleItemReceiptPct: 120
  });
  assert.ok(Number.isFinite(m.uptRevenueUplift));
  assert.ok(Number.isFinite(m.rentRatioPct));
  assert.ok(m.ebitdaCurrent < 0);
  const formatted = core.fmtEur(m.ebitdaCurrent, true);
  assert.ok(formatted.startsWith("-") || formatted.startsWith("\u2212"), `expected single leading minus, got ${formatted}`);
  assert.ok(!formatted.includes("+-") && !formatted.includes("--") && !formatted.includes("+\u2212"));
  assert.equal(core.fmtEur(0, true), core.fmtEur(0, false));
});

test("STORE_PRESETS exposes standard, boutique, modehaus, filialist with valid positive metrics", () => {
  assert.deepEqual(core.STORE_PRESETS.standard, core.DEFAULT_STATE);
  for (const key of ["standard", "boutique", "modehaus", "filialist"]) {
    const preset = core.STORE_PRESETS[key];
    assert.ok(preset, `missing preset ${key}`);
    const m = core.computeMetrics(preset);
    assert.ok(m.monthlyRevenue >= 15000);
    assert.ok(Number.isFinite(m.ebitdaCurrent));
  }
});

test("Ampel insights trigger at discountPct >= 10, rentRatioPct > 12, singleItemReceiptPct >= 50 and output zero emojis or em-dashes", () => {
  const mRed = core.computeMetrics({ ...core.DEFAULT_STATE, rentCosts: 8400 }); // 14.0 % rent > 12 %
  assert.equal(Math.round(mRed.revenueNeededFor12PctRent), 10000);
  const insightsRed = core.buildInsights(mRed);
  assert.equal(insightsRed.length, 3);
  assert.equal(insightsRed[0].level, "red");
  assert.equal(insightsRed[1].level, "red");
  assert.equal(insightsRed[2].level, "amber");

  const mGreen = core.computeMetrics({
    ...core.DEFAULT_STATE,
    discountPct: 5,
    rentCosts: 5400,
    singleItemReceiptPct: 38
  });
  const insightsGreen = core.buildInsights(mGreen);
  assert.equal(insightsGreen[0].level, "green");
  assert.equal(insightsGreen[1].level, "green");
  assert.equal(insightsGreen[2].level, "green");

  const md = core.buildMarkdownReport(mRed, insightsRed);
  const wa = core.buildWhatsAppUrl(mRed);
  assert.ok(md.includes("# JPA 360° Store Quick-Check Report"));
  assert.ok(wa.startsWith("https://wa.me/491708957669?text="));

  for (const str of [md, decodeURIComponent(wa), JSON.stringify(insightsRed), JSON.stringify(insightsGreen)]) {
    assert.ok(!str.includes("\u2014"), "must not contain em-dash U+2014");
    assert.ok(!/\p{Extended_Pictographic}/u.test(str), "must not contain emojis");
  }
});

test("Regression (Important #2 & Input Coercion): zero discount/fixed costs never render -0 €, empty/null inputs fall back to DEFAULT_STATE, and sanitizeState clamps cleanly", () => {
  assert.equal(core.fmtNegEur(0), core.fmtEur(0));
  assert.ok(!core.fmtNegEur(0).startsWith("-"), `fmtNegEur(0) must not start with minus: ${core.fmtNegEur(0)}`);
  assert.ok(core.fmtNegEur(7200).startsWith("-"), `fmtNegEur(7200) must start with minus: ${core.fmtNegEur(7200)}`);
  assert.equal(core.fmtPct1(-0.001), "0,0");
  assert.equal(core.fmtNum2(-0.0001), "0,00");

  const mZero = core.computeMetrics({ ...core.DEFAULT_STATE, discountPct: 0, fixedCosts: 0 });
  const mdZero = core.buildMarkdownReport(mZero);
  const waZero = decodeURIComponent(core.buildWhatsAppUrl(mZero));
  assert.ok(!mdZero.includes("-0 ") && !mdZero.includes("-0\u00A0"), `Markdown report contains -0: ${mdZero}`);
  assert.ok(!waZero.includes("-0 ") && !waZero.includes("-0\u00A0"), `WhatsApp text contains -0: ${waZero}`);

  const mEmpty = core.computeMetrics({ monthlyRevenue: "", currentUpt: null, avgPiecePrice: undefined });
  assert.equal(mEmpty.monthlyRevenue, core.DEFAULT_STATE.monthlyRevenue);
  assert.equal(mEmpty.currentUpt, core.DEFAULT_STATE.currentUpt);
  assert.equal(mEmpty.avgPiecePrice, core.DEFAULT_STATE.avgPiecePrice);

  const clamped = core.sanitizeState({ ...core.DEFAULT_STATE, monthlyRevenue: -500, discountPct: 150 });
  assert.equal(clamped.monthlyRevenue, 1);
  assert.equal(clamped.discountPct, 100);
});

