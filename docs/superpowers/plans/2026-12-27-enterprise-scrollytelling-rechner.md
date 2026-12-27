# JPA 360° Enterprise-Scrollytelling-Rechner (`rechner-v2`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the standalone, CSP-compliant 60-FPS scrollytelling **360° Store Quick-Check** (`rechner-v2/`) with real JPA flagship photography, 90° top-down receipt choreography, deterministic retail BWA math, and the visually upgraded 5-outfit WebGL 3D JPA-Bot, deployed locally into `jpa360-retail-tools-fix/rechner-v2/` and mirrored 1:1 to `JPA-360-Retail-Advisory2/public/rechner-v2/`.

**Architecture:** Zero-inline-script static multi-file bundle inside `rechner-v2/` (`index.html`, `styles.css`, `calc-core.js`, `app.js`, `astro-bot.js`, `vendor/`, `assets/`) so strict `script-src 'self'` CSP headers work on both GitHub Pages (`rechner.jp-aring-advisory.de`) and Vercel (`JPA-360-Retail-Advisory2`) with zero modifications outside `rechner-v2/`. `calc-core.js` provides a pure UMD calculation/insights/report core shared by Node unit tests and browser scripts; `app.js` binds inputs bidirectionally, drives the `GSAP` + `ScrollTrigger` + `Lenis` 6-section sticky stage, and broadcasts `jpa:metrics` events consumed by `astro-bot.js`.

**Tech Stack:** Semantic HTML5, modern CSS (`clamp()`, CSS Grid, CSS 3D transforms, `backdrop-filter: blur(18px)`, `tabular-nums`), Vanilla JS, vendored `GSAP 3.12.5` + `ScrollTrigger 3.12.5` + `Lenis 1.1.18` + `Three.js 0.160.0`, tested via Node `v26` built-in test runner (`/opt/homebrew/bin/node --test`).

**Spec:** `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/docs/superpowers/specs/2026-12-27-enterprise-scrollytelling-rechner-design.md`

## Global Constraints

