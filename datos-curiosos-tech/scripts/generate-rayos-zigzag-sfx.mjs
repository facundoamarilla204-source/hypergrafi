import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/rayos-zigzag");
const SAMPLE_RATE = 48000;

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

function writeWav(filename, samples) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write("WAVE", 8);

  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);

  buffer.write("data", 36);
  buffer.writeUInt32LE(numSamples * 2, 40);

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }

  const outPath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(outPath, buffer);
  console.log(`Generated ${outPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
}

function makeBuffer(durationSec) {
  return new Float32Array(Math.floor(SAMPLE_RATE * durationSec));
}

function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 0xffffffff) * 2 - 1;
  };
}

// 1. lluvia-viento.wav — lluvia suave y viento de tormenta de fondo (~12s)
function genLluviaViento() {
  const dur = 12.0;
  const buf = makeBuffer(dur);
  const rand = createRng(4901);

  let pink0 = 0;
  let pink1 = 0;
  let pink2 = 0;
  let windLp = 0;
  let windLp2 = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const fadeIn = Math.min(1, t / 0.6);
    const fadeOut = Math.min(1, (dur - t) / 0.6);
    const env = fadeIn * fadeOut;

    const white = rand();
    // Filtro rosa ligero para lluvia suave
    pink0 = 0.997 * pink0 + white * 0.029;
    pink1 = 0.985 * pink1 + white * 0.032;
    pink2 = 0.95 * pink2 + white * 0.048;
    const rain = (pink0 + pink1 + pink2 + white * 0.045) * 0.42;

    // Ráfaga lenta de viento grave
    windLp = windLp * 0.992 + white * 0.008;
    windLp2 = windLp2 * 0.98 + windLp * 0.02;
    const gust = 0.55 + 0.45 * Math.sin(2 * Math.PI * 0.16 * t + 0.8);
    const wind = windLp2 * 3.8 * gust;

    buf[i] = (rain + wind) * env * 0.55;
  }
  writeWav("lluvia-viento.wav", buf);
}

// 2. chispa-trazador.wav — chispazos eléctricos finos para los trazadores (~0.55s)
function genChispaTrazador() {
  const dur = 0.55;
  const buf = makeBuffer(dur);
  const rand = createRng(4902);

  let hpPrev = 0;
  let prevIn = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 6.8);
    // Micro-bursts tipo chispazo por pasos
    const burst =
      (t < 0.12 ? 1.0 : 0.35) +
      (t > 0.16 && t < 0.28 ? 0.85 : 0) +
      (t > 0.32 && t < 0.44 ? 0.65 : 0);

    const white = rand();
    // High-pass para crujido eléctrico agudo
    const hp = 0.82 * (hpPrev + white - prevIn);
    hpPrev = hp;
    prevIn = white;

    const buzz =
      Math.sin(2 * Math.PI * (1450 + Math.sin(t * 95) * 320) * t) * 0.22 +
      Math.sin(2 * Math.PI * (2900 + Math.cos(t * 140) * 410) * t) * 0.14;

    buf[i] = (hp * 0.72 + buzz) * env * burst * 0.72;
  }
  writeWav("chispa-trazador.wav", buf);
}

// 3. arco-conexion.wav — arco eléctrico ascendente que conecta nube-tierra (~0.7s)
function genArcoConexion() {
  const dur = 0.7;
  const buf = makeBuffer(dur);
  const rand = createRng(4903);

  let phase = 0;
  let hpPrev = 0;
  let prevIn = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.04) * Math.exp(-Math.max(0, t - 0.18) * 5.2);
    const freq = 260 + Math.pow(t / dur, 1.4) * 1480;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;

    const white = rand();
    const hp = 0.85 * (hpPrev + white - prevIn);
    hpPrev = hp;
    prevIn = white;

    const arc =
      Math.sin(phase) * 0.45 +
      Math.sin(phase * 2.01) * 0.24 +
      hp * 0.42;

    buf[i] = arc * env * 0.76;
  }
  writeWav("arco-conexion.wav", buf);
}

// 4. trueno-fogonazo.wav — trueno seco y grave sincronizado al fogonazo (~2.8s)
function genTruenoFogonazo() {
  const dur = 2.8;
  const buf = makeBuffer(dur);
  const rand = createRng(4904);

  let lp1 = 0;
  let lp2 = 0;
  let lp3 = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const white = rand();

    // Estallido seco inicial (crack)
    const crackEnv = Math.min(1, t / 0.004) * Math.exp(-t * 19.0);
    const crack = white * crackEnv * 0.95;

    // Retumbo grave con ondulaciones
    lp1 = lp1 * 0.986 + white * 0.014;
    lp2 = lp2 * 0.97 + lp1 * 0.03;
    lp3 = lp3 * 0.95 + lp2 * 0.05;

    const rumbleAttack = Math.min(1, t / 0.06);
    const rumbleDecay = Math.exp(-Math.max(0, t - 0.08) * 1.15);
    const modulation =
      0.72 +
      0.18 * Math.sin(t * 11.5) +
      0.14 * Math.sin(t * 23.0 + 1.2) +
      0.08 * Math.sin(t * 5.2);

    const sub =
      Math.sin(2 * Math.PI * (52 - t * 6) * t) * 0.34 * Math.exp(-t * 1.5);

    const rumble = (lp3 * 6.2 + sub) * rumbleAttack * rumbleDecay * modulation;
    buf[i] = Math.tanh((crack + rumble) * 1.15) * 0.88;
  }
  writeWav("trueno-fogonazo.wav", buf);
}

// 5. whoosh-limpio.wav — transición limpia entre escenas (~0.42s)
function genWhooshLimpio() {
  const dur = 0.42;
  const buf = makeBuffer(dur);
  const rand = createRng(4905);

  let lp = 0;
  let bp = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 1.35;
    const white = rand();

    const cutoff = 0.04 + 0.16 * Math.sin(Math.PI * norm);
    lp = lp + cutoff * (white - lp);
    bp = bp * 0.92 + (lp - bp) * 0.25;

    const airTone = Math.sin(2 * Math.PI * (190 + 280 * norm) * t) * 0.14;
    buf[i] = (bp * 1.65 + airTone) * env * 0.72;
  }
  writeWav("whoosh-limpio.wav", buf);
}

genLluviaViento();
genChispaTrazador();
genArcoConexion();
genTruenoFogonazo();
genWhooshLimpio();
