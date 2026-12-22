import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/aire");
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

// 1. ac-beep.wav — "bip" limpio de control remoto de aire acondicionado (~0.16s)
function genAcBeep() {
  const dur = 0.16;
  const buf = makeBuffer(dur);
  const freq = 2350;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.005);
    const release = t > dur - 0.03 ? Math.max(0, (dur - t) / 0.03) : 1;
    const env = attack * release * Math.exp(-t * 4.5);

    const tone =
      Math.sin(2 * Math.PI * freq * t) * 0.72 +
      Math.sin(2 * Math.PI * freq * 2 * t) * 0.14;

    buf[i] = tone * env * 0.65;
  }
  writeWav("ac-beep.wav", buf);
}

// 2. airflow-breeze.wav — brisa/flujo de aire suave y envolvente de split (~1.8s)
function genAirflowBreeze() {
  const dur = 1.8;
  const buf = makeBuffer(dur);
  const rand = createRng(2602);

  let lp1 = 0;
  let lp2 = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.25);
    const release = t > dur - 0.45 ? Math.max(0, (dur - t) / 0.45) : 1;
    const swell = 0.78 + Math.sin(t * 3.2) * 0.22;
    const env = attack * release * swell;

    const white = rand();
    lp1 = lp1 * 0.92 + white * 0.08;
    lp2 = lp2 * 0.985 + white * 0.015;
    // Ruido pasa-banda suave (brisa)
    const breeze = (lp1 - lp2) * 3.4;

    buf[i] = breeze * env * 0.55;
  }
  writeWav("airflow-breeze.wav", buf);
}

// 3. dry-droplet.wav — gotita de agua / clic cristalino para modo DRY (~0.32s)
function genDryDroplet() {
  const dur = 0.32;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Barrido ascendente característico de gota de agua
    const f = 540 + t * 2100;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 16);
    const drop = Math.sin(2 * Math.PI * f * t) * 0.75;

    // Segundo pequeño armónico cristalino
    const t2 = t - 0.09;
    const sparkle =
      t2 > 0
        ? Math.sin(2 * Math.PI * (1280 + t2 * 900) * t2) *
          Math.exp(-t2 * 22) *
          0.35
        : 0;

    buf[i] = (drop + sparkle) * 0.72;
  }
  writeWav("dry-droplet.wav", buf);
}

genAcBeep();
genAirflowBreeze();
genDryDroplet();
