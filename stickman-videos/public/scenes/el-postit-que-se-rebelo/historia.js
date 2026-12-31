// =================================================================================================
// BLACKLOOP — "El post-it que se rebeló" (58.0s @ 30fps, 1080x1920)
// Comedia física muda híbrida 2D/3D. Cero voces, cero texto, cero diálogos.
// Diseño canónico de BLACK (#DFDFDF, banda roja #E52B2B en muñeca izquierda anatómica).
// Reglas anti-oclusión 3D estrictas aplicadas (visible=false inactivos, depthWrite=false transparentes).
// =================================================================================================
import * as THREE from '../../motor/vendor/three.module.min.js';

const WIDTH = 1080;
const HEIGHT = 1920;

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
function hash1(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// --- Lienzos ---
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

// --- Renderer & Escena 3D (Fondo claro limpio de estudio #F4F3EF) ---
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
renderer.toneMappingExposure = 1.04;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#F4F3EF');
scene.fog = new THREE.Fog('#F4F3EF', 14, 30);

const camera = new THREE.PerspectiveCamera(40, WIDTH / HEIGHT, 0.1, 80);

// --- Iluminación limpia de estudio con profundidad 3D sutil ---
const hemi = new THREE.HemisphereLight('#ffffff', '#dcd8ce', 1.15);
scene.add(hemi);

const keyLight = new THREE.DirectionalLight('#fffdf8', 1.1);
keyLight.position.set(-4.5, 9.5, 6.5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 26;
keyLight.shadow.camera.left = -8;
keyLight.shadow.camera.right = 8;
keyLight.shadow.camera.top = 8;
keyLight.shadow.camera.bottom = -6;
keyLight.shadow.bias = -0.0008;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight('#e6eef8', 0.45);
fillLight.position.set(6, 5, -4);
scene.add(fillLight);

// --- Escritorio minimalista 3D (superficie amplia donde actúa BLACK) ---
const deskMat = new THREE.MeshStandardMaterial({ color: '#ebe8e0', roughness: 0.78, metalness: 0.02 });
const deskEdgeMat = new THREE.MeshStandardMaterial({ color: '#d7d2c6', roughness: 0.68 });
const deskTop = new THREE.Mesh(new THREE.BoxGeometry(16, 0.32, 9), deskMat);
deskTop.position.set(0, -0.16, -0.6);
deskTop.receiveShadow = true;
scene.add(deskTop);

// Borde frontal sutil del escritorio y pared de fondo clara con zócalo sutil
const deskFrontTrim = new THREE.Mesh(new THREE.BoxGeometry(16, 0.05, 0.08), deskEdgeMat);
deskFrontTrim.position.set(0, -0.02, 3.9);
scene.add(deskFrontTrim);

const backWall = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 18),
  new THREE.MeshStandardMaterial({ color: '#f1efe9', roughness: 0.95 })
);
backWall.position.set(0, 6.5, -4.6);
backWall.receiveShadow = true;
scene.add(backWall);

// --- PROPS MINIMALISTAS DEL ESCRITORIO ---
const darkMat = new THREE.MeshStandardMaterial({ color: '#272b34', roughness: 0.48, metalness: 0.15 });
const midMat = new THREE.MeshStandardMaterial({ color: '#474d5a', roughness: 0.52, metalness: 0.18 });
const silverMat = new THREE.MeshStandardMaterial({ color: '#cfd4dc', roughness: 0.25, metalness: 0.72 });
const ceramicMat = new THREE.MeshStandardMaterial({ color: '#f7f6f2', roughness: 0.32, metalness: 0.05 });

// 1. MONITOR MINIMALISTA (x = 1.65, z = -1.55)
const monitorGroup = new THREE.Group();
monitorGroup.position.set(1.65, 0, -1.55);

const monBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.72), midMat);
monBase.position.y = 0.04;
monBase.castShadow = true;
monBase.receiveShadow = true;
monitorGroup.add(monBase);

const monNeck = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.82, 0.14), silverMat);
monNeck.position.set(0, 0.46, -0.15);
monNeck.castShadow = true;
monitorGroup.add(monNeck);

const monFrame = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.72, 0.14), darkMat);
monFrame.position.set(0, 1.48, -0.04);
monFrame.castShadow = true;
monitorGroup.add(monFrame);

const monScreen = new THREE.Mesh(
  new THREE.PlaneGeometry(2.52, 1.50),
  new THREE.MeshStandardMaterial({ color: '#e2e8f0', emissive: '#cbd5e1', emissiveIntensity: 0.25, roughness: 0.2 })
);
monScreen.position.set(0, 1.48, 0.036);
monitorGroup.add(monScreen);
scene.add(monitorGroup);

// 2. TECLADO MINIMALISTA (x = 1.38, z = -0.52)
const keyboardGroup = new THREE.Group();
keyboardGroup.position.set(1.38, 0, -0.52);

const kbBody = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.10, 0.62), darkMat);
kbBody.position.y = 0.05;
kbBody.castShadow = true;
kbBody.receiveShadow = true;
keyboardGroup.add(kbBody);

// Textura simple de teclas
const kbCanvas = document.createElement('canvas');
kbCanvas.width = 256;
kbCanvas.height = 96;
const kg = kbCanvas.getContext('2d');
kg.fillStyle = '#272b34';
kg.fillRect(0, 0, 256, 96);
kg.fillStyle = '#3f4654';
for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 12; c++) {
    kg.fillRect(10 + c * 20, 10 + r * 20, 15, 14);
  }
}
const kbTop = new THREE.Mesh(
  new THREE.PlaneGeometry(1.78, 0.56),
  new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(kbCanvas) })
);
kbTop.rotation.x = -Math.PI / 2;
kbTop.position.y = 0.102;
keyboardGroup.add(kbTop);
scene.add(keyboardGroup);

// 3. MOUSE + CABLE DINÁMICO 3D (x = 0.42, z = 0.08)
const mouseGroup = new THREE.Group();
mouseGroup.position.set(0.42, 0, 0.08);
const mouseBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.24, 10, 16), darkMat);
mouseBody.rotation.x = Math.PI / 2;
mouseBody.scale.set(1.0, 1.0, 0.62);
mouseBody.position.y = 0.10;
mouseBody.castShadow = true;
mouseGroup.add(mouseBody);
const mouseWheel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.09), silverMat);
mouseWheel.position.set(0, 0.18, -0.10);
mouseGroup.add(mouseWheel);
scene.add(mouseGroup);

// Cable del mouse (línea curva 3D dinámica que se tensa y se levanta)
const CABLE_PTS = 20;
const cableGeom = new THREE.BufferGeometry().setFromPoints(
  Array.from({ length: CABLE_PTS }, () => new THREE.Vector3())
);
const cableLine = new THREE.Line(
  cableGeom,
  new THREE.LineBasicMaterial({ color: '#1b1e26', linewidth: 3 })
);
scene.add(cableLine);

