// =================================================================================================
// DEMO TÉCNICO — BLACK ANIMATION TEST (10.0s @ 30fps, 1080x1920)
// Escena híbrida 2D/3D determinística (Three.js + Canvas2D rig de BLACK + VFX overlay).
// Sincronizada cuadro a cuadro con Remotion Studio vía evento `hf-seek` y `__hfThreeTime`.
// =================================================================================================
import * as THREE from '../../motor/vendor/three.module.min.js';

const WIDTH = 1080;
const HEIGHT = 1920;

// --- Utilidades matemáticas determinísticas ---
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);
const unlerp = (a, b, v) => (b === a ? 0 : clamp((v - a) / (b - a), 0, 1));
const smoothstep = (a, b, v) => {
  const x = unlerp(a, b, v);
  return x * x * (3 - 2 * x);
};
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const easeInOutCubic = (x) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const easeOutBack = (x) => {
  const t = clamp(x, 0, 1);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
function hash1(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// --- Montaje de lienzos ---
const root = document.getElementById('root') || document.body;
const glCanvas = document.createElement('canvas');
glCanvas.width = WIDTH;
glCanvas.height = HEIGHT;
glCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';

const fxCanvas = document.createElement('canvas');
fxCanvas.width = WIDTH;
fxCanvas.height = HEIGHT;
fxCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;';
const fxCtx = fxCanvas.getContext('2d');

root.append(glCanvas, fxCanvas);

// --- Renderer & Escena 3D ---
const renderer = new THREE.WebGLRenderer({
  canvas: glCanvas,
  antialias: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true,
});
renderer.setPixelRatio(1);
renderer.setSize(WIDTH, HEIGHT, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#13192a');
scene.fog = new THREE.FogExp2('#13192a', 0.042);

const camera = new THREE.PerspectiveCamera(42, WIDTH / HEIGHT, 0.1, 100);

// --- Iluminación base del laboratorio ---
const hemiLight = new THREE.HemisphereLight('#b8d4ff', '#1b2236', 0.85);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight('#eef5ff', 1.45);
keyLight.position.set(-4, 9, 6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 28;
keyLight.shadow.camera.left = -8;
keyLight.shadow.camera.right = 8;
keyLight.shadow.camera.top = 8;
keyLight.shadow.camera.bottom = -4;
keyLight.shadow.bias = -0.001;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight('#5eead4', 0.55);
rimLight.position.set(5, 5, -5);
scene.add(rimLight);

// Luz dinámica del orbe rojo (reacciona en Escenas 1, 2, 3 y 5)
const orbLight = new THREE.PointLight('#ff2233', 2.4, 9.5, 1.5);
orbLight.position.set(0.95, 1.55, 0.15);
scene.add(orbLight);

// Luces dinámicas de la explosión de humo de colores (Escena 5)
const boomLight1 = new THREE.PointLight('#ff3eb5', 0, 14, 1.3);
boomLight1.position.set(0.6, 2.4, -1.2);
scene.add(boomLight1);

const boomLight2 = new THREE.PointLight('#00e5ff', 0, 14, 1.3);
boomLight2.position.set(-1.5, 2.8, -1.6);
scene.add(boomLight2);

const boomLight3 = new THREE.PointLight('#ffd43b', 0, 14, 1.3);
boomLight3.position.set(2.1, 2.2, -1.4);
scene.add(boomLight3);

// --- Textura procedural para el suelo del laboratorio ---
function createFloorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#1e273d';
  g.fillRect(0, 0, 512, 512);
  // Baldosas
  g.strokeStyle = '#2c3959';
  g.lineWidth = 4;
  for (let i = 0; i <= 512; i += 128) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i, 512);
    g.stroke();
    g.beginPath();
    g.moveTo(0, i);
    g.lineTo(512, i);
    g.stroke();
  }
  // Puntos de remache sutiles
  g.fillStyle = '#394a70';
  for (let x = 16; x < 512; x += 128) {
    for (let y = 16; y < 512; y += 128) {
      g.beginPath();
      g.arc(x, y, 3, 0, Math.PI * 2);
      g.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const floorMat = new THREE.MeshStandardMaterial({
  map: createFloorTexture(),
  roughness: 0.42,
  metalness: 0.18,
});
const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 18), floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// Tira luminosa cian en el suelo
const floorStripMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
const floorStrip = new THREE.Mesh(new THREE.PlaneGeometry(20, 0.08), floorStripMat);
floorStrip.rotation.x = -Math.PI / 2;
floorStrip.position.set(0, 0.004, -1.8);
scene.add(floorStrip);

// --- Arquitectura del laboratorio 3D ---
const wallMat = new THREE.MeshStandardMaterial({ color: '#222d47', roughness: 0.72, metalness: 0.15 });
const trimMat = new THREE.MeshStandardMaterial({ color: '#141b2d', roughness: 0.5, metalness: 0.4 });
const accentMat = new THREE.MeshStandardMaterial({ color: '#334469', roughness: 0.55, metalness: 0.25 });

const backWall = new THREE.Mesh(new THREE.BoxGeometry(26, 9, 0.4), wallMat);
backWall.position.set(0, 4.5, -3.6);
backWall.receiveShadow = true;
scene.add(backWall);

// Paneles y columnas verticales del fondo
for (let i = -5; i <= 5; i++) {
  const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 9, 0.55), trimMat);
  pillar.position.set(i * 2.2, 4.5, -3.35);
  pillar.castShadow = true;
  pillar.receiveShadow = true;
  scene.add(pillar);
}

// Franja horizontal de laboratorio en la pared
const wallBand = new THREE.Mesh(new THREE.BoxGeometry(26, 0.18, 0.48), new THREE.MeshStandardMaterial({
  color: '#38bdf8',
  emissive: '#0ea5e9',
  emissiveIntensity: 0.85,
}));
wallBand.position.set(0, 3.2, -3.4);
scene.add(wallBand);

// Tubos de contención de cristal con líquido brillante y burbujas animadas
const tubeConfigs = [
  { x: -3.2, color: '#22d3ee' },
  { x: -1.1, color: '#34d399' },
  { x: 3.1, color: '#fbbf24' },
];
const tubeBubbles = [];
for (const tc of tubeConfigs) {
  const g = new THREE.Group();
  g.position.set(tc.x, 0, -2.55);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.45, 20), trimMat);
  base.position.y = 0.225;
  base.castShadow = true;
  g.add(base);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.46, 0.35, 20), trimMat);
  cap.position.y = 3.25;
  g.add(cap);

  const liquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 2.55, 20),
    new THREE.MeshStandardMaterial({
      color: tc.color,
      emissive: tc.color,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      roughness: 0.2,
    })
  );
  liquid.position.y = 1.72;
  g.add(liquid);

  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.41, 0.41, 2.68, 20),
    new THREE.MeshStandardMaterial({
      color: '#e0f2fe',
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      roughness: 0.08,
      metalness: 0.2,
    })
  );
  glass.position.y = 1.75;
  g.add(glass);

  for (let b = 0; b < 6; b++) {
    const bub = new THREE.Mesh(
      new THREE.SphereGeometry(0.045 + hash1(b + tc.x) * 0.035, 10, 10),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7 })
    );
    g.add(bub);
    tubeBubbles.push({
      mesh: bub,
      angle: hash1(b * 3.1 + tc.x) * Math.PI * 2,
      radius: 0.08 + hash1(b * 7.3 + tc.x) * 0.16,
      speed: 0.45 + hash1(b * 11.7 + tc.x) * 0.55,
      phase: hash1(b * 5.9 + tc.x),
    });
  }
  scene.add(g);
}

// Mesa de laboratorio izquierda con matraz y monitor
const desk = new THREE.Group();
desk.position.set(-4.6, 0, -1.55);
const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.9), accentMat);
deskTop.position.y = 0.92;
deskTop.castShadow = true;
deskTop.receiveShadow = true;
desk.add(deskTop);
for (const lx of [-0.88, 0.88]) {
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.9, 0.8), trimMat);
  leg.position.set(lx, 0.45, 0);
  desk.add(leg);
}
const beaker = new THREE.Mesh(
  new THREE.CylinderGeometry(0.12, 0.18, 0.34, 14),
  new THREE.MeshStandardMaterial({ color: '#a855f7', emissive: '#9333ea', emissiveIntensity: 0.65 })
);
beaker.position.set(0.45, 1.15, 0.1);
desk.add(beaker);
const screenMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.75, 0.48, 0.08),
  new THREE.MeshStandardMaterial({ color: '#0f172a', emissive: '#0284c7', emissiveIntensity: 0.7 })
);
screenMesh.position.set(-0.35, 1.28, -0.1);
screenMesh.rotation.y = 0.25;
desk.add(screenMesh);
scene.add(desk);

