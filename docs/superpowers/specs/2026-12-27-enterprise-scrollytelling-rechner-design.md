# Design-Spezifikation: JPA 360° Enterprise-Scrollytelling-Rechner (`rechner-v2`)

**Datum:** 2026-12-27  
**Primärer Zielpfad (Live-Domain `rechner.jp-aring-advisory.de`):** `/Users/jeenopauloaring/.gemini/antigravity/scratch/jpa360-retail-tools-fix/rechner-v2/`  
**Spiegel-Zielpfad (Hauptseiten-Repo):** `/Users/jeenopauloaring/.gemini/antigravity/scratch/JPA-360-Retail-Advisory2/public/rechner-v2/`

**Dateistruktur innerhalb von `rechner-v2/` (100 % CSP-konform über `'self'`, 0 Inline-Scripts):**
- `index.html` — Semantisches HTML5 & Design-System CSS (`meta name="robots" content="noindex, nofollow"`)
- `app.js` — Deterministische Berechnungs-Engine (`storeState`), bidirektionales DOM-Binding, Markdown-Export & `GSAP` + `ScrollTrigger` + `Lenis` Choreografie
- `astro-bot.js` — Optisch stark aufgewerteter WebGL **3D JPA-Bot (v240 Studio Edition)** mit allen 5 verbesserten Outfits, Golden Retriever, WhatsApp-/SaaS-Anbindung & Live-Kopplung an `storeState`
- `vendor/` — Lokal gebündelte Laufzeitbibliotheken (`gsap.min.js`, `ScrollTrigger.min.js`, `lenis.min.js`, `three.min.js`), damit strenge `script-src 'self'` CSP-Header auf GitHub Pages und Vercel ohne Änderung an `vercel.json` sofort funktionieren
- `assets/` — `hero-flagship.webp`, `fitting-room.webp`, `marble-counter.webp`, `nero-marquina.webp`, `og-astro-bot.jpg`

---

## 1. Zielsetzung & Warum
Stationäre Einzelhändler und Modehaus-Inhaber sollen unter `rechner.jp-aring-advisory.de/rechner-v2/` beim Scrollen unmittelbar sehen *und* mit ihren eigenen Zahlen erleben, wie Flächen-Rabatte ihren Rohertrag (DB I / EBITDA) auffressen und warum aktive Kabinen-Arbeit (`+0,30 Teile/Bon`) bei bezahlten Fixkosten der stärkste Ergebnis-Hebel im Laden ist.

Die Scroll-Dramaturgie überträgt die Mechanik des Referenzvideos (harter Hell/Dunkel-Kontrastwechsel, riesige Typografie *hinter* dem zentralen Objekt, logische Beladung und nahtloser **90°-Kameraschwenk von der Seitenansicht in die Top-Down-Draufsicht** mit Split-Layout) direkt in die echte JPA-360°-Boutique.

---

## 2. Ziele, Nicht-Ziele & Anti-Ziele

### Ziele
- Flüssiges 60-FPS-Scrollytelling auf Desktop und iPhone Safari (`390px` Breite) mit `GSAP` + `ScrollTrigger` + `Lenis`.
- Eine einzige deterministische Datenquelle (`storeState` + `computeMetrics`) mit sofortiger bidirektionaler Synchronisation über alle Regler in Sektion 2, Sektion 4, Sektion 6, den zentralen Kassenbon, die Navbar-Live-Pille und den 3D JPA-Bot.
- Durchgehende Inszenierung der drei echten Boutique-Fotografien (`hero-flagship.webp` -> `fitting-room.webp` -> `marble-counter.webp`).
- Deutlich aufgewerteter **3D JPA-Bot** mit allen 5 verbesserten Outfits, Golden Retriever, WhatsApp-Übergabe der eingestellten Kennzahlen (`wa.me/491708957669`) und Link zur SaaS-Ablösung (`https://rechner.jp-aring-advisory.de/saas-abloesung-entwickler.html#rechner`).
- Fixierter `Direkt zum Rechner`-Button oben rechts in der Glassmorphism-Navbar (`lenis.scrollTo("#cockpit")`).

### Nicht-Ziele
- Keine Änderung an bestehenden Live-Dateien außerhalb von `rechner-v2/` (weder bestehende Rechner-Seiten noch `vercel.json` werden verändert).
- Kein Backend, keine Datenbank, keine Cookies.

