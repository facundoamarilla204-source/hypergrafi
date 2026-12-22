import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/celular-escucha");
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

// 1. ad-pop.wav — sonido de notificación / pop moderno al saltar anuncios (~0.24s)
function genAdPop() {
  const dur = 0.24;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env1 = Math.min(1, t / 0.005) * Math.exp(-t * 28);
    const t2 = t - 0.055;
    const env2 = t2 > 0 ? Math.min(1, t2 / 0.005) * Math.exp(-t2 * 20) : 0;

    const note1 = Math.sin(2 * Math.PI * (660 + t * 900) * t) * env1 * 0.55;
    const note2 =
      t2 > 0 ? Math.sin(2 * Math.PI * 1046.5 * t2) * env2 * 0.6 : 0;

    buf[i] = (note1 + note2) * 0.75;
  }
  writeWav("ad-pop.wav", buf);
}

// 2. radar-ping.wav — ping suave de radar GPS (~0.85s)
function genRadarPing() {
  const dur = 0.85;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.012) * Math.exp(-t * 4.5);
    const sig =
      Math.sin(2 * Math.PI * 1320 * t) * 0.62 +
      Math.sin(2 * Math.PI * 2640 * t) * 0.16;

    buf[i] = sig * env * 0.6;
  }
  writeWav("radar-ping.wav", buf);
}

// 3. data-connect.wav — clic digital ascendente de conexión/cruce de datos (~0.35s)
function genDataConnect() {
  const dur = 0.35;
  const buf = makeBuffer(dur);
  const freqs = [587.33, 880, 1174.66]; // D5 - A5 - D6

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (let k = 0; k < freqs.length; k++) {
      const dt = t - k * 0.065;
      if (dt >= 0) {
        const env = Math.min(1, dt / 0.006) * Math.exp(-dt * 22);
        sum += Math.sin(2 * Math.PI * freqs[k] * dt) * env * 0.45;
      }
    }
    buf[i] = sum * 0.78;
  }
  writeWav("data-connect.wav", buf);
}

// 4. data-sweep.wav — barrido rápido y sutil de datos/feed (~0.65s)
function genDataSweep() {
  const dur = 0.65;
  const buf = makeBuffer(dur);
  const rand = createRng(2904);

  let lp = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm);
    const alpha = 0.04 + norm * 0.2;
    lp = lp * (1 - alpha) + rand() * alpha;

    const shimmer = Math.sin(2 * Math.PI * (420 + norm * 1200) * t) * 0.16;
    buf[i] = (lp * 2.2 + shimmer) * env * 0.6;
  }
  writeWav("data-sweep.wav", buf);
}

genAdPop();
genRadarPing();
genDataConnect();
genDataSweep();