// Tuberías superiores del techo
for (let p = 0; p < 3; p++) {
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 22, 12), trimMat);
  pipe.rotation.z = Math.PI / 2;
  pipe.position.set(0, 4.7 + p * 0.34, -2.9 + p * 0.35);
  scene.add(pipe);
}

// Haces de luz ambiental suaves desde el techo
const beamMat = new THREE.MeshBasicMaterial({
  color: '#bae6fd',
  transparent: true,
  opacity: 0.055,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
});
for (const bx of [-2.4, 0.95, 3.3]) {
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1.4, 5.5, 20, 1, true), beamMat);
  cone.position.set(bx, 2.75, -1.85);
  cone.renderOrder = 1;
  scene.add(cone);
}

// --- Pedestal y OBJETO ROJO FLOTANTE (x = 0.95, z = 0) ---
const ORB_X = 0.95;
const ORB_BASE_Y = 1.48;
const pedestal = new THREE.Group();
pedestal.position.set(ORB_X, 0, 0);

const pedBase = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 0.24, 24), trimMat);
pedBase.position.y = 0.12;
pedBase.castShadow = true;
pedBase.receiveShadow = true;
pedestal.add(pedBase);

const pedCol = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.62, 24), accentMat);
pedCol.position.y = 0.52;
pedCol.castShadow = true;
pedestal.add(pedCol);

const pedRingMat = new THREE.MeshStandardMaterial({
  color: '#ff2233',
  emissive: '#ff1e38',
  emissiveIntensity: 1.5,
});
const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.032, 12, 32), pedRingMat);
pedRing.rotation.x = Math.PI / 2;
pedRing.position.y = 0.84;
pedestal.add(pedRing);
scene.add(pedestal);

// Grupo del orbe rojo flotante
const orbGroup = new THREE.Group();
orbGroup.position.set(ORB_X, ORB_BASE_Y, 0);

const orbCoreMat = new THREE.MeshStandardMaterial({
  color: '#ff2233',
  emissive: '#ff1428',
  emissiveIntensity: 2.0,
  roughness: 0.15,
  metalness: 0.1,
});
const orbCore = new THREE.Mesh(new THREE.SphereGeometry(0.25, 28, 28), orbCoreMat);
orbCore.castShadow = true;
orbGroup.add(orbCore);

const orbHaloMat = new THREE.MeshBasicMaterial({
  color: '#ff4d6d',
  transparent: true,
  opacity: 0.28,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const orbHalo = new THREE.Mesh(new THREE.SphereGeometry(0.37, 20, 20), orbHaloMat);
orbGroup.add(orbHalo);

const orbRingMat = new THREE.MeshBasicMaterial({
  color: '#ff6b81',
  transparent: true,
  opacity: 0.8,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});
const orbRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.016, 10, 40), orbRingMat);
const orbRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.012, 10, 40), orbRingMat);
orbGroup.add(orbRing1, orbRing2);
scene.add(orbGroup);

// Partículas de luz alrededor del orbe
const orbParticles = [];
for (let i = 0; i < 24; i++) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(0.024 + hash1(i * 4.1) * 0.02, 8, 8),
    new THREE.MeshBasicMaterial({
      color: i % 3 === 0 ? '#ffd43b' : '#ff4757',
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  scene.add(m);
  orbParticles.push({
    mesh: m,
    r: 0.42 + hash1(i * 2.3) * 0.55,
    speed: 0.9 + hash1(i * 6.7) * 1.4,
    phase: hash1(i * 9.1) * Math.PI * 2,
    yAmp: 0.18 + hash1(i * 3.7) * 0.35,
    tilt: (hash1(i * 8.3) - 0.5) * 1.6,
  });
}

// --- Onda expansiva y chispas de Escena 3 (t = 4.00 - 4.80s) ---
const shockwaveMat = new THREE.MeshBasicMaterial({
  color: '#ff5268',
  transparent: true,
  opacity: 0,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
  depthWrite: false,
});
const shockwave = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.0, 48), shockwaveMat);
shockwave.position.set(ORB_X, ORB_BASE_Y, 0.15);
shockwave.visible = false;
scene.add(shockwave);

const impactSparks = [];
for (let i = 0; i < 38; i++) {
  const col = i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#ffd43b' : '#ff2e4c';
  const sm = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.045, 0),
    new THREE.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  sm.visible = false;
  scene.add(sm);
  const ang = hash1(i * 13.7) * Math.PI * 2;
  const elev = (hash1(i * 19.3) - 0.35) * 1.8;
  const spd = 2.6 + hash1(i * 23.1) * 5.2;
  impactSparks.push({
    mesh: sm,
    vx: Math.cos(ang) * spd,
    vy: Math.sin(ang) * spd * 0.8 + elev * 2.2,
    vz: (hash1(i * 31.7) - 0.5) * 2.5,
  });
}

// --- Polvo en el suelo (frenada, aterrizaje, resbalón) ---
const dustPuffs = [];
for (let i = 0; i < 14; i++) {
  const dm = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 12),
    new THREE.MeshStandardMaterial({
      color: '#cbd5e1',
      roughness: 1,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
  );
  dm.visible = false;
  dm.renderOrder = 4;
  scene.add(dm);
  dustPuffs.push({ mesh: dm, seed: i });
}

// --- Explosión masiva de HUMO VOLUMÉTRICO DE COLORES (Escena 5, t = 8.50 - 10.00s) ---
const SMOKE_COLORS = ['#ff2e93', '#00e5ff', '#ffd43b', '#ff6b2b', '#a855f7', '#22c55e', '#f43f5e'];
const smokePuffs = [];
for (let i = 0; i < 58; i++) {
  const col = SMOKE_COLORS[i % SMOKE_COLORS.length];
  const mat = new THREE.MeshStandardMaterial({
    color: col,
    emissive: col,
    emissiveIntensity: 0.28,
    roughness: 0.85,
    metalness: 0.0,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 2), mat);
  mesh.visible = false;
  mesh.renderOrder = 3;
  scene.add(mesh);
  const ang = (hash1(i * 5.3) - 0.5) * Math.PI * 1.15;
  const dist = 0.4 + hash1(i * 7.9) * 4.4;
  const hTarget = 0.6 + hash1(i * 11.3) * 4.2;
  smokePuffs.push({
    mesh,
    dx: Math.sin(ang) * dist,
    dy: hTarget,
    dz: -0.6 - hash1(i * 17.1) * 2.4,
    baseScale: 0.65 + hash1(i * 21.9) * 1.45,
    delay: hash1(i * 29.3) * 0.24,
    rotSpeed: (hash1(i * 37.1) - 0.5) * 2.4,
  });
}

// Partículas brillantes de la explosión final
const finaleParticles = [];
for (let i = 0; i < 42; i++) {
  const col = SMOKE_COLORS[(i + 2) % SMOKE_COLORS.length];
  const fm = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 8, 8),
    new THREE.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  fm.visible = false;
  fm.renderOrder = 5;
  scene.add(fm);
  const ang = hash1(i * 41.3) * Math.PI * 2;
  const spd = 2.0 + hash1(i * 47.9) * 5.5;
  finaleParticles.push({
    mesh: fm,
    vx: Math.cos(ang) * spd,
    vy: 1.5 + Math.abs(Math.sin(ang)) * spd * 1.1,
    vz: (hash1(i * 53.1) - 0.5) * 3.0,
  });
}

// =================================================================================================
// PERSONAJE PRINCIPAL: BLACK (Rig 2D híbrido de alta resolución sobre plano 3D con sombra de contacto)
// =================================================================================================
const CHAR_TEX_SIZE = 1024;
const charCanvas = document.createElement('canvas');
charCanvas.width = CHAR_TEX_SIZE;
charCanvas.height = CHAR_TEX_SIZE;
const charCtx = charCanvas.getContext('2d');