### Anti-Ziele
- **Anti-AI-Slop:** Keine Emojis im gesamten HTML oder JS (alle Icons in Seite und Bot-UI sind scharfe Inline-SVGs), keine langen Gedankenstriche (`—`, `U+2014`), keine Marketing-Floskeln, keine generischen Stock-Illustrationen.
- **Zero-Mock / Zero-Hallucination:** Keine erfundenen Zahlen; alle Werte in UI, Kassenbon, Insights, Bot-Sprechblasen und WhatsApp-Text stammen ausschließlich aus den 9 deterministischen Formeln.
- **Kein Zahlen-Springen & kein Mobile-Overflow:** `font-variant-numeric: tabular-nums` auf allen Zahlen/Inputs; `overflow-x: clip`; alle Inputs `>= 16px` Schriftgröße und `>= 44px` Touch-Höhe auf `390px` Breite.

---

## 3. Betrachtete Ansätze & Entscheidung

1. **Gewählter Ansatz: Store-Durchlauf + 3D-Scanner/Kassenbon auf der Hauptbühne + freier, optisch aufgewerteter 3D JPA-Bot als Live-Begleiter**
   - Die `position: sticky`-Bühne (`100svh`) führt durch die drei echten Store-Zonen und transformiert das vektor-scharfe Scanner-/Kassenbon-Objekt von der Seiten-/3D-Ansicht in die echte 90°-Top-Down-Draufsicht, während der 3D JPA-Bot auf seinem WebGL-Overlay frei anklickbar mitfliegt und live auf `storeState` reagiert.
2. **Verworfener Ansatz: 3D JPA-Bot allein als zentrales Bühnen-Objekt**
   - Erschwert freie Klick-Interaktionen während des Scrollens und bietet keine gestochen scharfe BWA-Beleg-Abrollung zwischen den Top-Down-Spalten.

---

## 4. Design-System & Z-Index-Schichtung

- **Farben:**
  - Deep Dark / Nero Marquina: `#090B10` (Hintergrund), `#111318` / `#181B22` (Karten)
  - Studio-Hell: `#F4F4F5` mit Schrift `#090B10`
  - Signatur-Akzent (Gold/Amber): `#F59E0B` und `#FACC15`
  - Semantik: `#22C55E` (Marge/Uplift), `#EF4444` (Rabatt-Erosion/Verlust)
- **Typografie:** System-UI / Inter / SF Pro Display, Headlines `letter-spacing: -0.03em`, Mega-Typo `-0.04em`, durchgehend `tabular-nums`.
- **Z-Index-Ebenen:**
  - `z-index: 1` — Sektions-Hintergründe & Boutique-Fotografien (`hero-flagship.webp`, `fitting-room.webp`, `marble-counter.webp`)
  - `z-index: 5` — Riesige Hintergrund-Typo (`.bg-mega-typo`) **hinter** dem zentralen Bühnenobjekt
  - `z-index: 15` — Top-Down Store-Track & Split-Achse
  - `z-index: 20` — Gepinnte Sticky-Bühne (`100svh`, `pointer-events: none`) mit 3D-Store-Scanner, andockendem `+0,30 UPT`-Modul & abrollbarem Kassenbon
  - `z-index: 30` — Interaktive Vordergrund-Cards, Live-Slider, KPI-Kacheln & BWA-Spalten
  - `z-index: 40` — Sektion 6 (`#cockpit`)
  - `z-index: 100` — Fixierte Glassmorphism-Navbar (`backdrop-filter: blur(18px)`)
  - `z-index: 120` — 3D JPA-Bot (`#jpa-astro-root`)

---

## 5. Sektions- & Scroll-Choreografie (`scrub: 1`)

1. **Sektion 1 — Hero: Verkaufsfläche (`./assets/hero-flagship.webp`, Deep Dark `#090B10`)**
   - *Hintergrund:* Brutalist-Luxury-Boutique mit Messing-Stangen (`hero-flagship.webp`), sanfter Scroll-Zoom und dunkle Tiefen-Vignette.
   - *Hintergrund-Typo (`z-index: 5`):* `JEDER STEIN WIRD UMGEDREHT.`
   - *Zentrales Bühnen-Objekt (`z-index: 20`):* Der **360° Store-Scanner & Kassenbon** schwebt in plastischer Seiten-/3D-Perspektive (`rotateX: 16deg, rotateY: -24deg, rotateZ: -3deg`) mit goldener Laser-Scanlinie vor der Mega-Typo und zoomt beim Anscrollen leicht ein.
   - *Vordergrund:* Klare Retail-Headline + Live-BWA-Tag (täglicher & monatlicher Rabatt-Abfluss aus `storeState`).