- Primary directory: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/`; 1:1 mirror directory: `/Users/jeenopauloaring/.gemini/antigravity/scratch/JPA-360-Retail-Advisory2/public/rechner-v2/`. Do not modify existing live pages or `vercel.json`, and do not `git push` without explicit user instruction.
- `<meta name="robots" content="noindex, nofollow">` MUST be present in `index.html`.
- Zero inline `<script>` tags and zero external script CDNs at runtime: all JS loads from `'self'` (`./vendor/*.js`, `./calc-core.js`, `./app.js`, `./astro-bot.js`).
- Anti-AI-Slop: `0` emoji codepoints and `0` em-dashes (`—`, `U+2014`) anywhere in `index.html`, `styles.css`, `calc-core.js`, `app.js`, or `astro-bot.js` (use crisp inline SVGs and `:` / `-` / `|`).
- Palette: `#090B10` (bg dark), `#111318` / `#181B22` (cards), `#F4F4F5` with `#090B10` ink (Section 2 & Section 4 left control column), `#F59E0B` / `#FACC15` (gold/amber accents), `#22C55E` (gain/healthy), `#EF4444` (erosion/critical).
- Typography & Mobile (`390px` width): `font-variant-numeric: tabular-nums` on every numeric value/input; `letter-spacing: -0.03em` on headlines; `0px` horizontal overflow (`scrollWidth <= innerWidth`); all numeric inputs `font-size >= 16px` and `min-height >= 44px`; all buttons `min-height >= 44px`.

## Review Focus

1. **Empty, zero, negative, or `NaN` numeric input while typing in `<input type="number">`:** `computeMetrics` must clamp safely (`monthlyRevenue >= 1`, `currentUpt >= 0.1`, `avgPiecePrice >= 1`, percentages `[0, 100]`) so no `NaN`, `Infinity`, or `-0 €` ever renders on the receipt or in Bot bubbles, and typing into an active input must not overwrite the user's cursor mid-keystroke.
2. **Discount exceeding gross margin (`discountPct > grossMarginPct`, e.g. `30 %` discount at `25 %` margin) or high fixed costs producing negative EBITDA:** `grossProfitAfterDiscount` and `ebitdaCurrent` must render clean single-minus German currency (`-12.000 €`, never `+-12.000 €` or `--12.000 €`) and flip semantic color classes to red (`c-red` / `r-neg`).
3. **CSP & path portability between `/rechner-v2/` and `/rechner-v2/index.html` on both GitHub Pages and Vercel:** All asset and script paths must be relative (`./assets/...`, `./vendor/...`, `./app.js`), zero inline `<script>` or `on*=` attributes may exist, and cross-page links to `saas-abloesung-entwickler.html` must use absolute `https://rechner.jp-aring-advisory.de/saas-abloesung-entwickler.html#rechner` so they never 404 when mirrored to `JPA-360-Retail-Advisory2`.
4. **3D JPA-Bot (`astro-bot.js`) blocking sliders or interrupting Hero scrollytelling on `390px` mobile:** `#astro3dCanvas` must keep `pointer-events: none`, mobile hitbox must park cleanly in the bottom-right corner (`width <= 76px`) with bubble dismissible and bounded within `calc(100vw - 20px)`, and Spider-Man web-rappel must NOT auto-fire during initial Hero load.
5. **Hidden emojis or `U+2014` em-dashes surviving from legacy `astro-bot.js` strings (`\u2014`, `\u{1F44B}`, HTML entities `&#128075;`, `&#8212;`):** Automated regex scans must check both literal characters and escaped/entity sequences in source and rendered strings.

---

### Task 1: Vendor Runtime Libraries, Stage Assets & Build Deterministic Calculation Core (`calc-core.js`)

**Files:**
- Create: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/assets/` (`hero-flagship.webp`, `fitting-room.webp`, `marble-counter.webp`, `nero-marquina.webp`, `og-astro-bot.jpg`)
- Create: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/vendor/` (`gsap.min.js`, `ScrollTrigger.min.js`, `lenis.min.js`, `three.min.js`)
- Create: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/calc-core.js`
- Test: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/rechner-v2-calc.test.mjs`

**Interfaces:**
- Produces `window.JPACalcCore` (and CommonJS `module.exports`) with:
  - `DEFAULT_STATE`: frozen `{ monthlyRevenue: 60000, grossMarginPct: 52, discountPct: 12, fixedCosts: 24000, rentCosts: 7200, currentUpt: 1.45, targetUptUplift: 0.30, avgPiecePrice: 45, singleItemReceiptPct: 58 }`
  - `STORE_PRESETS`: `{ standard, boutique, modehaus, filialist }` where `standard` equals `DEFAULT_STATE`
  - `computeMetrics(state) -> Metrics` returning all 9 spec formulas + `receiptsPerMonth`, `uptFlow88Comparison` (`uptRevenueUplift * 0.88`), `revenueNeededFor12PctRent`, `dailyDiscountLoss` (`discountLoss / 26` retail opening days, documented clearly)
  - `fmtEur(value, showPlus = false) -> string`, `fmtPct1(value) -> string`, `fmtNum2(value) -> string`
  - `buildInsights(metrics) -> Array<{ level: "red"|"amber"|"green", badge: string, title: string, body: string }>` (exact 3 insights)
  - `buildMarkdownReport(metrics, insights) -> string`
  - `buildWhatsAppUrl(metrics) -> string` (`https://wa.me/491708957669?text=...` with deterministic numbers, 0 emojis, 0 `—`)

- [ ] **Step 1: Copy flagship `.webp`/`.jpg` assets and download vendored JS libraries (`gsap 3.12.5`, `ScrollTrigger 3.12.5`, `lenis 1.1.18`, `three 0.160.0`)**

Run copy from `/Users/jeenopauloaring/.gemini/antigravity/scratch/JPA-360-Retail-Advisory2/public/rechner-v2/assets/*` into `jpa360-retail-tools-fix/rechner-v2/assets/` and `curl -fsSL` the 4 minified libraries into `jpa360-retail-tools-fix/rechner-v2/vendor/`. Verify all 9 files are non-empty (`stat -f "%N %z"`).

- [ ] **Step 2: Write the failing unit tests in `tests/rechner-v2-calc.test.mjs`**

```javascript
import test from "node:test";
import assert from "node:assert/strict";
import core from "../rechner-v2/calc-core.js";

test("DEFAULT_STATE produces exact deterministic retail BWA metrics", () => {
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
});

test("Review Focus #1 & #2: NaN/zero/negative inputs clamp safely and negative EBITDA formats cleanly", () => {
  const m = core.computeMetrics({
    monthlyRevenue: 0, grossMarginPct: 25, discountPct: 35,
    fixedCosts: 20000, rentCosts: 5000, currentUpt: 0,
    targetUptUplift: -1, avgPiecePrice: NaN, singleItemReceiptPct: 120
  });
  assert.ok(Number.isFinite(m.uptRevenueUplift));
  assert.ok(m.ebitdaCurrent < 0);
  const formatted = core.fmtEur(m.ebitdaCurrent, true);
  assert.ok(formatted.startsWith("-"), `expected single leading minus, got ${formatted}`);
  assert.ok(!formatted.includes("+-") && !formatted.includes("--"));
});

test("Ampel insights trigger at discountPct >= 10, rentRatioPct > 12, singleItemReceiptPct >= 50 and contain zero emojis or em-dashes", () => {
  const m = core.computeMetrics({ ...core.DEFAULT_STATE, rentCosts: 8400 }); // 14.0 % rent
  const insights = core.buildInsights(m);
  assert.equal(insights.length, 3);
  assert.equal(insights[0].level, "red");
  assert.equal(insights[1].level, "red");
  assert.equal(insights[2].level, "amber");
  const md = core.buildMarkdownReport(m, insights);
  const wa = core.buildWhatsAppUrl(m);
  for (const str of [md, decodeURIComponent(wa), JSON.stringify(insights)]) {
    assert.ok(!str.includes("\u2014"), "must not contain em-dash");
    assert.ok(!/\p{Extended_Pictographic}/u.test(str), "must not contain emojis");
  }
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `/opt/homebrew/bin/node --test /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/rechner-v2-calc.test.mjs`
Expected: FAIL (`ERR_MODULE_NOT_FOUND` for `../rechner-v2/calc-core.js`).

- [ ] **Step 4: Implement `rechner-v2/calc-core.js`**

Implement UMD module `(function (root, factory) { ... })` exporting `DEFAULT_STATE`, `STORE_PRESETS`, `computeMetrics`, `fmtEur`, `fmtPct1`, `fmtNum2`, `buildInsights`, `buildMarkdownReport`, and `buildWhatsAppUrl` using exact German `Intl.NumberFormat("de-DE")` formatters and zero emojis / zero `—`.

- [ ] **Step 5: Run test to verify it passes**

Run: `/opt/homebrew/bin/node --test /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/rechner-v2-calc.test.mjs`
Expected: PASS (3/3 tests passing).

---

### Task 2: 6-Section Scrollytelling Stage, Flagship Photography, 90° Top-Down Split & Cockpit (`index.html`, `styles.css`, `app.js`)

**Files:**
- Create: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/styles.css`
- Create: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/index.html`
- Create: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/app.js`
- Test: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/rechner-v2-dom.test.mjs`

**Interfaces:**
- Consumes: `window.JPACalcCore`, `./vendor/gsap.min.js`, `./vendor/ScrollTrigger.min.js`, `./vendor/lenis.min.js`, `./assets/*.webp`
- Produces:
  - `window.JPA_STORE = { getState(), getMetrics(), setState(patch, sourceKey, activeElement), reset(), scrollToCockpit(), scrollToSection(selector) }`
  - Dispatches `window.dispatchEvent(new CustomEvent("jpa:metrics", { detail: { state, metrics, sourceKey, activeElement } }))` on init and every state change
  - Dispatches `window.dispatchEvent(new CustomEvent("jpa:section", { detail: { sectionId, index } }))` as `ScrollTrigger` enters Sections 1–6

- [ ] **Step 1: Write failing structural, CSP & Anti-AI-Slop verification tests in `tests/rechner-v2-dom.test.mjs`**

Assert against `index.html`, `styles.css`, and `app.js`:
1. `<meta name="robots" content="noindex, nofollow">` exists.
2. Zero inline `<script>` bodies (every `<script>` tag has a local `src="./..."` attribute) and zero `on*=` inline event attributes (Review Focus #3).
3. All 3 flagship photos (`./assets/hero-flagship.webp`, `./assets/fitting-room.webp`, `./assets/marble-counter.webp`) and `./assets/nero-marquina.webp` are referenced and exist on disk.
4. All 6 sections (`#hero`, `#secStudio`, `#secLevers`, `#secTopdown`, `#secSignature`, `#cockpit`), the sticky 3D scanner (`#receiptRig`, `#scannerFrame`, `#uptDockModule`, `#receiptWindow`), the `Direkt zum Rechner` button (`#jumpToCockpitBtn`), all 9 `[data-state]` inputs in `#cockpit` plus live sliders in `#secStudio` and `#secTopdown`, `#resetBtn`, and `#copyReportBtn` exist.
5. `styles.css` defines `tabular-nums`, `.num-input` with `font-size: 16px` and `min-height: 44px`, and `#090B10` / `#F4F4F5` / `#F59E0B` / `#22C55E` / `#EF4444` tokens.
6. Zero emojis (`/\p{Extended_Pictographic}/u`), zero `\u2014` / `—` / `&mdash;` / `&#8212;` across `index.html`, `styles.css`, and `app.js` (Review Focus #5).

- [ ] **Step 2: Run test to verify it fails**

Run: `/opt/homebrew/bin/node --test /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/rechner-v2-dom.test.mjs`
Expected: FAIL (`ENOENT` for `index.html` / `styles.css` / `app.js`).

- [ ] **Step 3: Implement `rechner-v2/styles.css`, `rechner-v2/index.html`, and `rechner-v2/app.js`**

- **`index.html` & `styles.css`:**
  - Glassmorphism fixed navbar (`#jumpToCockpitBtn` + live EBITDA & Mietquote pill + Store-Zone progress indicator `01 FLÄCHE` -> `02 KABINE` -> `03 HEBEL` -> `04 BWA-BON` -> `06 COCKPIT`).
  - Sticky `100svh` central stage (`z-index: 20`) containing:
    - Top-down architectural track overlay (`#topdownTrack`, `z-index: 15`, fades in during Section 4 rotation).
    - Crane-style brass vertical guide & **`#uptDockModule`** (`+0,30 TEILE / BON` gold badge module that descends and docks smoothly into the top slot of `#scannerFrame` during Section 2 `scrub: 1`).
    - 3D Store-Scanner chassis (`#scannerFrame`) with side depth edges (so 3D rotation from `rotateY: -24deg, rotateX: 16deg` in Section 1 to flat `0deg, 0deg, 0deg` 90° Top-Down in Section 4 looks genuinely three-dimensional!), active golden laser `#scanBeam`, and `#receiptWindow` (`max-height: 210px -> 545px`).
  - **Section 1 (`#hero`):** `hero-flagship.webp` backdrop with scroll parallax + vignette, giant `JEDER STEIN WIRD UMGEDREHT.` (`z-index: 5`) *behind* the 3D scanner, live daily/monthly discount-loss tag.
  - **Section 2 (`#secStudio`):** Crisp Studio-Hell `#F4F4F5` contrast cut, `KABINE LÄDT MARGE.` mega-typo (`z-index: 5`), interactive live sliders (`discountPct` & `singleItemReceiptPct`), and framed `fitting-room.webp` vs `marble-counter.webp` interactive before/after curtain comparison (`#curtainCompare`).
  - **Section 3 (`#secLevers`):** Deep Dark `#090B10` with giant `DIE VIER HEBEL.` behind the central scanner + 4 parallax KPI tiles.
  - **Section 4 (`#secTopdown`):** Video-inspired **Split-Screen Top-Down Track** — left Studio-Hell `#F4F4F5` control card (`monthlyRevenue` & `grossMarginPct` live sliders), center vertical unrolling BWA receipt (`scrub: 1`), right dark Nero-Marquina (`marble-counter.webp` / `nero-marquina.webp`) live BWA breakdown card.
  - **Section 5 (`#secSignature`):** Atmospheric `marble-counter.webp` counter vignette + giant gold-dimmed `MARGE SCHLÄGT RABATT.` behind the fully unrolled receipt.
  - **Section 6 (`#cockpit`):** 4 1-click scenario preset pills (`Standard 60k`, `Boutique 45k`, `Modehaus 140k`, `Filialist 220k`), all 9 synchronized number+range inputs, 4 live scenario cards (including clearly labeled `Bis zu 88 % Durchfluss`-Vergleichswert), 4 animated bars, 3 Ampel insights, Reset, Markdown copy, and WhatsApp share CTA.
- **`app.js`:** Implements `window.JPA_STORE`, input sync skipping `document.activeElement` mid-keystroke (Review Focus #1), interactive curtain drag/keyboard slider, Lenis smooth scroll + GSAP ScrollTrigger timelines with `gsap.matchMedia()` for desktop (`>= 960px`) vs mobile (`< 960px`) so mobile cards never collide with the sticky receipt.

- [ ] **Step 4: Run tests to verify `calc` and `dom` suites pass**

Run: `/opt/homebrew/bin/node --test /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/rechner-v2-calc.test.mjs /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/rechner-v2-dom.test.mjs`
Expected: PASS.

---

### Task 3: Studio-Upgraded 5-Outfit 3D JPA-Bot (`astro-bot.js` v240), Mirror Sync & Live Browser Verification

**Files:**
- Create: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/astro-bot.js`
- Modify: `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/rechner-v2-dom.test.mjs` (extend Anti-AI-Slop, 5-outfit & `JPA_STORE` binding checks to `astro-bot.js`)
- Create/Sync: `/Users/jeenopauloaring/.gemini/antigravity/scratch/JPA-360-Retail-Advisory2/public/rechner-v2/` (1:1 mirror)

**Interfaces:**
- Consumes: `window.THREE` (from `./vendor/three.min.js`), `window.JPA_STORE`, `window.JPACalcCore`, `jpa:metrics` and `jpa:section` window events.
- Produces: `window.JPA_ASTRO_BOT = { setOutfit(index), nextOutfit(), triggerSpiderman(), triggerDog(), checkNumbers(), openBubble(), closeBubble() }`.

- [ ] **Step 1: Extend `tests/rechner-v2-dom.test.mjs` with failing tests for `astro-bot.js`**

Add assertions verifying:
1. `rechner-v2/astro-bot.js` exists, parses cleanly (`new Function` / syntax check via `node --check`), and is loaded via `<script defer src="./vendor/three.min.js">` + `<script defer src="./astro-bot.js">` in `index.html`.
2. `astro-bot.js` contains zero literal or `\u` / HTML-entity emojis and zero `\u2014` / `—` / `&#8212;` em-dashes (Review Focus #5).
3. `astro-bot.js` listens to `"jpa:metrics"` and `"jpa:section"`, defines all 5 upgraded outfits (`0..4`: Classic Porcelain/Gold, Streetwear Hoodie+Beanie+Glasses, Executive Tuxedo+TopHat, Spider-Man Pro with 3D Web-Shooters, Batman Pro with 3D Utility Belt + Gauntlet Fins + Billowing Cape) plus Golden Retriever (`"dog"`) and Dentist (`"dentist"`), does NOT auto-trigger `startSpidermanSequence` on initial page load timer (Review Focus #4), and routes SaaS links to `https://rechner.jp-aring-advisory.de/saas-abloesung-entwickler.html#rechner` (Review Focus #3).

- [ ] **Step 2: Run test to verify it fails**

Run: `/opt/homebrew/bin/node --test /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/rechner-v2-dom.test.mjs`
Expected: FAIL (`astro-bot.js` missing).

- [ ] **Step 3: Implement `rechner-v2/astro-bot.js` (v240 Studio Edition)**

Build the upgraded WebGL 3D JPA-Bot on top of `./vendor/three.min.js`:
- **3D Visual Upgrades:** `1024x512` high-DPI OLED visor canvas + physical curved Clearcoat glass lens overlay, 3-point + warm gold rim lighting, articulated shoulder joint rings, sculpted JPA-360° gold chest reactor core (glow color reacts to `metrics.ebitdaCurrent` & `metrics.discountPct`), hover floor halo, and dual-layer plasma thrusters (inner white core + outer cyan cone).
- **5 Upgraded Outfits:**
  - `0` Classic Porcelain & Brushed Champagne Gold;
  - `1` Urban Streetwear (`1024x1024` charcoal hoodie fabric texture with kangaroo pocket, seams & gold `360°` chest tag, 3D hood collar, gold-tipped drawstrings, ribbed knit beanie & brushed-gold glasses with translucent lenses);
  - `2` Boardroom Executive (`1024x1024` tailored tuxedo texture with satin lapels, pleated white shirt & gold studs, 3D bow-tie & silk top hat with gold band);
  - `3` Astro Spider-Man Pro (`1024x1024` honeycomb suit texture with shaded raised webbing, front black spider + back red spider emblem, **3D silver/red wrist Web-Shooters** on both wrists, expressive mechanical Spider-Man lenses, on-demand upside-down 3D web rappel);
  - `4` Astro Dark-Knight Batman Pro (`1024x1024` matte carbon-kevlar armor plates & gold-rimmed Bat emblem, **3D sculpted gold Utility Belt with capsule pouches & center buckle**, **3-fin forearm gauntlet blades**, sharp sculpted cowl ears, tactical white eyes & **multi-panel dynamically billowing scalloped Bat-Cape**);
  - Plus **3D Golden Retriever** with gold collar tag and eye highlights.
- **Dark-Glass Nero-Marquina Speech Bubble (`#111318` / `#F59E0B` border):** Crisp inline-SVG header controls (Outfit switcher showing current outfit badge `1/5`..`5/5`, Spider-Man rappel trigger, Golden Retriever trigger, Close) + live action chips (`Zahlen prüfen`, `Direkt zum Cockpit`, `Outfit wechseln`, `Golden Retriever`, `Zahlen per WhatsApp`, `SaaS-Abos sparen`) and live `jpa:metrics` reactions with zero emojis and zero `—`.

- [ ] **Step 4: Run `node --check` and full unit/DOM test suite, then mirror 1:1 to `JPA-360-Retail-Advisory2/public/rechner-v2/`**

Run:
`/opt/homebrew/bin/node --check /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/calc-core.js && /opt/homebrew/bin/node --check /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/app.js && /opt/homebrew/bin/node --check /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/astro-bot.js && /opt/homebrew/bin/node --test /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/tests/*.test.mjs`
Then sync `rsync -a --delete /Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/ /Users/jeenopauloaring/.gemini/antigravity/scratch/JPA-360-Retail-Advisory2/public/rechner-v2/` and verify `diff -qr` exits `0`.

- [ ] **Step 5: End-to-End Live Browser Verification (`390px` iPhone & `1440px` Desktop)**

Serve `rechner-v2/` locally via `python3 -m http.server`, open in real headless/DevTools browser at both `390x844` and `1440x900`, and verify:
- `0` console errors and `0` CSP violations;
- `document.documentElement.scrollWidth <= window.innerWidth` at `390px`;
- Every `input.num-input` computed `fontSize >= 16px` and `offsetHeight >= 44px`;
- Changing `discountPct` in Section 2 updates Section 4 BWA, central Kassenbon, Section 6 Cockpit, and triggers 3D Bot `JPA_ASTRO_BOT` state;
- Switching all 5 outfits (`0..4`), Spider-Man rappel, and Golden Retriever sequence executes cleanly without WebGL errors.