const charTex = new THREE.CanvasTexture(charCanvas);
charTex.colorSpace = THREE.SRGBColorSpace;
charTex.minFilter = THREE.LinearFilter;
charTex.magFilter = THREE.LinearFilter;

const charPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(3.2, 3.2),
  new THREE.MeshBasicMaterial({
    map: charTex,
    transparent: true,
    alphaTest: 0.01,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
);
charPlane.renderOrder = 50;
scene.add(charPlane);

// Sombra de contacto real sobre el suelo 3D bajo BLACK
const shadowCanvas = document.createElement('canvas');
shadowCanvas.width = 128;
shadowCanvas.height = 128;
const sg = shadowCanvas.getContext('2d');
const sGrad = sg.createRadialGradient(64, 64, 8, 64, 64, 60);
sGrad.addColorStop(0, 'rgba(5, 8, 18, 0.72)');
sGrad.addColorStop(0.65, 'rgba(5, 8, 18, 0.30)');
sGrad.addColorStop(1, 'rgba(5, 8, 18, 0)');
sg.fillStyle = sGrad;
sg.fillRect(0, 0, 128, 128);
const contactShadow = new THREE.Mesh(
  new THREE.PlaneGeometry(1.35, 0.55),
  new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(shadowCanvas),
    transparent: true,
    depthWrite: false,
  })
);
contactShadow.rotation.x = -Math.PI / 2;
contactShadow.position.y = 0.008;
scene.add(contactShadow);

/**
 * Dibuja a BLACK en el canvas 2D (1024x1024).
 * Pies en y = 890, centro horizontal en x = 512.
 * Respeta el diseño exacto: cabeza blanca circular, cuerpo/extremidades negros,
 * ojos blancos expresivos, cejas negras móviles, boca sencilla, accesorio rojo en muñeca IZQUIERDA.
 */
function drawBlack(state) {
  const g = charCtx;
  g.clearRect(0, 0, CHAR_TEX_SIZE, CHAR_TEX_SIZE);

  const drawInstance = (offsetX, offsetY, alpha, isSmear = false) => {
    g.save();
    g.globalAlpha = alpha;
    g.translate(512 + offsetX, 890 + offsetY);
    g.scale(state.facing * state.sx, state.sy);
    // Rotar alrededor de la cadera/centro de masa (y = -225) para que la cabeza nunca se salga del lienzo 1024x1024
    g.translate(0, -225);
    g.rotate(state.bodyRot);
    g.translate(0, 225);

    const ink = isSmear ? 'rgba(13, 13, 20, 0.45)' : '#0d0d14';
    const limbW = 24;

    const hip = [state.hipX, state.hipY];
    const sh = [state.shX, state.shY];
    const head = [state.headX, state.headY];

    // Helper para trazar extremidad curva (estilo animación fluida, nunca palo rígido)
    const strokeLimb = (p0, p1, p2, width) => {
      g.beginPath();
      g.moveTo(p0[0], p0[1]);
      g.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
      g.strokeStyle = ink;
      g.lineWidth = width;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.stroke();
    };

    // Helper para accesorio rojo en la muñeca IZQUIERDA
    const drawRedWristband = (elbow, hand) => {
      if (isSmear) return;
      // Posición al 84% del antebrazo (justo en la muñeca izquierda)
      const wx = lerp(elbow[0], hand[0], 0.84);
      const wy = lerp(elbow[1], hand[1], 0.84);
      const ang = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
      g.save();
      g.translate(wx, wy);
      g.rotate(ang);
      g.fillStyle = '#ff1f3d';
      g.strokeStyle = '#0d0d14';
      g.lineWidth = 4.5;
      g.beginPath();
      g.roundRect(-10, -15, 20, 30, 6);
      g.fill();
      g.stroke();
      // Pequeño brillo especular en la muñequera roja
      g.fillStyle = 'rgba(255,255,255,0.45)';
      g.fillRect(-4, -9, 6, 6);
      g.restore();
    };

    // 1. Brazo trasero (brazo izquierdo cuando mira a la derecha, pero siempre con muñequera roja)
    if (!state.leftArmFront) {
      strokeLimb(sh, state.lElbow, state.lHand, limbW - 2);
      drawRedWristband(state.lElbow, state.lHand);
    }

    // 2. Pierna trasera (izquierda)
    strokeLimb(hip, state.lKnee, state.lFoot, limbW);

    // 3. Torso flexible (curva orgánica)
    const midSpineX = (hip[0] + sh[0]) * 0.5 + state.spineBend;
    const midSpineY = (hip[1] + sh[1]) * 0.5;
    strokeLimb(hip, [midSpineX, midSpineY], sh, limbW + 5);

    // 4. Pierna delantera (derecha)
    strokeLimb(hip, state.rKnee, state.rFoot, limbW);

    // 5. Brazo derecho
    strokeLimb(sh, state.rElbow, state.rHand, limbW - 2);

    // 6. Brazo izquierdo si va por delante (ej. al mirarse las manos o en frontal)
    if (state.leftArmFront) {
      strokeLimb(sh, state.lElbow, state.lHand, limbW - 2);
      drawRedWristband(state.lElbow, state.lHand);
    }

    // 7. CABEZA CIRCULAR BLANCA
    g.save();
    g.translate(head[0], head[1]);
    g.rotate(state.headTilt);

    const headR = 92;
    g.beginPath();
    g.arc(0, 0, headR, 0, Math.PI * 2);
    g.fillStyle = isSmear ? 'rgba(255,255,255,0.5)' : '#ffffff';
    g.fill();

    // Iluminación reactiva sobre la cabeza blanca (luz roja del orbe / explosión)
    if (!isSmear && state.rimIntensity > 0.01) {
      g.save();
      g.beginPath();
      g.arc(0, 0, headR - 3, 0, Math.PI * 2);
      g.clip();
      const grad = g.createRadialGradient(
        state.rimDir * 68,
        -10,
        10,
        state.rimDir * 40,
        0,
        headR * 1.35
      );
      grad.addColorStop(0, state.rimColor);
      grad.addColorStop(1, 'rgba(255, 34, 51, 0)');
      g.globalAlpha = clamp(state.rimIntensity, 0, 0.85);
      g.fillStyle = grad;
      g.fillRect(-headR, -headR, headR * 2, headR * 2);
      g.restore();
    }

    // Contorno negro grueso de la cabeza
    g.beginPath();
    g.arc(0, 0, headR, 0, Math.PI * 2);
    g.strokeStyle = ink;
    g.lineWidth = 14;
    g.stroke();

    // RASGOS FACIALES (si no es smear)
    if (!isSmear) {
      const fx = state.faceTurn * 28; // desplazamiento lateral de la cara (0 = mirando a cámara, +1 = perfil 3/4 derecha)
      const fy = state.lookY * 12;

      const eyeSep = lerp(33, 27, Math.abs(state.faceTurn));
      const lx = fx - eyeSep;
      const rx = fx + eyeSep;
      const ey = -10 + fy;

      const eyeScale = state.eyeScale; // 1 normal, hasta 1.75 en sorpresa exagerada
      const eyeRx = 18 * eyeScale;
      const eyeRy = 22 * eyeScale * (1 - state.blink * 0.92);

      // Ojos blancos muy expresivos con contorno negro y pupila móvil
      const drawEye = (ex, isRight) => {
        g.save();
        g.translate(ex, ey);
        if (state.blink > 0.72) {
          g.beginPath();
          g.moveTo(-eyeRx, 0);
          g.quadraticCurveTo(0, 9, eyeRx, 0);
          g.strokeStyle = '#0d0d14';
          g.lineWidth = 7;
          g.lineCap = 'round';
          g.stroke();
        } else {
          // Esclerótica blanca
          g.beginPath();
          g.ellipse(0, 0, eyeRx, Math.max(3, eyeRy), 0, 0, Math.PI * 2);
          g.fillStyle = '#ffffff';
          g.fill();
          g.strokeStyle = '#0d0d14';
          g.lineWidth = 6.5;
          g.stroke();

          // Pupila
          const px = state.lookX * eyeRx * 0.38;
          const py = state.lookY * eyeRy * 0.32;
          const pr = (state.pupilScale ?? 1) * Math.min(eyeRx, eyeRy) * 0.42;
          g.beginPath();
          g.arc(px, py, Math.max(3.5, pr), 0, Math.PI * 2);
          g.fillStyle = '#0d0d14';
          g.fill();

          // Brillo de vida en el ojo
          g.beginPath();
          g.arc(px - pr * 0.35, py - pr * 0.35, Math.max(2, pr * 0.32), 0, Math.PI * 2);
          g.fillStyle = '#ffffff';
          g.fill();

          // Párpado superior opcional (para expresión de desconcierto / deadpan)
          if (state.eyelidTop > 0.02) {
            g.save();
            g.beginPath();
            g.ellipse(0, 0, eyeRx, Math.max(3, eyeRy), 0, 0, Math.PI * 2);
            g.clip();
            const lidY = -eyeRy + state.eyelidTop * eyeRy * 1.1;
            g.fillStyle = '#ffffff';
            g.fillRect(-eyeRx - 4, -eyeRy - 4, eyeRx * 2 + 8, lidY + eyeRy + 4);
            g.beginPath();
            g.moveTo(-eyeRx - 2, lidY);
            g.lineTo(eyeRx + 2, lidY);
            g.strokeStyle = '#0d0d14';
            g.lineWidth = 6;
            g.stroke();
            g.restore();
          }
        }
        g.restore();
      };

      drawEye(lx, false);
      drawEye(rx, true);

      // Cejas negras móviles (independientes)
      const drawBrow = (ex, lift, angle) => {
        g.save();
        g.translate(ex, ey - eyeRy - 14 - lift);
        g.rotate(angle);
        g.beginPath();
        g.moveTo(-18, 0);
        g.quadraticCurveTo(0, -6, 18, 0);
        g.strokeStyle = '#0d0d14';
        g.lineWidth = 8.5;
        g.lineCap = 'round';
        g.stroke();
        g.restore();
      };
      drawBrow(lx, state.browLiftL, state.browAngL);
      drawBrow(rx, state.browLiftR, state.browAngR);

      // Boca sencilla y expresiva (sin habla)
      const mx = fx * 0.85;
      const my = 42 + fy * 0.5;
      g.strokeStyle = '#0d0d14';
      g.fillStyle = '#0d0d14';
      g.lineWidth = 6.5;
      g.lineCap = 'round';

      if (state.mouth === 'smile') {
        g.beginPath();
        g.moveTo(mx - 16, my - 2);
        g.quadraticCurveTo(mx, my + 10, mx + 16, my - 2);
        g.stroke();
      } else if (state.mouth === 'o') {
        g.beginPath();
        g.ellipse(mx, my + 2, 11, 14, 0, 0, Math.PI * 2);
        g.fill();
      } else if (state.mouth === 'shock') {
        g.beginPath();
        g.ellipse(mx, my + 4, 18, 24, 0, 0, Math.PI * 2);
        g.fill();
      } else if (state.mouth === 'wavy') {
        g.beginPath();
        g.moveTo(mx - 18, my + 2);
        g.quadraticCurveTo(mx - 9, my - 6, mx, my + 2);
        g.quadraticCurveTo(mx + 9, my + 10, mx + 18, my + 2);
        g.stroke();
      } else {
        // 'flat' (deadpan / desconcierto)
        g.beginPath();
        g.moveTo(mx - 16, my + 3);
        g.lineTo(mx + 16, my + 3);
        g.stroke();
      }
    }

    g.restore(); // fin cabeza
    g.restore(); // fin instancia
  };

  // Smear frames (estelas de movimiento rápido en impacto y resbalón)
  if (state.smear > 0.05) {
    drawInstance(-state.smearDx * 2.0, -state.smearDy * 2.0, 0.18 * state.smear, true);
    drawInstance(-state.smearDx * 1.0, -state.smearDy * 1.0, 0.34 * state.smear, true);
  }
  drawInstance(0, 0, 1.0, false);

  charTex.needsUpdate = true;
}