// 4. TIJERAS (x = -2.25, z = -0.35) con hojas articuladas para hacer SNIP
const scissorsGroup = new THREE.Group();
scissorsGroup.position.set(-2.25, 0.05, -0.35);

const bladePivot1 = new THREE.Group();
const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.03, 0.09), silverMat);
blade1.position.set(0.30, 0.01, 0);
blade1.castShadow = true;
const handle1 = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 10, 20), darkMat);
handle1.rotation.x = Math.PI / 2;
handle1.position.set(-0.24, 0.01, 0.10);
bladePivot1.add(blade1, handle1);

const bladePivot2 = new THREE.Group();
const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.03, 0.09), silverMat);
blade2.position.set(0.30, -0.01, 0);
blade2.castShadow = true;
const handle2 = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 10, 20), darkMat);
handle2.rotation.x = Math.PI / 2;
handle2.position.set(-0.24, -0.01, -0.10);
bladePivot2.add(blade2, handle2);

const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 12), darkMat);
scissorsGroup.add(bladePivot1, bladePivot2, screw);
scene.add(scissorsGroup);

// 5. ROLLO DE CINTA ADHESIVA (x = -1.75, z = -1.15)
const tapeGroup = new THREE.Group();
tapeGroup.position.set(-1.75, 0, -1.15);
const tapeOuter = new THREE.Mesh(
  new THREE.TorusGeometry(0.28, 0.11, 14, 28),
  new THREE.MeshStandardMaterial({
    color: '#e5e7eb',
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    roughness: 0.2,
  })
);
tapeOuter.rotation.x = Math.PI / 2;
tapeOuter.position.y = 0.12;
const tapeCore = new THREE.Mesh(
  new THREE.CylinderGeometry(0.18, 0.18, 0.21, 20, 1, true),
  new THREE.MeshStandardMaterial({ color: '#d4b483', side: THREE.DoubleSide })
);
tapeCore.position.y = 0.12;
tapeGroup.add(tapeOuter, tapeCore);
scene.add(tapeGroup);

// Cinta desenrollándose en Acto 5 (invisible hasta t = 43.0s)
const tapeRibbonMat = new THREE.MeshBasicMaterial({
  color: '#dce4ec',
  transparent: true,
  opacity: 0.58,
  depthWrite: false,
  side: THREE.DoubleSide,
});
const tapeRibbon = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.16), tapeRibbonMat);
tapeRibbon.visible = false;
tapeRibbon.renderOrder = 15;
scene.add(tapeRibbon);

// 6. VASO VACÍO MINIMALISTA (x = 2.55, z = -0.35)
const cupGroup = new THREE.Group();
cupGroup.position.set(2.55, 0, -0.35);
const cupMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.54, 24, 1, true), ceramicMat);
cupMesh.position.y = 0.27;
cupMesh.castShadow = true;
const cupBottom = new THREE.Mesh(new THREE.CircleGeometry(0.18, 24), ceramicMat);
cupBottom.rotation.x = -Math.PI / 2;
cupBottom.position.y = 0.01;
const cupRim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.018, 10, 24), deskEdgeMat);
cupRim.rotation.x = Math.PI / 2;
cupRim.position.y = 0.54;
cupGroup.add(cupMesh, cupBottom, cupRim);
scene.add(cupGroup);

// 7. POST-IT AMARILLO ELÁSTICO (Héroe #FFE44D)
const postitCanvas = document.createElement('canvas');
postitCanvas.width = 256;
postitCanvas.height = 256;
const pg = postitCanvas.getContext('2d');
pg.fillStyle = '#FFE44D';
pg.fillRect(0, 0, 256, 256);
pg.fillStyle = '#F2CF2B'; // franja adhesiva superior sutil
pg.fillRect(0, 0, 256, 46);
pg.strokeStyle = '#18181b';
pg.lineWidth = 10;
pg.strokeRect(5, 5, 246, 246);

const postitTex = new THREE.CanvasTexture(postitCanvas);
postitTex.colorSpace = THREE.SRGBColorSpace;
const postitMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(0.46, 0.46, 6, 6),
  new THREE.MeshStandardMaterial({
    map: postitTex,
    roughness: 0.65,
    side: THREE.DoubleSide,
  })
);
postitMesh.castShadow = true;
postitMesh.renderOrder = 25;
scene.add(postitMesh);

// =================================================================================================
// PERSONAJE CANÓNICO: BLACK (2D CanvasTexture sobre plano 3D con sombra de contacto)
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
  new THREE.PlaneGeometry(2.9, 2.9),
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

// Sombra de contacto en el suelo del escritorio bajo BLACK
const shCanvas = document.createElement('canvas');
shCanvas.width = 128;
shCanvas.height = 128;
const sg = shCanvas.getContext('2d');
const sGrad = sg.createRadialGradient(64, 64, 10, 64, 64, 58);
sGrad.addColorStop(0, 'rgba(20, 22, 28, 0.46)');
sGrad.addColorStop(0.68, 'rgba(20, 22, 28, 0.18)');
sGrad.addColorStop(1, 'rgba(20, 22, 28, 0)');
sg.fillStyle = sGrad;
sg.fillRect(0, 0, 128, 128);
const contactShadow = new THREE.Mesh(
  new THREE.PlaneGeometry(1.2, 0.46),
  new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(shCanvas),
    transparent: true,
    depthWrite: false,
  })
);
contactShadow.rotation.x = -Math.PI / 2;
contactShadow.position.y = 0.008;
scene.add(contactShadow);

/**
 * Dibuja a BLACK respetando la referencia canónica estricta:
 * - Cabeza #DFDFDF, borde negro grueso #0b0b10
 * - Ojos circulares blancos con pupilas negras centradas (SIN brillos extra)
 * - Cejas negras finas arqueadas, boca simple
 * - Banda rectangular roja #E52B2B con leve highlight SIEMPRE en la muñeca izquierda anatómica
 * - Rotación pivotada en la cadera (y = -225) para evitar recortes contra el borde del canvas
 */
