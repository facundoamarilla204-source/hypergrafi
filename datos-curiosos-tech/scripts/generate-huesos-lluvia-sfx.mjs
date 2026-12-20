import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/huesos-lluvia");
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

// 1. distant-thunder.wav — trueno lejano grave y viento sutil de tormenta (~2.2s)
function genDistantThunder() {
  const dur = 2.2;
  const buf = makeBuffer(dur);
  const rand = createRng(2701);

  let lp = 0;
  let lp2 = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.18);
    const decay = Math.exp(-Math.max(0, t - 0.18) * 1.45);
    const rumbleMod = 0.72 + Math.sin(t * 9.5) * 0.18 + Math.sin(t * 21) * 0.1;

    const white = rand();
    lp = lp * 0.985 + white * 0.015;
    lp2 = lp2 * 0.96 + lp * 0.04;

    const sub = Math.sin(2 * Math.PI * (46 + Math.sin(t * 3) * 8) * t) * 0.28;
    buf[i] = (lp2 * 4.2 + sub) * attack * decay * rumbleMod * 0.78;
  }
  writeWav("distant-thunder.wav", buf);
}

// 2. pressure-drop.wav — barrido suave descendente de presión bajando (~1.2s)
function genPressureDrop() {
  const dur = 1.2;
  const buf = makeBuffer(dur);
  const rand = createRng(2702);

  let lp = 0;
  let phase = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.12);
    const release = t > dur - 0.25 ? Math.max(0, (dur - t) / 0.25) : 1;
    const env = attack * release;

    // Frecuencia cayendo suavemente de 340Hz a 105Hz
    const freq = 340 * Math.pow(105 / 340, t / dur);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;

    lp = lp * 0.95 + rand() * 0.05;
    const tone = Math.sin(phase) * 0.42 + Math.sin(phase * 0.5) * 0.25;
    buf[i] = (tone + lp * 0.55) * env * 0.62;
  }
  writeWav("pressure-drop.wav", buf);
}

// 3. nerve-pulse.wav — pulso eléctrico nervioso sutil y definido (~0.65s)
function genNervePulse() {
  const dur = 0.65;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.015) * Math.exp(-t * 6.5);
    const sweepFreq = 620 + Math.sin(t * 28) * 140 + t * 720;
    const sig =
      Math.sin(2 * Math.PI * sweepFreq * t) * 0.55 +
      Math.sin(2 * Math.PI * sweepFreq * 2 * t) * 0.22;

    buf[i] = sig * env * 0.68;
  }
  writeWav("nerve-pulse.wav", buf);
}

genDistantThunder();
genPressureDrop();
genNervePulse();
