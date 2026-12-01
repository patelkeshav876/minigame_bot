import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

const MODEL_URL = "/static/gamebot_rigged.glb?v=20261202_1";

// Visor UV rectangle inside baseColor (measured directly from gamebot_rigged.glb)
// Original 2048x2048 visor box: x=460..742, y=690..1042 => at 1024x1024 scale (0.5):
const TEX_SIZE = 1024;
const VISOR_X = 230;
const VISOR_Y = 345;
const VISOR_W = 141;
const VISOR_H = 176;
const VISOR_CX = VISOR_X + VISOR_W * 0.5;
const VISOR_CY = VISOR_Y + VISOR_H * 0.5;

let _sharedGltfPromise = null;
let _cleanBaseCanvas = null;

function buildCleanBaseCanvas(img) {
  const c = document.createElement("canvas");
  c.width = TEX_SIZE;
  c.height = TEX_SIZE;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, TEX_SIZE, TEX_SIZE);

  // Paint clean dark-navy curved glass inside the visor ellipse so dynamic faces swap crisply
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(VISOR_CX, VISOR_CY, VISOR_W * 0.45, VISOR_H * 0.455, 0, 0, Math.PI * 2);
  ctx.clip();
  const grad = ctx.createRadialGradient(
    VISOR_CX - 18,
    VISOR_CY - 8,
    10,
    VISOR_CX,
    VISOR_CY,
    VISOR_H * 0.52
  );
  grad.addColorStop(0, "#152b59");
  grad.addColorStop(0.55, "#0d1b3d");
  grad.addColorStop(1, "#081026");
  ctx.fillStyle = grad;
  ctx.fillRect(VISOR_X, VISOR_Y, VISOR_W, VISOR_H);

  // Subtle top specular glass gleam (toward -X side in rotated UV)
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  ctx.ellipse(VISOR_X + 30, VISOR_CY - 4, 14, 52, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return c;
}

async function loadSharedGamebotGltf() {
  if (_sharedGltfPromise) return _sharedGltfPromise;
  const loader = new GLTFLoader();
  _sharedGltfPromise = loader
    .loadAsync(MODEL_URL)
    .then((gltf) => {
      gltf.scene.traverse((obj) => {
        if (obj.isMesh && obj.material && obj.material.map && obj.material.map.image && !_cleanBaseCanvas) {
          _cleanBaseCanvas = buildCleanBaseCanvas(obj.material.map.image);
        }
      });
      return gltf;
    })
    .catch((err) => {
      _sharedGltfPromise = null;
      throw err;
    });
  return _sharedGltfPromise;
}