// =================================================================================================
// COREOGRAFÍA CONTINUA DE 10 SEGUNDOS (5 ESCENAS ENLAZADAS SIN CORTES ARTIFICIALES)
// =================================================================================================
function evaluateBlack(t) {
  // Valores por defecto (pose de pie natural)
  const s = {
    worldX: -0.35,
    worldY: 0,
    facing: 1,
    sx: 1,
    sy: 1,
    bodyRot: 0,
    spineBend: 0,
    hipX: 0,
    hipY: -225,
    shX: 0,
    shY: -415,
    headX: 4,
    headY: -535,
    headTilt: 0,
    lKnee: [-24, -112],
    lFoot: [-30, 0],
    rKnee: [24, -112],
    rFoot: [30, 0],
    lElbow: [-52, -315],
    lHand: [-62, -215],
    rElbow: [52, -315],
    rHand: [62, -215],
    leftArmFront: false,
    faceTurn: 0.72,
    lookX: 0.5,
    lookY: 0,
    eyeScale: 1.0,
    pupilScale: 1.0,
    eyelidTop: 0,
    blink: 0,
    browLiftL: 2,
    browLiftR: 2,
    browAngL: 0,
    browAngR: 0,
    mouth: 'smile',
    rimIntensity: 0,
    rimColor: 'rgba(255, 34, 51, 0.85)',
    rimDir: 1,
    smear: 0,
    smearDx: 0,
    smearDy: 0,
  };

  if (t < 2.0) {
    // --- ESCENA 1: ENTRADA (0.00 - 2.00s) ---
    // Camina tranquilamente de x = -3.6 a -0.42 hasta t = 1.64s, luego frena abruptamente
    const walkP = unlerp(0.0, 1.64, t);
    const brakeP = unlerp(1.64, 2.0, t);

    if (t < 1.64) {
      s.worldX = lerp(-3.6, -0.42, walkP);
      const cyc = t * 9.2; // ~3 pasos fluidos por segundo
      const sinC = Math.sin(cyc);
      const cosC = Math.cos(cyc);
      const bounce = Math.abs(sinC) * 18;

      s.hipY = -225 - bounce;
      s.shY = -415 - bounce;
      s.headY = -535 - bounce * 1.05;
      s.sx = 1 + (1 - Math.abs(sinC)) * 0.045;
      s.sy = 1 - (1 - Math.abs(sinC)) * 0.04;
      s.bodyRot = 0.06;
      s.spineBend = 10;

      // Piernas con paso natural y despegue de talón
      const lLift = Math.max(0, cosC) * 34;
      const rLift = Math.max(0, -cosC) * 34;
      s.lFoot = [-sinC * 78, -lLift];
      s.rFoot = [sinC * 78, -rLift];
      s.lKnee = [-sinC * 32 + 24, -112 - lLift * 0.55];
      s.rKnee = [sinC * 32 + 24, -112 - rLift * 0.55];

      // Brazos acompañando el movimiento en oposición
      s.lElbow = [sinC * 42 - 12, -315 - bounce * 0.5];
      s.lHand = [sinC * 86 + 8, -225 - bounce * 0.5 - Math.max(0, sinC) * 20];
      s.rElbow = [-sinC * 42 - 12, -315 - bounce * 0.5];
      s.rHand = [-sinC * 86 + 8, -225 - bounce * 0.5 - Math.max(0, -sinC) * 20];
      s.headTilt = sinC * 0.05;

      // Parpadeo natural al caminar en t=0.85s
      s.blink = Math.exp(-Math.pow((t - 0.85) / 0.045, 2));
    } else {
      // Frenada abrupta al descubrir el orbe rojo
      const b = easeOutBack(brakeP);
      const slide = easeOutCubic(brakeP);
      s.worldX = lerp(-0.42, -0.25, slide);
      const leanBack = Math.sin(brakeP * Math.PI) * -0.24;
      s.bodyRot = leanBack;
      s.spineBend = -22 * Math.sin(brakeP * Math.PI);
      s.sx = 1 + Math.sin(brakeP * Math.PI) * 0.10;
      s.sy = 1 - Math.sin(brakeP * Math.PI) * 0.09;

      // Pies plantados hacia adelante frenando
      s.lFoot = [15, 0];
      s.rFoot = [74, 0];
      s.lKnee = [-10, -108];
      s.rKnee = [36, -106];

      // Brazos abiertos por reflejo de equilibrio (muñequera roja bien visible)
      s.lElbow = [-85, -340];
      s.lHand = [-135, -385 + (1 - b) * 40];
      s.rElbow = [75, -350];
      s.rHand = [120, -395 + (1 - b) * 40];

      // Sorpresa instantánea
      s.eyeScale = lerp(1.0, 1.38, smoothstep(1.64, 1.85, t));
      s.browLiftL = lerp(2, 18, smoothstep(1.64, 1.85, t));
      s.browLiftR = lerp(2, 18, smoothstep(1.64, 1.85, t));
      s.mouth = 'o';
      s.rimIntensity = lerp(0.15, 0.35, brakeP);
    }
  } else if (t < 4.0) {
    // --- ESCENA 2: SORPRESA Y ACERCAMIENTO (2.00 - 4.00s) ---
    const approach = smoothstep(2.0, 2.75, t);
    const antic = Math.sin(unlerp(2.70, 3.05, t) * Math.PI);
    const reach = easeInOutCubic(unlerp(2.95, 3.98, t));

    s.worldX = lerp(-0.25, 0.06, approach) - antic * 0.08 + reach * 0.06;
    const crouch = antic * 26;
    s.hipY = -225 + crouch;
    s.shY = -415 + crouch;
    s.headY = -535 + crouch;
    s.sx = 1 + antic * 0.09 - reach * 0.04;
    s.sy = 1 - antic * 0.08 + reach * 0.04;
    s.bodyRot = lerp(0.02, 0.14, reach) - antic * 0.08;
    s.spineBend = 14 * reach - 12 * antic;

    // Piernas firmes ligeramente flexionadas
    s.lFoot = [-40, 0];
    s.rFoot = [46, 0];
    s.lKnee = [-18, -108 + crouch * 0.5];
    s.rKnee = [36, -108 + crouch * 0.5];

    // Ojos agrandados exageradamente + cejas levantadas + cabeza inclinada con curiosidad
    s.eyeScale = lerp(1.38, 1.78, smoothstep(2.0, 2.7, t));
    s.pupilScale = lerp(0.95, 0.72, smoothstep(2.2, 3.5, t));
    s.browLiftL = lerp(18, 28, smoothstep(2.0, 2.7, t));
    s.browLiftR = lerp(18, 30, smoothstep(2.0, 2.7, t));
    s.browAngL = -0.14;
    s.browAngR = 0.14;
    s.headTilt = Math.sin(smoothstep(2.05, 3.2, t) * Math.PI * 0.5) * 0.24 - reach * 0.08;
    s.lookX = 0.65;
    s.lookY = -0.08;
    s.mouth = 'o';

    // Brazo derecho se estira lentamente hacia el orbe rojo; brazo izquierdo (con muñequera roja) hace contrapeso secundario
    const waveSec = Math.sin(t * 5.2) * 8;
    s.lElbow = [-64 - reach * 28, -320 + crouch + waveSec];
    s.lHand = [-105 - reach * 48, -260 + crouch + waveSec * 1.4];

    const rHandX = lerp(68, 224, reach) - antic * 35;
    const rHandY = lerp(-295, -425, reach) + Math.sin(reach * Math.PI) * 18;
    s.rElbow = [lerp(56, 138, reach) - antic * 22, lerp(-340, -400, reach) + 18];
    s.rHand = [rHandX, rHandY];

    // Iluminación roja reflejada sobre BLACK creciendo al acercarse
    s.rimIntensity = lerp(0.32, 0.78, smoothstep(2.0, 3.95, t));
    s.rimColor = 'rgba(255, 28, 48, 0.92)';
    s.rimDir = 1;
  } else if (t < 6.0) {
    // --- ESCENA 3: IMPACTO, VUELO CARICATURESCO Y REBOTE (4.00 - 6.00s) ---
    if (t < 4.14) {
      // Anticipación / Shock eléctrico en el instante del contacto
      const shake = Math.sin(t * 180) * 10;
      s.worldX = 0.12 + shake * 0.005;
      s.sx = 0.86;
      s.sy = 1.18;
      s.bodyRot = -0.18;
      s.rElbow = [138, -395];
      s.rHand = [226, -425];
      s.lElbow = [-92, -360];
      s.lHand = [-145, -420];
      s.eyeScale = 1.9;
      s.pupilScale = 0.35;
      s.browLiftL = 34;
      s.browLiftR = 34;
      s.mouth = 'shock';
      s.rimIntensity = 0.95;
      s.rimColor = 'rgba(255, 240, 200, 1)';
    } else if (t < 4.85) {
      // Vuelo parabólico hacia atrás con Smear Frames y Squash & Stretch
      const p = unlerp(4.14, 4.85, t);
      s.worldX = lerp(0.10, -2.55, easeOutCubic(p));
      s.worldY = Math.sin(p * Math.PI) * 1.45;
      s.bodyRot = lerp(-0.35, -1.65, p);
      s.sx = 1.24; // Estirado en dirección del vuelo
      s.sy = 0.82;
      s.spineBend = -38;

      // Extremidades agitándose caricaturescamente en el aire
      const flail = Math.sin(t * 36) * 38;
      s.lElbow = [-75, -360 + flail];
      s.lHand = [-145, -440 + flail * 1.2];
      s.rElbow = [85, -350 - flail];
      s.rHand = [150, -430 - flail * 1.2];
      s.lKnee = [-55, -110 - flail * 0.6];
      s.lFoot = [-110, -30 - flail];
      s.rKnee = [48, -135 + flail * 0.6];
      s.rFoot = [105, -60 + flail];

      s.eyeScale = 1.75;
      s.pupilScale = 0.42;
      s.browLiftL = 30;
      s.browLiftR = 30;
      s.mouth = 'shock';
      s.smear = 1.0 - p * 0.35;
      s.smearDx = -38;
      s.smearDy = (0.5 - p) * 28;
      s.rimIntensity = lerp(0.75, 0.15, p);
    } else {
      // Aterrizaje exagerado con Squash + Rebote Boing + Asentarse sentado
      const p = unlerp(4.85, 6.0, t);
      s.worldX = -2.55 - smoothstep(4.85, 5.4, t) * 0.12;

      // Curva de rebote amortiguado
      const bounce1 = t < 5.35 ? Math.sin(unlerp(4.92, 5.35, t) * Math.PI) * 0.42 : 0;
      const bounce2 = t >= 5.35 && t < 5.65 ? Math.sin(unlerp(5.35, 5.65, t) * Math.PI) * 0.12 : 0;
      s.worldY = bounce1 + bounce2;

      // Squash fuerte al golpear el suelo (4.85-4.95) y stretch al rebotar
      const squashImpact = Math.exp(-Math.pow((t - 4.89) / 0.055, 2));
      const stretchReb = Math.exp(-Math.pow((t - 5.10) / 0.09, 2));
      s.sx = 1 + squashImpact * 0.34 - stretchReb * 0.14;
      s.sy = 1 - squashImpact * 0.30 + stretchReb * 0.16;

      // Transición a postura sentada en el suelo
      const sit = smoothstep(5.25, 5.85, t);
      s.hipY = lerp(-75, -55, sit);
      s.shY = lerp(-245, -245, sit);
      s.headY = lerp(-365, -365, sit);
      s.bodyRot = lerp(-0.55, -0.05, sit);
      s.spineBend = lerp(-28, -12, sit);

      // Piernas estiradas adelante en el suelo
      s.lKnee = [65, -35];
      s.lFoot = [148, -8];
      s.rKnee = [92, -48];
      s.rFoot = [176, -12];

      // Brazos apoyados atrás recuperándose
      s.lElbow = [-64, -145];
      s.lHand = [-92, -16];
      s.rElbow = [56, -150];
      s.rHand = [84, -20];

      s.eyeScale = lerp(1.5, 1.15, p);
      s.pupilScale = lerp(0.55, 0.85, p);
      s.browAngL = -0.22;
      s.browAngR = 0.22;
      s.mouth = 'wavy';
      s.headTilt = Math.sin(t * 14) * 0.12 * (1 - p);
    }
  } else if (t < 8.0) {
    // --- ESCENA 4: EL REMATE CÓMICO (6.00 - 8.00s) ---
    s.worldX = -2.67;

    if (t < 7.05) {
      // Sentado confundido: parpadea (6.20, 6.38), mira sus manos (6.48-6.82), mira el orbe (6.82-7.05)
      s.hipY = -55;
      s.shY = -245;
      s.headY = -365;
      s.spineBend = -10;
      s.lKnee = [68, -34];
      s.lFoot = [150, -8];
      s.rKnee = [94, -46];
      s.rFoot = [178, -12];

      // Doble parpadeo nítido
      const b1 = Math.exp(-Math.pow((t - 6.20) / 0.04, 2));
      const b2 = Math.exp(-Math.pow((t - 6.38) / 0.04, 2));
      s.blink = Math.max(b1, b2);

      // Levanta sus manos para mirárselas (muñequera roja muy visible al frente)
      const lookHands = smoothstep(6.44, 6.56, t) * (1 - smoothstep(6.82, 6.95, t));
      s.leftArmFront = lookHands > 0.2;
      s.lElbow = [lerp(-58, 38, lookHands), lerp(-148, -172, lookHands)];
      s.lHand = [lerp(-88, 92, lookHands), lerp(-16, -248, lookHands)];
      s.rElbow = [lerp(56, 62, lookHands), lerp(-150, -168, lookHands)];
      s.rHand = [lerp(84, 134, lookHands), lerp(-20, -238, lookHands)];

      s.headTilt = lerp(0.06, 0.22, lookHands);
      s.lookX = lerp(0.25, 0.72, smoothstep(6.80, 6.98, t));
      s.lookY = lerp(0.05, 0.55, lookHands);
      s.eyeScale = 1.12;
      s.browLiftL = 8;
      s.browLiftR = -4;
      s.browAngL = -0.25;
      s.browAngR = 0.18;
      s.mouth = 'wavy';
    } else if (t < 7.56) {
      // Intenta levantarse (7.05-7.32) -> ¡RESBALA! (7.32-7.56)
      if (t < 7.32) {
        const up = smoothstep(7.05, 7.30, t);
        const antic = Math.sin(up * Math.PI) * 0.12;
        s.hipY = lerp(-55, -210, up);
        s.shY = lerp(-245, -400, up);
        s.headY = lerp(-365, -520, up);
        s.sx = 1 + antic;
        s.sy = 1 - antic * 0.8;
        s.lKnee = [lerp(68, -16, up), lerp(-34, -102, up)];
        s.lFoot = [lerp(150, -28, up), 0];
        s.rKnee = [lerp(94, 24, up), lerp(-46, -102, up)];
        s.rFoot = [lerp(178, 34, up), 0];
        s.lElbow = [-52, lerp(-160, -305, up)];
        s.lHand = [-75, lerp(-40, -215, up)];
        s.rElbow = [56, lerp(-160, -305, up)];
        s.rHand = [82, lerp(-40, -215, up)];
        s.mouth = 'flat';
      } else {
        // ¡Resbalón caricaturesco! Los pies salen disparados hacia arriba
        const sl = unlerp(7.32, 7.56, t);
        s.worldY = Math.sin(sl * Math.PI) * 0.55;
        s.bodyRot = lerp(0.05, -1.48, easeInOutCubic(sl));
        s.hipY = -195;
        s.shY = -385;
        s.headY = -505;
        s.lKnee = [65, -145];
        s.lFoot = [155, -210];
        s.rKnee = [85, -110];
        s.rFoot = [175, -165];
        s.lElbow = [-85, -390];
        s.lHand = [-145, -460];
        s.rElbow = [75, -380];
        s.rHand = [135, -455];
        s.eyeScale = 1.65;
        s.pupilScale = 0.45;
        s.browLiftL = 26;
        s.browLiftR = 26;
        s.mouth = 'shock';
        s.smear = 0.85;
        s.smearDx = 12;
        s.smearDy = -26;
      }
    } else {
      // Slapstick fall en el suelo + pequeño rebote cómico (7.56 - 8.00s)
      const p = unlerp(7.56, 8.0, t);
      const squash = Math.exp(-Math.pow((t - 7.60) / 0.05, 2));
      const miniBounce = t < 7.82 ? Math.sin(unlerp(7.62, 7.82, t) * Math.PI) * 0.14 : 0;
      s.worldY = miniBounce;
      s.sx = 1 + squash * 0.30;
      s.sy = 1 - squash * 0.28;

      // Medio sentado/tumbado tras el porrazo
      s.hipY = -52;
      s.shY = -232;
      s.headY = -352;
      s.bodyRot = lerp(-0.32, -0.06, smoothstep(7.62, 7.95, t));
      s.lKnee = [66, -34];
      s.lFoot = [148, -8];
      s.rKnee = [92, -46];
      s.rFoot = [174, -12];
      s.lElbow = [-66, -138];
      s.lHand = [-102, -14];
      s.rElbow = [62, -142];
      s.rHand = [96, -16];
      s.eyeScale = 1.15;
      s.mouth = 'flat';
      s.browAngL = -0.18;
      s.browAngR = 0.18;
    }
  } else {
    // --- ESCENA 5: SORPRESA FINAL (8.00 - 10.00s) ---
    s.worldX = -2.67;
    s.hipY = -52;
    s.shY = -235;
    s.headY = -355;
    s.lKnee = [68, -34];
    s.lFoot = [148, -8];
    s.rKnee = [92, -46];
    s.rFoot = [174, -12];
    s.leftArmFront = true;
    s.lElbow = [-58, -142];
    s.lHand = [-86, -14];
    s.rElbow = [58, -142];
    s.rHand = [86, -14];

    if (t < 8.50) {
      // El objeto rojo vuelve a iluminarse; BLACK gira lentamente la cabeza hacia él
      const turn = smoothstep(8.08, 8.46, t);
      s.faceTurn = lerp(0.35, 0.88, turn);
      s.lookX = lerp(0.2, 0.78, turn);
      s.eyeScale = lerp(1.12, 1.48, turn);
      s.browLiftL = lerp(2, 18, turn);
      s.browLiftR = lerp(2, 18, turn);
      s.mouth = 'o';
      s.rimIntensity = lerp(0.18, 0.72, turn);
      s.rimColor = 'rgba(255, 25, 50, 0.9)';
      s.rimDir = 1;
    } else if (t < 8.95) {
      // Explosión detrás de él: sacudida inicial + giro lento hacia cámara
      const turnCam = smoothstep(8.62, 8.95, t);
      s.faceTurn = lerp(0.88, 0.0, turnCam);
      s.lookX = lerp(0.75, 0.0, turnCam);
      s.eyeScale = lerp(1.65, 1.32, turnCam);
      s.pupilScale = lerp(0.45, 0.72, turnCam);
      s.browLiftL = lerp(26, 20, turnCam);
      s.browLiftR = lerp(26, -2, turnCam);
      s.browAngL = lerp(0, -0.15, turnCam);
      s.browAngR = lerp(0, 0.12, turnCam);
      s.mouth = 'flat';
      s.rimIntensity = 0.65;
      s.rimColor = 'rgba(255, 62, 181, 0.85)';
      s.rimDir = 1;
    } else {
      // COMPLETAMENTE INMÓVIL mirando directamente a cámara con absoluto desconcierto
      s.faceTurn = 0.0;
      s.lookX = 0.0;
      s.lookY = 0.0;
      s.eyeScale = 1.32;
      s.pupilScale = 0.68;
      s.eyelidTop = 0.24; // mirada deadpan / desconcertada
      s.browLiftL = 20;
      s.browLiftR = -2;
      s.browAngL = -0.16;
      s.browAngR = 0.12;
      s.mouth = 'flat';
      s.headTilt = 0.04;
      s.rimIntensity = 0.55;
      s.rimColor = 'rgba(0, 229, 255, 0.78)';
      s.rimDir = 1;
    }
  }

  return s;
}

