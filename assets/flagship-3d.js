import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

(function () {
  if (window.__JPA360_HYBRID_3D_INIT__) return;
  window.__JPA360_HYBRID_3D_INIT__ = true;

  const mount = document.getElementById("jpa360-flagship-3d");
  const canvas = document.getElementById("jpa360-flagship-canvas");
  if (!mount || !canvas) return;

  const focusEl = document.getElementById("jpa360-flagship-focus");
  const rentEl = document.getElementById("jpa360-flagship-rent");
  const rendererEl = document.getElementById("jpa360-flagship-renderer");
  const fallbackEl = document.getElementById("jpa360-flagship-fallback");

  const PRESETS = {
    discount: {
      key: "discount",
      label: "Rabatt-Hebel",
      img: "./assets/flagship/hero-flagship.webp",
      callout: "Rabatt-Autopsie: −15 % Preis senkt DB I deutlich stärker als ein +25 %-Absatzsprung.",
      cam: [2.8, 1.85, 4.2],
      target: [-0.4, 0.75, -0.4],
      marker: [-0.6, 0.9, -0.5],
    },
    cabin: {
      key: "cabin",
      label: "Kabinen-UPT",
      img: "./assets/flagship/fitting-room.webp",
      callout: "Kabinen-Routine: Gezielte Zweit- und Dritt-Teile heben UPT ohne Preisnachlass.",
      cam: [3.6, 2.05, 4.8],
      target: [0.0, 0.85, -0.1],
      marker: [0.0, 1.05, -0.2],
    },
    pos: {
      key: "pos",
      label: "Kasse / DB II",
      img: "./assets/flagship/marble-counter.webp",
      callout: "Checkout & DB II: Sauberer Bon-Abschluss, Cross-Selling am Tresen & Rent-Quote im Blick.",
      cam: [4.2, 1.75, 3.3],
      target: [1.3, 0.7, 0.7],
      marker: [1.3, 0.95, 0.7],
    },
    overview: {
      key: "overview",
      label: "Gesamt-Store",
      img: "./assets/flagship/hero-flagship.webp",
      callout: "Gesamt-Architektur: Fläche, Kabine und Kasse im Zusammenspiel mit der Mietquote.",
      cam: [5.4, 2.8, 6.2],
      target: [0.1, 0.8, 0.0],
      marker: [0.1, 1.0, 0.0],
    },
  };

  // Build hybrid stage inside mount while keeping required IDs intact
  const stage = document.createElement("div");
  stage.className = "jpa360-hybrid-stage";
  stage.style.cssText = [
    "position:relative",
    "width:100%",
    "height:360px",
    "border-radius:12px",
    "overflow:hidden",
    "border:1px solid rgba(245,158,11,0.22)",
    "background:#090b10",
  ].join(";");

  const bgImg = document.createElement("img");
  bgImg.alt = "JPA 360 Brutalist Luxury Boutique";
  bgImg.decoding = "async";
  bgImg.loading = "eager";
  bgImg.src = PRESETS.cabin.img;
  bgImg.style.cssText = [
    "position:absolute",
    "inset:0",
    "width:100%",
    "height:100%",
    "object-fit:cover",
    "opacity:0.92",
    "transform:scale(1.02)",
    "transition:opacity 420ms ease,transform 650ms cubic-bezier(0.22,1,0.36,1)",
    "pointer-events:none",
    "filter:contrast(1.06) saturate(0.92)",
  ].join(";");

  const vignette = document.createElement("div");
  vignette.style.cssText = [
    "position:absolute",
    "inset:0",
    "background:linear-gradient(180deg,rgba(9,11,16,0.45) 0%,rgba(9,11,16,0.12) 45%,rgba(9,11,16,0.78) 100%)",
    "pointer-events:none",
  ].join(";");

  canvas.parentNode.insertBefore(stage, canvas);
  stage.appendChild(bgImg);
  stage.appendChild(vignette);

  canvas.style.cssText = [
    "position:relative",
    "display:block",
    "width:100%",
    "height:100%",
    "border-radius:12px",
    "background:transparent",
  ].join(";");
  stage.appendChild(canvas);

  const calloutEl = document.createElement("div");
  calloutEl.style.cssText = [
    "position:absolute",
    "left:12px",
    "right:12px",
    "bottom:12px",
    "padding:9px 12px",
    "border-radius:10px",
    "background:rgba(9,11,16,0.82)",
    "backdrop-filter:blur(8px)",
    "border:1px solid rgba(245,158,11,0.28)",
    "font-size:12px",
    "line-height:1.4",
    "color:#f9fafb",
    "pointer-events:none",
  ].join(";");
  calloutEl.textContent = PRESETS.cabin.callout;
  stage.appendChild(calloutEl);

  // Sync rent quote if calculator input exists
  function syncRent() {
    if (!rentEl) return;
    const input = document.querySelector("input[name*='miet' i], input[id*='miet' i], #rent-pct, #mietquote");
    if (input && String(input.value || "").trim() !== "") {
      rentEl.textContent = `${String(input.value).replace(".", ",")} %`;
    } else if (rentEl.textContent === "0,0 %") {
      rentEl.textContent = "6,5 %";
    }
  }
  syncRent();
  document.addEventListener("input", syncRent, { passive: true });

  let renderer = null;
  let scene = null;
  let camera = null;
  let controls = null;
  let markerGroup = null;
  let spotLight = null;
  let webglReady = false;

  const desiredCam = new THREE.Vector3(...PRESETS.cabin.cam);
  const desiredTarget = new THREE.Vector3(...PRESETS.cabin.target);
  const desiredMarker = new THREE.Vector3(...PRESETS.cabin.marker);

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.45;

    const w = Math.max(stage.clientWidth || 640, 1);
    const h = Math.max(stage.clientHeight || 360, 1);
    camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 40);
    camera.position.copy(desiredCam);

    controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minDistance = 2.6;
    controls.maxDistance = 9.5;
    controls.target.copy(desiredTarget);

    // Subtle shadow-catching floor plane (keeps realistic photo visible)
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.ShadowMaterial({ opacity: 0.28 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    spotLight = new THREE.SpotLight("#ffd494", 18, 16, Math.PI * 0.24, 0.65, 1.2);
    spotLight.position.set(1.8, 4.4, 2.6);
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.set(1024, 1024);
    scene.add(spotLight, spotLight.target);

    // Minimal floating 3D focal beacon (ring + core)
    markerGroup = new THREE.Group();
    markerGroup.position.copy(desiredMarker);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.022, 12, 36),
      new THREE.MeshStandardMaterial({
        color: "#f59e0b",
        emissive: "#f59e0b",
        emissiveIntensity: 0.9,
        roughness: 0.25,
        metalness: 0.7,
      })
    );
    ring.rotation.x = Math.PI / 2;
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 16, 16),
      new THREE.MeshStandardMaterial({
        color: "#f9fafb",
        emissive: "#f59e0b",
        emissiveIntensity: 0.6,
        roughness: 0.2,
      })
    );
    markerGroup.add(ring, core);
    scene.add(markerGroup);

    webglReady = true;
    if (rendererEl) rendererEl.textContent = "Hybrid 3D + WebGL";
  } catch (_err) {
    webglReady = false;
    if (rendererEl) rendererEl.textContent = "Hybrid Photo Fallback";
    if (fallbackEl) fallbackEl.textContent = "WebGL nicht aktiv – fotorealistische Fokus-Ansicht läuft.";
  }

  function setFocus(key) {
    const p = PRESETS[key] || PRESETS.cabin;
    desiredCam.set(...p.cam);
    desiredTarget.set(...p.target);
    desiredMarker.set(...p.marker);
    if (spotLight) spotLight.target.position.set(...p.marker);

    if (focusEl) focusEl.textContent = p.label;
    calloutEl.textContent = p.callout;

    bgImg.style.opacity = "0.25";
    bgImg.style.transform = "scale(1.06)";
    window.setTimeout(() => {
      bgImg.src = p.img;
      bgImg.style.opacity = "0.92";
      bgImg.style.transform = "scale(1.01)";
    }, 110);

    mount.querySelectorAll("[data-flagship-focus]").forEach((btn) => {
      const active = btn.getAttribute("data-flagship-focus") === p.key;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.style.background = active ? "#f59e0b" : "rgba(255,255,255,0.05)";
      btn.style.color = active ? "#090b10" : "#f9fafb";
      btn.style.borderColor = active ? "#f59e0b" : "rgba(245,158,11,0.45)";
      btn.style.fontWeight = active ? "600" : "400";
    });
  }

  mount.querySelectorAll("[data-flagship-focus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setFocus(btn.getAttribute("data-flagship-focus"));
    });
  });
  setFocus("cabin");

  function resize() {
    if (!webglReady || !renderer || !camera) return;
    const w = Math.max(stage.clientWidth || 640, 1);
    const h = Math.max(stage.clientHeight || 360, 1);
    if (canvas.width !== w || canvas.height !== h) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }
  resize();
  window.addEventListener("resize", resize);

  let phase = 0;
  function tick() {
    requestAnimationFrame(tick);
    if (!webglReady || !renderer || !scene || !camera || !controls) return;
    phase += 0.03;
    camera.position.lerp(desiredCam, 0.05);
    controls.target.lerp(desiredTarget, 0.06);
    if (markerGroup) {
      markerGroup.position.lerp(desiredMarker, 0.08);
      markerGroup.position.y += Math.sin(phase) * 0.004;
      markerGroup.rotation.y += 0.015;
    }
    controls.update();
    renderer.render(scene, camera);
  }
  tick();
})();
