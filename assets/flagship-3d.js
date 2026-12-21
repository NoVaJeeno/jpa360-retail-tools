import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * JPA 360° Interactive Walk-In 3D Flagship Store (Desktop + Mobile, 0 EUR, 60 FPS).
 * Startet AUSSEN vor der Glasfassade -> gleitet durch Schiebetüren hinein ->
 * 360° begehbar über Rabatt-Tisch, Fläche, Kabinen-Zone & Kasse (DB II).
 */
(function () {
  if (window.__JPA360_WALK_3D_INIT__) return;
  window.__JPA360_WALK_3D_INIT__ = true;

  const mount = document.getElementById("jpa360-flagship-3d");
  const canvas = document.getElementById("jpa360-flagship-canvas");
  if (!mount || !canvas) return;

  const focusEl = document.getElementById("jpa360-flagship-focus");
  const rentEl = document.getElementById("jpa360-flagship-rent");
  const rendererEl = document.getElementById("jpa360-flagship-renderer");
  const fallbackEl = document.getElementById("jpa360-flagship-fallback");

  // Responsive mobile-first canvas height & smooth touch gestures
  const applyResponsiveHeight = () => {
    const mobile = window.innerWidth < 768;
    canvas.style.height = mobile ? "390px" : "520px";
    canvas.style.touchAction = "none";
    canvas.style.cursor = "grab";
  };
  applyResponsiveHeight();

  // Helper: Canvas texture for crisp glowing signs & screens (0 external assets!)
  function makeTextTexture(title, subtitle, opts = {}) {
    const c = document.createElement("canvas");
    c.width = opts.w || 512;
    c.height = opts.h || 192;
    const ctx = c.getContext("2d");
    ctx.fillStyle = opts.bg || "#0c0f14";
    ctx.fillRect(0, 0, c.width, c.height);
    if (opts.border) {
      ctx.strokeStyle = opts.border;
      ctx.lineWidth = 6;
      ctx.strokeRect(10, 10, c.width - 20, c.height - 20);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = opts.fg || "#f0d48f";
    ctx.font = `800 ${opts.titleSize || 64}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.fillText(title, c.width / 2, subtitle ? c.height * 0.42 : c.height * 0.5);
    if (subtitle) {
      ctx.fillStyle = opts.subFg || "#e5e7eb";
      ctx.font = `600 ${opts.subSize || 24}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      ctx.fillText(subtitle, c.width / 2, c.height * 0.72);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  function makeMarbleTexture(baseHex, veinHex) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = veinHex;
    for (let i = 0; i < 24; i++) {
      ctx.globalAlpha = 0.08 + (i % 5) * 0.035;
      ctx.lineWidth = 1 + (i % 4) * 1.4;
      ctx.beginPath();
      let x = Math.random() * 512;
      let y = Math.random() * 512;
      ctx.moveTo(x, y);
      for (let s = 0; s < 8; s++) {
        x += (Math.random() - 0.35) * 95;
        y += (Math.random() - 0.5) * 55;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Fallback helper if WebGL unavailable
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  } catch (err) {
    if (rendererEl) rendererEl.textContent = "Foto-Fallback";
    if (fallbackEl) {
      fallbackEl.innerHTML =
        '<img src="./assets/flagship/hero-flagship.webp" alt="JPA 360° Flagship Store" style="width:100%;border-radius:10px;display:block" />';
    }
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#10141d");
  scene.fog = new THREE.FogExp2("#10141d", 0.025);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 80);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 1.2;
  controls.maxDistance = 18;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.minPolarAngle = Math.PI * 0.14;
  controls.rotateSpeed = window.innerWidth < 768 ? 0.65 : 0.8;

  // Live Callout Badge inside mount
  let hudEl = document.getElementById("jpa360-walk-hud");
  if (!hudEl) {
    hudEl = document.createElement("div");
    hudEl.id = "jpa360-walk-hud";
    hudEl.style.cssText =
      "margin-top:10px;padding:10px 14px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(212,177,106,.28);font-size:13px;line-height:1.45;color:#f3efe6;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center";
    if (fallbackEl && fallbackEl.parentNode) {
      fallbackEl.parentNode.insertBefore(hudEl, fallbackEl);
    }
  }

  // Materials
  const darkMarbleFloor = new THREE.MeshStandardMaterial({
    map: makeMarbleTexture("#0e1116", "#3d3320"),
    roughness: 0.18,
    metalness: 0.35,
  });
  const concreteWall = new THREE.MeshStandardMaterial({
    map: makeMarbleTexture("#1b1f27", "#2e3440"),
    roughness: 0.82,
    metalness: 0.08,
  });
  const brushedBrass = new THREE.MeshStandardMaterial({
    color: "#d4b16a",
    roughness: 0.28,
    metalness: 0.9,
  });
  const darkWalnut = new THREE.MeshStandardMaterial({
    color: "#2a1f18",
    roughness: 0.65,
    metalness: 0.1,
  });
  const matteBlack = new THREE.MeshStandardMaterial({
    color: "#111318",
    roughness: 0.55,
    metalness: 0.4,
  });
  const velvetGold = new THREE.MeshStandardMaterial({
    color: "#523a1c",
    roughness: 0.88,
    metalness: 0.05,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: "#cfe2f5",
    transparent: true,
    opacity: 0.24,
    roughness: 0.08,
    metalness: 0.25,
  });
  const redNeon = new THREE.MeshStandardMaterial({
    color: "#dc2626",
    emissive: "#dc2626",
    emissiveIntensity: 1.8,
  });
  const amberGlow = new THREE.MeshStandardMaterial({
    color: "#f5d78e",
    emissive: "#d4b16a",
    emissiveIntensity: 1.6,
  });

  // === ARCHITECTURE: STORE ROOM (12m wide x 10m deep x 4.6m tall) ===
  // Floor (interior + exterior sidewalk)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), darkMarbleFloor);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Exterior wet concrete plaza edge strip
  const plazaLine = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.04, 0.18), brushedBrass);
  plazaLine.position.set(0, 0.02, 5.05);
  scene.add(plazaLine);

  // Ceiling
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(12.2, 10.2), matteBlack);
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(0, 4.6, 0);
  scene.add(ceil);

  // Recessed warm LED ceiling strips
  [-3.2, 0, 3.2].forEach((x) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.04, 8.6), amberGlow);
    strip.position.set(x, 4.56, 0);
    scene.add(strip);
  });

  // Back, Left & Right Walls
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(12.2, 4.6, 0.25), concreteWall);
  backWall.position.set(0, 2.3, -5.0);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4.6, 10.2), concreteWall);
  leftWall.position.set(-6.0, 2.3, 0);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4.6, 10.2), concreteWall);
  rightWall.position.set(6.0, 2.3, 0);
  rightWall.receiveShadow = true;
  scene.add(rightWall);

  // === EXTERIOR GLASS FACADE + SLIDING DOORS (z = 5.0) ===
  const facadeHeader = new THREE.Mesh(new THREE.BoxGeometry(12.4, 1.35, 0.45), matteBlack);
  facadeHeader.position.set(0, 3.95, 5.05);
  scene.add(facadeHeader);

  // Brass storefront sign: JPA 360°
  const signTex = makeTextTexture("JPA 360°", "RETAIL FLAGSHIP LAB", {
    bg: "#090b0f",
    fg: "#f0d48f",
    subFg: "#d4b16a",
    border: "#d4b16a",
    titleSize: 78,
    subSize: 22,
  });
  const facadeSign = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 1.0),
    new THREE.MeshStandardMaterial({ map: signTex, emissiveMap: signTex, emissive: "#ffffff", emissiveIntensity: 0.72, roughness: 0.3 })
  );
  facadeSign.position.set(0, 3.98, 5.29);
  scene.add(facadeSign);

  // Side glass shop windows
  [-4.1, 4.1].forEach((x) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.25, 0.08), glassMat);
    win.position.set(x, 1.62, 5.0);
    scene.add(win);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.35, 0.2), brushedBrass);
    frame.position.set(x > 0 ? 2.15 : -2.15, 1.67, 5.0);
    scene.add(frame);
  });

  // Animated sliding double glass doors
  const doorLeft = new THREE.Mesh(new THREE.BoxGeometry(1.42, 3.15, 0.09), glassMat);
  doorLeft.position.set(-0.72, 1.58, 5.02);
  const doorRight = new THREE.Mesh(new THREE.BoxGeometry(1.42, 3.15, 0.09), glassMat);
  doorRight.position.set(0.72, 1.58, 5.02);
  const handleL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.14), brushedBrass);
  handleL.position.set(0.55, 0, 0.06);
  doorLeft.add(handleL);
  const handleR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.14), brushedBrass);
  handleR.position.set(-0.55, 0, 0.06);
  doorRight.add(handleR);
  scene.add(doorLeft, doorRight);

  // === ZONE 1: RABATT-TISCH (Center-Front, z = 2.0) ===
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 1.2), matteBlack);
  plinth.position.set(0, 0.425, 1.9);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  scene.add(plinth);
  const plinthTop = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.06, 1.28), brushedBrass);
  plinthTop.position.set(0, 0.87, 1.9);
  scene.add(plinthTop);
  const noDiscTex = makeTextTexture("NO DISCOUNT", "−15 % Rabatt kostet DB I", {
    bg: "#12080a",
    fg: "#fca5a5",
    subFg: "#f5d78e",
    border: "#dc2626",
    w: 512,
    h: 192,
    titleSize: 56,
    subSize: 22,
  });
  const discSign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 0.66),
    new THREE.MeshStandardMaterial({ map: noDiscTex, emissiveMap: noDiscTex, emissive: "#ffffff", emissiveIntensity: 0.65 })
  );
  discSign.position.set(0, 1.38, 1.9);
  scene.add(discSign);
  const discGlow = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.04, 0.08), redNeon);
  discGlow.position.set(0, 1.02, 1.9);
  scene.add(discGlow);

  // === ZONE 2: VERKAUFSFLÄCHE & KLEIDERSTANGEN (Left Side, x = -3.8) ===
  function addGarmentRack(x, z, rotY = 0) {
    const g = new THREE.Group();
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 16), brushedBrass);
    bar.rotation.z = Math.PI / 2;
    bar.position.y = 1.65;
    g.add(bar);
    [-1.05, 1.05].forEach((px) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.65, 12), brushedBrass);
      leg.position.set(px, 0.825, 0);
      g.add(leg);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.56), matteBlack);
      foot.position.set(px, 0.025, 0);
      g.add(foot);
    });
    // Minimalist coats / garments
    const tones = ["#17191f", "#27272a", "#3f3225", "#1f2937", "#44403c", "#18181b"];
    for (let i = 0; i < 6; i++) {
      const gx = -0.78 + i * 0.31;
      const coat = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.92 + (i % 2) * 0.14, 0.36),
        new THREE.MeshStandardMaterial({ color: tones[i % tones.length], roughness: 0.85 })
      );
      coat.position.set(gx, 1.12, 0);
      coat.castShadow = true;
      g.add(coat);
    }
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    scene.add(g);
  }
  addGarmentRack(-4.0, 1.5, Math.PI / 2);
  addGarmentRack(-4.0, -1.6, Math.PI / 2);
  addGarmentRack(-1.6, -2.5, 0);

  // === ZONE 3: KABINEN / UPT +0,30 (Back Center-Right, x = 0.2..3.6, z = -4.2) ===
  [-0.2, 2.0].forEach((cx, idx) => {
    const booth = new THREE.Group();
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.0, 1.4), darkWalnut);
    frameL.position.set(-0.92, 1.5, 0);
    const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.0, 1.4), darkWalnut);
    frameR.position.set(0.92, 1.5, 0);
    const topB = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.22, 1.4), darkWalnut);
    topB.position.set(0, 3.0, 0);
    const curtain = new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.85, 0.08), velvetGold);
    curtain.position.set(idx === 0 ? -0.15 : 0.15, 1.45, 0.55);
    const mirror = new THREE.Mesh(
      new THREE.PlaneGeometry(1.45, 2.5),
      new THREE.MeshStandardMaterial({ color: "#dbeafe", roughness: 0.05, metalness: 0.96 })
    );
    mirror.position.set(0, 1.45, -0.58);
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.04, 0.04), amberGlow);
    ledStrip.position.set(0, 2.8, -0.52);
    booth.add(frameL, frameR, topB, curtain, mirror, ledStrip);
    booth.position.set(cx, 0, -4.1);
    scene.add(booth);
  });
  const uptTex = makeTextTexture("UPT +0,30", "KABINEN-ROUTINE · OHNE RABATT", {
    bg: "#120f0a",
    fg: "#f5d78e",
    subFg: "#e5e7eb",
    border: "#d4b16a",
  });
  const uptSign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 0.85),
    new THREE.MeshStandardMaterial({ map: uptTex, emissiveMap: uptTex, emissive: "#ffffff", emissiveIntensity: 0.72 })
  );
  uptSign.position.set(0.9, 3.65, -4.82);
  scene.add(uptSign);

  // === ZONE 4: KASSE / DB II LOUNGE (Right Side, x = 3.8, z = 0.6) ===
  const counter = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 1.02, 3.1),
    new THREE.MeshStandardMaterial({ map: makeMarbleTexture("#12151c", "#d4b16a"), roughness: 0.22, metalness: 0.4 })
  );
  counter.position.set(3.9, 0.51, 0.8);
  counter.castShadow = true;
  counter.receiveShadow = true;
  scene.add(counter);

  const counterTrim = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.05, 3.16), brushedBrass);
  counterTrim.position.set(3.9, 1.04, 0.8);
  scene.add(counterTrim);

  // Glowing POS Screen on Checkout Counter
  const posTex = makeTextTexture("DB II LIVE", "Mietquote · Kasse · Bon", {
    bg: "#0b1220",
    fg: "#4ade80",
    subFg: "#f5d78e",
    border: "#22c55e",
    w: 512,
    h: 320,
    titleSize: 58,
    subSize: 28,
  });
  const posScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.42, 0.66),
    new THREE.MeshStandardMaterial({ map: posTex, emissiveMap: posTex, emissive: "#ffffff", emissiveIntensity: 0.85 })
  );
  posScreen.position.set(3.75, 1.32, 0.8);
  posScreen.rotation.y = 0.2;
  scene.add(posScreen);

  // Warm pendant lamps over counter
  [-0.2, 1.8].forEach((lz) => {
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.6, 8), matteBlack);
    wire.position.set(3.9, 3.8, lz);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), amberGlow);
    bulb.position.set(3.9, 2.95, lz);
    scene.add(wire, bulb);
  });

  // === LIGHTING (bright architectural exterior + warm luxury interior) ===
  scene.add(new THREE.AmbientLight("#f1f5f9", 0.72));
  const hemi = new THREE.HemisphereLight("#dbeafe", "#27272a", 0.65);
  scene.add(hemi);
  const extSun = new THREE.DirectionalLight("#f8fafc", 1.55);
  extSun.position.set(4, 10, 14);
  scene.add(extSun);

  const warmCenter = new THREE.PointLight("#ffdfa3", 22, 14, 1.6);
  warmCenter.position.set(0, 3.8, 1.8);
  warmCenter.castShadow = true;
  scene.add(warmCenter);

  const cabinLight = new THREE.PointLight("#f5c26b", 18, 11, 1.6);
  cabinLight.position.set(0.9, 3.4, -3.5);
  scene.add(cabinLight);

  const posLight = new THREE.PointLight("#fcd38d", 16, 10, 1.6);
  posLight.position.set(3.4, 2.9, 0.8);
  scene.add(posLight);

  // Floating subtle gold dust particles
  const pCount = 140;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 11;
    pPos[i * 3 + 1] = 0.4 + Math.random() * 3.8;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 9.5;
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: "#f0d48f", size: 0.045, transparent: true, opacity: 0.55 })
  );
  scene.add(particles);

  // Pulsing 3D focus beacon ring
  const beacon = new THREE.Mesh(
    new THREE.TorusGeometry(0.45, 0.03, 12, 40),
    new THREE.MeshBasicMaterial({ color: "#f5d78e", transparent: true, opacity: 0.85 })
  );
  beacon.rotation.x = Math.PI / 2;
  beacon.position.set(0, 0.08, 1.9);
  scene.add(beacon);

  // === 5 WALK-IN ZONES + OVERVIEW ===
  const ZONES = {
    exterior: {
      label: "Außen-Fassade",
      cam: [0.0, 2.15, 11.4],
      target: [0.0, 1.85, 2.5],
      beacon: [0.0, 0.08, 5.1],
      doorsOpen: false,
      callout: "Du stehst vor dem JPA 360° Flagship-Store — klicke „Store betreten →“ und gehe direkt hinein.",
    },
    discount: {
      label: "Rabatt-Tisch",
      cam: [0.0, 1.72, 4.3],
      target: [0.0, 1.15, 1.5],
      beacon: [0.0, 0.08, 1.9],
      doorsOpen: true,
      callout: "Rabatt-Autopsie: −15 % Preis senkt DB I deutlich stärker als ein normaler Absatz-Sprung ausgleicht.",
    },
    floor: {
      label: "Fläche & Team",
      cam: [-1.1, 1.72, 1.8],
      target: [-4.0, 1.2, -0.3],
      beacon: [-3.9, 0.08, 0.0],
      doorsOpen: true,
      callout: "Verkaufsfläche: Klare Laufwege, Zureich-Routinen & Frequenz-PEP heben die Quadratmeterleistung.",
    },
    cabin: {
      label: "Kabinen-UPT",
      cam: [0.6, 1.75, -0.8],
      target: [0.9, 1.4, -4.1],
      beacon: [0.9, 0.08, -3.5],
      doorsOpen: true,
      callout: "Kabinen-Routine: Gezielte Zweit- und Dritt-Teile steigern UPT (+0,30) komplett ohne Rabattverlust.",
    },
    pos: {
      label: "Kasse / DB II",
      cam: [1.3, 1.72, 2.2],
      target: [3.9, 1.1, 0.8],
      beacon: [3.5, 0.08, 0.8],
      doorsOpen: true,
      callout: "Kasse & DB II: Cross-Selling am Tresen, saubere Kennzahlen & Mietquote live im Blick.",
    },
    overview: {
      label: "360° Gesamt-Store",
      cam: [0.0, 3.6, 8.8],
      target: [0.0, 1.1, -0.6],
      beacon: [0.0, 0.08, 0.0],
      doorsOpen: true,
      callout: "Freie 360°-Ansicht: Ziehen (Maus/Finger) zum Umschauen, Scrollen/Pinch zum Zoomen.",
    },
  };

  let curCamTarget = new THREE.Vector3(...ZONES.exterior.cam);
  let curLookTarget = new THREE.Vector3(...ZONES.exterior.target);
  let lerping = false;
  let doorsOpenTarget = 0; // 0 closed, 1 open
  let doorsOpenCur = 0;
  let autoOrbit = false;
  let tourTimer = null;

  camera.position.set(...ZONES.exterior.cam);
  controls.target.set(...ZONES.exterior.target);
  controls.update();

  function setZone(key, stopTour = true) {
    const z = ZONES[key] || ZONES.exterior;
    if (stopTour && tourTimer) {
      clearTimeout(tourTimer);
      tourTimer = null;
    }
    curCamTarget.set(...z.cam);
    curLookTarget.set(...z.target);
    lerping = true;
    doorsOpenTarget = z.doorsOpen ? 1 : 0;
    beacon.position.set(...z.beacon);
    if (focusEl) focusEl.textContent = z.label;
    if (hudEl) {
      hudEl.innerHTML =
        `<span><strong style="color:#f5d78e">${z.label}:</strong> ${z.callout}</span>` +
        `<span style="font-size:11px;color:#9ca3af;white-space:nowrap">360° Drag / Pinch · 60 FPS</span>`;
    }
    mount.querySelectorAll("[data-flagship-focus]").forEach((btn) => {
      const active = btn.getAttribute("data-flagship-focus") === key;
      btn.style.background = active ? "#f59e0b" : "rgba(255,255,255,.06)";
      btn.style.color = active ? "#090b10" : "#f9fafb";
      btn.style.fontWeight = active ? "700" : "500";
    });
  }

  function startGuidedTour() {
    const seq = ["discount", "floor", "cabin", "pos", "overview"];
    let i = 0;
    const step = () => {
      setZone(seq[i], false);
      i += 1;
      if (i < seq.length) {
        tourTimer = setTimeout(step, 3400);
      } else {
        tourTimer = null;
      }
    };
    step();
  }

  // Stop auto-lerp immediately when user grabs canvas
  controls.addEventListener("start", () => {
    lerping = false;
    if (tourTimer) {
      clearTimeout(tourTimer);
      tourTimer = null;
    }
  });

  // Wire buttons
  mount.querySelectorAll("[data-flagship-focus]").forEach((btn) => {
    btn.addEventListener("click", () => setZone(btn.getAttribute("data-flagship-focus")));
  });
  const walkBtn = mount.querySelector("[data-flagship-tour]");
  if (walkBtn) walkBtn.addEventListener("click", startGuidedTour);
  const autoBtn = mount.querySelector("[data-flagship-auto]");
  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      autoOrbit = !autoOrbit;
      controls.autoRotate = autoOrbit;
      controls.autoRotateSpeed = 1.25;
      autoBtn.style.background = autoOrbit ? "#22c55e" : "rgba(255,255,255,.06)";
      autoBtn.style.color = autoOrbit ? "#090b10" : "#f9fafb";
      autoBtn.textContent = autoOrbit ? "360° Stopp" : "360° Auto";
    });
  }

  // Sync live Mietquote if present on page
  const syncRent = () => {
    const rentSrc = document.getElementById("auMietquote") || document.getElementById("mietquoteOut");
    if (rentEl && rentSrc && rentSrc.textContent) {
      rentEl.textContent = rentSrc.textContent.trim();
    }
  };
  syncRent();

  const onResize = () => {
    applyResponsiveHeight();
    const w = canvas.clientWidth || mount.clientWidth || 800;
    const h = canvas.clientHeight || 420;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  window.addEventListener("resize", onResize);
  onResize();

  setZone("exterior");
  if (rendererEl) rendererEl.textContent = "Three.js 360° Live";

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth sliding glass doors
    doorsOpenCur += (doorsOpenTarget - doorsOpenCur) * 0.06;
    doorLeft.position.x = -0.72 - doorsOpenCur * 1.32;
    doorRight.position.x = 0.72 + doorsOpenCur * 1.32;

    // Smooth guided camera lerp
    if (lerping) {
      camera.position.lerp(curCamTarget, 0.048);
      controls.target.lerp(curLookTarget, 0.055);
      if (camera.position.distanceTo(curCamTarget) < 0.03) lerping = false;
    }

    // Subtle alive motion (beacon pulse + drifting gold dust)
    const s = 1 + Math.sin(t * 2.8) * 0.14;
    beacon.scale.set(s, s, 1);
    beacon.material.opacity = 0.45 + Math.sin(t * 2.8) * 0.35;
    particles.rotation.y = t * 0.02;

    controls.update();
    renderer.render(scene, camera);
  };
  animate();
})();
