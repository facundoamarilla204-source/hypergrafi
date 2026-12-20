import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/aviones-curva");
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

// 1. cabin-turbine.wav — ambiente suave de turbina de avión en cabina (~2.2s)
function genCabinTurbine() {
  const dur = 2.2;
  const buf = makeBuffer(dur);
  const rand = createRng(3001);

  let lp = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.3);
    const release = t > dur - 0.5 ? Math.max(0, (dur - t) / 0.5) : 1;
    const env = attack * release;

    lp = lp * 0.97 + rand() * 0.03;
    const hum =
      Math.sin(2 * Math.PI * 118 * t) * 0.24 +
      Math.sin(2 * Math.PI * 236 * t) * 0.1 +
      Math.sin(2 * Math.PI * 412 * t) * 0.05;

    buf[i] = (lp * 2.1 + hum) * env * 0.52;
  }
  writeWav("cabin-turbine.wav", buf);
}

// 2. route-swoosh.wav — swoosh rápido de trazado de ruta aérea (~0.7s)
function genRouteSwoosh() {
  const dur = 0.7;
  const buf = makeBuffer(dur);
  const rand = createRng(3002);

  let lp1 = 0;
  let lp2 = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm);

    const white = rand();
    const a = 0.06 + norm * 0.18;
    lp1 = lp1 * (1 - a) + white * a;
    lp2 = lp2 * 0.975 + white * 0.025;
    const shimmer = Math.sin(2 * Math.PI * (480 + norm * 640) * t) * 0.16;

    buf[i] = ((lp1 - lp2) * 3.0 + shimmer) * env * 0.68;
  }
  writeWav("route-swoosh.wav", buf);
}

// 3. globe-morph.wav — efecto futurista suave de transformación 3D (~0.95s)
function genGlobeMorph() {
  const dur = 0.95;
  const buf = makeBuffer(dur);

  let phase = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) * 0.85;
    const freq = 220 + Math.sin(norm * Math.PI) * 440;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;

    const sig =
      Math.sin(phase) * 0.55 +
      Math.sin(phase * 1.5) * 0.25 +
      Math.sin(phase * 2.0) * 0.12;

    buf[i] = sig * env * 0.6;
  }
  writeWav("globe-morph.wav", buf);
}

genCabinTurbine();
genRouteSwoosh();
genGlobeMorph();
