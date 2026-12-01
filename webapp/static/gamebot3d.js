import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

const TEX_SIZE = 1024;

const MODEL_CONFIGS = {
  tall: {
    url: "/static/gamebot_rigged.glb?v=20261202_2",
    visor: {
      x: 230,
      y: 345,
      w: 141,
      h: 176,
      cx: 300.5,
      cy: 433,
      rot: -Math.PI / 2,
      rxMul: 0.45,
      ryMul: 0.455,
      drawScale: 1.0,
    },
    scale: 1.0,
    baseY: 0.0,
    sitY: 0.17,
    jumpBenchY: 0.33,
  },
  chibi: {
    url: "/static/chibi_rigged.glb?v=20261202_2",
    visor: {
      x: 388,
      y: 456,
      w: 180,
      h: 264,
      cx: 478,
      cy: 588,
      rot: Math.PI / 2,
      rxMul: 0.46,
      ryMul: 0.46,
      drawScale: 1.12,
    },
    scale: 0.62,
    baseY: -0.5,
    sitY: 0.21,
    jumpBenchY: 0.33,
  },
};

const _modelCache = {};

function buildCleanBaseCanvas(img, visor) {
  const c = document.createElement("canvas");
  c.width = TEX_SIZE;
  c.height = TEX_SIZE;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, TEX_SIZE, TEX_SIZE);

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(visor.cx, visor.cy, visor.w * visor.rxMul, visor.h * visor.ryMul, 0, 0, Math.PI * 2);
  ctx.clip();
  const grad = ctx.createRadialGradient(
    visor.cx - 16,
    visor.cy - 8,
    10,
    visor.cx,
    visor.cy,
    Math.max(visor.w, visor.h) * 0.55
  );
  grad.addColorStop(0, "#152b59");
  grad.addColorStop(0.55, "#0d1b3d");
  grad.addColorStop(1, "#081026");
  ctx.fillStyle = grad;
  ctx.fillRect(visor.x, visor.y, visor.w, visor.h);

  ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
  ctx.beginPath();
  ctx.ellipse(visor.cx - visor.w * 0.18, visor.cy - 4, 14, 48, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return c;
}

async function loadModelPackage(key) {
  const cfg = MODEL_CONFIGS[key] || MODEL_CONFIGS.tall;
  if (_modelCache[key]) return _modelCache[key];

  const loader = new GLTFLoader();
  _modelCache[key] = loader
    .loadAsync(cfg.url)
    .then((gltf) => {
      let cleanBase = null;
      gltf.scene.traverse((obj) => {
        if (obj.isMesh && obj.material && obj.material.map && obj.material.map.image && !cleanBase) {
          cleanBase = buildCleanBaseCanvas(obj.material.map.image, cfg.visor);
        }
      });
      return { key, cfg, gltf, cleanBase };
    })
    .catch((err) => {
      delete _modelCache[key];
      throw err;
    });
  return _modelCache[key];
}

function drawFaceArtwork(ctx, emCtx, visor, emotion, blink, phase) {
  ctx.save();
  ctx.translate(visor.cx, visor.cy);
  ctx.rotate(visor.rot);
  ctx.scale(visor.drawScale || 1, visor.drawScale || 1);

  if (emCtx) {
    emCtx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);
    emCtx.save();
    emCtx.translate(visor.cx, visor.cy);
    emCtx.rotate(visor.rot);
    emCtx.scale(visor.drawScale || 1, visor.drawScale || 1);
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
      c.beginPath();
      c.arc(28, -4, 13, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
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
      c.beginPath();
      c.roundRect(-48, -22, 42, 26, 7);
      c.fill();
      c.stroke();
      c.beginPath();
      c.roundRect(6, -22, 42, 26, 7);
      c.fill();
      c.stroke();
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(-6, -12);
      c.lineTo(6, -12);
      c.stroke();
      c.strokeStyle = ice;
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(-40, -16);
      c.lineTo(-26, -2);
      c.moveTo(14, -16);
      c.lineTo(28, -2);
      c.stroke();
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
      c.fillStyle = cyan;
      c.beginPath();
      c.ellipse(0, 19, 8.5, 11, 0, 0, Math.PI * 2);
      c.fill();
    });
  } else if (emotion === "hype") {
    drawBoth((c) => {
      c.fillStyle = cyan;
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
      c.lineWidth = 3.4;
      c.beginPath();
      c.arc(0, 16, 5.5, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = gold;
      c.font = "900 16px sans-serif";
      c.fillText("z", 34, -22);
    });
  }

  ctx.restore();
  if (emCtx) emCtx.restore();
}

