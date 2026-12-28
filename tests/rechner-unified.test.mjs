import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix";
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("Unified index.html preserves all 3 calculators, Autopsie, and PDF-Email-CRM Lead Modal", () => {
  const html = read("index.html");
  for (const required of [
    'id="rUmsatz"',
    'id="rRabatt"',
    'id="rMarge"',
    'id="rFlaeche"',
    'id="rMiete"',
    'id="rUmsatz2"',
    'id="rBons"',
    'id="rPreis"',
    'id="rUpt"',
    'id="jpaFitnessBar"',
    'id="jpa12MonthContrast"',
    'id="jpaQuickDiag"',
    'id="autopsie-cockpit"',
    'id="jpaLeadModal"',
    'id="jpaLeadForm"',
    'id="heroHangtagLoss"',
    "https://jpa360-cloud-linux.vercel.app/api/lead",
    "https://jpa360-cloud-linux.vercel.app/api/analytics",
    "https://jpa360-cloud-linux.vercel.app/api/b2b-visit",
    'class="jpa-logo"',
    "og-astro-bot.jpg",
    "overflow-x:clip"
  ]) {
    assert.ok(html.includes(required), `index.html missing required element/endpoint: ${required}`);
  }
});

test("Unified index.html integrates 4-Chapter Cinema Sticky-Story and native 60fps scroll (no Lenis conflict)", () => {
  const html = read("index.html");
  for (const required of [
    'id="jpa-cinema-story"',
    'id="jpa-cinema-stage"',
    'class="cinema-layer cinema-corridor-mask"',
    'class="cinema-flyover-tag"',
    "html{scroll-behavior:auto}",
    "./assets/flagship/luxury-rack-cutout.webp",
    "./assets/flagship/graffiti-19-jahre.webp",
    "./assets/flagship/jeeno-floor.webp",
    "./assets/flagship/jeeno-counter.webp",
    "./assets/flagship/jeeno-portrait.webp",
    "./assets/studio-scrolly.css?v=254",
    "./assets/vendor/gsap.min.js",
    "./assets/vendor/ScrollTrigger.min.js",
    "./assets/vendor/three.min.js",
    "./assets/studio-scrolly.js?v=262",
    "./astro-bot.js?v=270"
  ]) {
    assert.ok(html.includes(required), `index.html missing Cinema Story asset: ${required}`);
  }
  assert.ok(!html.includes("lenis.min.js"), "index.html must NOT load lenis.min.js to prevent mobile/desktop scroll hang");
  for (const file of [
    "assets/flagship/luxury-rack-cutout.webp",
    "assets/flagship/graffiti-19-jahre.webp",
    "assets/flagship/jeeno-floor.webp",
    "assets/flagship/jeeno-counter.webp",
    "assets/flagship/jeeno-portrait.webp",
    "assets/studio-scrolly.css",
    "assets/studio-scrolly.js",
    "assets/vendor/gsap.min.js",
    "assets/vendor/ScrollTrigger.min.js",
    "assets/vendor/three.min.js",
    "astro-bot.js"
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), `Missing local asset: ${file}`);
  }
});

test("Autonomous 3D JPA-Bot v250 has zero chat buttons or chat text announcing Golden Retriever or Outfit changes", () => {
  const bot = read("astro-bot.js");
  // Must have zero UI controls or chat bubble announcements for outfits or Golden Retriever
  for (const forbidden of [
    "astroOutfitBtn",
    "astroDogBtn",
    "astroSpiderBtn",
    "astroOutfitTag",
    "Outfit wechseln",
    "Spider-Abseilen",
    "3D Golden Retriever rufen",
    "hole meinen treuen",
    "Auftritt mit meinem",
    "Kurzer Outfit-Wechsel",
    "teste oben meine",
    "Klick oben rechts in meiner Leiste"
  ]) {
    assert.ok(!bot.includes(forbidden), `astro-bot.js must NOT expose chat text/button: ${forbidden}`);
  }
  // Must still contain the full autonomous 3D engine & logic
  for (const required of [
    "requestAutonomousOutfit",
    "startShellSpinSequence",
    "startBreakdanceSequence",
    "startDogSequence",
    "startWardrobeSequence",
    "startSpidermanSequence",
    "startDentistSequence",
    "evaluateScrollContext",
    "handleCalculatorChange",
    "triggerPdfModal",
    "makeCarapaceMaps",
    "makePlastronTex"
  ]) {
    assert.ok(bot.includes(required), `astro-bot.js missing autonomous logic symbol: ${required}`);
  }
});

test("rechner-v2/ cleanly redirects to canonical root domain", () => {
  const redir = read("rechner-v2/index.html");
  assert.ok(redir.includes('url=https://rechner.jp-aring-advisory.de/'), "rechner-v2/index.html must redirect to root");
  assert.ok(redir.includes('rel="canonical" href="https://rechner.jp-aring-advisory.de/"'), "rechner-v2/index.html must point canonical to root");
});
