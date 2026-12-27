import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2";

function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

test("index.html enforces noindex/nofollow, strict self-only CSP compliance (zero inline scripts or inline handlers), and loads all local assets", () => {
  const html = readText("index.html");
  assert.match(html, /<meta\s+name=["']robots["']\s+content=["']noindex,\s*nofollow["']/i);

  const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  assert.ok(scriptTags.length >= 5, "must load vendor libs + calc-core + app scripts");
  for (const [, attrs, body] of scriptTags) {
    assert.match(attrs, /\bsrc=["']\.\/[^"']+["']/, `every script tag must use relative local src: ${attrs}`);
    assert.equal(body.trim(), "", "inline script bodies are forbidden under strict CSP");
  }
  assert.doesNotMatch(html, /\son(?:click|input|change|load|error|mouseover|keydown)=/i);

  for (const asset of [
    "assets/hero-flagship.webp",
    "assets/fitting-room.webp",
    "assets/marble-counter.webp",
    "assets/nero-marquina.webp",
    "vendor/gsap.min.js",
    "vendor/ScrollTrigger.min.js",
    "vendor/lenis.min.js",
    "calc-core.js",
    "app.js",
    "styles.css"
  ]) {
    const full = path.join(ROOT, asset);
    assert.ok(fs.existsSync(full) && fs.statSync(full).size > 100, `missing or empty file: ${asset}`);
  }
});

test("index.html contains all 6 scrollytelling sections, 3 flagship photos, UPT docking module, 90-deg Top-Down split, and all 9 bidirectional inputs", () => {
  const html = readText("index.html");
  const css = readText("styles.css");
  const combined = html + "\n" + css;

  for (const id of [
    "hero",
    "secStudio",
    "secLevers",
    "secTopdown",
    "secSignature",
    "cockpit",
    "receiptRig",
    "scannerFrame",
    "uptDockModule",
    "receiptWindow",
    "jumpToCockpitBtn",
    "curtainCompare",
    "resetBtn",
    "copyReportBtn"
  ]) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `missing required element #${id}`);
  }

  for (const img of ["hero-flagship.webp", "fitting-room.webp", "marble-counter.webp", "nero-marquina.webp"]) {
    assert.ok(combined.includes(img), `expected flagship image ${img} to be used`);
  }

  for (const key of [
    "monthlyRevenue",
    "grossMarginPct",
    "discountPct",
    "fixedCosts",
    "rentCosts",
    "currentUpt",
    "targetUptUplift",
    "avgPiecePrice",
    "singleItemReceiptPct"
  ]) {
    const matches = html.match(new RegExp(`data-state=["']${key}["']`, "g")) || [];
    assert.ok(matches.length >= 2, `expected at least number + range input bound to ${key}, got ${matches.length}`);
  }

  assert.ok(html.includes("JEDER STEIN WIRD UMGEDREHT."));
  assert.ok(html.includes("MARGE SCHLÄGT RABATT."));
});

test("styles.css enforces tabular-nums, spec color tokens, >=16px input font-size, and >=44px touch targets", () => {
  const css = readText("styles.css");
  for (const token of ["#090B10", "#111318", "#181B22", "#F4F4F5", "#F59E0B", "#FACC15", "#22C55E", "#EF4444"]) {
    assert.ok(css.toUpperCase().includes(token), `missing design token ${token}`);
  }
  assert.match(css, /font-variant-numeric:\s*tabular-nums/);
  assert.match(css, /\.num-input[\s\S]*?min-height:\s*4[4-9]px/);
  assert.match(css, /\.num-input[\s\S]*?font-size:\s*1[6-9]px/);
});