// =================================================================================================
// RENDER DETERMINÍSTICO DEL INSTANTE `t` (0.00 a 10.00s)
// =================================================================================================
function renderAt(tRaw) {
  const t = clamp(Number.isFinite(tRaw) ? tRaw : 0, 0, 10.0);

  // 1. Evaluar y pintar a BLACK
  const black = evaluateBlack(t);
  drawBlack(black);

  // Posicionar plano 3D de BLACK (pies en y = worldY)
  charPlane.position.set(black.worldX, black.worldY + 1.24, 0.08);
  contactShadow.position.set(black.worldX, 0.008, 0.08);
  const shadowScale = clamp(1 - black.worldY * 0.28, 0.38, 1.15) * black.sx;
  contactShadow.scale.set(shadowScale, shadowScale * 0.9, 1);
  contactShadow.material.opacity = clamp(1 - black.worldY * 0.42, 0.22, 1.0);

  // 2. Animación ambiental de tubos del laboratorio
  for (const b of tubeBubbles) {
    const prog = (t * b.speed + b.phase) % 1;
    b.mesh.position.set(
      Math.cos(b.angle + t * 1.4) * b.radius,
      0.55 + prog * 2.35,
      Math.sin(b.angle + t * 1.4) * b.radius
    );
  }

  // 3. Animación del ORBE ROJO FLOTANTE y sus partículas
  const orbBob = Math.sin(t * 3.4) * 0.07;
  let orbScale = 1.0;
  let orbEmissive = 2.0 + Math.sin(t * 6.0) * 0.35;
  let orbLightInt = 2.4;

  if (t >= 2.0 && t < 4.0) {
    // Pulso creciente mientras BLACK se acerca
    const k = unlerp(2.0, 4.0, t);
    orbScale = 1.0 + Math.sin(t * 14) * 0.04 * k + k * 0.12;
    orbEmissive = lerp(2.2, 5.2, k);
    orbLightInt = lerp(2.6, 6.2, k);
  } else if (t >= 4.0 && t < 4.55) {
    // Descarga energética explosiva
    const flash = Math.exp(-Math.pow((t - 4.05) / 0.12, 2));
    orbScale = 1.0 + flash * 0.85;
    orbEmissive = 2.5 + flash * 12.0;
    orbLightInt = 2.5 + flash * 18.0;
  } else if (t >= 8.0 && t < 8.55) {
    // Recarga ominosa antes de la explosión final
    const k = unlerp(8.0, 8.50, t);
    orbScale = 1.0 + k * 0.45 + Math.sin(t * 45) * 0.05;
    orbEmissive = lerp(2.0, 9.5, k);
    orbLightInt = lerp(2.2, 12.0, k);
  } else if (t >= 8.55) {
    // Tras la explosión queda latiendo suavemente
    orbScale = 0.85 + Math.sin(t * 8) * 0.04;
    orbEmissive = 1.8;
    orbLightInt = 2.0;
  }

  orbGroup.position.set(ORB_X, ORB_BASE_Y + orbBob, 0);
  orbGroup.scale.setScalar(orbScale);
  orbCoreMat.emissiveIntensity = orbEmissive;
  orbLight.intensity = orbLightInt;
  orbLight.position.set(ORB_X, ORB_BASE_Y + orbBob, 0.25);

  orbRing1.rotation.set(t * 2.4, t * 1.7, 0);
  orbRing2.rotation.set(-t * 1.8, t * 2.9, 0.8);

  const partBoost = t >= 2.0 && t < 4.0 ? lerp(1, 2.2, unlerp(2.0, 4.0, t)) : 1.0;
  for (const p of orbParticles) {
    const a = p.phase + t * p.speed * partBoost;
    p.mesh.position.set(
      ORB_X + Math.cos(a) * p.r,
      ORB_BASE_Y + orbBob + Math.sin(a * 1.6) * p.yAmp,
      Math.sin(a) * p.r * 0.65
    );
    p.mesh.scale.setScalar(0.8 + 0.4 * Math.sin(a * 3));
  }

  // 4. Onda expansiva y chispas en Escena 3 (t = 4.02 - 4.75s)
  if (t >= 4.02 && t <= 4.75) {
    const p = unlerp(4.02, 4.75, t);
    shockwave.visible = true;
    shockwave.scale.setScalar(0.3 + easeOutCubic(p) * 5.2);
    shockwaveMat.opacity = (1 - p) * 0.92;
    for (const sp of impactSparks) {
      const dt = t - 4.02;
      sp.mesh.visible = true;
      sp.mesh.position.set(
        ORB_X + sp.vx * dt,
        ORB_BASE_Y + sp.vy * dt - 4.5 * dt * dt,
        sp.vz * dt
      );
      sp.mesh.material.opacity = clamp(1 - p * 1.15, 0, 1);
      sp.mesh.rotation.set(dt * 12, dt * 9, 0);
    }
  } else {
    shockwave.visible = false;
    shockwaveMat.opacity = 0;
    for (const sp of impactSparks) {
      sp.mesh.visible = false;
      sp.mesh.material.opacity = 0;
    }
  }

  // 5. Polvo de contacto (frenada en 1.66s, aterrizaje en 4.85s, caída en 7.58s)
  let dustOrigin = null;
  let dustP = 0;
  if (t >= 1.65 && t <= 2.15) {
    dustOrigin = -0.25;
    dustP = unlerp(1.65, 2.15, t);
  } else if (t >= 4.84 && t <= 5.45) {
    dustOrigin = -2.55;
    dustP = unlerp(4.84, 5.45, t);
  } else if (t >= 7.57 && t <= 8.05) {
    dustOrigin = -2.67;
    dustP = unlerp(7.57, 8.05, t);
  }
  for (const d of dustPuffs) {
    if (dustOrigin !== null) {
      const ang = hash1(d.seed * 7.1) * Math.PI * 2;
      const rad = (0.25 + hash1(d.seed * 3.3) * 0.85) * easeOutCubic(dustP);
      d.mesh.visible = true;
      d.mesh.position.set(
        dustOrigin + Math.cos(ang) * rad,
        0.12 + dustP * (0.35 + hash1(d.seed * 5.7) * 0.35),
        Math.sin(ang) * rad * 0.5
      );
      d.mesh.scale.setScalar(0.5 + dustP * 1.4);
      d.mesh.material.opacity = (1 - dustP) * 0.55;
    } else {
      d.mesh.visible = false;
      d.mesh.material.opacity = 0;
    }
  }

  // 6. EXPLOSIÓN MASIVA DE HUMO VOLUMÉTRICO DE COLORES (Escena 5, t = 8.50 - 10.00s)
  if (t >= 8.50) {
    const bt = t - 8.50;
    const lightFade = clamp(1 - bt * 0.45, 0.35, 1.0);
    boomLight1.intensity = 9.0 * lightFade;
    boomLight2.intensity = 8.5 * lightFade;
    boomLight3.intensity = 8.0 * lightFade;

    for (const sp of smokePuffs) {
      const localT = Math.max(0, bt - sp.delay);
      const grow = easeOutCubic(clamp(localT / 0.65, 0, 1));
      const drift = localT * 0.35;
      sp.mesh.visible = localT > 0;
      sp.mesh.position.set(
        ORB_X - 0.8 + sp.dx * grow + Math.sin(t * 2.2 + sp.delay * 10) * 0.14,
        0.4 + sp.dy * grow + drift,
        sp.dz * (0.4 + 0.6 * grow)
      );
      const sVal = sp.baseScale * (0.15 + grow * 1.15);
      sp.mesh.scale.setScalar(sVal);
      sp.mesh.rotation.set(localT * sp.rotSpeed, localT * sp.rotSpeed * 0.7, 0);
      sp.mesh.material.opacity = clamp(localT * 6, 0, 0.92);
    }

    for (const fp of finaleParticles) {
      fp.mesh.visible = true;
      fp.mesh.position.set(
        ORB_X - 0.6 + fp.vx * bt,
        1.2 + fp.vy * bt - 2.6 * bt * bt,
        -0.5 + fp.vz * bt
      );
      fp.mesh.material.opacity = clamp(1 - bt * 0.65, 0, 1);
    }
  } else {
    boomLight1.intensity = 0;
    boomLight2.intensity = 0;
    boomLight3.intensity = 0;
    for (const sp of smokePuffs) {
      sp.mesh.visible = false;
      sp.mesh.material.opacity = 0;
    }
    for (const fp of finaleParticles) {
      fp.mesh.visible = false;
      fp.mesh.material.opacity = 0;
    }
  }

  // 7. DIRECCIÓN DE CÁMARA DINÁMICA
  let camX = 0;
  let camY = 1.65;
  let camZ = 5.4;
  let lookX = 0;
  let lookY = 1.35;
  let lookZ = 0;

  if (t < 2.0) {
    // Tracking lateral acompañando a BLACK + revelando el orbe rojo entero a la derecha
    camX = black.worldX + 0.68;
    camY = 1.55;
    camZ = 5.65;
    lookX = black.worldX + 0.52;
    lookY = 1.32;
  } else if (t < 4.0) {
    // Dolly In cinematográfico encuadrando a BLACK y al orbe rojo completo dentro del 9:16
    const d = easeInOutCubic(unlerp(2.0, 3.85, t));
    camX = lerp(0.45, 0.42, d);
    camY = lerp(1.55, 1.66, d);
    camZ = lerp(5.5, 3.35, d);
    lookX = lerp(0.38, 0.44, d);
    lookY = lerp(1.32, 1.56, d);
  } else if (t < 6.0) {
    // Retroceso rápido siguiendo el centro de masa de BLACK durante el vuelo caricaturesco y rebote
    const p = easeOutCubic(unlerp(4.05, 5.05, t));
    const flightCenterOffset = t < 4.90 ? -0.75 * Math.sin(unlerp(4.10, 4.90, t) * Math.PI) : 0;
    const trackX = black.worldX + flightCenterOffset;
    camX = lerp(0.42, trackX, smoothstep(4.05, 4.24, t));
    camY = lerp(1.66, 1.48 + black.worldY * 0.55, p);
    camZ = lerp(3.35, 6.25, p);
    lookX = lerp(0.44, trackX, smoothstep(4.05, 4.22, t));
    lookY = lerp(1.56, 1.25 + black.worldY * 0.65, p);
  } else if (t < 8.0) {
    // Acercamiento cómico suave hacia BLACK sentado + leve movimiento orgánico
    const p = smoothstep(6.0, 7.2, t);
    const driftX = Math.sin(t * 2.1) * 0.05;
    const driftY = Math.cos(t * 1.7) * 0.04;
    camX = lerp(black.worldX + 0.15, -2.55, p) + driftX;
    camY = lerp(1.38, 1.15, p) + driftY;
    camZ = lerp(5.75, 3.65, p);
    lookX = lerp(black.worldX + 0.08, -2.55, p);
    lookY = lerp(1.05, 0.92, p);
  } else {
    // Escena 5: Empieza cerca -> Rápido ZOOM OUT en 8.50s manteniendo a BLACK bien encuadrado con la explosión detrás
    const zOut = easeOutCubic(unlerp(8.50, 9.25, t));
    camX = lerp(-2.55, -1.85, zOut);
    camY = lerp(1.15, 2.05, zOut);
    camZ = lerp(3.65, 8.2, zOut);
    lookX = lerp(-2.55, -1.75, zOut);
    lookY = lerp(0.92, 1.72, zOut);
  }

  // Camera Shake determinístico en los momentos de impacto
  let shakeAmp = 0;
  if (t >= 4.02 && t <= 4.65) {
    shakeAmp = 0.24 * Math.exp(-(t - 4.02) * 5.2);
  } else if (t >= 4.84 && t <= 5.10) {
    shakeAmp = 0.11 * Math.exp(-(t - 4.84) * 10.0);
  } else if (t >= 7.57 && t <= 7.82) {
    shakeAmp = 0.13 * Math.exp(-(t - 7.57) * 11.0);
  } else if (t >= 8.50 && t <= 9.35) {
    shakeAmp = 0.30 * Math.exp(-(t - 8.50) * 3.8);
  }
  if (shakeAmp > 0.001) {
    camX += Math.sin(t * 145) * shakeAmp;
    camY += Math.cos(t * 173) * shakeAmp;
  }

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookX, lookY, lookZ);

  // Render WebGL 3D
  renderer.render(scene, camera);

  // 8. CAPA 2D DE VFX CINEMATOGRÁFICOS (Impact Frame, Flash, Motion Blur / Speed Lines, Arcos eléctricos)
  fxCtx.clearRect(0, 0, WIDTH, HEIGHT);

  // Impact Frame gráfico en t = 4.03 - 4.10s (2 frames de alto impacto visual)
  if (t >= 4.03 && t < 4.10) {
    const isInvert = t < 4.066;
    fxCtx.fillStyle = isInvert ? 'rgba(255, 255, 255, 0.88)' : 'rgba(15, 8, 22, 0.78)';
    fxCtx.fillRect(0, 0, WIDTH, HEIGHT);

    // Rayos radiales de impacto estilo cómic/anime
    fxCtx.save();
    fxCtx.translate(WIDTH * 0.62, HEIGHT * 0.48);
    fxCtx.strokeStyle = isInvert ? '#0d0d14' : '#ff2e4c';
    for (let i = 0; i < 28; i++) {
      const ang = (i / 28) * Math.PI * 2 + 0.1;
      const r1 = 90 + hash1(i * 4.3) * 90;
      const r2 = 950;
      fxCtx.lineWidth = 4 + hash1(i * 9.7) * 14;
      fxCtx.beginPath();
      fxCtx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
      fxCtx.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
      fxCtx.stroke();
    }
    fxCtx.restore();
  }

  // Flash de luz en Escena 3 (4.00 - 4.25s) y Escena 5 (8.50 - 8.72s)
  const flash3 = t >= 4.0 && t < 4.28 ? Math.exp(-Math.pow((t - 4.04) / 0.08, 2)) * 0.65 : 0;
  const flash5 = t >= 8.50 && t < 8.75 ? Math.exp(-Math.pow((t - 8.52) / 0.07, 2)) * 0.55 : 0;
  if (flash3 > 0.02 || flash5 > 0.02) {
    fxCtx.fillStyle = flash3 > flash5
      ? `rgba(255, 230, 235, ${flash3})`
      : `rgba(255, 250, 210, ${flash5})`;
    fxCtx.fillRect(0, 0, WIDTH, HEIGHT);
  }

  // Arcos eléctricos alrededor de la descarga (4.03 - 4.48s)
  if (t >= 4.03 && t <= 4.48) {
    const aOp = clamp(1 - unlerp(4.03, 4.48, t), 0, 1);
    fxCtx.save();
    fxCtx.strokeStyle = `rgba(125, 249, 255, ${aOp * 0.95})`;
    fxCtx.shadowColor = '#00e5ff';
    fxCtx.shadowBlur = 18;
    fxCtx.lineWidth = 5;
    for (let b = 0; b < 5; b++) {
      let x = WIDTH * 0.58;
      let y = HEIGHT * 0.48;
      const ang = (b / 5) * Math.PI * 2 + Math.floor(t * 30) * 0.7;
      fxCtx.beginPath();
      fxCtx.moveTo(x, y);
      for (let seg = 1; seg <= 6; seg++) {
        const step = seg * 62;
        const jx = (hash1(seg * 13.1 + b * 7 + Math.floor(t * 30)) - 0.5) * 65;
        const jy = (hash1(seg * 29.7 + b * 11 + Math.floor(t * 30)) - 0.5) * 65;
        fxCtx.lineTo(x + Math.cos(ang) * step + jx, y + Math.sin(ang) * step + jy);
      }
      fxCtx.stroke();
    }
    fxCtx.restore();
  }

  // Motion Blur / Speed Lines horizontales durante el lanzamiento caricaturesco (4.14 - 4.78s)
  if (t >= 4.14 && t <= 4.78) {
    const mOp = Math.sin(unlerp(4.14, 4.78, t) * Math.PI) * 0.52;
    fxCtx.save();
    fxCtx.strokeStyle = `rgba(255, 255, 255, ${mOp})`;
    for (let i = 0; i < 22; i++) {
      const y = hash1(i * 17.3) * HEIGHT;
      const len = 180 + hash1(i * 23.9) * 420;
      const x = ((hash1(i * 31.1) * WIDTH - t * 2400) % (WIDTH + len) + (WIDTH + len)) % (WIDTH + len) - len;
      fxCtx.lineWidth = 2 + hash1(i * 5.9) * 5;
      fxCtx.beginPath();
      fxCtx.moveTo(x, y);
      fxCtx.lineTo(x + len, y);
      fxCtx.stroke();
    }
    fxCtx.restore();
  }

  // Viñeta cinematográfica sutil
  const vig = fxCtx.createRadialGradient(
    WIDTH * 0.5,
    HEIGHT * 0.48,
    WIDTH * 0.34,
    WIDTH * 0.5,
    HEIGHT * 0.5,
    HEIGHT * 0.68
  );
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(6, 10, 22, 0.42)');
  fxCtx.fillStyle = vig;
  fxCtx.fillRect(0, 0, WIDTH, HEIGHT);
}

// Enganche determinístico con Remotion Studio (`Scene3DFrame`) y HyperFrames
window.addEventListener('hf-seek', (e) => {
  renderAt(e.detail?.time ?? 0);
});

// Primer pintado inmediato
renderAt(window.__hfThreeTime ?? 0);