function createCharacterInstance(pkg) {
  const { key, cfg, gltf, cleanBase } = pkg;
  const inner = SkeletonUtils.clone(gltf.scene);
  inner.scale.setScalar(cfg.scale);
  inner.position.y = cfg.baseY;

  const model = new THREE.Group();
  model.add(inner);

  const mixer = new THREE.AnimationMixer(inner);

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = TEX_SIZE;
  colorCanvas.height = TEX_SIZE;
  const colorCtx = colorCanvas.getContext("2d");
  if (cleanBase) {
    colorCtx.drawImage(cleanBase, 0, 0);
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

  inner.traverse((obj) => {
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
    actions[clip.name] = mixer.clipAction(clip);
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
  let nextBlinkAt = performance.now() + 2400 + Math.random() * 1400;

  function updateFace(nowMs) {
    if (nowMs >= nextBlinkAt) {
      blinkUntil = nowMs + 150;
      nextBlinkAt = nowMs + 2400 + Math.random() * 2200;
    }
    const isBlinking = nowMs < blinkUntil;
    const lovePhase = currentEmotion === "love" ? Math.floor(nowMs / 100) : 0;
    const paintKey = `${currentEmotion}|${isBlinking ? 1 : 0}|${lovePhase}`;
    if (paintKey === lastPaintKey) return;
    lastPaintKey = paintKey;

    if (cleanBase) {
      const v = cfg.visor;
      colorCtx.drawImage(cleanBase, v.x, v.y, v.w, v.h, v.x, v.y, v.w, v.h);
    }
    drawFaceArtwork(colorCtx, emissiveCtx, cfg.visor, currentEmotion, isBlinking, nowMs * 0.001);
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
    key,
    cfg,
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

function makeFloorShadowMesh(scene) {
  const shadowGeo = new THREE.CircleGeometry(0.32, 24);
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext("2d");
  const sg = sctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  sg.addColorStop(0, "rgba(0,0,0,0.42)");
  sg.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 128, 128);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(shadowCanvas),
    transparent: true,
    depthWrite: false,
  });
  const m = new THREE.Mesh(shadowGeo, shadowMat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(0, -0.495, 0);
  scene.add(m);
  return m;
}

// =========================================================
// 1. PROFILE PAGE INTERACTIVE 3D PLAYGROUND (TALL / CHIBI / BOTH DUO)
// =========================================================
async function initProfileStage({
  canvas,
  fallbackEl,
  onActionChange,
  onEmotionChange,
  onVariantChange,
  onSparkle,
} = {}) {
  if (!canvas) return null;

  let tallPkg;
  try {
    tallPkg = await loadModelPackage("tall");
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
  camera.position.set(0, 0.24, 2.38);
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

  const shadowMain = makeFloorShadowMesh(scene);
  const shadowChibi = makeFloorShadowMesh(scene);
  shadowChibi.visible = false;

  // 3D Prop 1: Interactive Gaming Bench / Seat Block (Sit & Jump Upon!)
  const benchGroup = new THREE.Group();
  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.28, 0.34),
    new THREE.MeshStandardMaterial({ color: 0xd95338, roughness: 0.45, metalness: 0.12 })
  );
  const benchCushion = new THREE.Mesh(
    new THREE.BoxGeometry(0.51, 0.075, 0.37),
    new THREE.MeshStandardMaterial({ color: 0xf7dfc1, roughness: 0.5, metalness: 0.05 })
  );
  benchCushion.position.y = 0.16;
  const benchStar = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.06, 0),
    new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.35, roughness: 0.3 })
  );
  benchStar.position.set(0, 0.0, 0.18);
  benchGroup.add(benchBase, benchCushion, benchStar);
  benchGroup.position.set(0.56, -0.355, 0.02);
  benchGroup.rotation.y = -0.28;
  scene.add(benchGroup);

  // 3D Prop 2: Kicking Glowing Star Orb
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
  const orbHome = { x: -0.46, y: -0.375, z: 0.18 };
  orbGroup.position.set(orbHome.x, orbHome.y, orbHome.z);
  scene.add(orbGroup);

  let tallBot = createCharacterInstance(tallPkg);
  let chibiBot = null;
  scene.add(tallBot.model);

  canvas.classList.add("is-ready");
  if (fallbackEl) fallbackEl.style.display = "none";

  let variant = localStorage.getItem("gamebot_character_mode") || "duo"; // tall | chibi | duo
  let mode = "walk";
  let currentEmotion = "happy";
  let pinnedEmotion = false;
  let userYawOffset = 0;
  let dragStartX = null;
  let dragMoved = false;

  let posX = 0;
  let posY = 0;
  let yaw = 0.22;
  let walkDir = 1;
  let cPosX = -0.36;
  let cPosY = 0;
  let cYaw = 0.25;
  let cWalkDir = -1;

  let sitElapsed = 0;
  let jumpElapsed = 0;
  let kickState = { active: false, phase: 0, vx: 0, vy: 0, vz: 0, px: orbHome.x, py: orbHome.y, pz: orbHome.z, hitDone: false };
  let benchBounce = 0;
  let autoActionTimer = 0;

  const ACTION_DEFAULT_EMOTION = {
    idle: "happy",
    walk: "happy",
    sit: "wink",
    kick: "hype",
    jump: "shock",
    dance: "love",
    wave: "laugh",
  };

  function getActiveBots() {
    if (variant === "chibi") return chibiBot ? [chibiBot] : [tallBot];
    if (variant === "duo") return chibiBot ? [tallBot, chibiBot] : [tallBot];
    return [tallBot];
  }

  async function ensureChibiLoaded() {
    if (chibiBot) return chibiBot;
    try {
      const pkg = await loadModelPackage("chibi");
      chibiBot = createCharacterInstance(pkg);
      chibiBot.setEmotion(currentEmotion);
      scene.add(chibiBot.model);
      applyVariantVisibility();
      playBothClip(mode === "walk" ? "Walk" : mode[0].toUpperCase() + mode.slice(1));
      return chibiBot;
    } catch (_) {
      return null;
    }
  }

  function applyVariantVisibility() {
    const showTall = variant === "tall" || variant === "duo" || !chibiBot;
    const showChibi = (variant === "chibi" || variant === "duo") && Boolean(chibiBot);
    tallBot.model.visible = showTall;
    shadowMain.visible = showTall;
    if (chibiBot) {
      chibiBot.model.visible = showChibi;
      shadowChibi.visible = showChibi;
    }
  }

  function playBothClip(clipName, opts = { loop: true, fade: 0.22, timeScale: 1 }) {
    getActiveBots().forEach((b) => b.playAction(clipName, opts));
  }

  function setVariant(nextVar) {
    variant = nextVar === "tall" || nextVar === "chibi" || nextVar === "duo" ? nextVar : "duo";
    localStorage.setItem("gamebot_character_mode", variant);
    if (variant !== "tall" && !chibiBot) {
      ensureChibiLoaded();
    }
    applyVariantVisibility();
    setMode(mode, { manual: false });
    onVariantChange?.(variant);
  }

  function setMode(nextMode, { manual = false, customEmotion = null } = {}) {
    mode = nextMode;
    autoActionTimer = 0;
    if (nextMode === "idle") {
      playBothClip("Idle", { loop: true, fade: 0.24 });
    } else if (nextMode === "walk") {
      playBothClip("Walk", { loop: true, fade: 0.22 });
    } else if (nextMode === "sit") {
      sitElapsed = 0;
      playBothClip("Walk", { loop: true, fade: 0.18, timeScale: 1.1 });
    } else if (nextMode === "jump") {
      jumpElapsed = 0;
      playBothClip("Jump", { loop: false, fade: 0.12 });
      onSparkle?.(6);
    } else if (nextMode === "kick") {
      kickState = { active: true, phase: 0, vx: 0, vy: 0, vz: 0, px: orbHome.x, py: orbHome.y, pz: orbHome.z, hitDone: false };
      playBothClip("Walk", { loop: true, fade: 0.16, timeScale: 1.1 });
    } else if (nextMode === "dance") {
      playBothClip("Dance", { loop: true, fade: 0.22 });
      onSparkle?.(5);
    } else if (nextMode === "wave") {
      playBothClip("Wave", { loop: true, fade: 0.2 });
      onSparkle?.(4);
    }

    const chosenEmotion = customEmotion || (!pinnedEmotion ? ACTION_DEFAULT_EMOTION[nextMode] || "happy" : null);
    if (chosenEmotion) {
      currentEmotion = chosenEmotion;
      getActiveBots().forEach((b) => b.setEmotion(chosenEmotion));
      onEmotionChange?.(chosenEmotion);
    }
    onActionChange?.(nextMode, manual);
  }

  function setEmotion(emotion, { pin = true } = {}) {
    if (pin) pinnedEmotion = true;
    currentEmotion = emotion || "happy";
    tallBot.setEmotion(currentEmotion);
    chibiBot?.setEmotion(currentEmotion);
    onEmotionChange?.(currentEmotion);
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

  if (variant !== "tall") ensureChibiLoaded();
  applyVariantVisibility();
  onVariantChange?.(variant);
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
    const active = getActiveBots();
    active.forEach((b) => {
      b.mixer.update(dt);
      b.updateFace(now);
    });

    orbRing.rotation.y += dt * 1.8;
    orbMesh.rotation.y += dt * 1.2;
    benchStar.rotation.y += dt * 1.5;

    if (benchBounce > 0) {
      benchBounce = Math.max(0, benchBounce - dt * 4);
      benchGroup.position.y = -0.355 - Math.sin(benchBounce * Math.PI) * 0.04;
    }

    const primary = variant === "chibi" && chibiBot ? chibiBot : tallBot;
    const isDuo = variant === "duo" && Boolean(chibiBot);

    if (mode === "idle") {
      const tgtX = isDuo ? -0.22 : 0;
      posX += (tgtX - posX) * Math.min(1, dt * 6);
      posY += (0 - posY) * Math.min(1, dt * 8);
      yaw += (0.14 - yaw) * Math.min(1, dt * 6);
      if (isDuo) {
        cPosX += (0.20 - cPosX) * Math.min(1, dt * 6);
        cPosY += (0 - cPosY) * Math.min(1, dt * 8);
        cYaw += (-0.18 - cYaw) * Math.min(1, dt * 6);
      }
    } else if (mode === "walk") {
      posX += walkDir * 0.30 * dt;
      posY += (0 - posY) * Math.min(1, dt * 10);
      if (posX > 0.16) walkDir = -1;
      if (posX < -0.58) walkDir = 1;
      yaw += ((walkDir > 0 ? 0.85 : -0.85) - yaw) * Math.min(1, dt * 7);
      if (isDuo) {
        cPosX += cWalkDir * 0.24 * dt;
        cPosY += (0 - cPosY) * Math.min(1, dt * 10);
        if (cPosX > 0.22) cWalkDir = -1;
        if (cPosX < -0.62) cWalkDir = 1;
        cYaw += ((cWalkDir > 0 ? 0.82 : -0.82) - cYaw) * Math.min(1, dt * 7);
      }
    } else if (mode === "sit") {
      sitElapsed += dt;
      const dx = 0.52 - posX;
      if (Math.abs(dx) > 0.04 && sitElapsed < 1.2) {
        posX += Math.sign(dx) * Math.min(Math.abs(dx), 0.50 * dt);
        yaw += ((dx > 0 ? 0.9 : -0.9) - yaw) * Math.min(1, dt * 8);
      } else {
        if (primary.getActionName() !== "Sit") {
          primary.playAction("Sit", { loop: true, fade: 0.22 });
          benchBounce = 1;
          onSparkle?.(5);
        }
        posX += (0.52 - posX) * Math.min(1, dt * 8);
        posY += (primary.cfg.sitY - posY) * Math.min(1, dt * 8);
        yaw += (-0.28 - yaw) * Math.min(1, dt * 6);
      }
      if (isDuo) {
        if (chibiBot.getActionName() !== "Sit") chibiBot.playAction("Sit", { loop: true, fade: 0.24 });
        cPosX += (-0.18 - cPosX) * Math.min(1, dt * 5);
        cPosY += (0 - cPosY) * Math.min(1, dt * 8);
        cYaw += (0.24 - cYaw) * Math.min(1, dt * 6);
      }
    } else if (mode === "jump") {
      jumpElapsed += dt;
      if (jumpElapsed < 0.72) {
        const u = jumpElapsed / 0.72;
        posX += (0.48 * u + posX * (1 - u) - posX) * Math.min(1, dt * 8);
        posY = Math.sin(u * Math.PI) * 0.44 + (u > 0.5 ? primary.cfg.jumpBenchY * (u - 0.5) * 2 : 0);
        yaw += (-0.22 - yaw) * Math.min(1, dt * 6);
        if (isDuo) {
          cPosX += (-0.26 - cPosX) * Math.min(1, dt * 6);
          cPosY = Math.sin(u * Math.PI) * 0.36;
          cYaw += (0.22 - cYaw) * Math.min(1, dt * 6);
        }
      } else if (jumpElapsed < 1.35) {
        if (jumpElapsed - dt < 0.72) {
          benchBounce = 1;
          active.forEach((b) => b.setEmotion("happy"));
          onEmotionChange?.("happy");
        }
        posX += (0.48 - posX) * Math.min(1, dt * 10);
        posY += (primary.cfg.jumpBenchY - posY) * Math.min(1, dt * 10);
        if (primary.getActionName() !== "Wave") primary.playAction("Wave", { loop: true, fade: 0.18 });
        if (isDuo && chibiBot.getActionName() !== "Dance") chibiBot.playAction("Dance", { loop: true, fade: 0.18 });
      } else if (jumpElapsed < 1.95) {
        if (jumpElapsed - dt < 1.35) playBothClip("Jump", { loop: false, fade: 0.12 });
        const u = (jumpElapsed - 1.35) / 0.6;
        posX += (0 - posX) * Math.min(1, dt * 4);
        posY = Math.max(0, primary.cfg.jumpBenchY * (1 - u) + Math.sin(u * Math.PI) * 0.26);
        if (isDuo) cPosY = Math.sin(u * Math.PI) * 0.22;
      } else {
        posY = 0;
        cPosY = 0;
        setMode("walk", { manual: false });
      }
    } else if (mode === "kick") {
      kickState.phase += dt;
      const walkToOrbX = orbHome.x + 0.22;
      if (!kickState.hitDone && kickState.phase < 0.55) {
        const dx = walkToOrbX - posX;
        posX += Math.sign(dx) * Math.min(Math.abs(dx), 0.70 * dt);
        posY += (0 - posY) * Math.min(1, dt * 10);
        yaw += (-1.15 - yaw) * Math.min(1, dt * 10);
        if (Math.abs(dx) < 0.08 && primary.getActionName() !== "Kick") {
          primary.playAction("Kick", { loop: false, fade: 0.1 });
        }
      } else if (!kickState.hitDone) {
        if (primary.getActionName() !== "Kick") primary.playAction("Kick", { loop: false, fade: 0.1 });
        yaw += (-1.15 - yaw) * Math.min(1, dt * 10);
        if (kickState.phase >= 0.72) {
          kickState.hitDone = true;
          kickState.vx = -1.55;
          kickState.vy = 1.55;
          kickState.vz = 0.35;
          onSparkle?.(9);
        }
      } else {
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
      if (isDuo) {
        cPosX += (0.14 - cPosX) * Math.min(1, dt * 5);
        cPosY += (0 - cPosY) * Math.min(1, dt * 8);
        cYaw += (-0.42 - cYaw) * Math.min(1, dt * 6);
        if (chibiBot.getActionName() !== "Wave") chibiBot.playAction("Wave", { loop: true, fade: 0.2 });
      }
    } else if (mode === "dance" || mode === "wave") {
      const targetMainX = isDuo ? -0.25 : 0;
      posX += (targetMainX - posX) * Math.min(1, dt * 5);
      posY += (0 - posY) * Math.min(1, dt * 8);
      const targetYaw = mode === "dance" ? Math.sin(now * 0.0024) * 0.42 : 0.14;
      yaw += (targetYaw - yaw) * Math.min(1, dt * 6);
      if (isDuo) {
        cPosX += (0.24 - cPosX) * Math.min(1, dt * 5);
        cPosY += (0 - cPosY) * Math.min(1, dt * 8);
        cYaw += ((-targetYaw) - cYaw) * Math.min(1, dt * 6);
      }
    }

    autoActionTimer += dt;
    if (mode === "walk" && autoActionTimer > 7.2 && dragStartX === null) {
      const showcase = ["sit", "kick", "jump", "dance", "wave"];
      const pick = showcase[Math.floor(Math.random() * showcase.length)];
      pinnedEmotion = false;
      setMode(pick, { manual: false });
      if (pick === "dance" || pick === "wave" || pick === "sit") {
        setTimeout(() => {
          if (mode === pick && dragStartX === null) setMode("walk", { manual: false });
        }, 3800);
      }
    }

    if (dragStartX === null && Math.abs(userYawOffset) > 0.002 && (mode === "walk" || mode === "kick")) {
      userYawOffset *= 1 - Math.min(0.15, dt * 1.6);
    }

    primary.model.position.set(posX, posY, 0);
    primary.model.rotation.y = yaw + userYawOffset;
    shadowMain.position.x = posX;
    const shScale = Math.max(0.45, 1.0 - posY * 0.9);
    shadowMain.scale.set(shScale, shScale, shScale);

    if (isDuo) {
      chibiBot.model.position.set(cPosX, cPosY, 0.08);
      chibiBot.model.rotation.y = cYaw + userYawOffset;
      shadowChibi.position.set(cPosX, -0.495, 0.08);
      const cSh = Math.max(0.45, 0.92 - cPosY * 0.9);
      shadowChibi.scale.set(cSh, cSh, cSh);
    }

    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(tick);

  return {
    setMode,
    setEmotion,
    setVariant,
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      renderer.dispose();
    },
  };
}