// Paints upright face artwork inside the rotated UV visor box (-90deg to match headfront UV layout)
function drawFaceArtwork(ctx, emCtx, emotion, blink, phase) {
  ctx.save();
  ctx.translate(VISOR_CX, VISOR_CY);
  ctx.rotate(-Math.PI / 2);

  if (emCtx) {
    emCtx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);
    emCtx.save();
    emCtx.translate(VISOR_CX, VISOR_CY);
    emCtx.rotate(-Math.PI / 2);
  }

  const drawBoth = (fn) => {
    fn(ctx, false);
    if (emCtx) fn(emCtx, true);
  };

  // Rosy cheek blush
  drawBoth((c, isEm) => {
    const alpha = emotion === "love" ? (isEm ? 0.45 : 0.72) : isEm ? 0.25 : 0.48;
    c.fillStyle = `rgba(244, 114, 182, ${alpha})`;
    c.beginPath();
    c.ellipse(-36, 17, 13, 8, 0, 0, Math.PI * 2);
    c.ellipse(36, 17, 13, 8, 0, 0, Math.PI * 2);
    c.fill();
  });

  const cyan = "#67e8f9";
  const ice = "#e0f7ff";
  const pink = "#f472b6";
  const gold = "#fde047";

  const drawHappyEye = (cx, cy, closedBlink) => {
    drawBoth((c) => {
      c.strokeStyle = cyan;
      c.fillStyle = cyan;
      c.lineCap = "round";
      if (closedBlink) {
        c.lineWidth = 4.6;
        c.beginPath();
        c.arc(cx, cy + 4, 13, Math.PI * 1.12, Math.PI * 1.88);
        c.stroke();
      } else {
        c.beginPath();
        c.ellipse(cx, cy, 13, 15.5, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = ice;
        c.beginPath();
        c.arc(cx - 4.2, cy - 5.2, 4.2, 0, Math.PI * 2);
        c.fill();
      }
    });
  };

  const drawHeart = (cx, cy, scale) => {
    drawBoth((c) => {
      c.save();
      c.translate(cx, cy);
      c.scale(scale, scale);
      c.fillStyle = pink;
      c.beginPath();
      c.moveTo(0, 8);
      c.bezierCurveTo(-15, -2, -14, -15, -5, -14);
      c.bezierCurveTo(-1, -13.5, 0, -9, 0, -9);
      c.bezierCurveTo(0, -9, 1, -13.5, 5, -14);
      c.bezierCurveTo(14, -15, 15, -2, 0, 8);
      c.closePath();
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.75)";
      c.beginPath();
      c.arc(-5, -7, 2.5, 0, Math.PI * 2);
      c.fill();
      c.restore();
    });
  };

  if (emotion === "happy") {
    drawHappyEye(-28, -8, blink);
    drawHappyEye(28, -8, blink);
    drawBoth((c) => {
      c.strokeStyle = cyan;
      c.lineWidth = 4.8;
      c.lineCap = "round";
      c.beginPath();
      c.arc(0, 7, 13, 0.16 * Math.PI, 0.84 * Math.PI);
      c.stroke();
    });
  } else if (emotion === "wink") {
    drawHappyEye(-28, -8, blink);
    drawBoth((c) => {
      c.strokeStyle = cyan;
      c.lineWidth = 4.8;
      c.lineCap = "round";
      // Playful right-eye upward wink arc
      c.beginPath();
      c.arc(28, -4, 13, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
      // Cheeky wide grin
      c.beginPath();
      c.arc(2, 6, 15, 0.14 * Math.PI, 0.86 * Math.PI);
      c.stroke();
    });
  } else if (emotion === "love") {
    const pulse = 1.05 + Math.sin(phase * 6) * 0.12;
    drawHeart(-28, -5, pulse);
    drawHeart(28, -5, pulse);
    drawBoth((c) => {
      c.strokeStyle = pink;
      c.lineWidth = 4.6;
      c.lineCap = "round";
      c.beginPath();
      c.arc(0, 9, 12, 0.18 * Math.PI, 0.82 * Math.PI);
      c.stroke();
    });
  } else if (emotion === "cool") {
    drawBoth((c, isEm) => {
      c.fillStyle = isEm ? "#020617" : "#030712";
      c.strokeStyle = cyan;
      c.lineWidth = 3.5;
      // Left lens
      c.beginPath();
      c.roundRect(-48, -22, 42, 26, 7);
      c.fill();
      c.stroke();
      // Right lens
      c.beginPath();
      c.roundRect(6, -22, 42, 26, 7);
      c.fill();
      c.stroke();
      // Bridge
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(-6, -12);
      c.lineTo(6, -12);
      c.stroke();
      // Diagonal glare bars
      c.strokeStyle = ice;
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(-40, -16);
      c.lineTo(-26, -2);
      c.moveTo(14, -16);
      c.lineTo(28, -2);
      c.stroke();
      // Confident smirk
      c.strokeStyle = cyan;
      c.lineWidth = 4.2;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(-10, 18);
      c.quadraticCurveTo(6, 23, 18, 13);
      c.stroke();
    });
  } else if (emotion === "shock") {
    drawBoth((c) => {
      c.strokeStyle = cyan;
      c.lineWidth = 4.2;
      c.beginPath();
      c.arc(-28, -8, 14.5, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.arc(28, -8, 14.5, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = gold;
      c.beginPath();
      c.arc(-28, -8, 5.2, 0, Math.PI * 2);
      c.arc(28, -8, 5.2, 0, Math.PI * 2);
      c.fill();
      // Rounded O-mouth
      c.fillStyle = cyan;
      c.beginPath();
      c.ellipse(0, 19, 8.5, 11, 0, 0, Math.PI * 2);
      c.fill();
    });
  } else if (emotion === "hype") {
    drawBoth((c) => {
      c.fillStyle = cyan;
      // Determined angled heroic eyes
      c.beginPath();
      c.moveTo(-44, -18);
      c.lineTo(-12, -8);
      c.lineTo(-38, 4);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(44, -18);
      c.lineTo(12, -8);
      c.lineTo(38, 4);
      c.closePath();
      c.fill();
      // Big hype open grin
      c.beginPath();
      c.arc(0, 10, 16, 0, Math.PI);
      c.closePath();
      c.fill();
    });
  } else if (emotion === "laugh") {
    drawBoth((c) => {
      c.strokeStyle = cyan;
      c.lineWidth = 5;
      c.lineCap = "round";
      c.beginPath();
      c.arc(-28, -3, 13, Math.PI * 1.12, Math.PI * 1.88);
      c.stroke();
      c.beginPath();
      c.arc(28, -3, 13, Math.PI * 1.12, Math.PI * 1.88);
      c.stroke();
      c.fillStyle = cyan;
      c.beginPath();
      c.arc(0, 10, 16, 0, Math.PI);
      c.closePath();
      c.fill();
    });
  } else if (emotion === "sleepy") {
    drawBoth((c) => {
      c.strokeStyle = cyan;
      c.lineWidth = 4.4;
      c.lineCap = "round";
      c.beginPath();
      c.arc(-28, -10, 12, 0.12 * Math.PI, 0.88 * Math.PI);
      c.stroke();
      c.beginPath();
      c.arc(28, -10, 12, 0.12 * Math.PI, 0.88 * Math.PI);
      c.stroke();
      // Calm tiny yawn circle
      c.lineWidth = 3.4;
      c.beginPath();
      c.arc(0, 16, 5.5, 0, Math.PI * 2);
      c.stroke();
      // Tiny Z
      c.fillStyle = gold;
      c.font = "900 16px sans-serif";
      c.fillText("z", 34, -22);
    });
  }

  ctx.restore();
  if (emCtx) emCtx.restore();
}

function createCharacterInstance(gltf) {
  const model = SkeletonUtils.clone(gltf.scene);
  const mixer = new THREE.AnimationMixer(model);

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = TEX_SIZE;
  colorCanvas.height = TEX_SIZE;
  const colorCtx = colorCanvas.getContext("2d");
  if (_cleanBaseCanvas) {
    colorCtx.drawImage(_cleanBaseCanvas, 0, 0);
  }

  const emissiveCanvas = document.createElement("canvas");
  emissiveCanvas.width = TEX_SIZE;
  emissiveCanvas.height = TEX_SIZE;
  const emissiveCtx = emissiveCanvas.getContext("2d");

  const colorTex = new THREE.CanvasTexture(colorCanvas);
  colorTex.flipY = false;
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.needsUpdate = true;

  const emissiveTex = new THREE.CanvasTexture(emissiveCanvas);
  emissiveTex.flipY = false;
  emissiveTex.colorSpace = THREE.SRGBColorSpace;
  emissiveTex.needsUpdate = true;

  model.traverse((obj) => {
    if (obj.isMesh && obj.material) {
      const m = obj.material.clone();
      m.map = colorTex;
      m.emissiveMap = emissiveTex;
      m.emissive = new THREE.Color(0xffffff);
      m.emissiveIntensity = 0.65;
      m.roughness = 0.72;
      m.metalness = 0.08;
      obj.material = m;
    }
  });

  const actions = {};
  (gltf.animations || []).forEach((clip) => {
    const act = mixer.clipAction(clip);
    actions[clip.name] = act;
  });

  let activeActionName = null;
  function playAction(name, { loop = true, fade = 0.22, timeScale = 1 } = {}) {
    const targetName = actions[name] ? name : actions.Walk ? "Walk" : Object.keys(actions)[0];
    if (!targetName) return null;
    const next = actions[targetName];
    next.enabled = true;
    next.setEffectiveTimeScale(timeScale);
    next.setEffectiveWeight(1);
    next.clampWhenFinished = !loop;
    next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
    if (activeActionName && actions[activeActionName] && activeActionName !== targetName) {
      const prev = actions[activeActionName];
      next.reset().play();
      prev.crossFadeTo(next, fade, true);
    } else {
      next.reset().play();
    }
    activeActionName = targetName;
    return next;
  }

  let currentEmotion = "happy";
  let lastPaintKey = "";
  let blinkUntil = 0;
  let nextBlinkAt = performance.now() + 2600;

  function updateFace(nowMs) {
    if (nowMs >= nextBlinkAt) {
      blinkUntil = nowMs + 150;
      nextBlinkAt = nowMs + 2400 + Math.random() * 2200;
    }
    const isBlinking = nowMs < blinkUntil;
    const lovePhase = currentEmotion === "love" ? Math.floor(nowMs / 100) : 0;
    const key = `${currentEmotion}|${isBlinking ? 1 : 0}|${lovePhase}`;
    if (key === lastPaintKey) return;
    lastPaintKey = key;

    if (_cleanBaseCanvas) {
      colorCtx.drawImage(_cleanBaseCanvas, VISOR_X, VISOR_Y, VISOR_W, VISOR_H, VISOR_X, VISOR_Y, VISOR_W, VISOR_H);
    }
    drawFaceArtwork(colorCtx, emissiveCtx, currentEmotion, isBlinking, nowMs * 0.001);
    colorTex.needsUpdate = true;
    emissiveTex.needsUpdate = true;
  }

  function setEmotion(emotion) {
    currentEmotion = emotion || "happy";
    lastPaintKey = "";
    updateFace(performance.now());
  }

  updateFace(performance.now());

  return {
    model,
    mixer,
    actions,
    playAction,
    setEmotion,
    updateFace,
    getEmotion: () => currentEmotion,
    getActionName: () => activeActionName,
  };
}

function addStudioLights(scene) {
  const hemi = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.35);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff7ed, 1.45);
  key.position.set(1.8, 2.8, 2.4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x67e8f9, 0.72);
  rim.position.set(-2.0, 1.5, -1.6);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xc4b5fd, 0.45);
  fill.position.set(-1.4, -0.4, 1.5);
  scene.add(fill);
}

