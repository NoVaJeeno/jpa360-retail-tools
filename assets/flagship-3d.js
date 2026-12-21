/**
 * JPA 360° Photorealistic Walk-In Flagship Store Experience (Desktop + Mobile, 60 FPS, 0 Blackscreen).
 * Kombiniert echte fotorealistische Architektur-Aufnahmen mit 3D-Parallax-Tiefenwirkung,
 * sanftem Zoom-Durchgang (Außen -> Fläche -> Rabatt -> Kabine -> Kasse), klickbaren Hotspots,
 * Touch-Wisch-Steuerung auf dem Smartphone und geführter Walkthrough-Tour.
 */
(function () {
  if (window.__JPA360_PHOTO_WALK_INIT__) return;
  window.__JPA360_PHOTO_WALK_INIT__ = true;

  const mount = document.getElementById("jpa360-flagship-3d");
  const oldCanvas = document.getElementById("jpa360-flagship-canvas");
  if (!mount) return;

  const focusEl = document.getElementById("jpa360-flagship-focus");
  const rentEl = document.getElementById("jpa360-flagship-rent");
  const rendererEl = document.getElementById("jpa360-flagship-renderer");
  const fallbackEl = document.getElementById("jpa360-flagship-fallback");

  const ZONES = [
    {
      key: "exterior",
      label: "Außen-Fassade",
      short: "Außen",
      img: "./assets/flagship/exterior-storefront.jpg",
      callout: "Du stehst direkt vor dem JPA 360° Flagship-Store — klicke „Store betreten →“ und gehe durch die Glastüren hinein.",
      metric: "ERSTER EINDRUCK · SCHAUFENSTER",
      zoomFrom: 1.0,
      zoomTo: 1.14,
      hotspots: [
        { x: 50, y: 58, label: "Store betreten →", target: "floor" },
        { x: 24, y: 56, label: "Schaufenster-Check", target: "discount" },
      ],
    },
    {
      key: "floor",
      label: "Verkaufsfläche",
      short: "Fläche",
      img: "./assets/flagship/sales-floor.jpg",
      callout: "Willkommen im Store: Klare Laufwege, ruhige Präsentation & aktive Zureich-Routinen steigern den Umsatz je m².",
      metric: "FLÄCHENLEISTUNG · LAUFWEGE",
      zoomFrom: 1.04,
      zoomTo: 1.15,
      hotspots: [
        { x: 50, y: 46, label: "Weiter zur Kabine →", target: "cabin" },
        { x: 64, y: 62, label: "Zur Kasse / DB II", target: "pos" },
        { x: 26, y: 55, label: "Rabatt-Hebel prüfen", target: "discount" },
      ],
    },
    {
      key: "discount",
      label: "Rabatt-Tisch",
      short: "Rabatt",
      img: "./assets/flagship/hero-flagship.webp",
      callout: "Rabatt-Autopsie: −15 % Preis senkt deinen DB I bei 50 % Spanne sofort um −30 % — kein Sale ersetzt gute Beratung.",
      metric: "DB I SCHUTZ · NO DISCOUNT",
      zoomFrom: 1.02,
      zoomTo: 1.13,
      hotspots: [
        { x: 58, y: 54, label: "Besser: Kabinen-UPT →", target: "cabin" },
        { x: 25, y: 68, label: "← Zurück zur Fläche", target: "floor" },
      ],
    },
    {
      key: "cabin",
      label: "Kabinen-UPT",
      short: "Kabine",
      img: "./assets/flagship/fitting-room.webp",
      callout: "Die Goldgrube im Store: +0,30 Teile pro Bon durch aktive Zureichroutine in der Kabine — komplett ohne Rabattverlust.",
      metric: "UPT +0,30 · VOLLPREIS",
      zoomFrom: 1.02,
      zoomTo: 1.14,
      hotspots: [
        { x: 74, y: 58, label: "Weiter zur Kasse →", target: "pos" },
        { x: 22, y: 62, label: "← Zur Fläche", target: "floor" },
      ],
    },
    {
      key: "pos",
      label: "Kasse / DB II",
      short: "Kasse",
      img: "./assets/flagship/marble-counter.webp",
      callout: "Checkout & DB II: Cross-Selling am Tresen, saubere Kassenprozesse und deine Mietquote live im Blick.",
      metric: "CHECKOUT · MIETQUOTE & DB II",
      zoomFrom: 1.02,
      zoomTo: 1.14,
      hotspots: [
        { x: 30, y: 62, label: "← Nochmal von außen starten", target: "exterior" },
        { x: 68, y: 48, label: "Zur Übersicht", target: "overview" },
      ],
    },
    {
      key: "overview",
      label: "Gesamt-Store",
      short: "Gesamt",
      img: "./assets/flagship/sales-floor.jpg",
      callout: "Gesamtblick: Alle 5 Bereiche spielen zusammen. Wähle eine Station oder starte die geführte Tour.",
      metric: "360° STORE-PERSPEKTIVE",
      zoomFrom: 1.0,
      zoomTo: 1.08,
      hotspots: [
        { x: 50, y: 45, label: "Kabine", target: "cabin" },
        { x: 64, y: 62, label: "Kasse", target: "pos" },
        { x: 25, y: 58, label: "Außen-Fassade", target: "exterior" },
      ],
    },
  ];

  // Preload all 5 photorealistic images for instant seamless transitions
  const preloaded = new Set();
  ZONES.forEach((z) => {
    if (preloaded.has(z.img)) return;
    preloaded.add(z.img);
    const im = new Image();
    im.src = z.img;
  });

  // Inject responsive CSS once
  if (!document.getElementById("jpa360-walk-css")) {
    const st = document.createElement("style");
    st.id = "jpa360-walk-css";
    st.textContent = `
      .jpaw-stage{position:relative;width:100%;height:500px;border-radius:16px;overflow:hidden;background:#090b10;border:1px solid rgba(212,177,106,.38);box-shadow:0 24px 60px rgba(0,0,0,.55);perspective:1100px;touch-action:pan-y;user-select:none}
      @media(max-width:768px){.jpaw-stage{height:380px;border-radius:14px}}
      .jpaw-layer{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;opacity:0;transform:scale(1.08) translate3d(0,0,0);transition:opacity .75s cubic-bezier(.22,1,.36,1),transform 1.1s cubic-bezier(.22,1,.36,1);will-change:transform,opacity;pointer-events:none}
      .jpaw-layer.is-active{opacity:1;transform:scale(var(--zw-scale,1.02)) translate3d(var(--px,0px),var(--py,0px),0)}
      .jpaw-vignette{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(9,11,16,.38) 0%,rgba(9,11,16,.06) 36%,rgba(9,11,16,.28) 72%,rgba(9,11,16,.88) 100%)}
      .jpaw-top-badge{position:absolute;top:14px;left:14px;z-index:4;padding:6px 12px;border-radius:999px;background:rgba(9,11,16,.76);backdrop-filter:blur(10px);border:1px solid rgba(212,177,106,.5);color:#f5d78e;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
      .jpaw-progress{position:absolute;top:14px;right:14px;z-index:4;padding:5px 10px;border-radius:999px;background:rgba(9,11,16,.72);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.18);color:#e5e7eb;font-size:11px;font-weight:700}
      .jpaw-hotspot{position:absolute;z-index:5;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:999px;background:rgba(10,12,18,.86);backdrop-filter:blur(10px);border:1px solid rgba(245,215,142,.75);color:#fff;font-size:12px;font-weight:700;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.55);transition:transform .2s ease,background .2s ease;white-space:nowrap}
      .jpaw-hotspot:hover{transform:translate(-50%,-50%) scale(1.06);background:#d4b16a;color:#090b10}
      .jpaw-hs-dot{width:8px;height:8px;border-radius:50%;background:#f59e0b;box-shadow:0 0 0 0 rgba(245,158,11,.8);animation:jpawPulse 1.8s infinite}
      @keyframes jpawPulse{0%{box-shadow:0 0 0 0 rgba(245,158,11,.8)}70%{box-shadow:0 0 0 10px rgba(245,158,11,0)}100%{box-shadow:0 0 0 0 rgba(245,158,11,0)}}
      .jpaw-caption{position:absolute;left:16px;right:16px;bottom:14px;z-index:4;padding:12px 15px;border-radius:12px;background:rgba(9,11,16,.84);backdrop-filter:blur(12px);border:1px solid rgba(212,177,106,.32);color:#f7f5f0;font-size:13.5px;line-height:1.45;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
      @media(max-width:768px){.jpaw-hotspot{padding:6px 10px;font-size:11px}.jpaw-caption{font-size:12px;padding:10px 12px}}
      .jpaw-controls{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center}
      @media(max-width:768px){.jpaw-controls{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:6px}.jpaw-controls button{flex:0 0 auto;white-space:nowrap}}
      @media(prefers-reduced-motion:reduce){.jpaw-hs-dot{animation:none!important}.jpaw-layer{transition:opacity .3s ease!important}}
    `;
    document.head.appendChild(st);
  }

  // Replace raw black canvas cleanly with photorealistic stage
  const stage = document.createElement("div");
  stage.className = "jpaw-stage";
  stage.setAttribute("role", "region");
  stage.setAttribute("aria-label", "Fotorealistischer 3D-Walk-Through durch den JPA 360° Flagship-Store");

  const imgA = document.createElement("img");
  imgA.className = "jpaw-layer is-active";
  imgA.alt = "JPA 360° Flagship Store";
  imgA.decoding = "async";
  imgA.src = ZONES[0].img;

  const imgB = document.createElement("img");
  imgB.className = "jpaw-layer";
  imgB.alt = "JPA 360° Flagship Store";
  imgB.decoding = "async";

  const vignette = document.createElement("div");
  vignette.className = "jpaw-vignette";

  const topBadge = document.createElement("div");
  topBadge.className = "jpaw-top-badge";

  const progressBadge = document.createElement("div");
  progressBadge.className = "jpaw-progress";

  const hotspotLayer = document.createElement("div");
  hotspotLayer.style.cssText = "position:absolute;inset:0;z-index:5;pointer-events:none";

  const captionEl = document.createElement("div");
  captionEl.className = "jpaw-caption";

  stage.append(imgA, imgB, vignette, topBadge, progressBadge, hotspotLayer, captionEl);

  if (oldCanvas && oldCanvas.parentNode) {
    oldCanvas.parentNode.replaceChild(stage, oldCanvas);
  } else {
    mount.insertBefore(stage, mount.firstChild);
  }
  if (fallbackEl) fallbackEl.textContent = "";
  if (rendererEl) rendererEl.textContent = "Fotorealistischer 3D-Walkthrough";

  let activeImg = imgA;
  let idleImg = imgB;
  let currentIdx = 0;
  let tourTimer = null;
  let autoPlay = false;

  // Live Mietquote sync
  function syncRent() {
    if (!rentEl) return;
    const inp = document.querySelector("#auMietquote, input[name*='miet' i], input[id*='miet' i]");
    if (inp && String(inp.value || inp.textContent || "").trim()) {
      const v = String(inp.value ?? inp.textContent).replace(".", ",").trim();
      rentEl.textContent = v.includes("%") ? v : `${v} %`;
    }
  }
  syncRent();
  document.addEventListener("input", syncRent, { passive: true });

  function renderHotspots(zone) {
    hotspotLayer.innerHTML = "";
    (zone.hotspots || []).forEach((hs) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "jpaw-hotspot";
      b.style.left = hs.x + "%";
      b.style.top = hs.y + "%";
      b.style.pointerEvents = "auto";
      b.innerHTML = `<span class="jpaw-hs-dot" aria-hidden="true"></span><span>${hs.label}</span>`;
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        stopTour();
        goTo(hs.target);
      });
      hotspotLayer.appendChild(b);
    });
  }

  function updateButtons(key) {
    mount.querySelectorAll("[data-flagship-focus]").forEach((btn) => {
      const active = btn.getAttribute("data-flagship-focus") === key;
      btn.style.background = active ? "#f59e0b" : "rgba(255,255,255,.08)";
      btn.style.color = active ? "#090b10" : "#f9fafb";
      btn.style.borderColor = active ? "#f59e0b" : "rgba(245,158,11,.45)";
      btn.style.fontWeight = active ? "700" : "500";
    });
  }

  function goTo(key) {
    const idx = Math.max(0, ZONES.findIndex((z) => z.key === key));
    const z = ZONES[idx];
    currentIdx = idx;

    // Crossfade with subtle walk-in forward zoom
    idleImg.src = z.img;
    idleImg.style.setProperty("--zw-scale", String(z.zoomFrom));
    idleImg.classList.add("is-active");
    activeImg.classList.remove("is-active");
    const tmp = activeImg;
    activeImg = idleImg;
    idleImg = tmp;
    window.setTimeout(() => {
      activeImg.style.setProperty("--zw-scale", String(z.zoomTo));
    }, 60);

    topBadge.textContent = z.metric;
    progressBadge.textContent = `${idx + 1} / ${ZONES.length} · ${z.label}`;
    captionEl.innerHTML =
      `<span><strong style="color:#f5d78e">${z.label}:</strong> ${z.callout}</span>` +
      `<span style="font-size:11px;color:#cbd5e1;white-space:nowrap">Wischen / Maus bewegen</span>`;
    if (focusEl) focusEl.textContent = z.label;
    renderHotspots(z);
    updateButtons(z.key);
  }

  function stopTour() {
    autoPlay = false;
    if (tourTimer) {
      clearTimeout(tourTimer);
      tourTimer = null;
    }
    const autoBtn = mount.querySelector("[data-flagship-auto]");
    if (autoBtn) {
      autoBtn.style.background = "rgba(255,255,255,.08)";
      autoBtn.style.color = "#f9fafb";
      autoBtn.textContent = "360° Auto";
    }
  }

  function startTour(loop = false) {
    stopTour();
    autoPlay = loop;
    const seq = ["exterior", "floor", "discount", "cabin", "pos", "overview"];
    let step = loop ? currentIdx : 0;
    const autoBtn = mount.querySelector("[data-flagship-auto]");
    if (loop && autoBtn) {
      autoBtn.style.background = "#22c55e";
      autoBtn.style.color = "#090b10";
      autoBtn.textContent = "Auto Stopp";
    }
    const next = () => {
      goTo(seq[step % seq.length]);
      step += 1;
      if (loop || step < seq.length) {
        tourTimer = setTimeout(next, 3600);
      } else {
        tourTimer = null;
      }
    };
    next();
  }

  // Smooth 3D Parallax on Desktop Mouse Move
  if (window.matchMedia("(pointer:fine)").matches) {
    stage.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * -28;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * -18;
      activeImg.style.setProperty("--px", dx.toFixed(1) + "px");
      activeImg.style.setProperty("--py", dy.toFixed(1) + "px");
    });
    stage.addEventListener("mouseleave", () => {
      activeImg.style.setProperty("--px", "0px");
      activeImg.style.setProperty("--py", "0px");
    });
  }

  // Mobile Swipe Support (left = next zone, right = prev zone)
  let touchStartX = null;
  stage.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 48) {
      stopTour();
      const nextIdx = dx < 0 ? (currentIdx + 1) % ZONES.length : (currentIdx - 1 + ZONES.length) % ZONES.length;
      goTo(ZONES[nextIdx].key);
    }
  }, { passive: true });

  // Wire buttons
  const ctrlWrap = mount.querySelector("[data-flagship-tour]")?.parentNode;
  if (ctrlWrap) ctrlWrap.classList.add("jpaw-controls");
  mount.querySelectorAll("[data-flagship-focus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopTour();
      goTo(btn.getAttribute("data-flagship-focus"));
    });
  });
  const walkBtn = mount.querySelector("[data-flagship-tour]");
  if (walkBtn) walkBtn.addEventListener("click", () => startTour(false));
  const autoBtn = mount.querySelector("[data-flagship-auto]");
  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      if (autoPlay) stopTour();
      else startTour(true);
    });
  }

  // Boot on Exterior view!
  goTo("exterior");
})();