// =========================================================
// 2. SITE-WIDE CALM INTERACTIVE BUDDIES (PLAYING WITH ICONS ACROSS THE SITE)
// =========================================================
async function initSiteCompanion({
  overlayEl,
  wrapEl,
  canvas,
  bubbleEl,
  toggleBtn,
} = {}) {
  if (!canvas || !wrapEl || !overlayEl) return null;

  let tallPkg;
  try {
    tallPkg = await loadModelPackage("tall");
  } catch (_) {
    return null;
  }

  let enabled = localStorage.getItem("gamebot_buddy_enabled") !== "false";
  let variant = localStorage.getItem("gamebot_character_mode") || "duo";

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(148, 124, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  addStudioLights(scene);
  const camera = new THREE.PerspectiveCamera(35, 148 / 124, 0.1, 15);
  camera.position.set(0, 0.24, 2.28);
  camera.lookAt(0, 0.04, 0);

  let tallBot = createCharacterInstance(tallPkg);
  let chibiBot = null;
  scene.add(tallBot.model);

  const kickedEl = document.createElement("div");
  kickedEl.className = "site-mascot-kicked-icon hidden";
  overlayEl.appendChild(kickedEl);

  const vw = () => window.innerWidth || document.documentElement.clientWidth || 1024;
  const vh = () => window.innerHeight || document.documentElement.clientHeight || 768;

  let curX = Math.max(24, vw() - 165);
  let curY = Math.max(120, vh() - 210);
  let srcX = curX;
  let srcY = curY;
  let dstX = curX;
  let dstY = curY;
  let moveElapsed = 0;
  let moveDuration = 1.4;
  let yaw = -0.35;
  let stateName = "wave";
  let stateTimer = 0;
  let targetElement = null;
  let kickedPhysics = null;
  let speechTimer = null;

  function activeList() {
    if (variant === "chibi" && chibiBot) return [chibiBot];
    if (variant === "duo" && chibiBot) return [tallBot, chibiBot];
    return [tallBot];
  }

  function applyBuddyLayout() {
    const showTall = variant === "tall" || variant === "duo" || !chibiBot;
    const showChibi = (variant === "chibi" || variant === "duo") && Boolean(chibiBot);
    tallBot.model.visible = showTall;
    if (chibiBot) chibiBot.model.visible = showChibi;
    if (showTall && showChibi) {
      tallBot.model.position.set(-0.26, 0, 0);
      chibiBot.model.position.set(0.28, 0, 0.08);
    } else {
      tallBot.model.position.set(0, 0, 0);
      if (chibiBot) chibiBot.model.position.set(0, 0, 0);
    }
  }

  async function ensureChibiBuddy() {
    if (chibiBot) return chibiBot;
    try {
      const pkg = await loadModelPackage("chibi");
      chibiBot = createCharacterInstance(pkg);
      chibiBot.setEmotion(tallBot.getEmotion());
      chibiBot.playAction(tallBot.getActionName() || "Wave", { loop: true });
      scene.add(chibiBot.model);
      applyBuddyLayout();
      return chibiBot;
    } catch (_) {
      return null;
    }
  }

  function setVariant(nextVar) {
    variant = nextVar === "tall" || nextVar === "chibi" || nextVar === "duo" ? nextVar : "duo";
    if (variant !== "tall" && !chibiBot) ensureChibiBuddy();
    applyBuddyLayout();
  }

  function setAllMoodAndClip(emotion, clipName, opts = { loop: true, fade: 0.2 }) {
    activeList().forEach((b) => {
      b.setEmotion(emotion);
      b.playAction(clipName, opts);
    });
  }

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
      toggleBtn.title = enabled ? "Starry Buddies Active (Tap to rest)" : "Summon Starry Buddies";
      const lbl = toggleBtn.querySelector(".smb-lbl");
      if (lbl) lbl.textContent = enabled ? "Buddy" : "Sleep";
    }
    return !hidden;
  }

  toggleBtn?.addEventListener("click", () => {
    enabled = !enabled;
    localStorage.setItem("gamebot_buddy_enabled", String(enabled));
    if (enabled) {
      setAllMoodAndClip("happy", "Wave", { loop: true });
      say("We're awake! Let's play! ✨", 2200);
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
    const px = Math.max(12, Math.min(vw() - 154, rect.left + Math.min(rect.width * 0.55, 86) - 62));
    const py = Math.max(72, Math.min(vh() - 196, rect.top - 96));
    return { el: pick, x: px, y: py };
  }

  function startNextBehavior() {
    if (!updateVisibility()) return;
    const roll = Math.random();
    const tgt = findInteractiveTarget();

    if (tgt && roll < 0.44) {
      targetElement = tgt.el;
      srcX = curX;
      srcY = curY;
      dstX = tgt.x;
      dstY = tgt.y;
      moveElapsed = 0;
      moveDuration = Math.max(0.95, Math.min(1.65, Math.hypot(dstX - srcX, dstY - srcY) / 220));
      stateName = "jump_to_sit";
      stateTimer = 0;
      setAllMoodAndClip("shock", "Jump", { loop: false, fade: 0.14 });
    } else if (roll < 0.68) {
      targetElement = null;
      stateName = "kick";
      stateTimer = 0;
      setAllMoodAndClip("hype", "Kick", { loop: false, fade: 0.12 });
      const icons = ["⚽", "🪙", "⭐", "🎮", "🏆"];
      kickedEl.textContent = icons[Math.floor(Math.random() * icons.length)];
      kickedEl.classList.remove("hidden");
      const dir = curX > vw() * 0.5 ? -1 : 1;
      yaw = dir > 0 ? 0.8 : -0.8;
      kickedPhysics = {
        started: false,
        x: curX + 70 + dir * 20,
        y: curY + 86,
        vx: dir * (220 + Math.random() * 120),
        vy: -360 - Math.random() * 110,
        rot: 0,
      };
      kickedEl.style.transform = `translate3d(${kickedPhysics.x}px, ${kickedPhysics.y}px, 0)`;
      say("Nice Kick! ⭐", 1800);
    } else if (roll < 0.86) {
      targetElement = null;
      stateName = "dance";
      stateTimer = 0;
      const emos = ["love", "laugh", "cool"];
      setAllMoodAndClip(emos[Math.floor(Math.random() * emos.length)], "Dance", { loop: true, fade: 0.2 });
      say("Vibe time! ♪", 2200);
    } else {
      targetElement = null;
      srcX = curX;
      srcY = curY;
      dstX = Math.max(18, Math.min(vw() - 164, 36 + Math.random() * (vw() - 220)));
      dstY = Math.max(vh() - 218, 130);
      moveElapsed = 0;
      moveDuration = Math.max(1.5, Math.abs(dstX - srcX) / 115); // calm stroll, never frantic running
      stateName = "walk";
      stateTimer = 0;
      setAllMoodAndClip("happy", "Walk", { loop: true, fade: 0.22 });
    }
  }

  wrapEl.addEventListener("click", (e) => {
    e.stopPropagation();
    const quips = [
      "Sitting & vibing! ✨",
      "Both bots at your service!",
      "Tap Profile for 3D Stage!",
      "Ready to play & win! 🎮",
    ];
    stateName = "wave";
    stateTimer = 0;
    const emos = ["love", "wink", "laugh", "cool"];
    setAllMoodAndClip(emos[Math.floor(Math.random() * emos.length)], "Wave", { loop: true, fade: 0.16 });
    say(quips[Math.floor(Math.random() * quips.length)], 2200);
  });

  if (variant !== "tall") ensureChibiBuddy();
  applyBuddyLayout();
  setAllMoodAndClip("happy", "Wave", { loop: true });
  setTimeout(() => {
    if (updateVisibility()) say("Hi! Tap any icon or us! ✨", 2600);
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
    activeList().forEach((b) => {
      b.mixer.update(dt);
      b.updateFace(now);
    });
    stateTimer += dt;

    if (stateName === "jump_to_sit") {
      moveElapsed += dt;
      const u = Math.min(1, moveElapsed / moveDuration);
      const ease = u * (2 - u);
      curX = srcX + (dstX - srcX) * ease;
      curY = srcY + (dstY - srcY) * ease - Math.sin(u * Math.PI) * 56;
      const desiredYaw = dstX > srcX + 10 ? 0.45 : dstX < srcX - 10 ? -0.45 : 0;
      yaw += (desiredYaw - yaw) * Math.min(1, dt * 8);
      if (u >= 1) {
        stateName = "sit";
        stateTimer = 0;
        setAllMoodAndClip(Math.random() > 0.45 ? "wink" : "happy", "Sit", { loop: true, fade: 0.22 });
        say("Comfy icon! ✨", 2200);
        if (targetElement) {
          targetElement.classList.add("mascot-icon-perched");
          setTimeout(() => targetElement?.classList.remove("mascot-icon-perched"), 700);
        }
      }
    } else if (stateName === "sit") {
      yaw += (0.14 - yaw) * Math.min(1, dt * 5);
      if (targetElement) {
        const r = targetElement.getBoundingClientRect();
        if (r.top < 86 || r.top > vh() - 90) {
          startNextBehavior();
          return;
        }
        const perchY = Math.max(72, Math.min(vh() - 196, r.top - 96));
        curY += (perchY - curY) * Math.min(1, dt * 10);
      }
      if (stateTimer > 4.2) {
        startNextBehavior();
      }
    } else if (stateName === "kick") {
      if (kickedPhysics) {
        if (!kickedPhysics.started && stateTimer > 0.25) kickedPhysics.started = true;
        if (kickedPhysics.started) {
          kickedPhysics.vy += 960 * dt;
          kickedPhysics.x += kickedPhysics.vx * dt;
          kickedPhysics.y += kickedPhysics.vy * dt;
          kickedPhysics.rot += 500 * dt;
          kickedEl.style.transform = `translate3d(${kickedPhysics.x}px, ${kickedPhysics.y}px, 0) rotate(${kickedPhysics.rot}deg)`;
          if (kickedPhysics.y > vh() + 40) {
            kickedEl.classList.add("hidden");
            kickedPhysics = null;
          }
        }
      }
      if (stateTimer > 1.9) {
        kickedEl.classList.add("hidden");
        kickedPhysics = null;
        startNextBehavior();
      }
    } else if (stateName === "walk") {
      moveElapsed += dt;
      const u = Math.min(1, moveElapsed / moveDuration);
      curX = srcX + (dstX - srcX) * u;
      curY = srcY + (dstY - srcY) * u;
      const desiredYaw = dstX > srcX + 8 ? 0.72 : -0.72;
      yaw += (desiredYaw - yaw) * Math.min(1, dt * 7);
      if (u >= 1) {
        startNextBehavior();
      }
    } else if (stateName === "dance" || stateName === "wave") {
      yaw = Math.sin(now * 0.0024) * 0.32;
      if (stateTimer > 3.6) {
        startNextBehavior();
      }
    }

    activeList().forEach((b) => {
      b.model.rotation.y = yaw;
    });
    wrapEl.style.transform = `translate3d(${Math.round(curX)}px, ${Math.round(curY)}px, 0)`;
    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(tick);

  return {
    say,
    setVariant,
    updateVisibility,
    triggerBehavior: startNextBehavior,
    react: (emotion = "love", action = "Dance", line = "Nice!!") => {
      if (!updateVisibility()) return;
      stateName = action === "Kick" ? "kick" : action === "Dance" ? "dance" : "wave";
      stateTimer = 0;
      setAllMoodAndClip(emotion, action, { loop: action !== "Kick", fade: 0.16 });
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
