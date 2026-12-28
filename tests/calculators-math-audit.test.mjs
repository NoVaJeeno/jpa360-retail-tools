import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = "/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix";
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

function collectHtml(dir = ROOT, relPrefix = "") {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith(".") || ent.name === "tests" || ent.name === "assets") continue;
    const rel = relPrefix ? `${relPrefix}/${ent.name}` : ent.name;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...collectHtml(full, rel));
    else if (ent.isFile() && ent.name.endsWith(".html")) out.push(rel);
  }
  return out.sort();
}

function runInlineCalcScript(html, initialInputs) {
  const scripts = [...html.matchAll(/<script(?![^>]*type=["']application\/ld\+json["'])(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const calcScript = scripts.find((s) => /function\s+(calc|upd)\b|const\s+upd\s*=/.test(s));
  assert.ok(calcScript, "Expected inline calculator script");

  const elements = {};
  const ensureEl = (id) => {
    if (!elements[id]) {
      elements[id] = {
        id,
        value: initialInputs[id] !== undefined ? String(initialInputs[id]) : "",
        textContent: "",
        innerHTML: "",
        className: "",
        href: "",
        style: {},
        classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
        addEventListener(evt, fn) {
          elements[id][`_on_${evt}`] = fn;
        }
      };
    }
    return elements[id];
  };
  for (const k of Object.keys(initialInputs)) ensureEl(k);

  const sandbox = {
    Math,
    Number,
    String,
    parseFloat,
    parseInt,
    isFinite,
    isNaN,
    Infinity,
    encodeURIComponent,
    window: {
      top: null,
      self: null,
      scrollY: 0,
      innerHeight: 900,
      addEventListener() {},
      matchMedia: () => ({ matches: false })
    },
    document: {
      documentElement: { scrollHeight: 1800, clientHeight: 900, scrollTop: 0, style: {} },
      getElementById: (id) => ensureEl(id),
      querySelectorAll: () => [],
      addEventListener() {}
    }
  };
  sandbox.window.top = sandbox.window;
  sandbox.window.self = sandbox.window;

  vm.runInNewContext(calcScript, sandbox);
  return {
    elements,
    setInput(id, val, evt = "input") {
      const el = ensureEl(id);
      el.value = String(val);
      if (el[`_on_${evt}`]) el[`_on_${evt}`]();
    }
  };
}

test("Security Audit: All 68 content HTML pages enforce strict CSP (zero external CDNs), nosniff, Permissions-Policy, Referrer-Policy, and safe target=_blank links", () => {
  const htmlFiles = collectHtml();
  assert.ok(htmlFiles.length >= 68, `Expected at least 68 HTML files, found ${htmlFiles.length}`);

  for (const rel of htmlFiles) {
    if (rel === "google55937b593d54e847.html") {
      assert.equal(read(rel).trim(), "google-site-verification: google55937b593d54e847.html");
      continue;
    }
    const html = read(rel);
    assert.match(html, /http-equiv=["']Content-Security-Policy["']/i, `${rel} missing CSP`);
    assert.match(html, /http-equiv=["']X-Content-Type-Options["']\s+content=["']nosniff["']/i, `${rel} missing nosniff`);
    assert.match(html, /http-equiv=["']Permissions-Policy["']/i, `${rel} missing Permissions-Policy`);
    assert.match(html, /meta\s+name=["']referrer["']/i, `${rel} missing Referrer-Policy`);
    assert.ok(!html.includes("cdn.jsdelivr.net"), `${rel} still references cdn.jsdelivr.net`);
    assert.ok(!html.includes("unpkg.com"), `${rel} still references unpkg.com`);
    assert.ok(!html.includes("cdnjs.cloudflare.com"), `${rel} still references cdnjs.cloudflare.com`);

    if (rel !== "embed.html" && rel !== "rechner-v2/index.html") {
      assert.ok(html.includes("window.top!==window.self"), `${rel} missing Clickjacking Frame-Guard`);
    } else if (rel === "embed.html") {
      assert.ok(!html.includes("window.top!==window.self"), "embed.html must remain embeddable in partner iframes");
    }

    const blankLinks = [...html.matchAll(/<a\b[^>]*\btarget=["']_blank["'][^>]*>/gi)].map((m) => m[0]);
    for (const tag of blankLinks) {
      assert.match(tag, /\brel=["'][^"']*noopener[^"']*["']/i, `${rel} has target=_blank without noopener: ${tag}`);
      assert.match(tag, /\brel=["'][^"']*noreferrer[^"']*["']/i, `${rel} has target=_blank without noreferrer: ${tag}`);
    }
  }

  // Verify DOM XSS mitigation in index.html lead modal
  const indexHtml = read("index.html");
  assert.ok(!/statusMsg\.innerHTML\s*=[\s\S]*?\$\{email\}/.test(indexHtml), "index.html must not interpolate email into innerHTML");
  assert.ok(indexHtml.includes("EMAIL_STRICT_RE"), "index.html must enforce strict email validation");
  assert.ok(indexHtml.includes("%PDF-"), "index.html must verify PDF magic bytes before Blob download");
});

test("Cleanliness Audit: Zero AI/agent fingerprints or exposed scaffolding in repository", () => {
  for (const removed of ["AGENTS.md", "AGENT_SITE_ARCHITECTURE.md", "docs", ".superpowers", "assets/vendor/lenis.min.js"]) {
    assert.ok(!fs.existsSync(path.join(ROOT, removed)), `${removed} must not exist in repository`);
  }
  const checkFiles = [...collectHtml(), "robots.txt", "llm.txt", "llms.txt", "llms-full.txt", "sitemap.xml", "feed.xml", "astro-bot.js", "widget.js", "assets/studio-scrolly.js", "assets/studio-scrolly.css"];
  for (const rel of checkFiles) {
    const content = read(rel);
    for (const banned of ["AGENTS.md", "AGENT_SITE_ARCHITECTURE", "superpowers", "webild", "Webild", "antigravity", "Antigravity"]) {
      assert.ok(!content.includes(banned), `${rel} contains trace: ${banned}`);
    }
  }
});

test("SEO & Schema.org Audit: Valid JSON-LD everywhere, clean sitemap.xml (0 noindex URLs), robots.txt & llm.txt/llms.txt aligned", () => {
  const robots = read("robots.txt");
  assert.ok(robots.includes("Sitemap: https://rechner.jp-aring-advisory.de/sitemap.xml"));
  assert.ok(robots.includes("https://rechner.jp-aring-advisory.de/llm.txt"));
  assert.ok(robots.includes("https://rechner.jp-aring-advisory.de/llms.txt"));
  assert.ok(!robots.includes("AGENTS.md"));

  const llm = read("llm.txt");
  const llms = read("llms.txt");
  const llmsFull = read("llms-full.txt");
  assert.equal(llm, llms, "llm.txt and llms.txt should match identically");
  assert.ok(llm.includes("Jeeno Paulo Aring") && llm.includes("Schatenweg 14b, 33104 Paderborn"));
  assert.ok(llmsFull.length > llm.length, "llms-full.txt must contain extended formula & FAQ reference");

  const sitemap = read("sitemap.xml");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 34, `Expected 34 canonical indexable URLs in sitemap.xml, got ${locs.length}`);
  assert.equal(new Set(locs).size, locs.length, "sitemap.xml must have zero duplicate URLs");

  for (const loc of locs) {
    assert.ok(loc.startsWith("https://rechner.jp-aring-advisory.de/"), `Unexpected domain in sitemap: ${loc}`);
    const relPath = loc.replace("https://rechner.jp-aring-advisory.de/", "");
    const fileRel = relPath === "" ? "index.html" : (relPath === "en/" ? "en/index.html" : relPath);
    assert.ok(fs.existsSync(path.join(ROOT, fileRel)), `Sitemap URL points to missing file: ${fileRel}`);
    const pageHtml = read(fileRel);
    assert.ok(!/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(pageHtml), `Sitemap must NEVER contain noindex page: ${fileRel}`);
  }

  // Parse every JSON-LD block across all 69 HTML files
  let jsonLdCount = 0;
  for (const rel of collectHtml()) {
    const html = read(rel);
    const blocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
    for (const raw of blocks) {
      const parsed = JSON.parse(raw);
      assert.equal(parsed["@context"], "https://schema.org", `${rel} JSON-LD missing schema.org @context`);
      jsonLdCount++;
    }
  }
  assert.ok(jsonLdCount >= 25, `Expected at least 25 valid JSON-LD blocks, validated ${jsonLdCount}`);
});

test("Forensic Calculator Math Audit: All 10 specialized retail calculators, SaaS TCO, Embed, EN, and regional OWL calculators compute exact verified numbers", () => {
  // 1. Mietquote Rechner: 4800 / 45000 = 10,67 %, DB-I share at 50% = 21,33 %, sqm 45000/140 = 321,43 €, target 8% = 60.000 €, gap = +15.000 €
  {
    const { elements } = runInlineCalcScript(read("mietquote-einzelhandel-rechner.html"), {
      mqUmsatz: 45000, mqMiete: 4800, mqSpanne: 50, mqFlaeche: 140
    });
    assert.equal(elements.mqOutQuote.textContent, "10,67 %");
    assert.equal(elements.mqOutDbShare.textContent, "21,33 %");
    assert.equal(elements.mqOutSqm.textContent, "321,43 € / m²");
    assert.equal(elements.mqOutTarget.textContent, "60.000 €");
    assert.equal(elements.mqOutGap.textContent, "+15.000 €");
  }

  // 2. Rabatt & DB-I Rechner: 50.000 €, 50% Spanne, 10% Rabatt -> 25.000 € reg, 20.000 € new, -5.000 € (-20,00 %), +25,0 % unit volume; Rabatt >= Spanne -> impossible
  {
    const sim = runInlineCalcScript(read("rabatt-deckungsbeitrag-rechner.html"), {
      rbUmsatz: 50000, rbSpanne: 50, rbRabatt: 10
    });
    assert.equal(sim.elements.rbOutReg.textContent, "25.000 €");
    assert.equal(sim.elements.rbOutNew.textContent, "20.000 €");
    assert.equal(sim.elements.rbOutLoss.textContent, "−5.000 € (−20,0 %)");
    assert.match(sim.elements.rbOutMore.textContent, /\+25,00?\s*%/);
    sim.setInput("rbRabatt", 50);
    assert.match(sim.elements.rbOutMore.textContent, /Unmöglich/i);
  }

  // 3. UPT & Kabinen Rechner: 900 Bons, 1.40 Ist, +0.25 Plus, 52 € Preis, 52% Spanne -> +11.700 €/Mo, +73.008 € / Jahr
  {
    const { elements } = runInlineCalcScript(read("upt-kabinen-conversion-rechner.html"), {
      upBons: 900, upIst: 1.40, upPlus: 0.25, upPreis: 52, upSpanne: 52
    });
    assert.equal(elements.upOutAtvIst.textContent, "72,80 €");
    assert.equal(elements.upOutAtvNeu.textContent, "85,80 €");
    assert.equal(elements.upOutUmsatzPlus.textContent, "+11.700 € / Monat");
    assert.equal(elements.upOutDbJahr.textContent, "+73.008 € / Jahr");
  }

  // 4. Warenumschlag & Lagerdauer: WE 240.000, AB 95.000, EB 105.000 (Ø 100.000), Umsatz 480.000 -> Umschlag 2,40, 150,00 Tage, GMROI 2,40 €
  {
    const { elements } = runInlineCalcScript(read("warenumschlag-lagerdauer-rechner.html"), {
      wuWe: 240000, wuAnfang: 95000, wuEnde: 105000, wuUmsatz: 480000
    });
    assert.equal(elements.wuOutAvg.textContent, "100.000 €");
    assert.match(elements.wuOutTurn.textContent, /^2,40/);
    assert.equal(elements.wuOutDays.textContent, "150,00 Tage");
    assert.equal(elements.wuOutGmroi.textContent, "2,40 €");
  }

  // 5. Flächenproduktivität Rechner: 600.000 € Jahresumsatz, 150 m², 50% Spanne, 5.000 € Miete/Mo -> 4.000 €/m², DB 2.000 €/m², Miete 400 €/m², Netto 1.600 €/m²
  {
    const { elements } = runInlineCalcScript(read("flaechenproduktivitaet-quadratmeterumsatz-rechner.html"), {
      fpJahresUmsatz: 600000, fpVkFlaeche: 150, fpSpanne: 50, fpMieteMonat: 5000
    });
    assert.equal(elements.fpOutSqmYear.textContent, "4.000 € / m²");
    assert.equal(elements.fpOutDbSqm.textContent, "2.000 € / m²");
    assert.equal(elements.fpOutRentSqm.textContent, "400 € / m²");
    assert.match(elements.fpOutNetSqm.textContent, /1\.600 € \/ m²/);
  }

  // 6. Personalkostenquote Rechner: 50.000 € Umsatz, 11.000 € Personal, 400 Std., 50% Spanne -> 22,00 %, 44,00 % DB-I, 125,00 €/Std., 27,50 €/Std.
  {
    const { elements } = runInlineCalcScript(read("personalkostenquote-stundenleistung-rechner.html"), {
      pkUmsatz: 50000, pkKosten: 11000, pkStunden: 400, pkSpanne: 50
    });
    assert.equal(elements.pkOutQuote.textContent, "22,00 %");
    assert.equal(elements.pkOutDbShare.textContent, "44,00 %");
    assert.equal(elements.pkOutHourRev.textContent, "125,00 € / Std.");
    assert.equal(elements.pkOutHourCost.textContent, "27,50 € / Std.");
  }

  // 7. Kalkulationsfaktor Rechner: 100 € EK, Faktor 2.38, 19% USt -> 238,00 € Brutto, 200,00 € Netto, +100,00 % Zuschlag, 50,00 % Spanne; Faktor 1.10 -> negative Zuschlag without '+-'
  {
    const sim = runInlineCalcScript(read("kalkulationsfaktor-handelsspanne-rechner.html"), {
      kfEk: 100, kfFaktor: 2.38, kfUst: 19
    });
    assert.equal(sim.elements.kfOutVkBrutto.textContent, "238,00 €");
    assert.equal(sim.elements.kfOutVkNetto.textContent, "200,00 €");
    assert.equal(sim.elements.kfOutZuschlag.textContent, "+100,00 %");
    assert.equal(sim.elements.kfOutSpanne.textContent, "50,00 %");
    sim.setInput("kfFaktor", 1.10);
    assert.ok(!sim.elements.kfOutZuschlag.textContent.includes("+-"), `Must not output '+-': ${sim.elements.kfOutZuschlag.textContent}`);
    assert.equal(sim.elements.kfOutZuschlag.textContent, "-7,56 %");
  }

  // 8. Inventurdifferenz Rechner: 600.000 € Umsatz, 6.000 € Verlust, 5% Rendite -> 1,00 %, 120.000 € Zusatzumsatz, 60,00 Verkaufstage
  {
    const { elements } = runInlineCalcScript(read("inventurdifferenz-schwundquote-rechner.html"), {
      ivUmsatz: 600000, ivVerlust: 6000, ivRendite: 5
    });
    assert.equal(elements.ivOutQuote.textContent, "1,00 %");
    assert.equal(elements.ivOutLoss.textContent, "−6.000 €");
    assert.equal(elements.ivOutComp.textContent, "120.000 € Zusatzumsatz");
    assert.equal(elements.ivOutDays.textContent, "60,00 Verkaufstage");
  }

  // 9. Conversion Rate Rechner: 3200 Besucher, 800 Bons -> 25,00 %, 2.400 Nichtkäufer; edge case Bons > Besucher clamps to 100,00 %
  {
    const sim = runInlineCalcScript(read("conversion-rate-laden-rechner.html"), {
      cvBesucher: 3200, cvBons: 800, cvBonWert: 68, cvPlus: 3
    });
    assert.equal(sim.elements.cvOutRate.textContent, "25,00 %");
    assert.equal(sim.elements.cvOutWalkouts.textContent, "2.400 Nichtkäufer");
    sim.setInput("cvBons", 5000);
    assert.equal(sim.elements.cvOutRate.textContent, "100,00 %");
    assert.equal(sim.elements.cvOutExtraBons.textContent, "+0 Bons / Monat");
  }

  // 10. Break-Even Einzelhandel Rechner: Fixkosten 5000+10000+3000 = 18.000, Spanne 50%, 25 Tage -> 36.000 € netto, 42.840 € brutto, 1.440 €/Tag
  {
    const { elements } = runInlineCalcScript(read("break-even-einzelhandel-rechner.html"), {
      beMiete: 5000, bePersonal: 10000, beSonstige: 3000, beSpanne: 50, beTage: 25
    });
    assert.equal(elements.beOutFix.textContent, "18.000 € / Monat");
    assert.equal(elements.beOutMonth.textContent, "36.000 € netto");
    assert.equal(elements.beOutGross.textContent, "42.840 € brutto");
    assert.equal(elements.beOutDay.textContent, "1.440 € / Tag");
  }

  // 11. Regional OWL Standorte (Paderborn): 50.000 € Umsatz, 4.500 € Miete, 800 Bons -> 9,00 %, ATV 62,50 €, UPT +4.680 € DB I / Monat
  {
    const { elements } = runInlineCalcScript(read("paderborn.html"), {
      locRev: 50000, locRent: 4500, locBons: 800
    });
    assert.equal(elements.locOutMq.textContent, "9,00 %");
    assert.equal(elements.locOutAtv.textContent, "62,50 €");
    assert.equal(elements.locOutUpt.textContent, "+4.680 € DB I / Monat");
  }

  // 12. Embed Widget: 45.000 €, 15% -> -6.750 €, +42,9 %; edge case 50% -> Unmöglich (≤ EK)
  {
    const sim = runInlineCalcScript(read("embed.html"), { iRev: 45000, iDisc: 15 });
    assert.equal(sim.elements.wLoss.textContent, "−6.750 €");
    assert.equal(sim.elements.wNeed.textContent, "+42,9 %");
    sim.setInput("iDisc", 50);
    assert.equal(sim.elements.wNeed.textContent, "Unmöglich (≤ EK)");
  }

  // 13. English International Suite: 45.000 €, 15%, 140 Bons/wk, +0.20 UPT -> -€6,750 / mo, +€61,880 / yr (52 wks)
  {
    const { elements } = runInlineCalcScript(read("en/index.html"), {
      eRev: 45000, eDisc: 15, eBons: 140, eUpt: 0.20, eSeats: 10, ePer: 145, eFix: 350, eBuild: 2900
    });
    assert.equal(elements.oLoss.textContent, "−€6,750 / mo");
    assert.equal(elements.oGain.textContent, "+€61,880 / yr");
    assert.equal(elements.oBurn.textContent, "€64,800");
    assert.equal(elements.oSave.textContent, "€61,900 · Break-Even 1.6 mo");
  }

  // 14. SaaS-Ablösung TCO Rechner: 8 Seats * 145 + 350 = 1.510 €/mo * 36 = 54.360 €, Save = 51.460 €, Break-Even = 1,9 Monaten
  {
    const { elements } = runInlineCalcScript(read("saas-abloesung-entwickler.html"), {
      seats: 8, perSeat: 145, fixedSaas: 350, buildBudget: 2900
    });
    assert.equal(elements.outSaas36.textContent, "54.360 €");
    assert.equal(elements.outSave36.textContent, "51.460 €");
    assert.equal(elements.outBreakEven.textContent, "Amortisation (Break-Even) nach 1,9 Monaten");
  }
});
