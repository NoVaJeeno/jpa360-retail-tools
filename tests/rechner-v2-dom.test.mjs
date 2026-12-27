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

  for (const file of ["index.html", "styles.css", "calc-core.js", "app.js"]) {
    const txt = readText(file);
    assert.ok(!txt.includes("\u2014"), `${file} contains literal em-dash U+2014`);
    assert.ok(!/\\u2014|&mdash;|&#8212;|&#x2014;/i.test(txt), `${file} contains escaped em-dash`);
    assert.ok(!/\p{Extended_Pictographic}/u.test(txt), `${file} contains emoji character`);
    assert.ok(!/\\u\{1F[0-9A-F]{3}\}/i.test(txt), `${file} contains escaped emoji sequence`);
  }
});