function drawBlack(state) {
  const g = charCtx;
  g.clearRect(0, 0, CHAR_TEX_SIZE, CHAR_TEX_SIZE);

  const drawOne = (ox, oy, alpha, isSmear = false) => {
    g.save();
    g.globalAlpha = alpha;
    g.translate(512 + ox, 890 + oy);
    g.scale(state.facing * state.sx, state.sy);
    g.translate(0, -225);
    g.rotate(state.bodyRot);
    g.translate(0, 225);

    const ink = isSmear ? 'rgba(11, 11, 16, 0.36)' : '#0b0b10';
    const limbW = 21;

    const hip = [state.hipX, state.hipY];
    const sh = [state.shX, state.shY];
    const head = [state.headX, state.headY];

    const strokeLimb = (p0, p1, p2, w) => {
      g.beginPath();
      g.moveTo(p0[0], p0[1]);
      g.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
      g.strokeStyle = ink;
      g.lineWidth = w;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.stroke();
    };

    const drawRedWristband = (elbow, hand) => {
      if (isSmear) return;
      const wx = lerp(elbow[0], hand[0], 0.82);
      const wy = lerp(elbow[1], hand[1], 0.82);
      const ang = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
      g.save();
      g.translate(wx, wy);
      g.rotate(ang);
      g.fillStyle = '#E52B2B';
      g.strokeStyle = '#0b0b10';
      g.lineWidth = 4.5;
      g.beginPath();
      g.roundRect(-10, -14, 20, 28, 5);
      g.fill();
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.42)';
      g.fillRect(-4, -9, 6, 6);
      g.restore();
    };

    if (!state.leftArmFront) {
      strokeLimb(sh, state.lElbow, state.lHand, limbW - 1);
      drawRedWristband(state.lElbow, state.lHand);
    }

    strokeLimb(hip, state.lKnee, state.lFoot, limbW);
    strokeLimb(hip, [(hip[0] + sh[0]) * 0.5 + state.spineBend, (hip[1] + sh[1]) * 0.5], sh, limbW + 4);
    strokeLimb(hip, state.rKnee, state.rFoot, limbW);
    strokeLimb(sh, state.rElbow, state.rHand, limbW - 1);

    if (state.leftArmFront) {
      strokeLimb(sh, state.lElbow, state.lHand, limbW - 1);
      drawRedWristband(state.lElbow, state.lHand);
    }

    // Post-it amarillo pegado a la rodilla derecha de BLACK (Actos 4, 5 y comienzo del 6)
    if (!isSmear && state.postitOnKnee) {
      g.save();
      g.translate(state.rKnee[0] + 18, state.rKnee[1] - 4);
      g.rotate(state.kneePostitRot ?? 0.22);
      g.fillStyle = '#FFE44D';
      g.strokeStyle = '#0b0b10';
      g.lineWidth = 5;
      g.fillRect(-32, -32, 64, 64);
      g.fillStyle = '#F2CF2B';
      g.fillRect(-32, -32, 64, 14);
      g.strokeRect(-32, -32, 64, 64);
      g.restore();
    }

    // Cinta adhesiva enredada alrededor del torso en Acto 5 y Acto 6
    if (!isSmear && state.tapeTangle > 0.05) {
      g.save();
      g.strokeStyle = `rgba(210, 224, 236, ${0.78 * state.tapeTangle})`;
      g.lineWidth = 14;
      g.lineCap = 'round';
      const cy = (hip[1] + sh[1]) * 0.5;
      g.beginPath();
      g.ellipse(0, cy - 18, 56, 20, 0.28, 0, Math.PI * 2);
      g.stroke();
      g.beginPath();
      g.ellipse(0, cy + 16, 62, 18, -0.32, 0, Math.PI * 2);
      g.stroke();
      g.strokeStyle = `rgba(11, 11, 16, ${0.22 * state.tapeTangle})`;
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(0, cy - 18, 56, 20, 0.28, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }

    // CABEZA CIRCULAR BLANCA GRISÁCEA (#DFDFDF)
    g.save();
    g.translate(head[0], head[1]);
    g.rotate(state.headTilt);

    const headR = 92;
    g.beginPath();
    g.arc(0, 0, headR, 0, Math.PI * 2);
    g.fillStyle = isSmear ? 'rgba(223,223,223,0.45)' : '#DFDFDF';
    g.fill();

    // Rim light sutil coherente con el estudio claro
    if (!isSmear) {
      g.save();
      g.beginPath();
      g.arc(0, 0, headR - 4, 0, Math.PI * 2);
      g.clip();
      g.beginPath();
      g.arc(-14, -10, headR, 0, Math.PI * 2);
      g.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      g.lineWidth = 14;
      g.stroke();
      g.restore();
    }

    g.beginPath();
    g.arc(0, 0, headR, 0, Math.PI * 2);
    g.strokeStyle = ink;
    g.lineWidth = 14;
    g.stroke();

    if (!isSmear) {
      const fx = state.faceTurn * 26;
      const fy = state.lookY * 10;
      const eyeSep = lerp(33, 28, Math.abs(state.faceTurn));
      const lx = fx - eyeSep;
      const rx = fx + eyeSep;
      const ey = -8 + fy;

      const eyeR = 19 * state.eyeScale;
      const eyeRy = eyeR * (1 - state.blink * 0.92);

      const drawEye = (ex, pOffX, pOffY) => {
        g.save();
        g.translate(ex, ey);
        if (state.blink > 0.72) {
          g.beginPath();
          g.moveTo(-eyeR, 0);
          g.quadraticCurveTo(0, 8, eyeR, 0);
          g.strokeStyle = '#0b0b10';
          g.lineWidth = 6.5;
          g.lineCap = 'round';
          g.stroke();
        } else {
          g.beginPath();
          g.ellipse(0, 0, eyeR, Math.max(3, eyeRy), 0, 0, Math.PI * 2);
          g.fillStyle = '#ffffff';
          g.fill();
          g.strokeStyle = '#0b0b10';
          g.lineWidth = 6;
          g.stroke();

          // Pupila negra centrada (SIN brillos extra, fiel a la ficha oficial)
          const px = (state.lookX * eyeR * 0.32) + pOffX;
          const py = (state.lookY * eyeRy * 0.28) + pOffY;
          const pr = (state.pupilScale ?? 1) * eyeR * 0.38;
          g.beginPath();
          g.arc(px, py, Math.max(3.5, pr), 0, Math.PI * 2);
          g.fillStyle = '#0b0b10';
          g.fill();
        }
        g.restore();
      };

      const dizzyOff = state.dizzy ? 5 : 0;
      drawEye(lx, -dizzyOff, -dizzyOff);
      drawEye(rx, dizzyOff, dizzyOff);

      // Cejas negras finas y arqueadas
      const drawBrow = (ex, lift, ang) => {
        g.save();
        g.translate(ex, ey - eyeRy - 13 - lift);
        g.rotate(ang);
        g.beginPath();
        g.moveTo(-17, 0);
        g.quadraticCurveTo(0, -6, 17, 0);
        g.strokeStyle = '#0b0b10';
        g.lineWidth = 7;
        g.lineCap = 'round';
        g.stroke();
        g.restore();
      };
      drawBrow(lx, state.browLiftL, state.browAngL);
      drawBrow(rx, state.browLiftR, state.browAngR);

      // Boca simple de trazo negro
      const mx = fx * 0.85;
      const my = 40 + fy * 0.4;
      g.strokeStyle = '#0b0b10';
      g.fillStyle = '#0b0b10';
      g.lineWidth = 6.5;
      g.lineCap = 'round';

      if (state.mouth === 'smile') {
        g.beginPath();
        g.moveTo(mx - 15, my - 2);
        g.quadraticCurveTo(mx, my + 10, mx + 15, my - 2);
        g.stroke();
      } else if (state.mouth === 'o') {
        g.beginPath();
        g.ellipse(mx, my + 2, 10, 13, 0, 0, Math.PI * 2);
        g.fill();
      } else if (state.mouth === 'shock') {
        g.beginPath();
        g.ellipse(mx, my + 4, 16, 21, 0, 0, Math.PI * 2);
        g.fill();
      } else if (state.mouth === 'wavy') {
        g.beginPath();
        g.moveTo(mx - 17, my + 2);
        g.quadraticCurveTo(mx - 8, my - 6, mx, my + 2);
        g.quadraticCurveTo(mx + 8, my + 10, mx + 17, my + 2);
        g.stroke();
      } else if (state.mouth === 'smirk') {
        g.beginPath();
        g.moveTo(mx - 14, my + 3);
        g.quadraticCurveTo(mx + 3, my + 6, mx + 16, my - 6);
        g.stroke();
      } else {
        g.beginPath();
        g.moveTo(mx - 15, my + 3);
        g.lineTo(mx + 15, my + 3);
        g.stroke();
      }

      // Post-it amarillo pegado en la FRENTE de BLACK (Remate final 55.02 - 58.0s)
      if (state.postitOnForehead) {
        g.save();
        g.translate(fx * 0.45, -56);
        g.rotate(-0.08);
        g.fillStyle = '#FFE44D';
        g.strokeStyle = '#0b0b10';
        g.lineWidth = 5.5;
        g.fillRect(-38, -32, 76, 68);
        g.fillStyle = '#F2CF2B';
        g.fillRect(-38, -32, 76, 15);
        g.strokeRect(-38, -32, 76, 68);
        g.restore();
      }
    }

    g.restore();
    g.restore();
  };

  if (state.smear > 0.05) {
    drawOne(-state.smearDx * 2.0, -state.smearDy * 2.0, 0.16 * state.smear, true);
    drawOne(-state.smearDx * 1.0, -state.smearDy * 1.0, 0.30 * state.smear, true);
  }
  drawOne(0, 0, 1.0, false);

  charTex.needsUpdate = true;
}

