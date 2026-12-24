/* Obby Parkour — 1:1 Authentic Roblox 3D Engine (Three.js r147) */
(() => {
  "use strict";

  if (typeof THREE === "undefined") {
    document.getElementById("webglError").classList.remove("hidden");
    document.getElementById("startScreen").classList.add("hidden");
    return;
  }

  const audio = new window.ParkourAudio();

  const dom = {
    canvas: document.getElementById("gameCanvas"),
    hud: document.getElementById("hud"),
    menuBtn: document.getElementById("menuBtn"),
    muteBtn: document.getElementById("muteBtn"),
    iconSoundOn: document.getElementById("iconSoundOn"),
    iconSoundOff: document.getElementById("iconSoundOff"),
    resetBtn: document.getElementById("resetBtn"),
    shiftLockBtn: document.getElementById("shiftLockBtn"),
    shiftReticle: document.getElementById("shiftReticle"),
    stageNum: document.getElementById("stageNum"),
    progressFill: document.getElementById("progressFill"),
    coinCount: document.getElementById("coinCount"),
    timerText: document.getElementById("timerText"),
    lbStage: document.getElementById("lbStage"),
    lbCoins: document.getElementById("lbCoins"),
    lbDeaths: document.getElementById("lbDeaths"),
    lbBest: document.getElementById("lbBest"),
    shopOpenBtn: document.getElementById("shopOpenBtn"),
    trailBtn: document.getElementById("trailBtn"),
    toast: document.getElementById("toast"),
    stageBanner: document.getElementById("stageBanner"),
    bannerSub: document.getElementById("bannerSub"),
    bannerTitle: document.getElementById("bannerTitle"),
    slotGravity: document.getElementById("slotGravity"),
    slotSpeed: document.getElementById("slotSpeed"),
    slotReset: document.getElementById("slotReset"),
    touchLayer: document.getElementById("touchLayer"),
    joyZone: document.getElementById("joyZone"),
    joyKnob: document.getElementById("joyKnob"),
    lookZone: document.getElementById("lookZone"),
    touchJumpBtn: document.getElementById("touchJumpBtn"),
    startScreen: document.getElementById("startScreen"),
    menuBestTime: document.getElementById("menuBestTime"),
    menuTotalCoins: document.getElementById("menuTotalCoins"),
    playBtn: document.getElementById("playBtn"),
    menuShopBtn: document.getElementById("menuShopBtn"),
    pauseScreen: document.getElementById("pauseScreen"),
    pauseStage: document.getElementById("pauseStage"),
    pauseTime: document.getElementById("pauseTime"),
    resumeBtn: document.getElementById("resumeBtn"),
    escResetBtn: document.getElementById("escResetBtn"),
    escRestartBtn: document.getElementById("escRestartBtn"),
    escLeaveBtn: document.getElementById("escLeaveBtn"),
    shopScreen: document.getElementById("shopScreen"),
    closeShopBtn: document.getElementById("closeShopBtn"),
    shopCoins: document.getElementById("shopCoins"),
    skinGrid: document.getElementById("skinGrid"),
    winScreen: document.getElementById("winScreen"),
    winRecordTag: document.getElementById("winRecordTag"),
    winStars: document.getElementById("winStars"),
    winTime: document.getElementById("winTime"),
    winBest: document.getElementById("winBest"),
    winCoins: document.getElementById("winCoins"),
    winDeaths: document.getElementById("winDeaths"),
    playAgainBtn: document.getElementById("playAgainBtn"),
    winMenuBtn: document.getElementById("winMenuBtn"),
  };

  const TOTAL_STAGES = 12;

  const SKINS = [
    { id: "noob", name: "Klasik Noob", price: 0, icon: "🙂", swatch: "linear-gradient(180deg,#f5cd30 0% 34%,#0d69ac 34% 68%,#a4bd47 68% 100%)", torso: 0x0d69ac, skin: 0xf5cd30, pants: 0xa4bd47, hat: 0x0d69ac, noHat: true },
    { id: "builder", name: "Quruvchi", price: 0, icon: "👷", swatch: "linear-gradient(180deg,#f97316 0% 30%,#f5cd30 30% 60%,#334155 60% 100%)", torso: 0x1e293b, skin: 0xf5cd30, pants: 0x475569, hat: 0xf97316, noHat: false },
    { id: "red", name: "Pro Qizil", price: 15, icon: "🔥", swatch: "linear-gradient(135deg,#ff4757,#be123c)", torso: 0xe11d48, skin: 0xfde2b8, pants: 0x111827, hat: 0xe11d48, noHat: false },
    { id: "cyber", name: "Neon Kiber", price: 30, icon: "⚡", swatch: "linear-gradient(135deg,#7c3aed,#06b6d4)", torso: 0x7c3aed, skin: 0xe0f2fe, pants: 0x1e1b4b, hat: 0x06b6d4, noHat: false },
  ];

  const TRAILS = [
    { id: "off", name: "O‘chiq", colors: [] },
    { id: "rainbow", name: "Kamalak", colors: [0xff4757, 0xffd43b, 0x00e676, 0x00a2ff, 0xa855f7] },
    { id: "cyan", name: "Neon Ko‘k", colors: [0x22d3ee, 0x38bdf8, 0xffffff] },
    { id: "gold", name: "Oltin", colors: [0xfacc15, 0xfb923c, 0xfef08a] },
  ];

  // Saved progress
  let totalCoins = Number(localStorage.getItem("bilolchik_coins") || 0);
  let bestTime = localStorage.getItem("bilolchik_best") ? Number(localStorage.getItem("bilolchik_best")) : null;
  let unlockedSkins = JSON.parse(localStorage.getItem("bilolchik_skins") || '["noob","builder"]');
  let selectedSkinId = localStorage.getItem("bilolchik_skin") || "noob";
  let trailIdx = 1; // Rainbow trail ON by default for joyful visual flair!

  const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const d = Math.floor((sec % 1) * 10);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${d}`;
  }

  function showToast(msg, dur = 1800) {
    dom.toast.textContent = msg;
    dom.toast.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => dom.toast.classList.add("hidden"), dur);
  }

  function showBanner(sub, title) {
    dom.bannerSub.textContent = sub;
    dom.bannerTitle.textContent = title;
    dom.stageBanner.classList.remove("hidden");
    dom.stageBanner.style.animation = "none";
    void dom.stageBanner.offsetWidth;
    dom.stageBanner.style.animation = "";
    clearTimeout(showBanner._t);
    showBanner._t = setTimeout(() => dom.stageBanner.classList.add("hidden"), 2050);
  }

  // Ultra-Crisp Renderer
  const renderer = new THREE.WebGLRenderer({ canvas: dom.canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;

  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  function mkTex(canvas, rx = 1, ry = 1, color = true) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(rx, ry);
    tex.anisotropy = maxAniso;
    tex.encoding = color ? THREE.sRGBEncoding : THREE.LinearEncoding;
    return tex;
  }

  // Scene & Bright Clear Sky
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xdff2ff, 180, 620);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 950);

  // Realistic Roblox Daylight Sky Dome
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x0b66c3) },
      midColor: { value: new THREE.Color(0x55b6fa) },
      horizonColor: { value: new THREE.Color(0xeef8ff) },
      groundColor: { value: new THREE.Color(0x2d9bd4) },
      sunDir: { value: new THREE.Vector3(0.45, 0.56, -0.7).normalize() },
    },
    vertexShader: `
      varying vec3 vPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor, midColor, horizonColor, groundColor, sunDir;
      varying vec3 vPos;
      void main() {
        vec3 d = normalize(vPos);
        float h = d.y;
        vec3 col = h >= 0.0
          ? mix(horizonColor, midColor, smoothstep(0.0, 0.26, h))
          : mix(horizonColor, groundColor, smoothstep(0.0, -0.2, h));
        if (h > 0.0) col = mix(col, topColor, smoothstep(0.24, 0.92, h));
        float s = max(dot(d, sunDir), 0.0);
        col += vec3(1.0, 0.95, 0.82) * pow(s, 10.0) * 0.28;
        col += vec3(1.0, 0.98, 0.92) * pow(s, 100.0) * 0.42;
        col += vec3(1.0, 0.99, 0.95) * pow(s, 700.0) * 1.4;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(720, 36, 24), skyMat);
  scene.add(skyMesh);

  // Real-time sky reflection environment map
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.add(new THREE.Mesh(new THREE.SphereGeometry(40, 20, 14), skyMat));
    const ef = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshBasicMaterial({ color: 0x3ea852 }));
    ef.rotation.x = -Math.PI / 2;
    ef.position.y = -6;
    envScene.add(ef);
    scene.environment = pmrem.fromScene(envScene, 0.02).texture;
    pmrem.dispose();
  } catch (_) {}

  // Three-point Daylight Lighting
  scene.add(new THREE.HemisphereLight(0xdff4ff, 0x56a352, 0.88));
  const sun = new THREE.DirectionalLight(0xfff6e2, 1.38);
  sun.position.set(42, 74, 34);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.camera.near = 8;
  sun.shadow.camera.far = 230;
  const sc = 34;
  sun.shadow.camera.left = -sc;
  sun.shadow.camera.right = sc;
  sun.shadow.camera.top = sc;
  sun.shadow.camera.bottom = -sc;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  scene.add(sun.target);

  const rim = new THREE.DirectionalLight(0x88d4ff, 0.36);
  rim.position.set(-40, 24, -40);
  scene.add(rim);

  // ===== PROCEDURAL AUTHENTIC ROBLOX TEXTURES =====
  function makeStudPair(hexColor, rx = 2, ry = 2) {
    const c = document.createElement("canvas");
    const b = document.createElement("canvas");
    c.width = b.width = 512;
    c.height = b.height = 512;
    const g = c.getContext("2d");
    const gb = b.getContext("2d");
    const col = new THREE.Color(hexColor);
    const base = `#${col.getHexString()}`;
    const hi = `#${col.clone().offsetHSL(0, -0.04, 0.14).getHexString()}`;
    const lo = `#${col.clone().offsetHSL(0, 0.04, -0.14).getHexString()}`;

    g.fillStyle = base;
    g.fillRect(0, 0, 512, 512);
    gb.fillStyle = "#5a5a5a";
    gb.fillRect(0, 0, 512, 512);
    g.strokeStyle = lo;
    g.lineWidth = 6;
    g.strokeRect(3, 3, 506, 506);

    const step = 128;
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        const cx = x * step + 64;
        const cy = y * step + 64;
        g.fillStyle = lo;
        g.beginPath(); g.arc(cx + 3, cy + 4, 36, 0, Math.PI * 2); g.fill();
        g.fillStyle = base;
        g.beginPath(); g.arc(cx, cy, 36, 0, Math.PI * 2); g.fill();
        g.strokeStyle = hi; g.lineWidth = 5;
        g.beginPath(); g.arc(cx, cy, 30, Math.PI * 0.9, Math.PI * 1.9); g.stroke();

        const bg = gb.createRadialGradient(cx, cy, 18, cx, cy, 38);
        bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.8, "#d4d4d4"); bg.addColorStop(1, "#5a5a5a");
        gb.fillStyle = bg;
        gb.beginPath(); gb.arc(cx, cy, 38, 0, Math.PI * 2); gb.fill();
      }
    }
    return { map: mkTex(c, rx, ry, true), bumpMap: mkTex(b, rx, ry, false) };
  }

  function makeSpawnDecal() {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d");
    g.fillStyle = "#cbd5e1";
    g.fillRect(0, 0, 512, 512);
    g.strokeStyle = "#ffffff";
    g.lineWidth = 22;
    g.strokeRect(24, 24, 464, 464);

    // Iconic Roblox SpawnLocation sunburst ring!
    g.save();
    g.translate(256, 256);
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(0, 0, 118, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#cbd5e1";
    g.beginPath();
    g.arc(0, 0, 82, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#ffffff";
    for (let i = 0; i < 8; i++) {
      g.save();
      g.rotate((Math.PI * 2 * i) / 8);
      g.beginPath();
      g.moveTo(-22, -112);
      g.lineTo(0, -172);
      g.lineTo(22, -112);
      g.closePath();
      g.fill();
      g.restore();
    }
    g.restore();
    return mkTex(c, 1, 1, true);
  }

  function makeGrassPair(rx = 3, ry = 3) {
    const c = document.createElement("canvas");
    const b = document.createElement("canvas");
    c.width = b.width = 512;
    c.height = b.height = 512;
    const g = c.getContext("2d");
    const gb = b.getContext("2d");
    g.fillStyle = "#3ca847"; g.fillRect(0, 0, 512, 512);
    gb.fillStyle = "#707070"; gb.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2400; i++) {
      const x = Math.random() * 512, y = Math.random() * 512, l = 4 + Math.random() * 8;
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.9;
      g.strokeStyle = i % 2 === 0 ? "rgba(130,224,84,0.52)" : "rgba(26,104,34,0.44)";
      g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
      gb.strokeStyle = i % 2 === 0 ? "#c8c8c8" : "#404040";
      gb.beginPath(); gb.moveTo(x, y); gb.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); gb.stroke();
    }
    return { map: mkTex(c, rx, ry, true), bumpMap: mkTex(b, rx, ry, false) };
  }

  function makeRockPair(rx = 2, ry = 2) {
    const c = document.createElement("canvas");
    const b = document.createElement("canvas");
    c.width = b.width = 256;
    c.height = b.height = 256;
    const g = c.getContext("2d"), gb = b.getContext("2d");
    g.fillStyle = "#7c7369"; g.fillRect(0, 0, 256, 256);
    gb.fillStyle = "#787878"; gb.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) {
      const s = 92 + Math.floor(Math.random() * 48);
      g.fillStyle = `rgba(${s},${s - 6},${s - 14},0.55)`; g.fillRect(0, y, 256, 12);
      gb.fillStyle = Math.random() < 0.5 ? "#aaaaaa" : "#525252"; gb.fillRect(0, y, 256, 10);
    }
    return { map: mkTex(c, rx, ry, true), bumpMap: mkTex(b, rx, ry, false) };
  }

  function makeLavaTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d");
    g.fillStyle = "#5a1006"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 85; i++) {
      const x = Math.random() * 512, y = Math.random() * 512, r = 20 + Math.random() * 58;
      const gr = g.createRadialGradient(x, y, 2, x, y, r);
      gr.addColorStop(0, "#fff6a8"); gr.addColorStop(0.32, "#ff9914");
      gr.addColorStop(0.68, "#d9320a"); gr.addColorStop(1, "rgba(70,12,6,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    return mkTex(c, 3, 2, true);
  }

  function makeCheckerTexture(rx = 2, ry = 2) {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    for (let y = 0; y < 2; y++) {
      for (let x = 0; x < 2; x++) {
        g.fillStyle = (x + y) % 2 === 0 ? "#f8fafc" : "#1e293b";
        g.fillRect(x * 128, y * 128, 128, 128);
      }
    }
    return mkTex(c, rx, ry, true);
  }

  function makeWaterBump() {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d");
    g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 140; i++) {
      const x = Math.random() * 512, y = Math.random() * 512, w = 40 + Math.random() * 90, h = 8 + Math.random() * 18;
      const gr = g.createRadialGradient(x, y, 2, x, y, w * 0.6);
      gr.addColorStop(0, i % 2 === 0 ? "#dcdcdc" : "#3a3a3a");
      gr.addColorStop(1, "rgba(128,128,128,0)");
      g.save(); g.translate(x, y); g.scale(1, h / w);
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, w * 0.6, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    return mkTex(c, 22, 22, false);
  }

  function makeClassicNoobFace() {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 256;
    const g = c.getContext("2d");
    g.fillStyle = "#111111";
    g.beginPath(); g.ellipse(202, 88, 12, 24, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(310, 88, 12, 24, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#111111"; g.lineWidth = 17; g.lineCap = "round";
    g.beginPath(); g.arc(256, 134, 62, 0.16 * Math.PI, 0.84 * Math.PI); g.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = maxAniso;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Authentic Roblox Floating Billboard Sign (STAGE X / START / WINNER!)
  function makeStageSign(text, bgColor = "#0ea5e9") {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 148;
    const g = c.getContext("2d");
    g.fillStyle = bgColor;
    g.strokeStyle = "#ffffff";
    g.lineWidth = 12;
    g.beginPath();
    g.roundRect ? g.roundRect(14, 14, 484, 120, 32) : g.rect(14, 14, 484, 120);
    g.fill();
    g.stroke();
    g.fillStyle = "#ffffff";
    g.font = "800 64px 'Fredoka', 'Plus Jakarta Sans', sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, 256, 76);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = maxAniso;
    tex.encoding = THREE.sRGBEncoding;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    sp.scale.set(4.8, 1.38, 1);
    return sp;
  }

  function makeNameTag(name) {
    const c = document.createElement("canvas");
    c.width = 320; c.height = 76;
    const g = c.getContext("2d");
    g.fillStyle = "rgba(18,20,28,0.68)";
    g.beginPath();
    g.roundRect ? g.roundRect(16, 10, 288, 56, 28) : g.rect(16, 10, 288, 56);
    g.fill();
    g.fillStyle = "#ffffff";
    g.font = "700 32px 'Plus Jakarta Sans', sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(name, 160, 40);
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = maxAniso;
    tex.encoding = THREE.sRGBEncoding;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    sp.scale.set(2.5, 0.58, 1);
    return sp;
  }

  // Shared Textures
  const lavaTex = makeLavaTexture();
  const rockShared = makeRockPair(3, 2);
  const waterBump = makeWaterBump();
  const faceTex = makeClassicNoobFace();
  const spawnTex = makeSpawnDecal();

  // Sunlit Shimmering Ocean below
  const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(1800, 1800),
    new THREE.MeshStandardMaterial({ color: 0x0b7ec1, roughness: 0.12, metalness: 0.35, bumpMap: waterBump, bumpScale: 0.35 })
  );
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.set(0, -32, -240);
  scene.add(ocean);

  // World Arrays
  const solids = [];
  const hazards = [];
  const checkpoints = [];
  const coins = [];
  const clouds = [];
  const birds = [];
  const particles = [];
  const debris = [];
  const confetti = [];
  let finishZone = null;

  // Helpers
  function addTree(x, y, z, scale = 1) {
    const g = new THREE.Group();
    const bark = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.94 });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.42 * scale, 2.8 * scale, 8), bark);
    trunk.position.y = 1.4 * scale; trunk.castShadow = true; trunk.receiveShadow = true;
    g.add(trunk);
    const leaves = [
      [0, 3.3, 0, 1.55, 0x2f8f3c], [-0.95, 2.9, 0.4, 1.05, 0x3ba845],
      [0.92, 3.0, -0.35, 1.08, 0x45b849], [0.15, 4.15, 0.2, 1.15, 0x5cc94f],
    ];
    for (const [lx, ly, lz, lr, lc] of leaves) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(lr * scale, 1), new THREE.MeshStandardMaterial({ color: lc, roughness: 0.78 }));
      m.position.set(lx * scale, ly * scale, lz * scale); m.castShadow = true; m.receiveShadow = true;
      g.add(m);
    }
    g.position.set(x, y, z);
    scene.add(g);
  }

  function addCloud(x, y, z, scale = 1) {
    const g = new THREE.Group();
    const top = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.98 });
    const bot = new THREE.MeshStandardMaterial({ color: 0xdcebf7, roughness: 0.98 });
    [[0, 0.2, 0, 3.6, top], [-3.0, -0.35, 0.3, 2.6, bot], [3.0, -0.25, -0.2, 2.7, bot], [1.1, 1.2, 0.3, 2.2, top], [-1.3, 0.95, -0.3, 2.0, top]].forEach(([px, py, pz, r, m]) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(r * scale, 11, 9), m);
      s.position.set(px * scale, py * scale, pz * scale); s.scale.y = 0.58;
      g.add(s);
    });
    g.position.set(x, y, z);
    scene.add(g);
    clouds.push({ mesh: g, speed: 0.4 + Math.random() * 0.9, baseX: x });
  }

  function addBird(cx, cy, cz, radius = 26) {
    const g = new THREE.Group();
    const wm = new THREE.MeshBasicMaterial({ color: 0x1e293b, side: THREE.DoubleSide });
    const lw = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.26), wm); lw.position.x = -0.45; lw.rotation.x = Math.PI / 2;
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.26), wm); rw.position.x = 0.45; rw.rotation.x = Math.PI / 2;
    g.add(lw, rw); scene.add(g);
    birds.push({ g, lw, rw, cx, cy, cz, radius, angle: Math.random() * Math.PI * 2, speed: 0.2 + Math.random() * 0.14 });
  }

  function addSolid(x, y, z, w, h, d, opts = {}) {
    let mat;
    if (opts.kind === "grass") {
      const gp = makeGrassPair(Math.max(1, w / 5.5), Math.max(1, d / 5.5));
      mat = new THREE.MeshStandardMaterial({ map: gp.map, bumpMap: gp.bumpMap, bumpScale: 0.08, roughness: 0.84 });
    } else if (opts.kind === "checker") {
      mat = new THREE.MeshStandardMaterial({ map: makeCheckerTexture(Math.max(1, w / 3), Math.max(1, d / 3)), roughness: 0.36, metalness: 0.08 });
    } else if (opts.kind === "fragile") {
      mat = new THREE.MeshPhysicalMaterial({ color: 0x67e8f9, roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.78, clearcoat: 1.0 });
    } else if (opts.kind === "bounce") {
      mat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x10b981, emissiveIntensity: 0.5, roughness: 0.22 });
    } else if (opts.kind === "neon") {
      mat = new THREE.MeshStandardMaterial({ color: opts.color || 0x38bdf8, emissive: opts.color || 0x38bdf8, emissiveIntensity: 0.28, roughness: 0.26 });
    } else {
      const sp = makeStudPair(opts.color || 0xf8fafc, Math.max(1, w / 3.2), Math.max(1, d / 3.2));
      mat = new THREE.MeshStandardMaterial({ map: sp.map, bumpMap: sp.bumpMap, bumpScale: 0.12, roughness: 0.28, metalness: 0.05 });
    }

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    if (opts.island) {
      const under = new THREE.Mesh(
        new THREE.ConeGeometry(Math.max(w, d) * 0.62, Math.max(w, d) * 0.72, 8),
        new THREE.MeshStandardMaterial({ map: rockShared.map, bumpMap: rockShared.bumpMap, bumpScale: 0.15, roughness: 0.94 })
      );
      under.rotation.x = Math.PI;
      under.position.y = -Math.max(w, d) * 0.37;
      mesh.add(under);
    }

    const entry = {
      mesh, w, h, d, kind: opts.kind || "solid",
      basePos: new THREE.Vector3(x, y, z), vel: new THREE.Vector3(),
      move: opts.move || null, state: "idle", timer: 0, bouncePower: opts.bouncePower || 23.0,
    };
    solids.push(entry);
    return entry;
  }

  function addKillBox(x, y, z, w, h, d, opts = {}) {
    const mat = opts.lava
      ? new THREE.MeshStandardMaterial({ map: lavaTex, emissive: 0xff4500, emissiveIntensity: 0.72, roughness: 0.3 })
      : new THREE.MeshStandardMaterial({ color: opts.color || 0xff1e42, emissive: opts.color || 0xff1e42, emissiveIntensity: 0.58, roughness: 0.2 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = !opts.noShadow;
    scene.add(mesh);
    hazards.push({ type: "box", mesh, w, h, d, basePos: new THREE.Vector3(x, y, z), move: opts.move || null });
  }

  function addSpinner(x, y, z, length = 12, speed = 1.8, color = 0xff1e42) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 1.0, 1.5, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.24 })
    );
    hub.castShadow = true; pivot.add(hub);
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, length, 14),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.48, roughness: 0.22 })
    );
    bar.rotation.z = Math.PI / 2; bar.position.y = 0.35; bar.castShadow = true;
    pivot.add(bar); scene.add(pivot);
    hazards.push({ type: "bar", pivot, length, radius: 0.45, speed, angle: Math.random() * Math.PI * 2, yOffset: 0.35 });
  }

  function addCoin(x, y, z) {
    const g = new THREE.Group();
    const d = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.2, 20),
      new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xb45309, emissiveIntensity: 0.26, metalness: 0.92, roughness: 0.14 })
    );
    d.rotation.x = Math.PI / 2; d.castShadow = true;
    g.add(d); g.position.set(x, y, z); scene.add(g);
    coins.push({ mesh: g, basePos: new THREE.Vector3(x, y, z), collected: false, phase: Math.random() * Math.PI * 2 });
  }

  function addCheckpoint(stageNum, x, y, z, color = 0x0ea5e9, label = null) {
    // Authentic flat square Roblox Checkpoint SpawnLocation!
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.28, 5.2),
      new THREE.MeshStandardMaterial({
        map: spawnTex,
        color: stageNum === 1 ? 0x4ade80 : 0xffffff,
        emissive: stageNum === 1 ? 0x16a34a : 0x000000,
        emissiveIntensity: stageNum === 1 ? 0.22 : 0,
        roughness: 0.28,
      })
    );
    pad.position.set(x, y + 0.14, z);
    pad.receiveShadow = true;
    scene.add(pad);

    // Floating Stage Sign Billboard above every checkpoint!
    const sign = makeStageSign(label || `STAGE ${stageNum}`, stageNum === 1 ? "#16a34a" : "#0ea5e9");
    sign.position.set(x, y + 4.9, z);
    scene.add(sign);

    checkpoints.push({ stage: stageNum, pos: new THREE.Vector3(x, y + 1.2, z), padMat: pad.material, activated: stageNum === 1 });
  }

  function addArch(x, y, z, w = 10, h = 6.5, color = 0x0ea5e9, checker = false) {
    const g = new THREE.Group();
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.2, emissive: color, emissiveIntensity: 0.12 });
    const l = new THREE.Mesh(new THREE.BoxGeometry(1, h, 1), m); l.position.set(-w / 2, h / 2, 0); l.castShadow = true;
    const r = l.clone(); r.position.x = w / 2;
    const t = new THREE.Mesh(new THREE.BoxGeometry(w + 1.3, 1.15, 1.2), m); t.position.set(0, h, 0); t.castShadow = true;
    g.add(l, r, t);
    if (checker) {
      const bn = new THREE.Mesh(new THREE.BoxGeometry(w - 0.5, 1.4, 0.3), new THREE.MeshStandardMaterial({ map: makeCheckerTexture(6, 1) }));
      bn.position.set(0, h - 1.25, 0); g.add(bn);
    }
    g.position.set(x, y, z);
    scene.add(g);
  }

  function addGuideRail(x, y, z, w) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, 0.28), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.6, roughness: 0.2, transparent: true, opacity: 0.52 }));
    r.position.set(x, y, z); scene.add(r);
  }

  function addRing(x, y, z, rad = 3.2, col = 0xfacc15) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.28, 16, 36), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, metalness: 0.8, roughness: 0.18 }));
    r.position.set(x, y, z); scene.add(r);
  }

  // ===== BUILD ALL 12 ICONIC ROBLOX OBBY STAGES =====
  function buildWorld() {
    for (let i = 0; i < 38; i++) addCloud((Math.random() - 0.5) * 280, -6 + Math.random() * 72, 30 - Math.random() * 520, 0.75 + Math.random() * 1.25);
    for (let i = 0; i < 10; i++) addBird((Math.random() - 0.5) * 80, 26 + Math.random() * 22, -30 - Math.random() * 400, 20 + Math.random() * 24);

    const rainbow = [0xff4757, 0xff9f1a, 0xffd43b, 0x22c55e, 0x0ea5e9, 0x8b5cf6, 0xec4899];

    // STAGE 1: Classic Start Island + Rainbow Stepping Blocks
    addSolid(0, -1, 4, 20, 2, 18, { kind: "grass", island: true });
    addArch(0, 0, -4, 10, 6.4, 0x0ea5e9, false);
    addTree(-7.2, 0, 8.2, 1.05); addTree(7.4, 0, 7.8, 0.92);
    addTree(-7.5, 0, -1.5, 0.85); addTree(7.2, 0, -1.2, 0.82);
    addCheckpoint(1, 0, 0, 4, 0x22c55e, "START");

    for (let i = 0; i < 5; i++) {
      const bz = -11 - i * 5.2;
      const by = 0.4 + i * 0.45;
      addSolid(0, by - 0.5, bz, 6.2, 1.0, 3.6, { color: rainbow[i % rainbow.length] });
      addCoin(0, by + 1.4, bz);
    }

    // STAGE 2: Classic Red Laser Jump Bars
    addSolid(0, 1.6, -40, 11, 2, 9, { color: 0xf8fafc });
    addCheckpoint(2, 0, 2.6, -40);
    addSolid(0, 2.0, -61, 8.2, 1.2, 34, { color: 0xf1f5f9 });
    for (let i = 0; i < 5; i++) {
      const lz = -49 - i * 5.8;
      addKillBox(0, 2.85, lz, 8.2, 0.52, 0.9);
      addCoin(i % 2 === 0 ? -2 : 2, 4.4, lz);
    }

    // STAGE 3: Moving Sky Platforms
    addSolid(0, 1.6, -82, 10, 2, 9, { color: 0xf8fafc });
    addCheckpoint(3, 0, 2.6, -82);
    addGuideRail(0, 2.5, -91.5, 13);
    addSolid(0, 2.5, -91.5, 5.2, 1.0, 4.4, { color: 0x0ea5e9, move: { axis: "x", amp: 5.5, speed: 1.5, phase: 0 } });
    addCoin(0, 4.3, -91.5);
    addGuideRail(0, 3.0, -101, 13);
    addSolid(0, 3.0, -101, 5.2, 1.0, 4.4, { color: 0x8b5cf6, move: { axis: "x", amp: 5.8, speed: 1.9, phase: Math.PI } });
    addCoin(0, 4.8, -101);
    addGuideRail(0, 3.4, -110.5, 13);
    addSolid(0, 3.4, -110.5, 5.0, 1.0, 4.4, { color: 0xf43f5e, move: { axis: "x", amp: 6.0, speed: 2.1, phase: 1.0 } });

    // STAGE 4: Checkerboard Safe vs Lava Grid
    addSolid(0, 2.4, -120, 10, 2, 9, { kind: "checker" });
    addCheckpoint(4, 0, 3.4, -120);
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 3; col++) {
        const tx = (col - 1) * 4.2;
        const tz = -129 - r * 4.6;
        const isSafe = (r + col) % 2 === 0;
        if (isSafe) {
          addSolid(tx, 3.0, tz, 3.8, 0.9, 4.0, { color: 0x22c55e });
          if (col === 1) addCoin(tx, 4.8, tz);
        } else {
          addKillBox(tx, 3.0, tz, 3.8, 0.85, 4.0, { lava: false, color: 0xff1e42 });
        }
      }
    }

    // STAGE 5: Rotating Spinner Decks
    addSolid(0, 2.6, -155, 10, 2, 9, { color: 0xf8fafc });
    addCheckpoint(5, 0, 3.6, -155);
    addSolid(0, 3.1, -169, 13, 1.2, 13, { kind: "checker" });
    addSpinner(0, 3.9, -169, 12.2, 1.85, 0xff1e42);
    addCoin(-4, 5.2, -169); addCoin(4, 5.2, -169);
    addSolid(0, 3.4, -186, 13, 1.2, 13, { kind: "checker" });
    addSpinner(0, 4.2, -186, 12.2, -2.2, 0xff7b00);
    addCoin(0, 5.5, -182.5); addCoin(0, 5.5, -189.5);

    // STAGE 6: Rainbow Tightrope Balance Beams
    addSolid(0, 2.9, -199, 10, 2, 9, { kind: "grass", island: true });
    addTree(-3.8, 3.9, -199, 0.72);
    addCheckpoint(6, 0, 3.9, -199);
    const beams = [
      [0, 3.6, -210, 1.9, 1.0, 13, 0xff4757],
      [2.6, 4.0, -221, 1.9, 1.0, 13, 0xffd43b],
      [-2.2, 4.4, -232, 1.9, 1.0, 13, 0x22c55e],
    ];
    beams.forEach(([x, y, z, w, h, d, col]) => {
      addSolid(x, y, z, w, h, d, { color: col });
      addCoin(x, y + 1.9, z);
    });

    // STAGE 7: Disappearing Glass Bridge
    addSolid(0, 3.9, -244, 10, 2, 9, { color: 0xf8fafc });
    addCheckpoint(7, 0, 4.9, -244);
    for (let r = 0; r < 5; r++) {
      const tz = -253 - r * 5.6;
      addSolid(-2.6, 4.5 + r * 0.2, tz, 3.8, 0.75, 4.2, { kind: "fragile" });
      addSolid(2.6, 4.5 + r * 0.2, tz, 3.8, 0.75, 4.2, { kind: "fragile" });
      addCoin(r % 2 === 0 ? -2.6 : 2.6, 6.2 + r * 0.2, tz);
    }

    // STAGE 8: Trampoline Bounce Pads & Golden Rings
    addSolid(0, 4.8, -284, 10, 2, 9, { color: 0xf8fafc });
    addCheckpoint(8, 0, 5.8, -284);
    addSolid(0, 5.95, -292, 4.8, 0.7, 4.8, { kind: "bounce", bouncePower: 23.0 });
    addRing(0, 12.0, -297, 3.3, 0xfacc15);
    addCoin(0, 12.0, -297);
    addSolid(0, 9.8, -304, 9.5, 1.4, 9.5, { color: 0x38bdf8 });
    addSolid(0, 10.65, -311, 4.8, 0.7, 4.8, { kind: "bounce", bouncePower: 22.8 });
    addRing(0, 17.0, -316, 3.3, 0x22d3ee);
    addCoin(0, 17.0, -316);

    // STAGE 9: Vertical Rainbow Climbing Stairs
    addSolid(0, 14.4, -325, 10, 2, 10, { kind: "grass", island: true });
    addTree(-3.6, 15.4, -326, 0.76);
    addCheckpoint(9, 0, 15.4, -325);
    const steps = [
      [-3.2, 16.6, -332], [3.2, 17.8, -337], [-3.2, 19.0, -342],
      [3.2, 20.2, -347], [0, 21.4, -352.5],
    ];
    steps.forEach(([x, y, z], i) => {
      addSolid(x, y - 0.6, z, 4.6, 1.2, 4.2, { color: rainbow[i % rainbow.length] });
      addCoin(x, y + 1.4, z);
    });

    // STAGE 10: Molten Lava Chasm Floating Stones
    addSolid(0, 20.4, -361, 10, 2, 9, { color: 0xf8fafc });
    addCheckpoint(10, 0, 21.4, -361);
    // Giant lava sea under stage 10
    addKillBox(0, 18.6, -384, 24, 1.2, 38, { lava: true, noShadow: true });
    const stones = [[0, 21.0, -370], [3.0, 21.3, -376], [-2.5, 21.5, -382], [2.5, 21.7, -388], [0, 21.9, -395]];
    stones.forEach(([x, y, z], i) => {
      addSolid(x, y - 0.6, z, 4.2, 1.3, 4.2, { color: i % 2 === 0 ? 0x64748b : 0x475569 });
      addCoin(x, y + 1.4, z);
    });

    // STAGE 11: Sweeping Laser Corridor
    addSolid(0, 20.9, -404, 10, 2, 9, { kind: "checker" });
    addCheckpoint(11, 0, 21.9, -404);
    addSolid(0, 21.3, -424, 7.6, 1.2, 32, { color: 0xf8fafc });
    for (let i = 0; i < 4; i++) {
      const lz = -413 - i * 6.8;
      addKillBox(0, 22.55, lz, 7.4, 0.48, 0.48, { color: i % 2 === 0 ? 0xff1e42 : 0xd946ef, move: { axis: "x", amp: 0, speed: 0, phase: 0 } });
      addCoin(0, 24.1, lz);
    }
    // Two high-contrast sliding beams
    addKillBox(0, 22.6, -419.5, 3.6, 0.5, 0.5, { color: 0xff9f1a, move: { axis: "x", amp: 2.0, speed: 2.5, phase: 0 } });
    addKillBox(0, 22.6, -432.5, 3.6, 0.5, 0.5, { color: 0xff9f1a, move: { axis: "x", amp: 2.0, speed: 2.5, phase: Math.PI } });

    // STAGE 12: GRAND RAINBOW WINNER ISLAND!
    addSolid(0, 20.9, -451, 24, 2.2, 22, { kind: "checker", island: true });
    addCheckpoint(12, 0, 22.0, -443, 0xfacc15, "WINNER!");
    addArch(0, 22.0, -447, 12, 7.6, 0xfacc15, true);
    addTree(-8.8, 22.0, -456, 1.15); addTree(8.8, 22.0, -456, 1.15);

    // Rainbow Victory Carpet
    rainbow.forEach((col, i) => {
      addSolid(-6 + i * 2, 22.06, -451, 2.0, 0.14, 14, { kind: "neon", color: col });
    });

    // Giant Golden Trophy Pedestal
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.1, 1.5, 24), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22 }));
    ped.position.set(0, 22.8, -455); ped.castShadow = true; scene.add(ped);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.52, 1.8, 24), new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xb45309, emissiveIntensity: 0.3, metalness: 0.96, roughness: 0.12 }));
    cup.position.set(0, 24.6, -455); cup.castShadow = true; scene.add(cup);

    finishZone = { pos: new THREE.Vector3(0, 23.6, -455), radius: 4.2, mesh: cup };
  }

  // ===== EXACT CLASSIC ROBLOX R6 NOOB AVATAR + 3D COILS =====
  const avatar = {
    root: new THREE.Group(),
    body: new THREE.Group(),
    head: null, torso: null, leftArm: null, rightArm: null, leftLeg: null, rightLeg: null,
    hat: null, gravityCoil: null, speedCoil: null, shadowDisk: null, nameTag: null,
    mats: {},
  };

  function makeRoundedHeadGeo() {
    const pts = [];
    const r = 0.455, h = 0.44, bev = 0.14;
    pts.push(new THREE.Vector2(0.001, -h));
    pts.push(new THREE.Vector2(r - bev, -h));
    for (let i = 0; i <= 8; i++) {
      const a = -Math.PI / 2 + (Math.PI / 2) * (i / 8);
      pts.push(new THREE.Vector2(r - bev + Math.cos(a) * bev, -h + bev + Math.sin(a) * bev));
    }
    for (let i = 0; i <= 8; i++) {
      const a = (Math.PI / 2) * (i / 8);
      pts.push(new THREE.Vector2(r - bev + Math.cos(a) * bev, h - bev + Math.sin(a) * bev));
    }
    pts.push(new THREE.Vector2(0.001, h));
    return new THREE.LatheGeometry(pts, 32);
  }

  function makeCoilMesh(color) {
    // Real 3D glowing helix spring coil held on the avatar's arm!
    const curvePts = [];
    for (let i = 0; i <= 36; i++) {
      const t = i / 36;
      const a = t * Math.PI * 2 * 3.5;
      curvePts.push(new THREE.Vector3(Math.cos(a) * 0.42, (t - 0.5) * 0.9, Math.sin(a) * 0.42));
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const geo = new THREE.TubeGeometry(curve, 44, 0.075, 8, false);
    const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.65, metalness: 0.4, roughness: 0.18 });
    return new THREE.Mesh(geo, mat);
  }

  function buildAvatar() {
    avatar.mats.torso = new THREE.MeshStandardMaterial({ color: 0x0d69ac, roughness: 0.26, metalness: 0.04 });
    avatar.mats.skin = new THREE.MeshStandardMaterial({ color: 0xf5cd30, roughness: 0.22, metalness: 0.03 });
    avatar.mats.pants = new THREE.MeshStandardMaterial({ color: 0xa4bd47, roughness: 0.28, metalness: 0.03 });
    avatar.mats.hat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.28 });

    avatar.torso = new THREE.Mesh(new THREE.BoxGeometry(1.32, 1.36, 0.68), avatar.mats.torso);
    avatar.torso.position.y = 2.04; avatar.torso.castShadow = true; avatar.torso.receiveShadow = true;
    avatar.body.add(avatar.torso);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.2, 16), avatar.mats.skin);
    neck.position.y = 2.75; avatar.body.add(neck);

    avatar.head = new THREE.Mesh(makeRoundedHeadGeo(), avatar.mats.skin);
    avatar.head.position.y = 3.16; avatar.head.castShadow = true; avatar.head.receiveShadow = true;

    const faceArc = 1.48;
    const faceGeo = new THREE.CylinderGeometry(0.462, 0.462, 0.62, 24, 1, true, Math.PI - faceArc / 2, faceArc);
    const faceMesh = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false }));
    faceMesh.position.y = -0.02; avatar.head.add(faceMesh);
    avatar.body.add(avatar.head);

    avatar.hat = new THREE.Group();
    const ct = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.34, 1.04), avatar.mats.hat); ct.position.y = 0.42; ct.castShadow = true;
    const br = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.12, 0.54), avatar.mats.hat); br.position.set(0, 0.28, -0.58);
    avatar.hat.add(ct, br); avatar.head.add(avatar.hat);

    const mkLimb = (w, h, d, m, px, py) => {
      const p = new THREE.Group(); p.position.set(px, py, 0);
      const bx = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      bx.position.y = -h / 2; bx.castShadow = true; bx.receiveShadow = true;
      p.add(bx); return p;
    };
    avatar.leftArm = mkLimb(0.62, 1.34, 0.66, avatar.mats.skin, -0.99, 2.7);
    avatar.rightArm = mkLimb(0.62, 1.34, 0.66, avatar.mats.skin, 0.99, 2.7);
    avatar.leftLeg = mkLimb(0.64, 1.36, 0.66, avatar.mats.pants, -0.33, 1.36);
    avatar.rightLeg = mkLimb(0.64, 1.36, 0.66, avatar.mats.pants, 0.33, 1.36);

    // 3D Coils on Right Arm!
    avatar.gravityCoil = makeCoilMesh(0x00a2ff);
    avatar.gravityCoil.position.set(0, -0.95, 0);
    avatar.gravityCoil.visible = false;
    avatar.rightArm.add(avatar.gravityCoil);

    avatar.speedCoil = makeCoilMesh(0xff2e4c);
    avatar.speedCoil.position.set(0, -0.95, 0);
    avatar.speedCoil.visible = false;
    avatar.rightArm.add(avatar.speedCoil);

    avatar.body.add(avatar.leftArm, avatar.rightArm, avatar.leftLeg, avatar.rightLeg);
    avatar.root.add(avatar.body);

    // Authentic Roblox Floating Nametag
    avatar.nameTag = makeNameTag("bilol3103");
    avatar.nameTag.position.set(0, 4.25, 0);
    avatar.root.add(avatar.nameTag);

    scene.add(avatar.root);

    avatar.shadowDisk = new THREE.Mesh(
      new THREE.CircleGeometry(1.05, 24),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.34, depthWrite: false })
    );
    avatar.shadowDisk.rotation.x = -Math.PI / 2;
    scene.add(avatar.shadowDisk);

    applySkin(selectedSkinId);
  }

  function applySkin(id) {
    const s = SKINS.find((k) => k.id === id) || SKINS[0];
    selectedSkinId = s.id;
    localStorage.setItem("bilolchik_skin", s.id);
    avatar.mats.torso.color.setHex(s.torso);
    avatar.mats.skin.color.setHex(s.skin);
    avatar.mats.pants.color.setHex(s.pants);
    avatar.mats.hat.color.setHex(s.hat);
    avatar.hat.visible = !s.noHat;
  }

  // Particles & Classic Roblox BreakJoints Debris!
  function spawnBurst(pos, color, count = 10, spd = 6, up = 4) {
    const geo = new THREE.BoxGeometry(0.26, 0.26, 0.26);
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat); m.position.copy(pos);
      const a = Math.random() * Math.PI * 2, sp = (0.3 + Math.random() * 0.7) * spd;
      scene.add(m);
      particles.push({ mesh: m, vel: new THREE.Vector3(Math.cos(a) * sp, (0.3 + Math.random()) * up, Math.sin(a) * sp), life: 0.55 + Math.random() * 0.3, maxLife: 0.85 });
    }
  }

  function spawnBreakJoints(pos) {
    const colors = [avatar.mats.skin.color.getHex(), avatar.mats.torso.color.getHex(), avatar.mats.pants.color.getHex()];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.8, 0.65), new THREE.MeshStandardMaterial({ color: colors[i % 3], roughness: 0.3 }));
      m.position.set(pos.x + (Math.random() - 0.5), pos.y + 1.2 + Math.random(), pos.z + (Math.random() - 0.5));
      scene.add(m);
      debris.push({ mesh: m, vel: new THREE.Vector3((Math.random() - 0.5) * 9, 6 + Math.random() * 6, (Math.random() - 0.5) * 9), rot: new THREE.Vector3(Math.random() * 10, Math.random() * 10, Math.random() * 10), life: 1.0 });
    }
  }

  function spawnConfetti(center) {
    const pal = [0xff4757, 0xffd43b, 0x00e676, 0x00a2ff, 0xa855f7, 0xffffff];
    const geo = new THREE.BoxGeometry(0.32, 0.08, 0.22);
    for (let i = 0; i < 90; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: pal[i % pal.length] }));
      m.position.set(center.x + (Math.random() - 0.5) * 5, center.y + 1.2, center.z + (Math.random() - 0.5) * 5);
      scene.add(m);
      confetti.push({ mesh: m, vel: new THREE.Vector3((Math.random() - 0.5) * 16, 11 + Math.random() * 12, (Math.random() - 0.5) * 16), rot: new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8), life: 3.0 + Math.random() * 1.4 });
    }
  }

  // ===== GAME STATE & COILS =====
  let mode = "menu"; // menu | playing | paused | victory
  let stage = 1;
  let spawnPoint = new THREE.Vector3(0, 1.2, 4);
  let runCoins = 0, runDeaths = 0, runTime = 0, worldTime = 0;
  let equippedCoil = null; // null | "gravity" | "speed"
  let shiftLock = false;
  let trailTimer = 0;

  const pPos = new THREE.Vector3(0, 1.2, 4);
  const pVel = new THREE.Vector3();
  const pRadius = 0.56, pHeight = 3.2;
  let pFacing = 0, grounded = false, groundSolid = null;
  let coyoteTimer = 0, jumpBuffer = 0, jumpsLeft = 2, spinFlip = 0, squash = 1, walkCycle = 0;

  let camYaw = 0, camPitch = 0.28, camDist = 11.4;
  let dragging = false, lastX = 0, lastY = 0;
  const keys = new Set();
  const joy = { active: false, id: null, ox: 0, oy: 0, x: 0, y: 0 };
  const lookTouch = { active: false, id: null, lx: 0, ly: 0 };

  function equipCoil(type) {
    audio.unlock();
    equippedCoil = equippedCoil === type ? null : type;
    avatar.gravityCoil.visible = equippedCoil === "gravity";
    avatar.speedCoil.visible = equippedCoil === "speed";
    dom.slotGravity.classList.toggle("equipped", equippedCoil === "gravity");
    dom.slotSpeed.classList.toggle("equipped", equippedCoil === "speed");
    if (equippedCoil) {
      audio.playCoil(equippedCoil === "speed");
      showToast(equippedCoil === "gravity" ? "🌀 Gravity Coil yoqildi! (Baland sakrash)" : "⚡ Speed Coil yoqildi! (Tez yugurish)");
    } else {
      showToast("Coil yechildi");
    }
  }

  function toggleShiftLock() {
    shiftLock = !shiftLock;
    dom.shiftLockBtn.classList.toggle("active", shiftLock);
    dom.shiftReticle.classList.toggle("hidden", !shiftLock);
    showToast(shiftLock ? "Shift Lock: Yoniq" : "Shift Lock: O‘chiq", 1200);
  }

  function requestJump() {
    audio.unlock();
    jumpBuffer = 0.15;
  }

  function respawn(countDeath = true) {
    if (countDeath && mode === "playing") {
      runDeaths++;
      audio.playOof();
      spawnBreakJoints(pPos);
    }
    pPos.copy(spawnPoint);
    pVel.set(0, 0, 0);
    grounded = false; groundSolid = null; jumpsLeft = 2; spinFlip = 0;
    spawnBurst(pPos.clone().add(new THREE.Vector3(0, 1.2, 0)), 0x38bdf8, 12, 5, 4);
  }

  function updateHud() {
    dom.stageNum.textContent = `${stage} / ${TOTAL_STAGES}`;
    dom.coinCount.textContent = String(runCoins);
    dom.timerText.textContent = fmtTime(runTime);
    dom.lbStage.textContent = String(stage);
    dom.lbCoins.textContent = String(runCoins);
    dom.lbDeaths.textContent = String(runDeaths);
    dom.lbBest.textContent = bestTime !== null ? fmtTime(bestTime) : "—";
    dom.menuBestTime.textContent = bestTime !== null ? fmtTime(bestTime) : "—";
    dom.menuTotalCoins.textContent = String(totalCoins);
    dom.shopCoins.textContent = String(totalCoins);
    const pct = Math.max(0, Math.min(100, ((4 - pPos.z) / 459) * 100));
    dom.progressFill.style.width = `${pct}%`;
  }

  function renderShop() {
    dom.shopCoins.textContent = String(totalCoins);
    dom.skinGrid.innerHTML = "";
    SKINS.forEach((s) => {
      const unlocked = unlockedSkins.includes(s.id);
      const selected = selectedSkinId === s.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skin-card" + (selected ? " selected" : "");
      btn.innerHTML = `
        <div class="skin-swatch" style="background:${s.swatch}">${s.icon}</div>
        <span class="skin-name">${s.name}</span>
        <span class="skin-tag">${selected ? "TANLANGAN" : unlocked ? "KIYISH" : `🪙 ${s.price}`}</span>
      `;
      btn.addEventListener("click", () => {
        audio.unlock();
        if (unlocked) {
          applySkin(s.id); audio.playCoin(); showToast(`${s.name} tanlandi!`);
        } else if (totalCoins >= s.price) {
          totalCoins -= s.price;
          unlockedSkins.push(s.id);
          localStorage.setItem("bilolchik_coins", String(totalCoins));
          localStorage.setItem("bilolchik_skins", JSON.stringify(unlockedSkins));
          applySkin(s.id); audio.playCheckpoint(); showToast(`🎉 ${s.name} ochildi!`);
        } else {
          showToast(`Yana ${s.price - totalCoins} tanga kerak!`);
        }
        renderShop(); updateHud();
      });
      dom.skinGrid.appendChild(btn);
    });
  }

  function startRun() {
    audio.unlock();
    mode = "playing"; stage = 1;
    spawnPoint.set(0, 1.2, 4);
    runCoins = 0; runDeaths = 0; runTime = 0;
    camYaw = 0; camPitch = 0.28; pFacing = 0;
    equippedCoil = null;
    avatar.gravityCoil.visible = false;
    avatar.speedCoil.visible = false;
    dom.slotGravity.classList.remove("equipped");
    dom.slotSpeed.classList.remove("equipped");

    checkpoints.forEach((cp) => {
      cp.activated = cp.stage === 1;
      cp.padMat.color.setHex(cp.activated ? 0x4ade80 : 0xffffff);
      cp.padMat.emissive.setHex(cp.activated ? 0x16a34a : 0x000000);
      cp.padMat.emissiveIntensity = cp.activated ? 0.25 : 0;
    });
    coins.forEach((c) => { c.collected = false; c.mesh.visible = true; });
    solids.forEach((s) => {
      if (s.kind === "fragile") { s.state = "idle"; s.timer = 0; s.mesh.visible = true; s.mesh.position.copy(s.basePos); s.mesh.material.color.setHex(0x67e8f9); }
    });

    respawn(false);
    dom.startScreen.classList.add("hidden");
    dom.pauseScreen.classList.add("hidden");
    dom.winScreen.classList.add("hidden");
    dom.shopScreen.classList.add("hidden");
    dom.hud.classList.remove("hidden");
    dom.touchLayer.classList.toggle("hidden", !isTouch);
    showBanner("ROBLOX OBBY PARKOUR", "STAGE 1 / 12");
    updateHud();
  }

  function pauseGame() {
    if (mode !== "playing") return;
    mode = "paused";
    dom.pauseStage.textContent = String(stage);
    dom.pauseTime.textContent = fmtTime(runTime);
    dom.pauseScreen.classList.remove("hidden");
  }

  function resumeGame() {
    if (mode !== "paused") return;
    mode = "playing";
    dom.pauseScreen.classList.add("hidden");
  }

  function goToMenu() {
    mode = "menu";
    respawn(false);
    dom.hud.classList.add("hidden");
    dom.pauseScreen.classList.add("hidden");
    dom.winScreen.classList.add("hidden");
    dom.startScreen.classList.remove("hidden");
    updateHud();
  }

  function triggerWin() {
    mode = "victory";
    audio.playWin();
    spawnConfetti(finishZone.pos);
    const isRec = bestTime === null || runTime < bestTime;
    if (isRec) { bestTime = runTime; localStorage.setItem("bilolchik_best", String(bestTime)); }
    dom.winRecordTag.classList.toggle("hidden", !isRec);
    dom.winStars.textContent = runDeaths === 0 ? "⭐⭐⭐" : runDeaths <= 5 ? "⭐⭐☆" : "⭐☆☆";
    dom.winTime.textContent = fmtTime(runTime);
    dom.winBest.textContent = fmtTime(bestTime);
    dom.winCoins.textContent = String(runCoins);
    dom.winDeaths.textContent = String(runDeaths);
    dom.winScreen.classList.remove("hidden");
    updateHud();
  }

  function updateWorld(dt) {
    worldTime += dt;
    lavaTex.offset.x = (worldTime * 0.16) % 1;
    lavaTex.offset.y = Math.sin(worldTime * 0.5) * 0.08;
    waterBump.offset.x = (worldTime * 0.025) % 1;
    waterBump.offset.y = (worldTime * 0.018) % 1;

    for (const c of clouds) c.mesh.position.x = c.baseX + Math.sin(worldTime * 0.06 * c.speed) * 22;
    for (const b of birds) {
      b.angle += b.speed * dt;
      b.g.position.set(b.cx + Math.cos(b.angle) * b.radius, b.cy + Math.sin(b.angle * 2) * 1.4, b.cz + Math.sin(b.angle) * b.radius);
      b.g.rotation.y = -b.angle;
      const fl = Math.sin(worldTime * 7 + b.angle) * 0.45;
      b.lw.rotation.y = fl; b.rw.rotation.y = -fl;
    }

    for (const s of solids) {
      const ox = s.mesh.position.x, oz = s.mesh.position.z;
      if (s.move) {
        s.mesh.position.copy(s.basePos);
        const off = Math.sin(worldTime * s.move.speed + s.move.phase) * s.move.amp;
        if (s.move.axis === "x") s.mesh.position.x += off;
        if (s.move.axis === "z") s.mesh.position.z += off;
      }
      if (s.kind === "fragile") {
        if (s.state === "shaking") {
          s.timer -= dt;
          s.mesh.position.x = s.basePos.x + (Math.random() - 0.5) * 0.24;
          s.mesh.position.z = s.basePos.z + (Math.random() - 0.5) * 0.24;
          s.mesh.material.color.setHex(0xfbbf24);
          if (s.timer <= 0) { s.state = "gone"; s.timer = 2.8; s.mesh.visible = false; spawnBurst(s.basePos, 0x67e8f9, 10, 5, 2); }
        } else if (s.state === "gone") {
          s.timer -= dt;
          if (s.timer <= 0) { s.state = "idle"; s.mesh.visible = true; s.mesh.position.copy(s.basePos); s.mesh.material.color.setHex(0x67e8f9); }
        }
      }
      s.vel.set((s.mesh.position.x - ox) / Math.max(dt, 0.001), 0, (s.mesh.position.z - oz) / Math.max(dt, 0.001));
    }

    for (const h of hazards) {
      if (h.type === "bar") { h.angle += h.speed * dt; h.pivot.rotation.y = h.angle; }
      else if (h.move && h.move.amp > 0) {
        const off = Math.sin(worldTime * h.move.speed + h.move.phase) * h.move.amp;
        h.mesh.position.copy(h.basePos);
        if (h.move.axis === "x") h.mesh.position.x += off;
      }
    }

    for (const c of coins) {
      if (c.collected) continue;
      c.mesh.rotation.y += dt * 3.0;
      c.mesh.position.y = c.basePos.y + Math.sin(worldTime * 3.2 + c.phase) * 0.25;
    }

    if (finishZone) {
      finishZone.mesh.rotation.y += dt * 1.4;
      finishZone.mesh.position.y = 24.6 + Math.sin(worldTime * 2.5) * 0.25;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i]; pt.life -= dt; pt.vel.y -= 16 * dt;
      pt.mesh.position.addScaledVector(pt.vel, dt);
      pt.mesh.scale.setScalar(Math.max(0.01, pt.life / pt.maxLife));
      if (pt.life <= 0) { scene.remove(pt.mesh); particles.splice(i, 1); }
    }
    for (let i = debris.length - 1; i >= 0; i--) {
      const db = debris[i]; db.life -= dt; db.vel.y -= 24 * dt;
      db.mesh.position.addScaledVector(db.vel, dt);
      db.mesh.rotation.x += db.rot.x * dt; db.mesh.rotation.y += db.rot.y * dt;
      if (db.life <= 0) { scene.remove(db.mesh); debris.splice(i, 1); }
    }
    for (let i = confetti.length - 1; i >= 0; i--) {
      const cf = confetti[i]; cf.life -= dt; cf.vel.y -= 9.5 * dt;
      cf.mesh.position.addScaledVector(cf.vel, dt);
      cf.mesh.rotation.x += cf.rot.x * dt; cf.mesh.rotation.y += cf.rot.y * dt;
      if (cf.life <= 0) { scene.remove(cf.mesh); confetti.splice(i, 1); }
    }
  }

  function updatePlayer(dt) {
    runTime += dt;
    if (keys.has("KeyQ")) camYaw += 2.2 * dt;
    if (keys.has("KeyE")) camYaw -= 2.2 * dt;

    if (grounded && groundSolid && groundSolid.move) {
      pPos.x += groundSolid.vel.x * dt;
      pPos.z += groundSolid.vel.z * dt;
    }

    let ix = 0, iz = 0;
    if (joy.active) { ix = joy.x; iz = joy.y; }
    else {
      if (keys.has("KeyA") || keys.has("ArrowLeft")) ix -= 1;
      if (keys.has("KeyD") || keys.has("ArrowRight")) ix += 1;
      if (keys.has("KeyW") || keys.has("ArrowUp")) iz -= 1;
      if (keys.has("KeyS") || keys.has("ArrowDown")) iz += 1;
      const len = Math.hypot(ix, iz);
      if (len > 1) { ix /= len; iz /= len; }
    }

    const fwd = new THREE.Vector3(-Math.sin(camYaw), 0, -Math.cos(camYaw));
    const rgt = new THREE.Vector3(Math.cos(camYaw), 0, -Math.sin(camYaw));
    const moveDir = new THREE.Vector3().addScaledVector(rgt, ix).addScaledVector(fwd, -iz);
    const speed = equippedCoil === "speed" ? 16.5 : 10.8;
    const accel = grounded ? 16 : 9;

    pVel.x += (moveDir.x * speed - pVel.x) * Math.min(1, accel * dt);
    pVel.z += (moveDir.z * speed - pVel.z) * Math.min(1, accel * dt);

    if (shiftLock) {
      pFacing = camYaw;
    } else if (moveDir.lengthSq() > 0.04) {
      const target = Math.atan2(-moveDir.x, -moveDir.z);
      let diff = target - pFacing;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      pFacing += diff * Math.min(1, dt * 14);
    }

    const isGrav = equippedCoil === "gravity";
    const gravity = isGrav ? 18.0 : 28.0;
    const jumpPower = isGrav ? 13.8 : 12.6;

    if (grounded) coyoteTimer = 0.15; else coyoteTimer = Math.max(0, coyoteTimer - dt);
    if (jumpBuffer > 0) jumpBuffer = Math.max(0, jumpBuffer - dt);

    if (jumpBuffer > 0) {
      if (coyoteTimer > 0) {
        pVel.y = jumpPower; grounded = false; groundSolid = null; coyoteTimer = 0; jumpBuffer = 0; jumpsLeft = 1;
        squash = 1.2; audio.playJump(isGrav); spawnBurst(pPos, isGrav ? 0x38bdf8 : 0xffffff, 6, 3.5, 1.5);
      } else if (jumpsLeft > 0) {
        pVel.y = jumpPower * 0.94; jumpsLeft--; jumpBuffer = 0; spinFlip = 0.4; squash = 1.18;
        audio.playJump(true); spawnBurst(pPos, 0x38bdf8, 9, 4.2, 2.2);
      }
    }

    pVel.y -= gravity * dt;
    pPos.x += pVel.x * dt; pPos.z += pVel.z * dt;
    const prevY = pPos.y;
    pPos.y += pVel.y * dt;

    grounded = false; groundSolid = null;
    let shadowY = -999;

    for (const s of solids) {
      if (s.kind === "fragile" && s.state === "gone") continue;
      const sx = s.mesh.position.x, sy = s.mesh.position.y, sz = s.mesh.position.z;
      const hw = s.w / 2, hh = s.h / 2, hd = s.d / 2;
      if (pPos.x + pRadius > sx - hw && pPos.x - pRadius < sx + hw && pPos.z + pRadius > sz - hd && pPos.z - pRadius < sz + hd) {
        const top = sy + hh;
        if (top <= pPos.y + 0.15 && top > shadowY) shadowY = top;
        if (pVel.y <= 0 && prevY >= top - 0.55 && pPos.y <= top + 0.08) {
          pPos.y = top;
          if (s.kind === "bounce") {
            pVel.y = s.bouncePower; grounded = false; jumpsLeft = 1; squash = 1.3;
            audio.playBounce(); spawnBurst(pPos, 0x4ade80, 12, 6, 4);
          } else {
            if (pVel.y < -8) squash = 0.8;
            pVel.y = 0; grounded = true; groundSolid = s; jumpsLeft = 2;
            if (s.kind === "fragile" && s.state === "idle") { s.state = "shaking"; s.timer = 0.5; audio.playCrack(); }
          }
          continue;
        }
        const bot = sy - hh;
        if (pPos.y + pHeight > bot + 0.25 && pPos.y < top - 0.3) {
          const dxL = pPos.x + pRadius - (sx - hw), dxR = sx + hw - (pPos.x - pRadius);
          const dzF = pPos.z + pRadius - (sz - hd), dzB = sz + hd - (pPos.z - pRadius);
          const m = Math.min(dxL, dxR, dzF, dzB);
          if (m === dxL) { pPos.x = sx - hw - pRadius; pVel.x = Math.min(0, pVel.x); }
          else if (m === dxR) { pPos.x = sx + hw + pRadius; pVel.x = Math.max(0, pVel.x); }
          else if (m === dzF) { pPos.z = sz - hd - pRadius; pVel.z = Math.min(0, pVel.z); }
          else { pPos.z = sz + hd + pRadius; pVel.z = Math.max(0, pVel.z); }
        }
      }
    }

    if (shadowY > -200) {
      avatar.shadowDisk.visible = true;
      avatar.shadowDisk.position.set(pPos.x, shadowY + 0.04, pPos.z);
      const d = Math.max(0, pPos.y - shadowY);
      avatar.shadowDisk.scale.setScalar(Math.max(0.32, 1 - d * 0.08));
      avatar.shadowDisk.material.opacity = Math.max(0.08, 0.34 - d * 0.03);
    } else avatar.shadowDisk.visible = false;

    for (const h of hazards) {
      if (h.type === "box") {
        const hx = h.mesh.position.x, hy = h.mesh.position.y, hz = h.mesh.position.z;
        if (Math.abs(pPos.x - hx) < h.w / 2 + 0.36 && Math.abs(pPos.z - hz) < h.d / 2 + 0.36 && pPos.y < hy + h.h / 2 + 0.1 && pPos.y + pHeight > hy - h.h / 2) {
          respawn(true); return;
        }
      } else if (h.type === "bar") {
        const px = h.pivot.position.x, py = h.pivot.position.y + h.yOffset, pz = h.pivot.position.z;
        if (pPos.y < py + 0.65 && pPos.y + pHeight > py - 0.5) {
          const half = h.length / 2, ax = Math.cos(h.angle), az = -Math.sin(h.angle);
          const rx = pPos.x - px, rz = pPos.z - pz;
          const proj = Math.max(-half, Math.min(half, rx * ax + rz * az));
          if (Math.hypot(rx - ax * proj, rz - az * proj) < h.radius + 0.42) { respawn(true); return; }
        }
      }
    }

    for (const cp of checkpoints) {
      if (cp.activated) continue;
      if (pPos.distanceTo(cp.pos) < 3.8) {
        cp.activated = true; stage = Math.max(stage, cp.stage); spawnPoint.copy(cp.pos);
        cp.padMat.color.setHex(0x4ade80); cp.padMat.emissive.setHex(0x16a34a); cp.padMat.emissiveIntensity = 0.25;
        audio.playCheckpoint();
        spawnBurst(cp.pos.clone().add(new THREE.Vector3(0, 1.2, 0)), 0x22c55e, 18, 7, 5);
        showBanner("CHECKPOINT SAQLANDI", `STAGE ${cp.stage}`);
        showToast(`✅ Stage ${cp.stage} checkpoint saqlandi!`);
      }
    }

    for (const c of coins) {
      if (c.collected) continue;
      if (pPos.clone().add(new THREE.Vector3(0, 1.4, 0)).distanceTo(c.mesh.position) < 2.0) {
        c.collected = true; c.mesh.visible = false; runCoins++; totalCoins++;
        localStorage.setItem("bilolchik_coins", String(totalCoins));
        audio.playCoin(); spawnBurst(c.mesh.position, 0xfacc15, 10, 5, 4);
      }
    }

    if (finishZone && pPos.distanceTo(finishZone.pos) < finishZone.radius) { triggerWin(); return; }
    if (pPos.y < Math.min(-16, spawnPoint.y - 22)) respawn(true);

    // Cosmetic Trails
    const tr = TRAILS[trailIdx];
    const hSpeed = Math.hypot(pVel.x, pVel.z);
    if (tr.colors.length && (hSpeed > 2.5 || !grounded)) {
      trailTimer -= dt;
      if (trailTimer <= 0) {
        trailTimer = 0.045;
        const col = tr.colors[Math.floor(Math.random() * tr.colors.length)];
        spawnBurst(pPos.clone().add(new THREE.Vector3(0, 0.9, 0)), col, 1, 1.2, 0.8);
      }
    }

    // Authentic R6 Animation
    squash += (1 - squash) * Math.min(1, dt * 14);
    avatar.root.position.copy(pPos); avatar.root.rotation.y = pFacing;
    avatar.body.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));
    if (spinFlip > 0) { spinFlip -= dt; avatar.body.rotation.x = -(spinFlip / 0.4) * Math.PI * 2; }
    else avatar.body.rotation.x = Math.min(0.14, hSpeed * 0.01);

    if (grounded && hSpeed > 0.6) {
      walkCycle += dt * hSpeed * 1.4;
      const sw = Math.sin(walkCycle) * 0.78;
      avatar.leftLeg.rotation.x = sw; avatar.rightLeg.rotation.x = -sw;
      avatar.leftArm.rotation.x = -sw * 0.9;
      avatar.rightArm.rotation.x = equippedCoil ? -1.1 : sw * 0.9;
    } else if (!grounded) {
      avatar.leftLeg.rotation.x = 0.42; avatar.rightLeg.rotation.x = -0.35;
      avatar.leftArm.rotation.x = -1.25; avatar.rightArm.rotation.x = -1.05;
    } else {
      avatar.leftLeg.rotation.x *= 0.82; avatar.rightLeg.rotation.x *= 0.82;
      avatar.leftArm.rotation.x = Math.sin(worldTime * 2) * 0.04;
      avatar.rightArm.rotation.x = equippedCoil ? -1.1 : Math.sin(worldTime * 2) * -0.04;
    }

    sun.position.set(pPos.x + 36, pPos.y + 62, pPos.z + 28);
    sun.target.position.copy(pPos);
    skyMesh.position.copy(pPos);
    updateHud();
  }

  function updateCamera(dt) {
    if (mode === "menu") {
      const a = 0.5 + Math.sin(worldTime * 0.35) * 0.34;
      const tx = Math.sin(a) * 8.6 + 2.2, ty = 4.2 + Math.sin(worldTime * 0.5) * 0.3, tz = 4 - Math.cos(a) * 8.4;
      camera.position.lerp(new THREE.Vector3(tx, ty, tz), Math.min(1, dt * 3));
      camera.lookAt(-0.4, 2.2, 4);
      avatar.root.position.set(0, 0, 4); avatar.root.rotation.y = 0.1 + Math.sin(worldTime * 0.6) * 0.12;
      avatar.body.rotation.x = 0; avatar.leftLeg.rotation.x = 0; avatar.rightLeg.rotation.x = 0;
      avatar.leftArm.rotation.x = Math.sin(worldTime * 2) * 0.06; avatar.rightArm.rotation.x = Math.sin(worldTime * 2) * -0.06;
      avatar.shadowDisk.visible = true; avatar.shadowDisk.position.set(0, 0.04, 4);
      skyMesh.position.set(0, 0, 4);
      return;
    }
    const focus = pPos.clone().add(new THREE.Vector3(0, 2.4, 0));
    if (shiftLock) {
      focus.x += Math.cos(camYaw) * 1.4;
      focus.z -= Math.sin(camYaw) * 1.4;
    }
    const off = new THREE.Vector3(Math.sin(camYaw) * Math.cos(camPitch) * camDist, Math.sin(camPitch) * camDist, Math.cos(camYaw) * Math.cos(camPitch) * camDist);
    camera.position.lerp(focus.clone().add(off), Math.min(1, dt * 12));
    camera.lookAt(focus);
  }

  // Events
  window.addEventListener("resize", () => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  window.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
    keys.add(e.code);
    if (e.code === "Space" && mode === "playing") requestJump();
    else if (e.code === "Digit1" && mode === "playing") equipCoil("gravity");
    else if (e.code === "Digit2" && mode === "playing") equipCoil("speed");
    else if ((e.code === "Digit3" || e.code === "KeyR") && mode === "playing") respawn(false);
    else if ((e.code === "ShiftLeft" || e.code === "ShiftRight") && mode === "playing") toggleShiftLock();
    else if (e.code === "KeyM") {
      audio.unlock();
      const muted = audio.toggleMute();
      dom.iconSoundOn.classList.toggle("hidden", muted);
      dom.iconSoundOff.classList.toggle("hidden", !muted);
    } else if (e.code === "KeyP" || e.code === "Escape") {
      if (mode === "playing") pauseGame();
      else if (mode === "paused") resumeGame();
    } else if (e.code === "Enter" && (mode === "menu" || mode === "victory")) startRun();
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));

  dom.canvas.addEventListener("mousedown", (e) => { audio.unlock(); dragging = true; lastX = e.clientX; lastY = e.clientY; });
  window.addEventListener("mousemove", (e) => {
    if (!dragging || mode !== "playing") return;
    camYaw -= (e.clientX - lastX) * 0.0065;
    camPitch = Math.max(0.06, Math.min(1.05, camPitch + (e.clientY - lastY) * 0.0055));
    lastX = e.clientX; lastY = e.clientY;
  });
  window.addEventListener("mouseup", () => { dragging = false; });
  dom.canvas.addEventListener("wheel", (e) => { camDist = Math.max(6, Math.min(20, camDist + e.deltaY * 0.01)); }, { passive: true });

  // Touch Controls
  dom.joyZone.addEventListener("touchstart", (e) => {
    audio.unlock();
    const t = e.changedTouches[0], r = dom.joyZone.getBoundingClientRect();
    joy.active = true; joy.id = t.identifier; joy.ox = r.left + r.width / 2; joy.oy = r.top + r.height / 2;
  }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    for (const t of e.changedTouches) {
      if (joy.active && t.identifier === joy.id) {
        let dx = t.clientX - joy.ox, dy = t.clientY - joy.oy;
        const d = Math.hypot(dx, dy);
        if (d > 42) { dx = (dx / d) * 42; dy = (dy / d) * 42; }
        joy.x = dx / 42; joy.y = dy / 42;
        dom.joyKnob.style.transform = `translate(${dx}px,${dy}px)`;
      } else if (lookTouch.active && t.identifier === lookTouch.id) {
        camYaw -= (t.clientX - lookTouch.lx) * 0.008;
        camPitch = Math.max(0.08, Math.min(1.0, camPitch + (t.clientY - lookTouch.ly) * 0.006));
        lookTouch.lx = t.clientX; lookTouch.ly = t.clientY;
      }
    }
  }, { passive: true });
  dom.lookZone.addEventListener("touchstart", (e) => {
    const t = e.changedTouches[0];
    lookTouch.active = true; lookTouch.id = t.identifier; lookTouch.lx = t.clientX; lookTouch.ly = t.clientY;
  }, { passive: true });
  const endTouch = (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === joy.id) { joy.active = false; joy.x = 0; joy.y = 0; dom.joyKnob.style.transform = "translate(0px,0px)"; }
      if (t.identifier === lookTouch.id) lookTouch.active = false;
    }
  };
  window.addEventListener("touchend", endTouch, { passive: true });
  window.addEventListener("touchcancel", endTouch, { passive: true });
  dom.touchJumpBtn.addEventListener("touchstart", (e) => { e.preventDefault(); requestJump(); });

  // Buttons
  dom.playBtn.addEventListener("click", startRun);
  dom.playAgainBtn.addEventListener("click", startRun);
  dom.escRestartBtn.addEventListener("click", startRun);
  dom.resumeBtn.addEventListener("click", resumeGame);
  dom.menuBtn.addEventListener("click", pauseGame);
  dom.resetBtn.addEventListener("click", () => respawn(false));
  dom.escResetBtn.addEventListener("click", () => { resumeGame(); respawn(false); });
  dom.escLeaveBtn.addEventListener("click", goToMenu);
  dom.winMenuBtn.addEventListener("click", goToMenu);
  dom.shiftLockBtn.addEventListener("click", toggleShiftLock);
  dom.slotGravity.addEventListener("click", () => equipCoil("gravity"));
  dom.slotSpeed.addEventListener("click", () => equipCoil("speed"));
  dom.slotReset.addEventListener("click", () => respawn(false));
  dom.muteBtn.addEventListener("click", () => {
    audio.unlock();
    const m = audio.toggleMute();
    dom.iconSoundOn.classList.toggle("hidden", m);
    dom.iconSoundOff.classList.toggle("hidden", !m);
  });
  dom.iconSoundOn.classList.toggle("hidden", audio.muted);
  dom.iconSoundOff.classList.toggle("hidden", !audio.muted);

  const openShop = () => { audio.unlock(); renderShop(); dom.shopScreen.classList.remove("hidden"); };
  dom.shopOpenBtn.addEventListener("click", openShop);
  dom.menuShopBtn.addEventListener("click", openShop);
  dom.closeShopBtn.addEventListener("click", () => dom.shopScreen.classList.add("hidden"));
  dom.trailBtn.addEventListener("click", () => {
    audio.unlock();
    trailIdx = (trailIdx + 1) % TRAILS.length;
    showToast(`✨ Trail: ${TRAILS[trailIdx].name}`);
  });

  // Main Loop
  let last = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (mode !== "paused") {
      updateWorld(dt);
      if (mode === "playing") updatePlayer(dt);
      updateCamera(dt);
    }
    renderer.render(scene, camera);
  }

  buildWorld();
  buildAvatar();
  updateHud();
  requestAnimationFrame(animate);
})();