2. **Sektion 2 — Fläche & Kabinen-Beladung (Harter Kontrastwechsel auf Studio-Hell `#F4F4F5` + `./assets/fitting-room.webp`)**
   - *Kontrastwechsel:* Harter Schnitt auf `#F4F4F5` mit Schrift `#090B10` (wie die helle Kran-Beladungs-Szene im Referenzvideo).
   - *Hintergrund-Typo (`z-index: 5`):* `KABINE LÄDT MARGE.`
   - *Kabinen-Beladung (`scrub: 1`):* Vor dem gerahmten Kabinen-Motiv (`fitting-room.webp` mit goldener Spiegellicht-Kante) senkt sich beim Scrollen ein goldenes **`+0,30 TEILE / BON` Kabinen-Modul** an einer Messing-Führung herab und dockt formschlüssig in den seitlich mitgleitenden 3D-Scanner ein.
   - *Live-Slider direkt in Sektion 2:* `discountPct` (Rabattquote) und `singleItemReceiptPct` (1-Teil-Bon-Quote) + interaktiver Vorher/Nachher-Vergleich (`marble-counter.webp` Rabatt-Erosion vs. `fitting-room.webp` Vollpreis-Kabine).

3. **Sektion 3 — Dark-Grid: Die 4 Kennzahlen-Hebel (Deep Dark `#090B10`, analog zu `"OUR SERVICES"` im Video)**
   - *Hintergrund-Typo (`z-index: 5`, groß hinter dem zentralen Scanner):* `DIE VIER HEBEL.`
   - *Parallax-Grid (`z-index: 30`):* 4 scharfe KPI-Kacheln fahren gestaffelt ein (`1-Teil-Bon-Quote`, `UPT +0,30 Teile`, `Rabatt-Erosion`, `Mietquote` mit Warn-Badge ab `> 12 %`).

4. **Sektion 4 — 90°-Schwenk in die Top-Down-Draufsicht & Kassenbon-Abrollen (`./assets/marble-counter.webp` / `./assets/nero-marquina.webp`)**
   - *Kameraschwenk (`scrub: 1`):* Der 3D-Scanner dreht sich nahtlos um **90° in die exakte Top-Down-Draufsicht** (`rotateX: 0, rotateY: 0, rotateZ: 0`) auf die vertikale Mittelachse.
   - *Split-Layout (wie der zweigeteilte Top-Down-Track im Video):* Links helle Steuerungs-Spalte (`#F4F4F5`-Akzentkarte mit Live-Slidern für `monthlyRevenue` & `grossMarginPct`), rechts dunkle Nero-Marquina-Ergebnisspalte (`#111318` über `marble-counter.webp`/`nero-marquina.webp` mit Live-BWA-Werten).
   - *Synchrones Abrollen (`scrub: 1`):* In der Mitte rollt sich der Kassenbon exakt mit dem Scroll-Fortschritt (`maxHeight: 215px -> 545px`) nach unten auf und legt alle BWA-Zeilen bis zum Barcode offen.

5. **Sektion 5 — Signature-Frame (`./assets/marble-counter.webp` Ambient)**
   - *Hintergrund-Typo (`z-index: 5`, gold-gedimmt hinter dem voll ausgerollten Bon):* `MARGE SCHLÄGT RABATT.`
   - *Übergang:* Sanfte dunkle Blende in Sektion 6, während die Sticky-Bühne weich nach oben ausblendet.

6. **Sektion 6 — Interaktives Cockpit & Auswertung (`#cockpit`)**
   - 1-Klick-Szenario-Presets (`Standard 60k`, `Boutique 45k`, `Modehaus 140k`, `Filialist 220k`).
   - Alle 9 Eingaben (Zahlenfeld + Slider, bidirektional synchronisiert), Live-Szenarien-Karten inkl. sauber gekennzeichnetem `Bis zu 88 % Durchfluss`-Vergleichswert, 4 Vergleichsbalken, 3 Ampel-Insights, `Standardwerte laden` und `Report kopieren (Markdown)`.

---

## 6. Optisches & Funktionales Upgrade des 3D JPA-Bots (`astro-bot.js` v240)

### 3D-Optik & Studio-Rendering
- **Hochauflösendes `1024x512` OLED-Glasvisier** mit separater physikalischer Clearcoat-Glaslinse (`MeshPhysicalMaterial`, Spiegelglanz-Highlight, feines HUD-Scanline-Raster, lebendige Pupillen-Lichtreflexe und reaktiver Status-Glow passend zur EBITDA-Ampel).
- **Verfeinerte Roboter-Anatomie & Studio-Licht:** 3-Punkt-Beleuchtung mit warmem Messing-Rim-Light, artikulierte Schulter-Ringe, detaillierter Brust-Reaktor mit goldenem JPA-Ring, schwebender Boden-Lichtkranz und zweistufige Plasma-Düsen (weißer Kern + Cyan-Mantel).
- **Edle Dark-Glass-Sprechblase** passend zum Nero-Marquina-Design (`#111318` / Gold-Rand `#F59E0B`) mit Schnellwahl-Leiste im Header (Outfit-Wechsel mit Live-Outfit-Label, Spider-Man-Abseilen, Golden Retriever rufen, Zahlen-Check, Schließen — alle Icons als scharfe Inline-SVGs).

