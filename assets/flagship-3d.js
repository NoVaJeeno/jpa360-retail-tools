import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const DEFAULT_CONFIG = {
  containerId: 'jpa360-flagship-3d',
  canvasId: 'jpa360-flagship-canvas',
  hudFocusId: 'jpa360-flagship-focus',
  hudRentId: 'jpa360-flagship-rent',
  hudRendererId: 'jpa360-flagship-renderer',
  fallbackId: 'jpa360-flagship-fallback',
  targetRentPct: 10.0,
  ids: {
    rev: ['rUmsatz', 'nUmsatz'],
    disc: ['rRabatt', 'nRabatt'],
    margin: ['rMarge', 'nMarge'],
    sqm: ['rFlaeche', 'nFlaeche'],
    rent: ['rMiete', 'nMiete'],
    upt: ['rUpt', 'nUpt']
  }
};

const ZONES = {
  discount: {
    key: 'discount',
    label: 'Rabatt-Eingang',
    pos: [-3.2, 2.5, 7.2],
    target: [-2.4, 0.9, 0.4]
  },
  cabin: {
    key: 'cabin',
    label: 'Kabinen-UPT',
    pos: [2.6, 2.7, 6.4],
    target: [0.4, 1.0, -0.5]
  },
  pos: {
    key: 'pos',
    label: 'Kasse / DB II',
    pos: [6.4, 3.0, 5.8],
    target: [3.1, 1.0, 0.8]
  },
  overview: {
    key: 'overview',
    label: 'Gesamt-Flagship',
    pos: [0.6, 5.1, 10.2],
    target: [0.2, 0.8, 0.0]
  }
};

function readNumberFromIds(ids, fallback) {
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    const raw = String(el.value ?? '').replace(',', '.').replace(/[^\d.-]/g, '');
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && raw !== '') return parsed;
  }
  return fallback;
}

function readCalculatorInputs(ids) {
  return {
    rev: Math.max(0, readNumberFromIds(ids.rev, 100000)),
    disc: Math.max(0, Math.min(80, readNumberFromIds(ids.disc, 15))),
    margin: Math.max(1, Math.min(95, readNumberFromIds(ids.margin, 50))),
    sqm: Math.max(1, readNumberFromIds(ids.sqm, 250)),
    rent: Math.max(0, readNumberFromIds(ids.rent, 6500)),
    upt: Math.max(0, readNumberFromIds(ids.upt, 18000))
  };
}

function computeModelMetrics(inp, targetRentPct) {
  const grossDb = inp.rev * (inp.margin / 100);
  const lossDb = inp.rev * (inp.disc / 100);
  const effMarginPct = Math.max(5, inp.margin - inp.disc);
  const liftRev = inp.disc > 0 ? lossDb / (effMarginPct / 100) : 0;
  const uptDb = inp.upt * (inp.margin / 100);
  const gapDb = -lossDb + uptDb;
  const rentPct = inp.rev > 0 ? (inp.rent / inp.rev) * 100 : 0;
  const sqmRevYear = (inp.rev * 12) / inp.sqm;

  let score = 100;
  score -= Math.min(35, inp.disc * 1.1);
  score -= Math.max(0, (rentPct - targetRentPct) * 3.5);
  score += Math.min(15, (uptDb / Math.max(1, grossDb)) * 45);
  score = Math.max(10, Math.min(100, Math.round(score)));

  return { grossDb, lossDb, effMarginPct, liftRev, uptDb, gapDb, rentPct, sqmRevYear, score };
}

function createProceduralFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#151a24';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }

  for (let i = 0; i < 600; i += 1) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function mountFlagship3D(userConfig = {}) {
  const cfg = {
    ...DEFAULT_CONFIG,
    ...userConfig,
    ids: { ...DEFAULT_CONFIG.ids, ...(userConfig.ids || {}) }
  };

  const container = document.getElementById(cfg.containerId);
  const canvas = document.getElementById(cfg.canvasId);
  if (!container || !canvas) return null;

  const state = {
    focus: 'cabin',
    motion: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    paused: document.hidden,
    lastMetrics: null,
    lastInputs: null,
    userInteracting: false,
    cameraGoalPos: new THREE.Vector3(...ZONES.cabin.pos),
    cameraGoalTarget: new THREE.Vector3(...ZONES.cabin.target)
  };

  let webglOk = true;
  let renderer, scene, camera, controls, pmremGenerator, envRT, rimLight, warnLight;
  const zoneMeshes = {};
  const interactiveObjects = [];
  const meters = {};

  const updateFocusUi = (key) => {
    const zone = ZONES[key];
    if (!zone) return;
    state.focus = key;
    state.cameraGoalPos.set(...zone.pos);
    state.cameraGoalTarget.set(...zone.target);
    container.querySelectorAll('[data-flagship-focus]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-flagship-focus') === key);
    });
    const hudFocus = document.getElementById(cfg.hudFocusId);
    if (hudFocus) hudFocus.textContent = zone.label;
    container.dispatchEvent(new CustomEvent('flagship:focus', { detail: { zone: key, label: zone.label } }));
  };

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    scene = new THREE.Scene();
    pmremGenerator = new THREE.PMREMGenerator(renderer);
    envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.55;

    camera = new THREE.PerspectiveCamera(42, 16 / 10, 0.1, 120);
    camera.position.set(...ZONES.cabin.pos);

    controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.minDistance = 3.2;
    controls.maxDistance = 18.0;
    controls.target.set(...ZONES.cabin.target);
    controls.addEventListener('start', () => {
      state.userInteracting = true;
    });
    controls.addEventListener('end', () => {
      state.userInteracting = false;
    });

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.45));

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.3);
    keyLight.position.set(7, 11, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    rimLight = new THREE.PointLight(0xf59e0b, 2.8, 22);
    rimLight.position.set(-4.5, 3.6, 3.2);
    scene.add(rimLight);

    warnLight = new THREE.PointLight(0xef4444, 0.0, 14);
    warnLight.position.set(3.2, 2.6, 1.5);
    scene.add(warnLight);

    // Store floor with procedural PBR tile texture
    const floorTex = createProceduralFloorTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1e2533,
      map: floorTex,
      roughness: 0.36,
      metalness: 0.58
    });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.32, 7.6), floorMat);
    floor.position.y = -0.16;
    floor.receiveShadow = true;
    scene.add(floor);

    // Back architectural wall + brass accent rail
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(12.8, 3.6, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x121722, roughness: 0.78, metalness: 0.14 })
    );
    backWall.position.set(0, 1.8, -3.65);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const brassRail = new THREE.Mesh(
      new THREE.BoxGeometry(12.6, 0.08, 0.12),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.24, metalness: 0.88 })
    );
    brassRail.position.set(0, 2.75, -3.46);
    scene.add(brassRail);

    // Glass storefront facade strip
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.08,
      metalness: 0.05,
      transmission: 0.65,
      transparent: true,
      opacity: 0.35,
      ior: 1.5
    });
    const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.1, 0.08), glassMat);
    frontGlass.position.set(-2.6, 1.05, 3.62);
    scene.add(frontGlass);

    const registerZone = (zoneKey, group) => {
      zoneMeshes[zoneKey] = group;
      group.traverse((child) => {
        if (child.isMesh) {
          child.userData.zoneKey = zoneKey;
          child.castShadow = true;
          child.receiveShadow = true;
          interactiveObjects.push(child);
        }
      });
      scene.add(group);
    };

    // Zone 1: Discount Entry Portal (clickable)
    const discountGroup = new THREE.Group();
    discountGroup.position.set(-2.6, 0, 0.5);
    const discBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.22, 2.4),
      new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.45, metalness: 0.6 })
    );
    discBase.position.y = 0.11;
    const discArch = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 1.8, 0.35),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.25, emissive: 0x450a0a, emissiveIntensity: 0.4 })
    );
    discArch.position.set(0, 1.0, -0.8);
    meters.loss = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1, 0.95),
      new THREE.MeshStandardMaterial({ color: 0xf87171, roughness: 0.28, metalness: 0.35 })
    );
    meters.loss.position.set(0, 0.72, 0.35);
    discountGroup.add(discBase, discArch, meters.loss);
    registerZone('discount', discountGroup);

    // Zone 2: Fitting Rooms / Cabin UPT Bay (clickable)
    const cabinGroup = new THREE.Group();
    cabinGroup.position.set(0.3, 0, -0.7);
    const cabinFloor = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.2, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.55, metalness: 0.3 })
    );
    cabinFloor.position.y = 0.1;
    cabinGroup.add(cabinFloor);

    const boothMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.42, metalness: 0.55 });
    const curtainMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.68, metalness: 0.12 });
    for (let i = 0; i < 3; i += 1) {
      const x = -1.0 + i * 1.0;
      const booth = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.9, 1.25), boothMat);
      booth.position.set(x, 1.05, -0.45);
      const curtain = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.55, 0.12), curtainMat);
      curtain.position.set(x, 0.92, 0.2);
      cabinGroup.add(booth, curtain);
    }
    meters.upt = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1, 1.15),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.24, metalness: 0.62 })
    );
    meters.upt.position.set(0, 0.7, 1.15);
    cabinGroup.add(meters.upt);
    registerZone('cabin', cabinGroup);

    // Zone 3: Checkout Counter / POS DB II (clickable)
    const posGroup = new THREE.Group();
    posGroup.position.set(3.2, 0, 0.7);
    const counter = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.95, 1.35),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.75 })
    );
    counter.position.set(0, 0.48, 0);
    const posTerminal = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.48, 0.35),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2, metalness: 0.4, emissive: 0x0c4a6e, emissiveIntensity: 0.5 })
    );
    posTerminal.position.set(-0.55, 1.18, 0.12);
    meters.net = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 1, 1.05),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.26, metalness: 0.42 })
    );
    meters.net.position.set(0.65, 0.5, -0.1);
    posGroup.add(counter, posTerminal, meters.net);
    registerZone('pos', posGroup);

    // Gross DB I reference column (overview anchor)
    const grossGroup = new THREE.Group();
    grossGroup.position.set(-0.5, 0, 2.35);
    meters.gross = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 1, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.5 })
    );
    meters.gross.position.y = 0.5;
    grossGroup.add(meters.gross);
    registerZone('overview', grossGroup);

    const hudRenderer = document.getElementById(cfg.hudRendererId);
    if (hudRenderer) hudRenderer.textContent = 'WebGL PBR + Orbit';
  } catch {
    webglOk = false;
    container.classList.add('is-fallback');
    const hudRenderer = document.getElementById(cfg.hudRendererId);
    if (hudRenderer) hudRenderer.textContent = '2D Fallback';
  }

  const setMeterHeight = (mesh, normalized, maxH = 3.4) => {
    if (!mesh) return;
    const h = Math.max(0.22, Math.min(maxH, normalized * maxH));
    mesh.scale.y = h;
    mesh.position.y = 0.22 + h / 2;
  };

  const renderFallback = (inp, m) => {
    const fb = document.getElementById(cfg.fallbackId);
    if (!fb) return;
    const fmt = (n) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 }).format(Math.round(n)) + ' €';
    const items = [
      ['Rohertrag (DB I)', m.grossDb, '#38bdf8'],
      ['Rabatt-Verlust', m.lossDb, '#ef4444'],
      ['Kabinen-UPT-Hebel', m.uptDb, '#f59e0b'],
      ['Saldo nach Hebel', Math.max(0, m.grossDb + m.gapDb), '#22c55e']
    ];
    const maxVal = Math.max(1, ...items.map((x) => x[1]));
    fb.innerHTML = items.map(([label, val, color]) => {
      const pct = Math.max(4, Math.min(100, Math.round((val / maxVal) * 100)));
      return `<div style="margin-bottom:6px;"><div style="display:flex;justify-content:space-between;font-size:12px;"><span>${label}</span><strong>${fmt(val)}</strong></div><div style="height:7px;border-radius:999px;background:#0b0f17;overflow:hidden;margin-top:3px;"><div style="width:${pct}%;height:100%;background:${color};"></div></div></div>`;
    }).join('');
    void inp;
  };

  const syncFromDom = () => {
    const inp = readCalculatorInputs(cfg.ids);
    const m = computeModelMetrics(inp, cfg.targetRentPct);
    state.lastInputs = inp;
    state.lastMetrics = m;

    const hudRent = document.getElementById(cfg.hudRentId);
    if (hudRent) hudRent.textContent = m.rentPct.toFixed(1).replace('.', ',') + ' %';

    if (webglOk) {
      const cap = Math.max(100000, inp.rev);
      setMeterHeight(meters.gross, m.grossDb / (cap * 0.65));
      setMeterHeight(meters.loss, m.lossDb / (cap * 0.35));
      setMeterHeight(meters.upt, m.uptDb / (cap * 0.35));
      setMeterHeight(meters.net, Math.max(1, m.grossDb + m.gapDb) / (cap * 0.65));

      const isRisk = inp.disc >= 25 || m.rentPct > 12;
      rimLight.color.setHex(isRisk ? 0xef4444 : 0xf59e0b);
      warnLight.intensity = isRisk ? 2.4 : 0.25;
    } else {
      renderFallback(inp, m);
    }
  };

  const watchedIds = Object.values(cfg.ids).flat();
  const onDomChange = () => syncFromDom();
  watchedIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', onDomChange);
    el.addEventListener('change', onDomChange);
  });

  container.querySelectorAll('[data-flagship-focus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextFocus = btn.getAttribute('data-flagship-focus');
      if (ZONES[nextFocus]) updateFocusUi(nextFocus);
    });
  });

  // Click raycasting on 3D store zones (cabin, pos, discount, overview)
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = { x: 0, y: 0 };

  const onPointerDown = (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  const onPointerMove = (e) => {
    if (!webglOk) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveObjects, false);
    canvas.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
  };

  const onPointerUp = (e) => {
    if (!webglOk) return;
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (dist > 6) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveObjects, false);
    if (hits.length > 0) {
      const zoneKey = hits[0].object.userData.zoneKey;
      if (zoneKey && ZONES[zoneKey]) {
        updateFocusUi(zoneKey);
      }
    }
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);

  const onVisibilityChange = () => {
    state.paused = document.hidden;
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  const resize = () => {
    if (!webglOk) return;
    const w = canvas.clientWidth || container.clientWidth || 640;
    const h = canvas.clientHeight || 340;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', resize);
  resize();
  syncFromDom();

  let rafId = 0;
  if (webglOk) {
    const tick = (t) => {
      rafId = requestAnimationFrame(tick);
      if (state.paused) return;

      if (!state.userInteracting) {
        const sway = state.motion ? Math.sin(t * 0.00055) * 0.25 : 0;
        const goal = state.cameraGoalPos.clone();
        goal.x += sway;
        camera.position.lerp(goal, 0.045);
        controls.target.lerp(state.cameraGoalTarget, 0.06);
      }
      controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);
  }

  return {
    setFocus: updateFocusUi,
    setMotion(enabled) {
      state.motion = Boolean(enabled);
    },
    refresh: syncFromDom,
    getSnapshot() {
      return { focus: state.focus, inputs: state.lastInputs, metrics: state.lastMetrics };
    },
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      watchedIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.removeEventListener('input', onDomChange);
        el.removeEventListener('change', onDomChange);
      });
      if (controls) controls.dispose();
      if (envRT) envRT.dispose();
      if (pmremGenerator) pmremGenerator.dispose();
      if (renderer) renderer.dispose();
    }
  };
}

if (typeof window !== 'undefined') {
  window.JPA360Flagship3D = { mount: mountFlagship3D };
  if (document.getElementById(DEFAULT_CONFIG.containerId)) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => mountFlagship3D(), { once: true });
    } else {
      mountFlagship3D();
    }
  }
}