// =========================================================
// 1. PROFILE PAGE INTERACTIVE 3D PLAYGROUND STAGE
// =========================================================
async function initProfileStage({
  canvas,
  fallbackEl,
  onActionChange,
  onEmotionChange,
  onSparkle,
} = {}) {
  if (!canvas) return null;
  let gltf;
  try {
    gltf = await loadSharedGamebotGltf();
  } catch (err) {
    console.warn("Gamebot3D Profile load failed, keeping fallback:", err);
    return null;
  }

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  addStudioLights(scene);

  const camera = new THREE.PerspectiveCamera(32, 1.4, 0.1, 20);
  camera.position.set(0, 0.24, 2.32);
  camera.lookAt(0, 0.02, 0);

  const resize = () => {
    const rect = canvas.parentElement?.getBoundingClientRect();
    const w = Math.max(220, Math.round(rect?.width || 300));
    const h = Math.max(180, Math.round(rect?.height || 230));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  // Soft floor contact shadow
  const shadowGeo = new THREE.CircleGeometry(0.32, 24);
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext("2d");
  const sg = sctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  sg.addColorStop(0, "rgba(0,0,0,0.45)");
  sg.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 128, 128);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(shadowCanvas),
    transparent: true,
    depthWrite: false,
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.set(0, -0.495, 0);
  scene.add(shadowMesh);

  // 3D Prop 1: Interactive Gaming Bench / Seat Block (for Sit & Jump Upon!)
  const benchGroup = new THREE.Group();
  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.28, 0.34),
    new THREE.MeshStandardMaterial({ color: 0xd95338, roughness: 0.45, metalness: 0.12 })
  );
  const benchCushion = new THREE.Mesh(
    new THREE.BoxGeometry(0.49, 0.075, 0.37),
    new THREE.MeshStandardMaterial({ color: 0xf7dfc1, roughness: 0.5, metalness: 0.05 })
  );
  benchCushion.position.y = 0.16;
  const benchStar = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.06, 0),
    new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.35, roughness: 0.3 })
  );
  benchStar.position.set(0, 0.0, 0.18);
  benchGroup.add(benchBase, benchCushion, benchStar);
  benchGroup.position.set(0.54, -0.355, 0.02);
  benchGroup.rotation.y = -0.28;
  scene.add(benchGroup);

  // 3D Prop 2: Kicking Glowing Star/Energy Ball
  const orbGroup = new THREE.Group();
  const orbMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.11, 1),
    new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.2,
    })
  );
  const orbRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.145, 0.016, 10, 28),
    new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x38bdf8, emissiveIntensity: 0.6 })
  );
  orbRing.rotation.x = Math.PI * 0.42;
  orbGroup.add(orbMesh, orbRing);
  const orbHome = { x: -0.44, y: -0.375, z: 0.18 };
  orbGroup.position.set(orbHome.x, orbHome.y, orbHome.z);
  scene.add(orbGroup);

  // Rigged Character Instance
  const bot = createCharacterInstance(gltf);
  scene.add(bot.model);

  // Hide static/fallback poster once Three.js canvas is live
  canvas.classList.add("is-ready");
  if (fallbackEl) fallbackEl.style.display = "none";

  let mode = "walk";
  let pinnedEmotion = false;
  let userYawOffset = 0;
  let dragStartX = null;
  let dragMoved = false;
  let posX = 0;
  let posY = 0;
  let targetX = 0;
  let yaw = 0.22;
  let walkDir = 1;
  let sitElapsed = 0;
  let jumpElapsed = 0;
  let kickState = { active: false, phase: 0, vx: 0, vy: 0, vz: 0, px: orbHome.x, py: orbHome.y, pz: orbHome.z, hitDone: false };
  let benchBounce = 0;
  let autoActionTimer = 0;

  const ACTION_DEFAULT_EMOTION = {
    walk: "happy",
    run: "hype",
    sit: "wink",
    kick: "hype",
    jump: "shock",
    dance: "love",
    wave: "laugh",
  };

  function setMode(nextMode, { manual = false, customEmotion = null } = {}) {
    mode = nextMode;
    autoActionTimer = 0;
    if (nextMode === "walk" || nextMode === "run") {
      bot.playAction(nextMode === "run" ? "Run" : "Walk", { loop: true, fade: 0.2 });
    } else if (nextMode === "sit") {
      sitElapsed = 0;
      targetX = 0.50;
      bot.playAction("Walk", { loop: true, fade: 0.18, timeScale: 1.25 });
    } else if (nextMode === "jump") {
      jumpElapsed = 0;
      bot.playAction("Jump", { loop: false, fade: 0.12 });
      onSparkle?.(6);
    } else if (nextMode === "kick") {
      kickState = { active: true, phase: 0, vx: 0, vy: 0, vz: 0, px: orbHome.x, py: orbHome.y, pz: orbHome.z, hitDone: false };
      bot.playAction("Walk", { loop: true, fade: 0.14, timeScale: 1.3 });
    } else if (nextMode === "dance") {
      bot.playAction("Dance", { loop: true, fade: 0.22 });
      onSparkle?.(5);
    } else if (nextMode === "wave") {
      bot.playAction("Wave", { loop: true, fade: 0.2 });
      onSparkle?.(4);
    }

    const chosenEmotion = customEmotion || (!pinnedEmotion ? ACTION_DEFAULT_EMOTION[nextMode] || "happy" : null);
    if (chosenEmotion) {
      bot.setEmotion(chosenEmotion);
      onEmotionChange?.(chosenEmotion);
    }
    onActionChange?.(nextMode, manual);
  }

  function setEmotion(emotion, { pin = true } = {}) {
    if (pin) pinnedEmotion = true;
    bot.setEmotion(emotion);
    onEmotionChange?.(emotion);
  }

  // Interactive Drag-to-Rotate & Tap-to-React
  canvas.addEventListener("pointerdown", (e) => {
    dragStartX = e.clientX;
    dragMoved = false;
  });
  window.addEventListener("pointermove", (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 4) dragMoved = true;
    userYawOffset += dx * 0.012;
    dragStartX = e.clientX;
  });
  window.addEventListener("pointerup", () => {
    if (dragStartX !== null && !dragMoved) {
      const cycle = ["jump", "kick", "sit", "dance", "wave"];
      const next = cycle[Math.floor(Math.random() * cycle.length)];
      pinnedEmotion = false;
      setMode(next, { manual: true });
    }
    dragStartX = null;
  });

  setMode("walk", { manual: false });

  let lastTs = performance.now();
  let rafId = null;

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    const profView = document.getElementById("view-profile");
    if (document.hidden || (profView && !profView.classList.contains("active"))) {
      lastTs = now;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    bot.mixer.update(dt);
    bot.updateFace(now);

    // Subtle prop animations
    orbRing.rotation.y += dt * 1.8;
    orbMesh.rotation.y += dt * 1.2;
    benchStar.rotation.y += dt * 1.5;

    if (benchBounce > 0) {
      benchBounce = Math.max(0, benchBounce - dt * 4);
      benchGroup.position.y = -0.355 - Math.sin(benchBounce * Math.PI) * 0.04;
    }

    if (mode === "walk" || mode === "run") {
      const speed = mode === "run" ? 0.56 : 0.34;
      posX += walkDir * speed * dt;
      posY += (0 - posY) * Math.min(1, dt * 10);
      if (posX > 0.16) walkDir = -1;
      if (posX < -0.58) walkDir = 1;
      const desiredYaw = walkDir > 0 ? 0.85 : -0.85;
      yaw += (desiredYaw - yaw) * Math.min(1, dt * 7);
    } else if (mode === "sit") {
      sitElapsed += dt;
      const dx = 0.52 - posX;
      if (Math.abs(dx) > 0.04 && sitElapsed < 1.2) {
        posX += Math.sign(dx) * Math.min(Math.abs(dx), 0.55 * dt);
        yaw += ((dx > 0 ? 0.9 : -0.9) - yaw) * Math.min(1, dt * 8);
      } else {
        if (bot.getActionName() !== "Sit") {
          bot.playAction("Sit", { loop: true, fade: 0.22 });
          benchBounce = 1;
          onSparkle?.(5);
        }
        posX += (0.50 - posX) * Math.min(1, dt * 8);
        posY += (0.17 - posY) * Math.min(1, dt * 8);
        yaw += (-0.28 - yaw) * Math.min(1, dt * 6);
      }
    } else if (mode === "jump") {
      jumpElapsed += dt;
      // Jump up onto bench & settle or celebratory mid-stage arc
      if (jumpElapsed < 0.72) {
        const u = jumpElapsed / 0.72;
        posX += (0.48 * u + posX * (1 - u) - posX) * Math.min(1, dt * 8);
        posY = Math.sin(u * Math.PI) * 0.44 + (u > 0.5 ? 0.33 * (u - 0.5) * 2 : 0);
        yaw += (-0.22 - yaw) * Math.min(1, dt * 6);
      } else if (jumpElapsed < 1.35) {
        if (jumpElapsed - dt < 0.72) {
          benchBounce = 1;
          bot.setEmotion("happy");
          onEmotionChange?.("happy");
        }
        posX += (0.48 - posX) * Math.min(1, dt * 10);
        posY += (0.33 - posY) * Math.min(1, dt * 10);
        if (bot.getActionName() !== "Wave") bot.playAction("Wave", { loop: true, fade: 0.18 });
      } else if (jumpElapsed < 1.95) {
        if (jumpElapsed - dt < 1.35) bot.playAction("Jump", { loop: false, fade: 0.12 });
        const u = (jumpElapsed - 1.35) / 0.6;
        posX += (0 - posX) * Math.min(1, dt * 4);
        posY = Math.max(0, 0.33 * (1 - u) + Math.sin(u * Math.PI) * 0.26);
      } else {
        posY = 0;
        setMode("walk", { manual: false });
      }
    } else if (mode === "kick") {
      kickState.phase += dt;
      const walkToOrbX = orbHome.x + 0.22;
      if (!kickState.hitDone && kickState.phase < 0.55) {
        const dx = walkToOrbX - posX;
        posX += Math.sign(dx) * Math.min(Math.abs(dx), 0.75 * dt);
        posY += (0 - posY) * Math.min(1, dt * 10);
        yaw += (-1.15 - yaw) * Math.min(1, dt * 10);
        if (Math.abs(dx) < 0.08 && bot.getActionName() !== "Kick") {
          bot.playAction("Kick", { loop: false, fade: 0.1 });
        }
      } else if (!kickState.hitDone) {
        if (bot.getActionName() !== "Kick") bot.playAction("Kick", { loop: false, fade: 0.1 });
        yaw += (-1.15 - yaw) * Math.min(1, dt * 10);
        if (kickState.phase >= 0.72) {
          kickState.hitDone = true;
          kickState.vx = -1.65;
          kickState.vy = 1.65;
          kickState.vz = 0.35;
          onSparkle?.(9);
        }
      } else {
        // Ball flight physics inside stage
        kickState.vy -= 4.8 * dt;
        kickState.px += kickState.vx * dt;
        kickState.py += kickState.vy * dt;
        kickState.pz += kickState.vz * dt;
        if (kickState.py < -0.375) {
          kickState.py = -0.375;
          kickState.vy = Math.abs(kickState.vy) * 0.58;
          kickState.vx *= 0.72;
        }
        if (kickState.px < -0.92 || kickState.px > 0.22) {
          kickState.vx *= -0.78;
          kickState.px = Math.max(-0.92, Math.min(0.22, kickState.px));
        }
        orbGroup.rotation.z -= kickState.vx * dt * 8;
        if (kickState.phase > 1.9) {
          orbGroup.position.set(orbHome.x, orbHome.y, orbHome.z);
          setMode("walk", { manual: false });
        }
      }
      if (kickState.hitDone) {
        orbGroup.position.set(kickState.px, kickState.py, kickState.pz);
      }
    } else if (mode === "dance" || mode === "wave") {
      posX += (0 - posX) * Math.min(1, dt * 5);
      posY += (0 - posY) * Math.min(1, dt * 8);
      const targetYaw = mode === "dance" ? Math.sin(now * 0.0024) * 0.45 : 0.12;
      yaw += (targetYaw - yaw) * Math.min(1, dt * 6);
    }

    // Gentle auto showcase cycle when user isn't locking Dance/Sit/Wave manually
    autoActionTimer += dt;
    if (mode === "walk" && autoActionTimer > 6.8 && dragStartX === null) {
      const showcase = ["sit", "kick", "jump", "dance", "wave"];
      const pick = showcase[Math.floor(Math.random() * showcase.length)];
      pinnedEmotion = false;
      setMode(pick, { manual: false });
      if (pick === "dance" || pick === "wave" || pick === "sit") {
        setTimeout(() => {
          if (mode === pick && dragStartX === null) setMode("walk", { manual: false });
        }, 3600);
      }
    }

    // Smooth decay of drag rotation offset when dancing/walking
    if (dragStartX === null && Math.abs(userYawOffset) > 0.002 && (mode === "walk" || mode === "kick")) {
      userYawOffset *= 1 - Math.min(0.15, dt * 1.6);
    }

    bot.model.position.set(posX, posY, 0);
    bot.model.rotation.y = yaw + userYawOffset;
    shadowMesh.position.x = posX;
    const shScale = Math.max(0.45, 1.0 - posY * 0.9);
    shadowMesh.scale.set(shScale, shScale, shScale);

    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(tick);

  return {
    setMode,
    setEmotion,
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      renderer.dispose();
    },
  };
}