// =================================================================================================
// COREOGRAFÍA COMPLETA DE 58 SEGUNDOS (6 ACTOS CONTINUOS)
// =================================================================================================
function evaluateEpisode(t) {
  const b = {
    worldX: -0.95,
    worldY: 0,
    worldZ: 0.15,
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
    lElbow: [-48, -315],
    lHand: [-58, -215],
    rElbow: [48, -315],
    rHand: [58, -215],
    leftArmFront: false,
    faceTurn: 0.65,
    lookX: 0.45,
    lookY: 0,
    eyeScale: 1.0,
    pupilScale: 1.0,
    blink: 0,
    dizzy: false,
    browLiftL: 2,
    browLiftR: 2,
    browAngL: 0,
    browAngR: 0,
    mouth: 'smile',
    smear: 0,
    smearDx: 0,
    smearDy: 0,
    postitOnKnee: false,
    kneePostitRot: 0.22,
    postitOnForehead: false,
    tapeTangle: 0,
  };

  // Estado de props 3D
  const props = {
    mouseX: 0.42,
    mouseY: 0,
    mouseZ: 0.08,
    mouseRotY: 0,
    kbX: 1.38,
    kbY: 0,
    kbZ: -0.52,
    kbRotZ: 0,
    monX: 1.65,
    monY: 0,
    monZ: -1.55,
    monRotZ: 0,
    monRotX: 0,
    scisX: -2.25,
    scisY: 0.05,
    scisZ: -0.35,
    scisRotZ: 0,
    scisRotY: 0.2,
    scisOpen: 0.15,
    cupX: 2.55,
    cupY: 0,
    cupZ: -0.35,
    cupRotZ: 0,
    postitVisible: true,
    postitX: 0.02,
    postitY: 0.02,
    postitZ: 0.10,
    postitScaleX: 1,
    postitScaleY: 1,
    postitRotX: -Math.PI / 2,
    postitRotZ: 0,
    tapeActive: false,
  };

  const applyWalk = (cyc, lean = 0.06) => {
    const s = Math.sin(cyc);
    const c = Math.cos(cyc);
    const bounce = Math.abs(s) * 16;
    b.hipY = -225 - bounce;
    b.shY = -415 - bounce;
    b.headY = -535 - bounce;
    b.bodyRot = lean;
    b.lFoot = [-s * 74, -Math.max(0, c) * 30];
    b.rFoot = [s * 74, -Math.max(0, -c) * 30];
    b.lKnee = [-s * 30 + 20, -112 - Math.max(0, c) * 18];
    b.rKnee = [s * 30 + 20, -112 - Math.max(0, -c) * 18];
    b.lElbow = [s * 38 - 10, -315 - bounce * 0.4];
    b.lHand = [s * 78 + 8, -225 - bounce * 0.4];
    b.rElbow = [-s * 38 - 10, -315 - bounce * 0.4];
    b.rHand = [-s * 78 + 8, -225 - bounce * 0.4];
  };

  if (t < 6.0) {
    // =========================================================================
    // ACTO 1 (0 - 6s): BLACK intenta despegar el post-it amarillo y rebota
    // =========================================================================
    if (t < 1.8) {
      b.worldX = lerp(-2.2, -0.58, smoothstep(0, 1.75, t));
      applyWalk(t * 9.0, 0.06);
      b.lookY = 0.35;
    } else if (t < 4.05) {
      // Se agacha, agarra el post-it y tira elásticamente hacia atrás
      const pull = easeInOutCubic(unlerp(2.1, 3.95, t));
      b.worldX = lerp(-0.58, -1.05, pull);
      b.bodyRot = lerp(0.18, -0.32, pull);
      b.spineBend = lerp(18, -26, pull);
      b.sx = 1 - pull * 0.08;
      b.sy = 1 + pull * 0.06;
      b.lFoot = [-36, 0];
      b.rFoot = [58, 0];
      b.lKnee = [-20, -102];
      b.rKnee = [34, -102];
      // Brazos estirados tirando del post-it
      b.rElbow = [74, -270];
      b.rHand = [158, -195];
      b.lElbow = [44, -280];
      b.lHand = [132, -205];
      b.leftArmFront = true;
      b.browAngL = 0.24 * pull;
      b.browAngR = -0.24 * pull;
      b.mouth = pull > 0.4 ? 'flat' : 'o';
      b.lookY = 0.35;

      // Post-it amarillo se estira elásticamente desde el escritorio
      props.postitX = lerp(0.02, -0.28, pull);
      props.postitY = lerp(0.02, 0.56, pull);
      props.postitRotX = lerp(-Math.PI / 2, -0.45, pull);
      props.postitScaleX = 1 + pull * 1.45;
      props.postitScaleY = 1 - pull * 0.26;
    } else {
      // ¡BOING! El post-it rebota al escritorio y lanza a BLACK atrás
      const p = unlerp(4.05, 6.0, t);
      const bounce = t < 4.85 ? Math.sin(unlerp(4.05, 4.85, t) * Math.PI) * 0.55 : 0;
      const reb2 = t >= 4.85 && t < 5.3 ? Math.sin(unlerp(4.85, 5.3, t) * Math.PI) * 0.16 : 0;
      b.worldX = lerp(-1.05, -1.78, easeOutCubic(unlerp(4.05, 4.9, t)));
      b.worldY = bounce + reb2;
      const sq = Math.exp(-Math.pow((t - 4.42) / 0.06, 2));
      b.sx = 1 + sq * 0.28;
      b.sy = 1 - sq * 0.25;
      b.hipY = -65;
      b.shY = -245;
      b.headY = -365;
      b.bodyRot = lerp(-0.55, -0.06, smoothstep(4.5, 5.5, t));
      b.lKnee = [65, -35];
      b.lFoot = [148, -8];
      b.rKnee = [92, -48];
      b.rFoot = [174, -12];
      b.lElbow = [-60, -145];
      b.lHand = [-92, -16];
      b.rElbow = [56, -150];
      b.rHand = [86, -20];
      b.eyeScale = lerp(1.55, 1.15, p);
      b.mouth = p < 0.5 ? 'shock' : 'wavy';
      // Post-it vibra elásticamente de vuelta en su lugar
      const vib = Math.sin((t - 4.05) * 32) * Math.exp(-(t - 4.05) * 5.0);
      props.postitScaleX = 1 + vib * 0.45;
      props.postitScaleY = 1 - vib * 0.35;
    }
  } else if (t < 16.0) {
    // =========================================================================
    // ACTO 2 (6 - 16s): Al tirar con fuerza, arrastra el mouse y el cable
    // =========================================================================
    if (t < 7.8) {
      // Se levanta decidido y vuelve al post-it
      const up = smoothstep(6.0, 6.7, t);
      b.worldX = lerp(-1.78, -0.78, smoothstep(6.6, 7.75, t));
      if (t < 6.6) {
        b.hipY = lerp(-65, -225, up);
        b.shY = lerp(-245, -415, up);
        b.headY = lerp(-365, -535, up);
      } else {
        applyWalk((t - 6.6) * 10.5, 0.08);
      }
      b.browAngL = 0.28;
      b.browAngR = -0.28;
      b.mouth = 'flat';
    } else {
      // Tira con las dos manos -> el post-it se estira y ARRASTRA el mouse + cable hacia la izquierda
      const pull = smoothstep(8.0, 15.2, t);
      const tug = Math.sin(t * 7.5) * 0.04;
      b.worldX = lerp(-0.78, -1.65, pull) + tug;
      b.bodyRot = -0.34 - tug * 1.2;
      b.spineBend = -28;
      b.lFoot = [-44, 0];
      b.rFoot = [66, 0];
      b.lKnee = [-26, -104];
      b.rKnee = [36, -102];
      b.rElbow = [78, -285];
      b.rHand = [172, -230];
      b.lElbow = [50, -295];
      b.lHand = [148, -240];
      b.leftArmFront = true;
      b.browAngL = pull > 0.55 ? -0.18 : 0.30;
      b.browAngR = pull > 0.55 ? 0.18 : -0.30;
      b.eyeScale = lerp(1.05, 1.48, smoothstep(11.5, 14.5, t));
      b.mouth = pull > 0.65 ? 'o' : 'flat';

      // Mouse arrastrado hacia BLACK y el post-it estirado entre BLACK y el mouse
      const drag = easeInOutCubic(unlerp(9.2, 15.5, t));
      props.mouseX = lerp(0.42, -0.38, drag);
      props.mouseRotY = drag * 0.45;
      props.postitX = lerp(0.02, -0.78, drag);
      props.postitY = lerp(0.06, 0.58, smoothstep(8.0, 9.5, t));
      props.postitRotX = -0.35;
      props.postitScaleX = 1.65 + drag * 0.55 + Math.sin(t * 14) * 0.06;
      props.postitScaleY = 0.72;
    }
  } else if (t < 28.0) {
    // =========================================================================
    // ACTO 3 (16 - 28s): La tensión levanta el teclado y el monitor con camera shake
    // =========================================================================
    if (t < 25.25) {
      const tension = smoothstep(16.0, 24.8, t);
      const strainShake = Math.sin(t * 36) * 0.03 * tension;
      b.worldX = lerp(-1.65, -2.15, tension) + strainShake;
      b.bodyRot = lerp(-0.34, -0.48, tension);
      b.spineBend = -34;
      b.sx = 0.92;
      b.sy = 1.06;
      b.lFoot = [-48, 0];
      b.rFoot = [78, 0];
      b.lKnee = [-28, -98];
      b.rKnee = [44, -98];
      b.rElbow = [85, -290];
      b.rHand = [184, -245];
      b.lElbow = [56, -300];
      b.lHand = [158, -255];
      b.leftArmFront = true;
      b.eyeScale = lerp(1.3, 1.68, tension);
      b.pupilScale = lerp(0.9, 0.58, tension);
      b.browLiftL = 20 * tension;
      b.browLiftR = 20 * tension;
      b.mouth = tension > 0.45 ? 'shock' : 'o';

      // Mouse, teclado y monitor SE LEVANTAN del escritorio por la tensión!
      props.mouseX = lerp(-0.38, -0.82, tension);
      props.mouseY = tension * 0.58;
      props.mouseRotY = 0.45 + tension * 0.5;

      const liftKb = smoothstep(17.5, 24.6, t);
      props.kbX = lerp(1.38, 0.65, liftKb);
      props.kbY = liftKb * 0.72 + Math.sin(t * 22) * 0.03 * liftKb;
      props.kbRotZ = liftKb * 0.42;

      const liftMon = smoothstep(19.0, 24.8, t);
      props.monX = lerp(1.65, 1.05, liftMon);
      props.monY = liftMon * 0.52 + Math.sin(t * 26) * 0.025 * liftMon;
      props.monRotZ = liftMon * 0.28;
      props.monRotX = liftMon * 0.12;

      props.postitX = lerp(-0.78, -1.24, tension);
      props.postitY = 0.62 + tension * 0.18;
      props.postitRotX = -0.25;
      props.postitScaleX = 2.2 + tension * 0.7;
      props.postitScaleY = 0.56;
    } else {
      // ¡CRASH! Todo cae al escritorio y BLACK rueda atrás
      const p = unlerp(25.25, 28.0, t);
      const drop = easeOutCubic(unlerp(25.25, 25.55, t));
      const reb = t >= 25.45 && t < 25.95 ? Math.sin(unlerp(25.45, 25.95, t) * Math.PI) * 0.18 : 0;
      props.kbX = lerp(0.65, 1.18, drop);
      props.kbY = lerp(0.72, 0, drop) + reb;
      props.kbRotZ = lerp(0.42, 0, drop);
      props.monX = lerp(1.05, 1.55, drop);
      props.monY = lerp(0.52, 0, drop) + reb * 0.6;
      props.monRotZ = lerp(0.28, 0, drop);
      props.mouseX = lerp(-0.82, 0.22, drop);
      props.mouseY = lerp(0.58, 0, drop) + reb * 1.2;
      // Vaso rebota un poco por el golpe
      props.cupY = reb * 0.7;
      props.cupRotZ = reb * 0.4;

      // Post-it queda vibrante pegado en x = -0.15
      props.postitX = -0.15;
      props.postitY = 0.02;
      props.postitRotX = -Math.PI / 2;

      b.worldX = lerp(-2.15, -2.55, easeOutCubic(unlerp(25.25, 26.1, t)));
      b.worldY = t < 25.9 ? Math.sin(unlerp(25.25, 25.9, t) * Math.PI) * 0.48 : 0;
      b.hipY = -60;
      b.shY = -242;
      b.headY = -362;
      b.bodyRot = lerp(-0.6, -0.05, smoothstep(25.7, 26.8, t));
      b.lKnee = [65, -34];
      b.lFoot = [146, -8];
      b.rKnee = [90, -46];
      b.rFoot = [172, -12];
      b.lElbow = [-60, -142];
      b.lHand = [-92, -16];
      b.rElbow = [56, -146];
      b.rHand = [86, -20];
      b.dizzy = p < 0.75;
      b.mouth = 'wavy';
    }
  } else if (t < 40.0) {
    // =========================================================================
    // ACTO 4 (28 - 40s): Intenta cortarlo con tijeras; resbala y el post-it pasa a su rodilla
    // =========================================================================
    props.kbX = 1.18;
    props.monX = 1.55;
    props.mouseX = 0.22;

    if (t < 31.0) {
      // Ve las tijeras, se levanta con sonrisa torcida y corre a agarrarlas
      const up = smoothstep(28.0, 28.8, t);
      b.worldX = lerp(-2.55, -2.15, smoothstep(28.8, 30.4, t));
      if (t < 28.8) {
        b.hipY = lerp(-60, -225, up);
        b.shY = lerp(-242, -415, up);
        b.headY = lerp(-362, -535, up);
      } else {
        applyWalk((t - 28.8) * 10, 0.05);
      }
      b.mouth = 'smirk';
      b.browLiftR = 12;
    } else if (t < 36.8) {
      // Lleva las tijeras hacia el post-it (31-34.5s) y hace DOS SNIPS (35.15s y 36.15s)
      const move = smoothstep(31.0, 34.4, t);
      b.worldX = lerp(-2.15, -0.78, move);
      if (t < 34.4) {
        applyWalk((t - 31.0) * 8.5, 0.04);
      }
      // Sostiene las tijeras al frente con ambas manos
      b.rElbow = [56, -305];
      b.rHand = [125, -255];
      b.lElbow = [34, -315];
      b.lHand = [108, -268];
      b.leftArmFront = true;
      b.browAngL = 0.24;
      b.browAngR = -0.24;
      b.mouth = 'smirk';
      b.lookY = 0.28;

      // Tijeras en las manos de BLACK + animación de SNIP en 35.15s y 36.15s
      const snip1 = Math.exp(-Math.pow((t - 35.15) / 0.09, 2));
      const snip2 = Math.exp(-Math.pow((t - 36.15) / 0.09, 2));
      props.scisX = b.worldX + 0.56;
      props.scisY = 0.62;
      props.scisZ = 0.16;
      props.scisRotZ = -0.25;
      props.scisRotY = 0;
      props.scisOpen = 0.42 * (1 - Math.max(snip1, snip2));

      // Post-it se estira en diagonal justo frente a las tijeras
      props.postitX = -0.15;
      props.postitY = 0.36;
      props.postitRotX = -0.45;
      props.postitScaleX = 1.25 + snip1 * 0.25 + snip2 * 0.35;
    } else if (t < 37.85) {
      // ¡RESBALA! Las tijeras salen volando y el post-it vuela directo a su rodilla
      const sl = unlerp(36.8, 37.65, t);
      b.worldX = lerp(-0.78, -1.25, sl);
      b.worldY = Math.sin(sl * Math.PI) * 0.62;
      b.bodyRot = lerp(0.05, -1.38, easeInOutCubic(sl));
      b.lKnee = [64, -145];
      b.lFoot = [148, -205];
      b.rKnee = [85, -110];
      b.rFoot = [170, -162];
      b.lElbow = [-80, -385];
      b.lHand = [-140, -445];
      b.rElbow = [75, -375];
      b.rHand = [132, -440];
      b.eyeScale = 1.65;
      b.pupilScale = 0.45;
      b.mouth = 'shock';
      b.smear = 0.85;
      b.smearDx = 14;
      b.smearDy = -24;

      // Tijeras caen hacia la izquierda
      props.scisX = lerp(-0.22, -2.1, easeOutCubic(sl));
      props.scisY = lerp(0.62, 0.05, sl) + Math.sin(sl * Math.PI) * 0.55;
      props.scisZ = -0.25;
      props.scisRotZ = sl * 2.4;

      // Post-it vuela en arco hacia la rodilla de BLACK (llega en 37.78s)
      const pf = unlerp(36.9, 37.78, t);
      props.postitX = lerp(-0.15, b.worldX + 0.25, pf);
      props.postitY = lerp(0.36, 0.28, pf) + Math.sin(pf * Math.PI) * 0.95;
      props.postitRotX = 0;
      props.postitRotZ = pf * 6.0;
    } else {
      // Sentado en el escritorio, mirando atónito el post-it pegado en su rodilla!
      props.scisX = -2.1;
      props.scisY = 0.05;
      props.scisZ = -0.25;
      props.postitVisible = false; // Ahora lo dibuja BLACK pegado a su rodilla
      b.postitOnKnee = true;
      b.worldX = -1.25;
      b.hipY = -58;
      b.shY = -242;
      b.headY = -362;
      b.lKnee = [66, -34];
      b.lFoot = [148, -8];
      b.rKnee = [92, -48];
      b.rFoot = [174, -12];
      b.lElbow = [-58, -145];
      b.lHand = [-88, -16];
      b.rElbow = [56, -148];
      b.rHand = [84, -18];
      b.lookY = 0.65;
      b.headTilt = 0.22;
      b.eyeScale = 1.48;
      b.browLiftL = 22;
      b.browLiftR = 22;
      b.mouth = 'o';
    }
  } else if (t < 50.0) {
    // =========================================================================
    // ACTO 5 (40 - 50s): Corre en círculos en pánico, se enreda con cinta y el vaso (smear frames)
    // =========================================================================
    props.kbX = 1.18;
    props.monX = 1.55;
    props.mouseX = 0.22;
    props.scisX = -2.1;
    props.scisY = 0.05;
    props.scisZ = -0.25;
    props.postitVisible = false;
    b.postitOnKnee = true;

    if (t < 49.35) {
      // Carrera frenética en círculos / óvalos por todo el escritorio
      const runT = t - 40.0;
      const ang = runT * 2.95;
      const rx = 2.05;
      const rz = 0.72;
      b.worldX = Math.cos(ang) * rx;
      b.worldZ = 0.25 + Math.sin(ang) * rz;
      const vx = -Math.sin(ang) * rx;
      b.facing = vx >= 0 ? 1 : -1;

      applyWalk(runT * 19.5, 0.24);
      // Brazos arriba agitándose en pánico
      const flail = Math.sin(runT * 28) * 32;
      b.lElbow = [-42, -370 + flail];
      b.lHand = [-75, -455 + flail];
      b.rElbow = [42, -370 - flail];
      b.rHand = [75, -455 - flail];
      b.leftArmFront = true;
      b.eyeScale = 1.72;
      b.pupilScale = 0.38;
      b.browLiftL = 28;
      b.browLiftR = 28;
      b.mouth = 'shock';
      b.smear = 0.92;
      b.smearDx = 34;
      b.smearDy = 0;

      // Cinta adhesiva atrapa a BLACK a partir de t = 43.0s
      if (t >= 43.0) {
        b.tapeTangle = smoothstep(43.0, 45.2, t);
        props.tapeActive = true;
      }

      // A partir de t = 45.8s choca con el vaso vacío, que rueda y rebota con él
      if (t >= 45.8) {
        const ct = t - 45.8;
        props.cupX = lerp(2.55, 0.85, easeOutCubic(clamp(ct / 1.8, 0, 1))) + Math.sin(ct * 8) * 0.12;
        props.cupY = Math.abs(Math.sin(ct * 6.5)) * 0.35 * Math.exp(-ct * 0.55);
        props.cupZ = 0.18;
        props.cupRotZ = Math.min(Math.PI / 2, ct * 2.8);
      }
    } else {
      // Frenada / caída final enredado en cinta junto al vaso
      b.worldX = -0.35;
      b.worldZ = 0.25;
      b.facing = 1;
      b.tapeTangle = 1.0;
      props.cupX = 0.85;
      props.cupY = 0.18;
      props.cupZ = 0.18;
      props.cupRotZ = Math.PI / 2;
      const sq = Math.exp(-Math.pow((t - 49.4) / 0.06, 2));
      b.sx = 1 + sq * 0.25;
      b.sy = 1 - sq * 0.22;
      b.hipY = -58;
      b.shY = -242;
      b.headY = -362;
      b.lKnee = [66, -34];
      b.lFoot = [148, -8];
      b.rKnee = [92, -48];
      b.rFoot = [174, -12];
      b.lElbow = [-56, -145];
      b.lHand = [-86, -18];
      b.rElbow = [56, -145];
      b.rHand = [86, -18];
      b.dizzy = true;
      b.mouth = 'wavy';
    }
  } else {
    // =========================================================================
    // ACTO 6 (50 - 58s): Pausa silenciosa -> el post-it se suelta y se pega en su FRENTE
    // =========================================================================
    props.kbX = 1.18;
    props.monX = 1.55;
    props.mouseX = 0.22;
    props.scisX = -2.1;
    props.scisY = 0.05;
    props.scisZ = -0.25;
    props.cupX = 0.85;
    props.cupY = 0.18;
    props.cupZ = 0.18;
    props.cupRotZ = Math.PI / 2;

    b.worldX = -0.35;
    b.worldZ = 0.25;
    b.facing = 1;
    b.tapeTangle = 1.0;
    b.hipY = -58;
    b.shY = -242;
    b.headY = -362;
    b.lKnee = [66, -34];
    b.lFoot = [148, -8];
    b.rKnee = [92, -48];
    b.rFoot = [174, -12];
    b.lElbow = [-56, -145];
    b.lHand = [-86, -18];
    b.rElbow = [56, -145];
    b.rHand = [86, -18];
    b.leftArmFront = true;

    // Doble parpadeo silencioso (51.25s y 51.55s)
    const bl1 = Math.exp(-Math.pow((t - 51.25) / 0.045, 2));
    const bl2 = Math.exp(-Math.pow((t - 51.55) / 0.045, 2));
    b.blink = Math.max(bl1, bl2);

    if (t < 53.6) {
      // Sentado en silencio, mirando de frente / un poco cansado
      props.postitVisible = false;
      b.postitOnKnee = true;
      b.faceTurn = 0.0;
      b.lookX = 0.0;
      b.lookY = 0.08;
      b.mouth = 'flat';
      b.browAngL = -0.10;
      b.browAngR = 0.10;
    } else if (t < 55.02) {
      // El post-it se despega solo de la rodilla, flota subiendo y se dispara hacia su frente!
      const pf = unlerp(53.6, 55.02, t);
      b.postitOnKnee = false;
      props.postitVisible = true;
      props.postitX = lerp(-0.08, -0.34, easeInOutCubic(pf));
      props.postitY = lerp(0.32, 1.38, easeInOutCubic(pf)) + Math.sin(pf * Math.PI) * 0.25;
      props.postitZ = 0.36;
      props.postitRotX = 0;
      props.postitRotZ = Math.sin(pf * Math.PI * 2) * 0.35;
      props.postitScaleX = 0.85;
      props.postitScaleY = 0.85;

      // BLACK sigue el post-it con la mirada hacia arriba
      b.faceTurn = 0.0;
      b.lookX = 0.0;
      b.lookY = lerp(0.45, -0.55, pf);
      b.eyeScale = lerp(1.05, 1.45, pf);
      b.browLiftL = lerp(4, 22, pf);
      b.browLiftR = lerp(4, 22, pf);
      b.mouth = 'o';
    } else {
      // ¡POP! Post-it pegado en la frente de BLACK -> inmóvil mirando directo a cámara (55.02 - 58.0s)
      props.postitVisible = false;
      b.postitOnKnee = false;
      b.postitOnForehead = true;
      const popSquash = Math.exp(-Math.pow((t - 55.06) / 0.055, 2));
      b.sx = 1 + popSquash * 0.12;
      b.sy = 1 - popSquash * 0.10;
      b.faceTurn = 0.0;
      b.lookX = 0.0;
      b.lookY = 0.0;
      b.eyeScale = 1.24;
      b.pupilScale = 0.82;
      b.browLiftL = 16;
      b.browLiftR = -2;
      b.browAngL = -0.14;
      b.browAngR = 0.10;
      b.mouth = 'flat';
    }
  }

  return { b, props };
}

