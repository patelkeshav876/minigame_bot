import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

const TEX_SIZE = 1024;

const MODEL_CONFIGS = {
  tall: {
    url: "/static/gamebot_rigged.glb?v=20261202_3",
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
    sitFloorY: 0.0,
  },
  chibi: {
    url: "/static/chibi_rigged.glb?v=20261202_3",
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
    scale: 0.64,
    baseY: -0.5,
    sitFloorY: 0.02,
  },
};

const _modelCache = {};

function readBotToggles() {
  const chibiOn = localStorage.getItem("gamebot_enable_chibi") !== "false";
  const tallOn = localStorage.getItem("gamebot_enable_tall") === "true";
  return { chibi: chibiOn, tall: tallOn };
}

function resolveVariant({ chibi, tall }) {
  if (chibi && tall) return "duo";
  if (chibi) return "chibi";
  if (tall) return "tall";
  return "off";
}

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
  const cfg = MODEL_CONFIGS[key] || MODEL_CONFIGS.chibi;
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
  function playAction(name, { loop = true, fade = 0.28, timeScale = 1 } = {}) {
    const targetName = actions[name] ? name : actions.Idle ? "Idle" : Object.keys(actions)[0];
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
  let nextBlinkAt = performance.now() + 2600 + Math.random() * 1400;

  function updateFace(nowMs) {
    if (nowMs >= nextBlinkAt) {
      blinkUntil = nowMs + 150;
      nextBlinkAt = nowMs + 2600 + Math.random() * 2400;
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
// 1. PROFILE PAGE INTERACTIVE 3D PLAYGROUND (CHIBI DEFAULT, LONG OPTIONAL)
// =========================================================
async function initProfileStage({
  canvas,
  fallbackEl,
  emptyNoticeEl,
  onActionChange,
  onEmotionChange,
  onTogglesChange,
  onSparkle,
} = {}) {
  if (!canvas) return null;

  let toggles = readBotToggles();
  let variant = resolveVariant(toggles);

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
  const shadowAlt = makeFloorShadowMesh(scene);
  shadowMain.visible = false;
  shadowAlt.visible = false;

  // Clean kick-only Glowing Star Orb (hidden unless Kick action runs!)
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
  const orbHome = { x: -0.32, y: -0.38, z: 0.16 };
  orbGroup.position.set(orbHome.x, orbHome.y, orbHome.z);
  orbGroup.visible = false;
  scene.add(orbGroup);

  const instances = { chibi: null, tall: null };
  let mode = "idle";
  let currentEmotion = "happy";
  let pinnedEmotion = false;
  let userYawOffset = 0;
  let dragStartX = null;
  let dragMoved = false;

  let posX = 0;
  let posY = 0;
  let yaw = 0.16;
  let walkDir = 1;
  let cPosX = 0.24;
  let cPosY = 0;
  let cYaw = -0.18;
  let cWalkDir = -1;

  let jumpElapsed = 0;
  let kickState = { phase: 0, vx: 0, vy: 0, vz: 0, px: orbHome.x, py: orbHome.y, pz: orbHome.z, hitDone: false };
  let idleWaitTimer = 0;
  let autoEndTimer = null;
  let nextAutoDelay = 8.5;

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
    const out = [];
    if (toggles.chibi && instances.chibi) out.push(instances.chibi);
    if (toggles.tall && instances.tall) out.push(instances.tall);
    return out;
  }

  function applyVisibility() {
    const active = getActiveBots();
    if (instances.chibi) instances.chibi.model.visible = toggles.chibi;
    if (instances.tall) instances.tall.model.visible = toggles.tall;
    shadowMain.visible = active.length >= 1;
    shadowAlt.visible = active.length >= 2;
    if (emptyNoticeEl) emptyNoticeEl.classList.toggle("hidden", variant !== "off");
    canvas.classList.toggle("is-paused", variant === "off");
  }

  async function ensureLoaded(key) {
    if (instances[key]) return instances[key];
    try {
      const pkg = await loadModelPackage(key);
      const inst = createCharacterInstance(pkg);
      inst.setEmotion(currentEmotion);
      scene.add(inst.model);
      instances[key] = inst;
      if (fallbackEl) fallbackEl.style.display = "none";
      applyVisibility();
      const clipName = mode === "idle" ? "Idle" : mode[0].toUpperCase() + mode.slice(1);
      inst.playAction(clipName, { loop: mode !== "jump" && mode !== "kick", fade: 0.24 });
      return inst;
    } catch (err) {
      console.warn(`Gamebot3D ${key} load failed:`, err);
      return null;
    }
  }

  function playClipAll(clipName, opts = { loop: true, fade: 0.28, timeScale: 1 }) {
    getActiveBots().forEach((b) => b.playAction(clipName, opts));
  }

  function clearAutoTimer() {
    if (autoEndTimer) {
      clearTimeout(autoEndTimer);
      autoEndTimer = null;
    }
  }

  function setMode(nextMode, { manual = false, autoReturnMs = 0, customEmotion = null } = {}) {
    clearAutoTimer();
    mode = nextMode;
    idleWaitTimer = 0;

    if (nextMode !== "kick") {
      orbGroup.visible = false;
    }

    if (nextMode === "idle") {
      playClipAll("Idle", { loop: true, fade: 0.3 });
    } else if (nextMode === "walk") {
      playClipAll("Walk", { loop: true, fade: 0.26 });
    } else if (nextMode === "sit") {
      playClipAll("Sit", { loop: true, fade: 0.28 });
      onSparkle?.(4);
    } else if (nextMode === "jump") {
      jumpElapsed = 0;
      playClipAll("Jump", { loop: false, fade: 0.14 });
      onSparkle?.(6);
    } else if (nextMode === "kick") {
      kickState = { phase: 0, vx: 0, vy: 0, vz: 0, px: orbHome.x, py: orbHome.y, pz: orbHome.z, hitDone: false };
      orbGroup.position.set(orbHome.x, orbHome.y, orbHome.z);
      orbGroup.visible = true;
      playClipAll("Kick", { loop: false, fade: 0.14 });
    } else if (nextMode === "dance") {
      playClipAll("Dance", { loop: true, fade: 0.24 });
      onSparkle?.(5);
    } else if (nextMode === "wave") {
      playClipAll("Wave", { loop: true, fade: 0.24 });
      onSparkle?.(4);
    }

    const chosenEmotion = customEmotion || (!pinnedEmotion ? ACTION_DEFAULT_EMOTION[nextMode] || "happy" : null);
    if (chosenEmotion) {
      currentEmotion = chosenEmotion;
      getActiveBots().forEach((b) => b.setEmotion(chosenEmotion));
      onEmotionChange?.(chosenEmotion);
    }
    onActionChange?.(nextMode, manual);

    if (autoReturnMs > 0) {
      autoEndTimer = setTimeout(() => {
        if (mode === nextMode) {
          pinnedEmotion = false;
          setMode("idle", { manual: false });
        }
      }, autoReturnMs);
    }
  }

  function setEmotion(emotion, { pin = true } = {}) {
    if (pin) pinnedEmotion = true;
    currentEmotion = emotion || "happy";
    getActiveBots().forEach((b) => b.setEmotion(currentEmotion));
    onEmotionChange?.(currentEmotion);
  }

  function setBotToggles(nextToggles) {
    toggles = {
      chibi: Boolean(nextToggles?.chibi),
      tall: Boolean(nextToggles?.tall),
    };
    localStorage.setItem("gamebot_enable_chibi", String(toggles.chibi));
    localStorage.setItem("gamebot_enable_tall", String(toggles.tall));
    variant = resolveVariant(toggles);
    if (toggles.chibi && !instances.chibi) ensureLoaded("chibi");
    if (toggles.tall && !instances.tall) ensureLoaded("tall");
    applyVisibility();
    onTogglesChange?.(toggles, variant);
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
    if (dragStartX !== null && !dragMoved && variant !== "off") {
      const cycle = ["jump", "kick", "sit", "dance", "wave"];
      const pick = cycle[Math.floor(Math.random() * cycle.length)];
      pinnedEmotion = false;
      setMode(pick, { manual: true, autoReturnMs: pick === "sit" || pick === "dance" ? 5000 : 2800 });
    }
    dragStartX = null;
  });

  // Boot ONLY enabled model(s) lazily! (Chibi enabled by default; Long bot untouched unless enabled)
  if (toggles.chibi) await ensureLoaded("chibi");
  if (toggles.tall) await ensureLoaded("tall");
  applyVisibility();
  onTogglesChange?.(toggles, variant);
  setMode("idle", { manual: false });

  let lastTs = performance.now();
  let rafId = null;

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    const profView = document.getElementById("view-profile");
    if (document.hidden || variant === "off" || (profView && !profView.classList.contains("active"))) {
      lastTs = now;
      return;
    }

    const active = getActiveBots();
    if (!active.length) {
      lastTs = now;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    active.forEach((b) => {
      b.mixer.update(dt);
      b.updateFace(now);
    });

    const primary = active[0];
    const secondary = active.length > 1 ? active[1] : null;
    const isDuo = Boolean(secondary);

    if (orbGroup.visible) {
      orbRing.rotation.y += dt * 1.8;
      orbMesh.rotation.y += dt * 1.2;
    }

    if (mode === "idle" || mode === "sit") {
      const tgtX = isDuo ? -0.24 : 0;
      const tgtY = mode === "sit" ? primary.cfg.sitFloorY : 0;
      posX += (tgtX - posX) * Math.min(1, dt * 6);
      posY += (tgtY - posY) * Math.min(1, dt * 7);
      yaw += (0.14 - yaw) * Math.min(1, dt * 5);
      if (isDuo) {
        cPosX += (0.24 - cPosX) * Math.min(1, dt * 6);
        cPosY += ((mode === "sit" ? secondary.cfg.sitFloorY : 0) - cPosY) * Math.min(1, dt * 7);
        cYaw += (-0.18 - cYaw) * Math.min(1, dt * 5);
      }
      if (mode === "idle" && dragStartX === null) {
        idleWaitTimer += dt;
        if (idleWaitTimer >= nextAutoDelay) {
          idleWaitTimer = 0;
          nextAutoDelay = 8.0 + Math.random() * 4.5;
          const pool = [
            { m: "wave", ms: 2600 },
            { m: "sit", ms: 4200 },
            { m: "walk", ms: 3800 },
            { m: "kick", ms: 0 },
            { m: "dance", ms: 3600 },
            { m: "jump", ms: 0 },
          ];
          const pick = pool[Math.floor(Math.random() * pool.length)];
          pinnedEmotion = false;
          setMode(pick.m, { manual: false, autoReturnMs: pick.ms });
        }
      }
    } else if (mode === "walk") {
      posX += walkDir * 0.28 * dt;
      posY += (0 - posY) * Math.min(1, dt * 8);
      if (posX > 0.44) walkDir = -1;
      if (posX < -0.44) walkDir = 1;
      yaw += ((walkDir > 0 ? 0.82 : -0.82) - yaw) * Math.min(1, dt * 6);
      if (isDuo) {
        cPosX += cWalkDir * 0.24 * dt;
        cPosY += (0 - cPosY) * Math.min(1, dt * 8);
        if (cPosX > 0.46) cWalkDir = -1;
        if (cPosX < -0.46) cWalkDir = 1;
        cYaw += ((cWalkDir > 0 ? 0.82 : -0.82) - cYaw) * Math.min(1, dt * 6);
      }
    } else if (mode === "jump") {
      jumpElapsed += dt;
      if (jumpElapsed < 0.92) {
        const u = jumpElapsed / 0.92;
        posX += ((isDuo ? -0.22 : 0) - posX) * Math.min(1, dt * 6);
        posY = Math.sin(u * Math.PI) * 0.34;
        yaw += (0.14 - yaw) * Math.min(1, dt * 6);
        if (isDuo) {
          cPosX += (0.24 - cPosX) * Math.min(1, dt * 6);
          cPosY = Math.sin(u * Math.PI) * 0.32;
        }
      } else {
        posY = 0;
        cPosY = 0;
        pinnedEmotion = false;
        setMode("idle", { manual: false });
      }
    } else if (mode === "kick") {
      kickState.phase += dt;
      posX += (0.04 - posX) * Math.min(1, dt * 8);
      posY += (0 - posY) * Math.min(1, dt * 8);
      yaw += (-0.72 - yaw) * Math.min(1, dt * 9);
      if (!kickState.hitDone && kickState.phase >= 0.34) {
        kickState.hitDone = true;
        kickState.vx = -1.55;
        kickState.vy = 1.65;
        kickState.vz = 0.28;
        onSparkle?.(8);
      }
      if (kickState.hitDone) {
        kickState.vy -= 4.8 * dt;
        kickState.px += kickState.vx * dt;
        kickState.py += kickState.vy * dt;
        kickState.pz += kickState.vz * dt;
        if (kickState.py < -0.38) {
          kickState.py = -0.38;
          kickState.vy = Math.abs(kickState.vy) * 0.56;
          kickState.vx *= 0.72;
        }
        if (kickState.px < -0.88 || kickState.px > 0.45) {
          kickState.vx *= -0.75;
          kickState.px = Math.max(-0.88, Math.min(0.45, kickState.px));
        }
        orbGroup.position.set(kickState.px, kickState.py, kickState.pz);
        orbGroup.rotation.z -= kickState.vx * dt * 8;
      }
      if (isDuo) {
        cPosX += (0.38 - cPosX) * Math.min(1, dt * 6);
        cYaw += (-0.38 - cYaw) * Math.min(1, dt * 6);
      }
      if (kickState.phase > 1.75) {
        orbGroup.visible = false;
        pinnedEmotion = false;
        setMode("idle", { manual: false });
      }
    } else if (mode === "dance" || mode === "wave") {
      const targetMainX = isDuo ? -0.25 : 0;
      posX += (targetMainX - posX) * Math.min(1, dt * 5);
      posY += (0 - posY) * Math.min(1, dt * 8);
      const targetYaw = mode === "dance" ? Math.sin(now * 0.0024) * 0.38 : 0.14;
      yaw += (targetYaw - yaw) * Math.min(1, dt * 6);
      if (isDuo) {
        cPosX += (0.25 - cPosX) * Math.min(1, dt * 5);
        cPosY += (0 - cPosY) * Math.min(1, dt * 8);
        cYaw += ((-targetYaw) - cYaw) * Math.min(1, dt * 6);
      }
    }

    if (dragStartX === null && Math.abs(userYawOffset) > 0.002 && mode !== "idle") {
      userYawOffset *= 1 - Math.min(0.15, dt * 1.4);
    }

    primary.model.position.set(posX, posY, 0);
    primary.model.rotation.y = yaw + userYawOffset;
    shadowMain.position.x = posX;
    const shScale = Math.max(0.45, 1.0 - Math.max(0, posY) * 0.9);
    shadowMain.scale.set(shScale, shScale, shScale);

    if (secondary) {
      secondary.model.position.set(cPosX, cPosY, 0.08);
      secondary.model.rotation.y = cYaw + userYawOffset;
      shadowAlt.position.set(cPosX, -0.495, 0.08);
      const sSh = Math.max(0.45, 0.92 - Math.max(0, cPosY) * 0.9);
      shadowAlt.scale.set(sSh, sSh, sSh);
    }

    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(tick);

  return {
    setMode,
    setEmotion,
    setBotToggles,
    destroy: () => {
      clearAutoTimer();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      renderer.dispose();
    },
  };
}

// =========================================================
// 2. SITE-WIDE CALM PERIODIC COMPANION (CHIBI DEFAULT, LONG OPTIONAL)
// =========================================================
async function initSiteCompanion({
  overlayEl,
  wrapEl,
  canvas,
  bubbleEl,
  toggleBtn,
} = {}) {
  if (!canvas || !wrapEl || !overlayEl) return null;

  let enabled = localStorage.getItem("gamebot_buddy_enabled") !== "false";
  let toggles = readBotToggles();
  let variant = resolveVariant(toggles);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(148, 124, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  addStudioLights(scene);
  const camera = new THREE.PerspectiveCamera(35, 148 / 124, 0.1, 15);
  camera.position.set(0, 0.24, 2.24);
  camera.lookAt(0, 0.04, 0);

  const instances = { chibi: null, tall: null };
  const kickedEl = document.createElement("div");
  kickedEl.className = "site-mascot-kicked-icon hidden";
  overlayEl.appendChild(kickedEl);

  const vw = () => window.innerWidth || document.documentElement.clientWidth || 1024;
  const vh = () => window.innerHeight || document.documentElement.clientHeight || 768;
  const isMobileVp = () => vw() < 768;
  const wrapW = () => wrapEl.offsetWidth || (isMobileVp() ? 96 : 148);
  const wrapH = () => wrapEl.offsetHeight || (isMobileVp() ? 80 : 124);
  const clampBotX = (x) => Math.max(4, Math.min(Math.max(4, vw() - wrapW()), x));
  const clampBotY = (y) => Math.max(54, Math.min(Math.max(54, vh() - wrapH() - 10), y));

  let curX = Math.max(12, vw() - wrapW() - 16);
  let curY = Math.max(110, vh() - wrapH() - 88);
  try {
    const savedPos = JSON.parse(sessionStorage.getItem("gamebot_buddy_pos") || "null");
    if (savedPos && Number.isFinite(savedPos.x) && Number.isFinite(savedPos.y)) {
      curX = clampBotX(savedPos.x);
      curY = clampBotY(savedPos.y);
    }
  } catch (_) {}
  let srcX = curX;
  let srcY = curY;
  let dstX = curX;
  let dstY = curY;
  let moveElapsed = 0;
  let moveDuration = 1.5;
  let yaw = -0.25;
  let stateName = "idle"; // idle | walk | jump_to_sit | sit | kick | dance | wave | dragging
  let stateTimer = 0;
  let nextActionAt = 5.5;
  let targetElement = null;
  let kickedPhysics = null;
  let speechTimer = null;
  let dragState = null;
  let suppressNextClick = false;

  function activeList() {
    const out = [];
    if (toggles.chibi && instances.chibi) out.push(instances.chibi);
    if (toggles.tall && instances.tall) out.push(instances.tall);
    return out;
  }

  function applyBuddyLayout() {
    if (instances.chibi) instances.chibi.model.visible = toggles.chibi;
    if (instances.tall) instances.tall.model.visible = toggles.tall;
    if (toggles.chibi && toggles.tall && instances.chibi && instances.tall) {
      instances.tall.model.position.set(-0.26, 0, 0);
      instances.chibi.model.position.set(0.28, 0, 0.08);
    } else {
      if (instances.chibi) instances.chibi.model.position.set(0, 0, 0);
      if (instances.tall) instances.tall.model.position.set(0, 0, 0);
    }
  }

  async function ensureLoaded(key) {
    if (instances[key]) return instances[key];
    try {
      const pkg = await loadModelPackage(key);
      const inst = createCharacterInstance(pkg);
      inst.setEmotion("happy");
      inst.playAction("Idle", { loop: true });
      scene.add(inst.model);
      instances[key] = inst;
      applyBuddyLayout();
      return inst;
    } catch (_) {
      return null;
    }
  }

  function setAllMoodAndClip(emotion, clipName, opts = { loop: true, fade: 0.26 }) {
    activeList().forEach((b) => {
      b.setEmotion(emotion);
      b.playAction(clipName, opts);
    });
  }

  function setBotToggles(nextToggles) {
    toggles = {
      chibi: Boolean(nextToggles?.chibi),
      tall: Boolean(nextToggles?.tall),
    };
    variant = resolveVariant(toggles);
    if (toggles.chibi && !instances.chibi) ensureLoaded("chibi");
    if (toggles.tall && !instances.tall) ensureLoaded("tall");
    applyBuddyLayout();
    updateVisibility();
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
    const hasBot = variant !== "off";
    const hidden = !enabled || !hasBot || matchOpen || profOpen;
    wrapEl.classList.toggle("is-hidden", hidden);
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-sleeping", !enabled || !hasBot);
      toggleBtn.title = hasBot
        ? enabled ? "Starry Buddy Active (Tap to rest)" : "Summon Starry Buddy"
        : "Enable Chibi or Long Bot in Profile";
      const lbl = toggleBtn.querySelector(".smb-lbl");
      if (lbl) lbl.textContent = enabled && hasBot ? "Buddy" : "Sleep";
    }
    return !hidden;
  }

  toggleBtn?.addEventListener("click", () => {
    enabled = !enabled;
    localStorage.setItem("gamebot_buddy_enabled", String(enabled));
    if (enabled && variant !== "off") {
      stateName = "wave";
      stateTimer = 0;
      setAllMoodAndClip("happy", "Wave", { loop: true });
      say("I'm here! Let's play! ✨", 2200);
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
    const w = wrapW();
    const h = wrapH();
    const px = Math.max(10, Math.min(vw() - w - 6, rect.left + Math.min(rect.width * 0.5, 76) - w * 0.45));
    const py = Math.max(70, Math.min(vh() - h - 72, rect.top - h * 0.78));
    return { el: pick, x: px, y: py };
  }

  function enterCalmIdle() {
    stateName = "idle";
    stateTimer = 0;
    nextActionAt = 6.5 + Math.random() * 4.5; // performs next action after some time
    setAllMoodAndClip("happy", "Idle", { loop: true, fade: 0.32 });
  }

  function startNextBehavior() {
    if (!updateVisibility() || !activeList().length) return;
    const roll = Math.random();
    const tgt = findInteractiveTarget();

    if (tgt && roll < 0.42) {
      targetElement = tgt.el;
      srcX = curX;
      srcY = curY;
      dstX = tgt.x;
      dstY = tgt.y;
      moveElapsed = 0;
      moveDuration = Math.max(1.0, Math.min(1.6, Math.hypot(dstX - srcX, dstY - srcY) / 210));
      stateName = "jump_to_sit";
      stateTimer = 0;
      setAllMoodAndClip("shock", "Jump", { loop: false, fade: 0.16 });
    } else if (roll < 0.65) {
      targetElement = null;
      stateName = "kick";
      stateTimer = 0;
      setAllMoodAndClip("hype", "Kick", { loop: false, fade: 0.14 });
      const icons = ["⚽", "🪙", "⭐", "🎮", "🏆"];
      kickedEl.textContent = icons[Math.floor(Math.random() * icons.length)];
      kickedEl.classList.remove("hidden");
      const dir = curX > vw() * 0.5 ? -1 : 1;
      yaw = dir > 0 ? 0.72 : -0.72;
      kickedPhysics = {
        started: false,
        x: curX + wrapW() * 0.46 + dir * 16,
        y: curY + wrapH() * 0.68,
        vx: dir * (210 + Math.random() * 110),
        vy: -340 - Math.random() * 110,
        rot: 0,
      };
      kickedEl.style.transform = `translate3d(${kickedPhysics.x}px, ${kickedPhysics.y}px, 0)`;
      say("Power Kick! ⭐", 1800);
    } else if (roll < 0.84) {
      targetElement = null;
      stateName = "dance";
      stateTimer = 0;
      const emos = ["love", "laugh", "cool"];
      setAllMoodAndClip(emos[Math.floor(Math.random() * emos.length)], "Dance", { loop: true, fade: 0.24 });
      say("Vibe time! ♪", 2000);
    } else {
      targetElement = null;
      srcX = curX;
      srcY = curY;
      const w = wrapW();
      const h = wrapH();
      dstX = Math.max(12, Math.min(vw() - w - 12, 24 + Math.random() * Math.max(40, vw() - w - 48)));
      dstY = Math.max(vh() - h - 94, 130);
      moveElapsed = 0;
      moveDuration = Math.max(1.6, Math.abs(dstX - srcX) / 105);
      stateName = "walk";
      stateTimer = 0;
      setAllMoodAndClip("happy", "Walk", { loop: true, fade: 0.24 });
    }
  }

  function findDropPerchNear(botX, botY) {
    const activeView = document.querySelector(".view.active");
    if (!activeView) return null;
    const feetX = botX + wrapW() * 0.5;
    const feetY = botY + wrapH() * 0.85;
    const candidates = Array.from(
      activeView.querySelectorAll(
        ".hub-shortcut-btn, .arena-mode-card, .custom-game-card, .cat-filter-btn, .comm-card, .arena-tourn-row, .leaderboard-row, .ranks-sage-promo, .cgc-icon, .atr-icon, .hero-card"
      )
    );
    for (const el of candidates) {
      const r = el.getBoundingClientRect();
      if (r.width < 30 || r.height < 24) continue;
      if (feetX >= r.left - 14 && feetX <= r.right + 14 && Math.abs(feetY - r.top) <= 36) {
        return el;
      }
    }
    return null;
  }

  function handlePointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (!activeList().length) return;
    e.stopPropagation();
    dragState = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startBotX: curX,
      startBotY: curY,
      lastClientX: e.clientX,
      moved: false,
    };
    try {
      wrapEl.setPointerCapture(e.pointerId);
    } catch (_) {}
  }

  function handlePointerMove(e) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const dx = e.clientX - dragState.startClientX;
    const dy = e.clientY - dragState.startClientY;
    const stepX = e.clientX - dragState.lastClientX;
    dragState.lastClientX = e.clientX;

    if (!dragState.moved && Math.hypot(dx, dy) > 6) {
      dragState.moved = true;
      targetElement = null;
      kickedPhysics = null;
      kickedEl.classList.add("hidden");
      stateName = "dragging";
      stateTimer = 0;
      wrapEl.classList.add("is-dragging");
      setAllMoodAndClip("shock", "Jump", { loop: true, fade: 0.12 });
      say("Wheee! Put me anywhere! ✨", 1700);
    }

    if (dragState.moved) {
      curX = clampBotX(dragState.startBotX + dx);
      curY = clampBotY(dragState.startBotY + dy);
      srcX = curX;
      srcY = curY;
      dstX = curX;
      dstY = curY;
      yaw = Math.max(-0.65, Math.min(0.65, yaw * 0.72 + stepX * 0.035));
    }
  }

  function finishDrag(e) {
    if (!dragState || (e.pointerId !== undefined && e.pointerId !== dragState.pointerId)) return;
    const wasMoved = dragState.moved;
    try {
      wrapEl.releasePointerCapture(dragState.pointerId);
    } catch (_) {}
    dragState = null;
    wrapEl.classList.remove("is-dragging");
    if (!wasMoved) return;

    suppressNextClick = true;
    try {
      sessionStorage.setItem("gamebot_buddy_pos", JSON.stringify({ x: Math.round(curX), y: Math.round(curY) }));
    } catch (_) {}

    const perchEl = findDropPerchNear(curX, curY);
    if (perchEl) {
      targetElement = perchEl;
      stateName = "sit";
      stateTimer = 0;
      setAllMoodAndClip("love", "Sit", { loop: true, fade: 0.2 });
      say("Cozy spot! 💖", 2000);
      perchEl.classList.add("mascot-icon-perched");
      setTimeout(() => perchEl.classList.remove("mascot-icon-perched"), 700);
    } else {
      targetElement = null;
      enterCalmIdle();
      nextActionAt = 10.0;
      setAllMoodAndClip("wink", "Idle", { loop: true, fade: 0.2 });
      say("Staying right here! 😊", 1800);
    }
  }

  function syncRendererSize() {
    const w = Math.max(72, wrapW());
    const h = Math.max(60, wrapH());
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function handleResizeClamp() {
    syncRendererSize();
    curX = clampBotX(curX);
    curY = clampBotY(curY);
  }
  syncRendererSize();

  wrapEl.addEventListener("pointerdown", handlePointerDown);
  window.addEventListener("pointermove", handlePointerMove);
  window.addEventListener("pointerup", finishDrag);
  window.addEventListener("pointercancel", finishDrag);
  window.addEventListener("resize", handleResizeClamp);

  wrapEl.addEventListener("click", (e) => {
    e.stopPropagation();
    if (suppressNextClick) {
      suppressNextClick = false;
      return;
    }
    const quips = [
      "Drag me anywhere! ✨",
      "Check Profile 3D Stage!",
      "Ready to play & win! 🎮",
      "Tap me anytime! 💖",
    ];
    stateName = "wave";
    stateTimer = 0;
    const emos = ["love", "wink", "laugh", "cool"];
    setAllMoodAndClip(emos[Math.floor(Math.random() * emos.length)], "Wave", { loop: true, fade: 0.18 });
    say(quips[Math.floor(Math.random() * quips.length)], 2200);
  });

  if (toggles.chibi) await ensureLoaded("chibi");
  if (toggles.tall) await ensureLoaded("tall");
  applyBuddyLayout();
  enterCalmIdle();

  let lastTs = performance.now();
  let rafId = null;

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (document.hidden || !updateVisibility()) {
      lastTs = now;
      return;
    }
    const list = activeList();
    if (!list.length) {
      lastTs = now;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    list.forEach((b) => {
      b.mixer.update(dt);
      b.updateFace(now);
    });
    stateTimer += dt;

    if (stateName === "dragging") {
      yaw += (0 - yaw) * Math.min(1, dt * 4);
    } else if (stateName === "idle") {
      yaw += (-0.16 - yaw) * Math.min(1, dt * 4);
      if (stateTimer >= nextActionAt) {
        startNextBehavior();
      }
    } else if (stateName === "jump_to_sit") {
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
        setAllMoodAndClip(Math.random() > 0.45 ? "wink" : "happy", "Sit", { loop: true, fade: 0.24 });
        say("Sitting on icon! ✨", 2000);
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
          enterCalmIdle();
          return;
        }
        const h = wrapH();
        const perchY = Math.max(70, Math.min(vh() - h - 72, r.top - h * 0.78));
        curY += (perchY - curY) * Math.min(1, dt * 10);
      }
      if (stateTimer > 4.2) {
        enterCalmIdle();
      }
    } else if (stateName === "kick") {
      if (kickedPhysics) {
        if (!kickedPhysics.started && stateTimer > 0.25) kickedPhysics.started = true;
        if (kickedPhysics.started) {
          kickedPhysics.vy += 960 * dt;
          kickedPhysics.x += kickedPhysics.vx * dt;
          kickedPhysics.y += kickedPhysics.vy * dt;
          kickedPhysics.rot += 480 * dt;
          kickedEl.style.transform = `translate3d(${kickedPhysics.x}px, ${kickedPhysics.y}px, 0) rotate(${kickedPhysics.rot}deg)`;
          if (kickedPhysics.y > vh() + 40) {
            kickedEl.classList.add("hidden");
            kickedPhysics = null;
          }
        }
      }
      if (stateTimer > 1.85) {
        kickedEl.classList.add("hidden");
        kickedPhysics = null;
        enterCalmIdle();
      }
    } else if (stateName === "walk") {
      moveElapsed += dt;
      const u = Math.min(1, moveElapsed / moveDuration);
      curX = srcX + (dstX - srcX) * u;
      curY = srcY + (dstY - srcY) * u;
      const desiredYaw = dstX > srcX + 8 ? 0.72 : -0.72;
      yaw += (desiredYaw - yaw) * Math.min(1, dt * 7);
      if (u >= 1) {
        enterCalmIdle();
      }
    } else if (stateName === "dance" || stateName === "wave") {
      yaw = Math.sin(now * 0.0024) * 0.30;
      if (stateTimer > (stateName === "wave" ? 2.4 : 3.4)) {
        enterCalmIdle();
      }
    }

    list.forEach((b) => {
      b.model.rotation.y = yaw;
    });
    wrapEl.style.transform = `translate3d(${Math.round(curX)}px, ${Math.round(curY)}px, 0)`;
    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(tick);

  return {
    say,
    setBotToggles,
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
      wrapEl.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", finishDrag);
      window.removeEventListener("pointercancel", finishDrag);
      window.removeEventListener("resize", handleResizeClamp);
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
