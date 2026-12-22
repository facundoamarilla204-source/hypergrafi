import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/mate-lavado");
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

// 1. kettle-boil.wav — pava silbando suave + burbujas de agua hirviendo (~1.6s)
function genKettleBoil() {
  const dur = 1.6;
  const buf = makeBuffer(dur);
  const rand = createRng(3201);

  let lp = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.2);
    const release = t > dur - 0.35 ? Math.max(0, (dur - t) / 0.35) : 1;
    const env = attack * release;

    // Silbido suave de pava (1850Hz con vibrato leve)
    const whistle =
      Math.sin(2 * Math.PI * (1820 + Math.sin(t * 11) * 18) * t) * 0.14;

    // Burbujeo de hervor
    lp = lp * 0.93 + rand() * 0.07;
    const bubbleMod = 0.65 + Math.sin(t * 28) * 0.25 + Math.sin(t * 43) * 0.1;

    buf[i] = (whistle + lp * 2.1 * bubbleMod) * env * 0.62;
  }
  writeWav("kettle-boil.wav", buf);
}

// 2. burn-sizzle.wav — chisporroteo de hoja quemándose con agua a 100°C (~0.9s)
function genBurnSizzle() {
  const dur = 0.9;
  const buf = makeBuffer(dur);
  const rand = createRng(3202);

  let hp = 0;
  let prev = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.03) * Math.exp(-t * 2.6);
    const x = rand();
    hp = 0.86 * (hp + x - prev);
    prev = x;

    const crackle = Math.abs(rand()) > 0.97 ? rand() * 0.8 : 0;
    buf[i] = (hp * 0.55 + crackle * 0.35) * env * 0.72;
  }
  writeWav("burn-sizzle.wav", buf);
}

// 3. gentle-pour.wav — sonido cálido y suave de agua cebándose a temperatura justa (~1.5s)
function genGentlePour() {
  const dur = 1.5;
  const buf = makeBuffer(dur);
  const rand = createRng(3203);

  let lp1 = 0;
  let lp2 = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.18);
    const release = t > dur - 0.3 ? Math.max(0, (dur - t) / 0.3) : 1;
    const env = attack * release;

    const white = rand();
    lp1 = lp1 * 0.88 + white * 0.12;
    lp2 = lp2 * 0.98 + white * 0.02;
    const stream = (lp1 - lp2) * 2.8;

    // Pequeños gorgoteos suaves del mate llenándose
    const gurgle =
      Math.sin(2 * Math.PI * (320 + t * 240 + Math.sin(t * 24) * 35) * t) *
      0.16;

    buf[i] = (stream + gurgle) * env * 0.58;
  }
  writeWav("gentle-pour.wav", buf);
}

genKettleBoil();
genBurnSizzle();
genGentlePour();