function renderAt(tRaw) {
  const t = clamp(Number.isFinite(tRaw) ? tRaw : 0, 0, 58.0);
  const { b, props } = evaluateEpisode(t);

  // 1. Pintar BLACK
  drawBlack(b);
  charPlane.position.set(b.worldX, b.worldY + 1.12, b.worldZ);
  contactShadow.position.set(b.worldX, 0.008, b.worldZ);
  const shScale = clamp(1 - b.worldY * 0.28, 0.4, 1.15) * b.sx;
  contactShadow.scale.set(shScale, shScale, 1);
  contactShadow.material.opacity = clamp(1 - b.worldY * 0.45, 0.2, 1.0);

  // 2. Actualizar Props 3D
  mouseGroup.position.set(props.mouseX, props.mouseY, props.mouseZ);
  mouseGroup.rotation.y = props.mouseRotY;

  keyboardGroup.position.set(props.kbX, props.kbY, props.kbZ);
  keyboardGroup.rotation.z = props.kbRotZ;

  monitorGroup.position.set(props.monX, props.monY, props.monZ);
  monitorGroup.rotation.set(props.monRotX, 0, props.monRotZ);

  scissorsGroup.position.set(props.scisX, props.scisY, props.scisZ);
  scissorsGroup.rotation.set(0, props.scisRotY, props.scisRotZ);
  bladePivot1.rotation.y = props.scisOpen;
  bladePivot2.rotation.y = -props.scisOpen;

  cupGroup.position.set(props.cupX, props.cupY, props.cupZ);
  cupGroup.rotation.z = props.cupRotZ;

  // Cable dinámico conectando el mouse con la parte trasera del escritorio/monitor
  const pStart = new THREE.Vector3(props.mouseX, props.mouseY + 0.08, props.mouseZ - 0.16);
  const pEnd = new THREE.Vector3(props.monX - 0.25, props.monY + 0.08, props.monZ + 0.20);
  const midSag = props.mouseY > 0.1 ? 0.18 : 0.04;
  const pMid = new THREE.Vector3(
    (pStart.x + pEnd.x) * 0.5 + 0.22,
    Math.max(0.03, (pStart.y + pEnd.y) * 0.5 + midSag),
    (pStart.z + pEnd.z) * 0.5 - 0.25
  );
  const curve = new THREE.QuadraticBezierCurve3(pStart, pMid, pEnd);
  const pts = curve.getPoints(CABLE_PTS - 1);
  cableGeom.setFromPoints(pts);

  // Cinta adhesiva desenrollada en Acto 5
  if (props.tapeActive) {
    tapeRibbon.visible = true;
    const dx = b.worldX - tapeGroup.position.x;
    const dz = b.worldZ - tapeGroup.position.z;
    const dist = Math.hypot(dx, dz);
    tapeRibbon.position.set(
      (b.worldX + tapeGroup.position.x) * 0.5,
      0.42,
      (b.worldZ + tapeGroup.position.z) * 0.5
    );
    tapeRibbon.scale.set(Math.max(0.2, dist), 1, 1);
    tapeRibbon.rotation.set(0, -Math.atan2(dz, dx), 0);
  } else {
    tapeRibbon.visible = false;
  }

  // Post-it 3D
  postitMesh.visible = props.postitVisible;
  postitMesh.position.set(props.postitX, props.postitY, props.postitZ);
  postitMesh.scale.set(props.postitScaleX, props.postitScaleY, 1);
  postitMesh.rotation.set(props.postitRotX, 0, props.postitRotZ);

  // 3. Dirección de cámara dinámica (encuadre 9:16 amplio y limpio)
  let camX = 0;
  let camY = 1.65;
  let camZ = 6.4;
  let lookX = 0;
  let lookY = 0.95;

  if (t < 6.0) {
    camX = lerp(-0.85, -0.55, smoothstep(0, 4.0, t));
    camY = 1.62;
    camZ = lerp(6.0, 5.4, smoothstep(1.8, 3.8, t));
    lookX = camX + 0.12;
    lookY = 0.88;
  } else if (t < 16.0) {
    // Encuadra siempre a BLACK a la izquierda + post-it estirado + mouse y cable a la derecha
    camX = lerp(-0.55, (b.worldX + props.mouseX) * 0.5 - 0.15, smoothstep(6.0, 9.0, t));
    camY = 1.78;
    camZ = 7.8;
    lookX = camX + 0.05;
    lookY = 0.88;
  } else if (t < 28.0) {
    // Plano amplio que mantiene a BLACK visible a la izquierda mientras se levantan teclado y monitor a la derecha
    const midX = (b.worldX + props.monX) * 0.5 - 0.18;
    camX = midX;
    camY = 2.05;
    camZ = 9.6;
    lookX = midX;
    lookY = 1.05;
  } else if (t < 40.0) {
    const focusKnee = smoothstep(37.6, 38.6, t);
    camX = lerp(-1.15, -1.15, focusKnee);
    camY = lerp(1.68, 1.25, focusKnee);
    camZ = lerp(6.2, 4.2, focusKnee);
    lookX = lerp(-1.0, -1.15, focusKnee);
    lookY = lerp(0.95, 0.72, focusKnee);
  } else if (t < 50.0) {
    // Plano amplio dinámico siguiendo la carrera en círculos
    camX = b.worldX * 0.35;
    camY = 2.05;
    camZ = 7.2;
    lookX = b.worldX * 0.25;
    lookY = 0.95;
  } else {
    // Acto 6: Dolly In silencioso hacia la cara de BLACK y el remate del post-it en su frente
    const d = easeInOutCubic(unlerp(50.0, 55.2, t));
    camX = lerp(-0.25, -0.35, d);
    camY = lerp(1.55, 1.02, d);
    camZ = lerp(5.4, 2.75, d);
    lookX = -0.35;
    lookY = lerp(0.82, 0.92, d);
  }

  // Camera Shake en tensión del Acto 3, crash 25.32s, resbalón 37.3s y choque del vaso 45.8s
  let shake = 0;
  if (t >= 18.0 && t < 25.25) {
    shake = 0.08 * smoothstep(18.0, 24.8, t);
  } else if (t >= 25.28 && t <= 25.95) {
    shake = 0.26 * Math.exp(-(t - 25.28) * 5.2);
  } else if (t >= 37.25 && t <= 37.65) {
    shake = 0.12 * Math.exp(-(t - 37.25) * 9.0);
  } else if (t >= 49.30 && t <= 49.70) {
    shake = 0.14 * Math.exp(-(t - 49.30) * 8.0);
  }
  if (shake > 0.001) {
    camX += Math.sin(t * 140) * shake;
    camY += Math.cos(t * 168) * shake;
  }

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookX, lookY, 0);
  renderer.render(scene, camera);

  // 4. Overlay 2D sutil (líneas de velocidad en la carrera en círculos Acto 5)
  fxCtx.clearRect(0, 0, WIDTH, HEIGHT);
  if (t >= 40.2 && t <= 49.2) {
    const op = 0.26;
    fxCtx.save();
    fxCtx.strokeStyle = `rgba(20, 22, 30, ${op})`;
    for (let i = 0; i < 14; i++) {
      const y = hash1(i * 19.1) * HEIGHT;
      const len = 140 + hash1(i * 23.7) * 320;
      const dir = b.facing;
      const x = (((hash1(i * 31.3) * WIDTH - t * 2200 * dir) % (WIDTH + len)) + (WIDTH + len)) % (WIDTH + len) - len;
      fxCtx.lineWidth = 2 + hash1(i * 7.3) * 3.5;
      fxCtx.beginPath();
      fxCtx.moveTo(x, y);
      fxCtx.lineTo(x + len, y);
      fxCtx.stroke();
    }
    fxCtx.restore();
  }
}

window.addEventListener('hf-seek', (e) => {
  renderAt(e.detail?.time ?? 0);
});

renderAt(window.__hfThreeTime ?? 0);