test("Review Focus #3 & #5: index.html, styles.css, calc-core.js, and app.js contain zero emojis, zero U+2014 em-dashes, and publish window.JPA_STORE + jpa:metrics", () => {
  const appJs = readText("app.js");
  assert.ok(appJs.includes("window.JPA_STORE"));
  assert.ok(appJs.includes("jpa:metrics"));
  assert.ok(appJs.includes("jpa:section"));
  assert.ok(appJs.includes("document.activeElement !== el"));

  for (const file of ["index.html", "styles.css", "calc-core.js", "app.js", "astro-bot.js"]) {
    const txt = readText(file);
    assert.ok(!txt.includes("\u2014"), `${file} contains literal em-dash U+2014`);
    assert.ok(!/\\u2014|&mdash;|&#8212;|&#x2014;/i.test(txt), `${file} contains escaped em-dash`);
    assert.ok(!/\p{Extended_Pictographic}/u.test(txt), `${file} contains emoji character`);
    assert.ok(!/\\u\{1F[0-9A-F]{3}\}|&#12[0-9]{4};/i.test(txt), `${file} contains escaped emoji sequence`);
  }
});

test("Task 3 & Review Focus #3/#4: astro-bot.js v240 loads locally with three.min.js, exposes JPA_ASTRO_BOT + 5 upgraded outfits + dog + dentist, binds jpa:metrics/jpa:section, and never auto-drops Spider-Man on initial load", () => {
  const html = readText("index.html");
  assert.match(html, /<script\s+defer\s+src=["']\.\/vendor\/three\.min\.js["']><\/script>/);
  assert.match(html, /<script\s+defer\s+src=["']\.\/astro-bot\.js["']><\/script>/);

  const botJs = readText("astro-bot.js");
  assert.ok(botJs.includes("window.JPA_ASTRO_BOT"), "must expose window.JPA_ASTRO_BOT API");
  assert.ok(botJs.includes("jpa:metrics"), "must subscribe to jpa:metrics");
  assert.ok(botJs.includes("jpa:section"), "must subscribe to jpa:section");
  assert.ok(botJs.includes("https://rechner.jp-aring-advisory.de/saas-abloesung-entwickler.html#rechner"), "must use absolute SaaS calculator URL");
  assert.ok(botJs.includes("webShooters"), "Spider-Man Pro outfit must include 3D wrist Web-Shooters");
  assert.ok(botJs.includes("batBelt3D") && botJs.includes("batGauntletFins") && botJs.includes("capeSegments"), "Batman Pro outfit must include 3D Utility Belt, Gauntlet Fins, and multi-segment billowing cape");
  assert.ok(!/setTimeout\([^)]*startSpidermanSequence[^)]*,\s*6500\)/.test(botJs), "must not auto-drop Spider-Man at 6.5s during initial Hero scroll");
});

test("Regression (Important #1, #2, #3, #4, #5, #6): root stacking context preserves z-index 30 cards above sticky stage 20, 1080px breakpoint aligns, fmtNegEur replaces manual minus, grossAfter flips red, GSAP sets immediateRender:false, CTA binds immediately, and Bot syncs reactor at boot", () => {
  const html = readText("index.html");
  const css = readText("styles.css");
  const appJs = readText("app.js");
  const botJs = readText("astro-bot.js");

  // #1: No trapping z-index on .story-sections or .sec-studio/.sec-levers/.sec-topdown/.sec-signature, and 1080px matchMedia alignment
  for (const sel of [".story-sections", ".sec-studio", ".sec-levers", ".sec-topdown", ".sec-signature"]) {
    const blockMatch = css.match(new RegExp(`\\${sel}\\s*\\{([^}]*)\\}`));
    assert.ok(blockMatch, `missing CSS rule for ${sel}`);
    assert.doesNotMatch(blockMatch[1], /z-index\s*:\s*\d+/, `${sel} must not create a trapping stacking context`);
  }
  assert.ok(appJs.includes("(min-width: 1080px)"), "app.js matchMedia must align with 1080px split-grid breakpoint");

  // #2: Zero manual "-" + fmtEur concatenations
  assert.doesNotMatch(appJs, /["']\s*-\s*["']\s*\+\s*core\.fmtEur/);
  assert.doesNotMatch(botJs, /-\s*["']\s*\+\s*fmtEur/);

  // #3: Negative grossProfitAfterDiscount semantic red targets exist and toggle
  for (const id of ["bonGrossAfter", "s4GrossAfter", "scGrossAfter"]) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `missing #${id} for negative grossProfitAfterDiscount red state`);
  }
  assert.ok(appJs.includes("m.grossProfitAfterDiscount < 0"), "app.js must flip grossProfitAfterDiscount semantic color when negative");

  // #4: Follow-up scrubbed tweens disable immediateRender
  const immMatches = appJs.match(/immediateRender:\s*false/g) || [];
  assert.ok(immMatches.length >= 8, `expected >= 8 immediateRender: false declarations on chained ScrollTrigger tweens, got ${immMatches.length}`);

  // #5: #jumpToCockpitBtn bound outside initScrollytelling and focusout clamps via sanitizeState
  const initIdx = appJs.indexOf("function initScrollytelling()");
  const jumpIdx = appJs.indexOf('getElementById("jumpToCockpitBtn")');
  assert.ok(jumpIdx !== -1 && jumpIdx < initIdx, "#jumpToCockpitBtn listener must bind immediately before initScrollytelling");
  assert.ok(appJs.includes("core.sanitizeState"), "focusout must clamp storeState via core.sanitizeState");

  // #6: Bot syncs reactor color from getMetrics() at startup
  assert.ok(botJs.includes("syncReactorStatus(getMetrics())"), "astro-bot.js must sync initial reactor & live dot status at startup");
});