// =========================================================
// 2. SITE-WIDE MINI INTERACTIVE BUDDY (PLAYS WITH ICONS ACROSS ENTIRE WEBSITE)
// =========================================================
async function initSiteCompanion({
  overlayEl,
  wrapEl,
  canvas,
  bubbleEl,
  toggleBtn,
  onNavigateProfile,
} = {}) {
  if (!canvas || !wrapEl || !overlayEl) return null;
  let gltf;
  try {
    gltf = await loadSharedGamebotGltf();
  } catch (err) {
    return null;
  }

  let enabled = localStorage.getItem("gamebot_buddy_enabled") !== "false";
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(124, 124, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  addStudioLights(scene);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 15);
  camera.position.set(0, 0.24, 1.98);
  camera.lookAt(0, 0.04, 0);

  const bot = createCharacterInstance(gltf);
  scene.add(bot.model);

  // Kicked playful mini icon DOM element inside overlay
  const kickedEl = document.createElement("div");
  kickedEl.className = "site-mascot-kicked-icon hidden";
  overlayEl.appendChild(kickedEl);

  const vw = () => window.innerWidth || document.documentElement.clientWidth || 1024;
  const vh = () => window.innerHeight || document.documentElement.clientHeight || 768;

  let curX = Math.max(24, vw() - 150);
  let curY = Math.max(120, vh() - 210);
  let srcX = curX;
  let srcY = curY;
  let dstX = curX;
  let dstY = curY;
  let moveElapsed = 0;
  let moveDuration = 1.2;
  let yaw = -0.35;
  let stateName = "walk"; // walk | travel | sit | kick | dance | wave
  let stateTimer = 0;
  let targetElement = null;
  let kickedPhysics = null;
  let speechTimer = null;

  function say(text, duration = 2600) {
    if (!bubbleEl) return;
    bubbleEl.textContent = text;
    bubbleEl.classList.add("show");
    if (speechTimer) clearTimeout(speechTimer);
    speechTimer = setTimeout(() => bubbleEl.classList.remove("show"), duration);
  }

  function updateVisibility() {
    const matchOpen = document.getElementById("view-match")?.classList.contains("active");
    const profOpen = document.getElementById("view-profile")?.classList.contains("active");
    const hidden = !enabled || matchOpen || profOpen;
    wrapEl.classList.toggle("is-hidden", hidden);
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-sleeping", !enabled);
      toggleBtn.title = enabled ? "Starry Buddy Active (Tap to rest)" : "Summon Starry Buddy";
      const lbl = toggleBtn.querySelector(".smb-lbl");
      if (lbl) lbl.textContent = enabled ? "Buddy" : "Sleep";
    }
    return !hidden;
  }

  toggleBtn?.addEventListener("click", () => {
    enabled = !enabled;
    localStorage.setItem("gamebot_buddy_enabled", String(enabled));
    if (enabled) {
      bot.setEmotion("happy");
      bot.playAction("Wave", { loop: true });
      say("I'm awake! Let's play! ✨", 2200);
    }
    updateVisibility();
  });

  function findInteractiveTarget() {
    const activeView = document.querySelector(".view.active");
    if (!activeView) return null;
    const candidates = Array.from(
      activeView.querySelectorAll(
        ".hub-shortcut-btn, .arena-mode-card, .custom-game-card, .cat-filter-btn, .comm-card, .arena-tourn-row, .leaderboard-row, .ranks-sage-promo, .cgc-icon, .atr-icon, .hero-card"
      )
    ).filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 30 && r.height > 24 && r.top > 98 && r.top < vh() - 115 && r.left > 10 && r.right < vw() - 10;
    });
    if (!candidates.length) return null;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    const rect = pick.getBoundingClientRect();
    // Perch neatly near top-right or center edge of that icon/card
    const px = Math.max(12, Math.min(vw() - 134, rect.left + Math.min(rect.width * 0.55, 86) - 52));
    const py = Math.max(72, Math.min(vh() - 196, rect.top - 96));
    return { el: pick, x: px, y: py, label: pick.dataset?.game || pick.querySelector(".cgc-title,.hsb-lbl,.arena-card-title")?.textContent?.trim() || "icon" };
  }

  function startNextBehavior() {
    if (!updateVisibility()) return;
    const roll = Math.random();
    const tgt = findInteractiveTarget();

    if (tgt && roll < 0.42) {
      // Jump up onto an icon/card and sit on it!
      targetElement = tgt.el;
      srcX = curX;
      srcY = curY;
      dstX = tgt.x;
      dstY = tgt.y;
      moveElapsed = 0;
      moveDuration = Math.max(0.75, Math.min(1.5, Math.hypot(dstX - srcX, dstY - srcY) / 280));
      stateName = "jump_to_sit";
      stateTimer = 0;
      bot.setEmotion("shock");
      bot.playAction("Jump", { loop: false, fade: 0.12 });
    } else if (roll < 0.68) {
      // Kick a mini floating game icon across screen!
      targetElement = null;
      stateName = "kick";
      stateTimer = 0;
      bot.setEmotion("hype");
      bot.playAction("Kick", { loop: false, fade: 0.12 });
      const icons = ["⚽", "🪙", "⭐", "🎮", "🏆"];
      kickedEl.textContent = icons[Math.floor(Math.random() * icons.length)];
      kickedEl.classList.remove("hidden");
      const dir = curX > vw() * 0.5 ? -1 : 1;
      yaw = dir > 0 ? 0.85 : -0.85;
      kickedPhysics = {
        started: false,
        x: curX + 62 + dir * 20,
        y: curY + 86,
        vx: dir * (240 + Math.random() * 140),
        vy: -380 - Math.random() * 120,
        rot: 0,
      };
      kickedEl.style.transform = `translate3d(${kickedPhysics.x}px, ${kickedPhysics.y}px, 0)`;
      say("Power Kick! 💥", 1800);
    } else if (roll < 0.86) {
      // Groove dance with cute face
      targetElement = null;
      stateName = "dance";
      stateTimer = 0;
      const emos = ["love", "laugh", "cool"];
      bot.setEmotion(emos[Math.floor(Math.random() * emos.length)]);
      bot.playAction("Dance", { loop: true, fade: 0.2 });
      say("Vibe check! ♪", 2200);
    } else {
      // Walk along safe shelf / bottom lane
      targetElement = null;
      srcX = curX;
      srcY = curY;
      dstX = Math.max(18, Math.min(vw() - 142, 40 + Math.random() * (vw() - 210)));
      dstY = Math.max(vh() - 218, 130);
      moveElapsed = 0;
      moveDuration = Math.max(1.2, Math.abs(dstX - srcX) / 140);
      stateName = "walk";
      stateTimer = 0;
      bot.setEmotion("happy");
      bot.playAction("Walk", { loop: true, fade: 0.2 });
    }
  }

  // Interactive tap on Buddy!
  wrapEl.addEventListener("click", (e) => {
    e.stopPropagation();
    const quips = [
      "Boop! Want a 3D stunt?",
      "Sitting & vibing! ✨",
      "Check out Profile 3D Stage!",
      "Ready to play & win! 🎮",
    ];
    stateName = "wave";
    stateTimer = 0;
    const emos = ["love", "wink", "laugh", "cool"];
    bot.setEmotion(emos[Math.floor(Math.random() * emos.length)]);
    bot.playAction("Wave", { loop: true, fade: 0.16 });
    say(quips[Math.floor(Math.random() * quips.length)], 2200);
  });

  bot.setEmotion("happy");
  bot.playAction("Wave", { loop: true });
  setTimeout(() => {
    if (updateVisibility()) say("Hi! Tap any icon or me! ✨", 2800);
  }, 1600);

  let lastTs = performance.now();
  let rafId = null;

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (document.hidden || !updateVisibility()) {
      lastTs = now;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    bot.mixer.update(dt);
    bot.updateFace(now);
    stateTimer += dt;

    if (stateName === "jump_to_sit") {
      moveElapsed += dt;
      const u = Math.min(1, moveElapsed / moveDuration);
      const ease = u * (2 - u);
      curX = srcX + (dstX - srcX) * ease;
      curY = srcY + (dstY - srcY) * ease - Math.sin(u * Math.PI) * 58;
      const desiredYaw = dstX > srcX + 10 ? 0.5 : dstX < srcX - 10 ? -0.5 : 0;
      yaw += (desiredYaw - yaw) * Math.min(1, dt * 8);
      if (u >= 1) {
        stateName = "sit";
        stateTimer = 0;
        bot.playAction("Sit", { loop: true, fade: 0.2 });
        bot.setEmotion(Math.random() > 0.45 ? "wink" : "happy");
        say("Comfy spot! ✨", 2200);
        if (targetElement) {
          targetElement.classList.add("mascot-icon-perched");
          setTimeout(() => targetElement?.classList.remove("mascot-icon-perched"), 700);
        }
      }
    } else if (stateName === "sit") {
      yaw += (0.16 - yaw) * Math.min(1, dt * 5);
      if (targetElement) {
        const r = targetElement.getBoundingClientRect();
        if (r.top < 86 || r.top > vh() - 90) {
          startNextBehavior();
          return;
        }
        const perchY = Math.max(72, Math.min(vh() - 196, r.top - 96));
        curY += (perchY - curY) * Math.min(1, dt * 10);
      }
      if (stateTimer > 3.8) {
        startNextBehavior();
      }
    } else if (stateName === "kick") {
      if (kickedPhysics) {
        if (!kickedPhysics.started && stateTimer > 0.25) {
          kickedPhysics.started = true;
        }
        if (kickedPhysics.started) {
          kickedPhysics.vy += 980 * dt;
          kickedPhysics.x += kickedPhysics.vx * dt;
          kickedPhysics.y += kickedPhysics.vy * dt;
          kickedPhysics.rot += 540 * dt;
          kickedEl.style.transform = `translate3d(${kickedPhysics.x}px, ${kickedPhysics.y}px, 0) rotate(${kickedPhysics.rot}deg)`;
          if (kickedPhysics.y > vh() + 40) {
            kickedEl.classList.add("hidden");
            kickedPhysics = null;
          }
        }
      }
      if (stateTimer > 1.8) {
        kickedEl.classList.add("hidden");
        kickedPhysics = null;
        startNextBehavior();
      }
    } else if (stateName === "walk") {
      moveElapsed += dt;
      const u = Math.min(1, moveElapsed / moveDuration);
      curX = srcX + (dstX - srcX) * u;
      curY = srcY + (dstY - srcY) * u;
      const desiredYaw = dstX > srcX + 8 ? 0.78 : -0.78;
      yaw += (desiredYaw - yaw) * Math.min(1, dt * 8);
      if (u >= 1) {
        startNextBehavior();
      }
    } else if (stateName === "dance" || stateName === "wave") {
      yaw = Math.sin(now * 0.0028) * 0.35;
      if (stateTimer > 3.4) {
        startNextBehavior();
      }
    }

    bot.model.rotation.y = yaw;
    wrapEl.style.transform = `translate3d(${Math.round(curX)}px, ${Math.round(curY)}px, 0)`;
    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(tick);

  return {
    say,
    updateVisibility,
    triggerBehavior: startNextBehavior,
    react: (emotion = "love", action = "Dance", line = "Nice!!") => {
      if (!updateVisibility()) return;
      stateName = action === "Kick" ? "kick" : action === "Dance" ? "dance" : "wave";
      stateTimer = 0;
      bot.setEmotion(emotion);
      bot.playAction(action, { loop: action !== "Kick", fade: 0.16 });
      if (line) say(line, 2200);
    },
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      kickedEl.remove();
      renderer.dispose();
    },
  };
}

window.Gamebot3D = {
  initProfileStage,
  initSiteCompanion,
};
window.dispatchEvent(new CustomEvent("gamebot3d:ready"));