### Alle 5 Outfits optisch weiterentwickelt
1. **Outfit 0 — JPA 360° Signature Porcelain & Brushed Gold:** Mehrschichtiger Perlmutt-Keramik-Lack (`clearcoat: 1.0`), gebürstete Champagner-Gold-Gelenke, leuchtender Cyan-Brustkern & Antenne.
2. **Outfit 1 — Urban Store-Floor Streetwear (Hoodie, Strick-Beanie & Gold-Brille):** Hochauflösende `1024x1024` Stoff-Textur mit Kängurutasche, Nähten und dezentem goldenem `360°`-Brust-Print, plastische 3D-Kapuzenwulst, Kordeln mit goldenen Metall-Enden (Aglets), fein gerippte Strickmütze und filigrane Goldrand-Brille mit getönten Gläsern.
3. **Outfit 2 — Boardroom Executive Tuxedo:** Maßgeschneiderte Smoking-Textur (`1024x1024`) mit seidenglänzendem Revers, Plissee-Hemdbrust und goldenen Manschetten-/Hemdknöpfen, plastische 3D-Fliege und Seidenzylinder mit goldenem Hutband.
4. **Outfit 3 — Astro Spider-Man Pro:** `1024x1024` Anzug-Textur mit feiner Waben-Gewebestruktur, plastisch schattiertem dunklem Spinnennetz, scharfem 8-beinigem schwarzen Brust-Emblem + rotem Rücken-Spider, **3D-modellierten silber-roten Web-Shootern an beiden Handgelenken**, mechanisch fokussierenden weißen Linsen mit dickem schwarzen Rahmen und dynamischer Kopfüber-Abseil-Animation am 3D-Spinnenfaden (startet per Klick auf Outfit/Spider-Button oder im Cockpit-Idle, damit der erste Hero-Scroll ungestört bleibt).
5. **Outfit 4 — Astro Dark-Knight Batman Pro:** Matte Carbon-Kevlar-Panzerung (`1024x1024` mit segmentierten Brust-/Bauchplatten & gold-umrandetem Bat-Symbol), **echter 3D-modellierter goldener Utility-Belt mit Gürteltaschen & Schließe**, **3-zackige Unterarm-Gauntlet-Finnen an beiden Armen**, schärfer modellierte Cowl-Ohren mit Stirnkante, leuchtende taktische Augen und ein **mehrteiliges, im Flug dynamisch wehendes Bat-Cape**.
- **3D Golden Retriever:** Mit goldenem Halsband-Anhänger, glänzenden Augen mit Lichtpunkt, weicherem Fell-Shading und flüssiger Reit-/Streichel-Animation.

### Intelligente Live-Kopplung an `storeState` & Links
- Hört in Echtzeit auf `jpa:metrics`: kommentiert Regler-Bewegungen (`discountPct`, `rentCosts`, `monthlyRevenue`, `targetUptUplift`, `singleItemReceiptPct`) mit den exakten Euro- und Prozentwerten aus `computeMetrics(storeState)` am aufgeklappten 3D-Laptop (inkl. Zahnarzt-Warnsequenz bei starker Rabatt-Erosion `>= 15 %` oder Mietquote `> 12 %`).
- Enthält dynamische WhatsApp-Übergabe (`https://wa.me/491708957669?text=...` mit den aktuell eingestellten Store-Werten), Sprung-Buttons zu den Scroll-Sektionen/Cockpit sowie den Link zur SaaS-Ablösung (`https://rechner.jp-aring-advisory.de/saas-abloesung-entwickler.html#rechner`).

---

## 7. Deterministische Berechnungs-Logik (9 Pflicht-Parameter & Formeln)

Identisch zur Spezifikation:
- Defaults: `monthlyRevenue = 60000`, `grossMarginPct = 52`, `discountPct = 12`, `fixedCosts = 24000`, `rentCosts = 7200`, `currentUpt = 1.45`, `targetUptUplift = 0.30`, `avgPiecePrice = 45`, `singleItemReceiptPct = 58`.
- Alle 9 Formeln (`grossProfitBeforeDiscount`, `discountLoss`, `grossProfitAfterDiscount`, `ebitdaCurrent`, `ebitdaWithoutDiscount`, `rentRatioPct`, `onePercentDiscountValue`, `uptRevenueUplift`, `uptEbitdaContribution` + gekennzeichneter `88 %`-Durchfluss-Vergleich) sowie die 3 Ampel-Insights (`discountPct >= 10`, `rentRatioPct > 12`, `singleItemReceiptPct >= 50`) und der Markdown-Report-Export arbeiten zu 100 % deterministisch lokal im Browser.
