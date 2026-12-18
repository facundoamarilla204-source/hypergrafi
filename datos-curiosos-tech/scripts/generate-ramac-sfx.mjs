import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/disco-duro");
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

// 1. motor-spin.wav — motor industrial de 1200 RPM acelerando suavemente (~3.2s)
function genMotorSpin() {
  const dur = 3.2;
  const buf = makeBuffer(dur);
  const rand = createRng(1956);
  let phase = 0;
  let airLp = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const attack = Math.min(1, t / 0.25);
    const release = t > dur - 0.3 ? Math.max(0, (dur - t) / 0.3) : 1;
    const env = attack * release;

    // 1200 RPM = 20 Hz rotación base; armónicos audibles en 80-160 Hz
    const freq = 72 + 52 * Math.min(1, norm * 2.2);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;

    const motor =
      Math.sin(phase) * 0.45 +
      Math.sin(phase * 2) * 0.24 +
      Math.sin(phase * 3) * 0.1;

    const n = rand();
    airLp += 0.04 * (n - airLp);
    const mod = 0.92 + 0.08 * Math.sin(2 * Math.PI * 20 * t);
    buf[i] = (motor * 0.62 + airLp * 0.45) * mod * env * 0.5;
  }
  writeWav("motor-spin.wav", buf);
}

// 2. arm-seek.wav — clic mecánico + desplazamiento corto del brazo lector (~0.42s)
function genArmSeek() {
  const dur = 0.42;
  const buf = makeBuffer(dur);
  const rand = createRng(1957);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Impulso mecánico inicial (0.0 - 0.04s)
    let click = 0;
    if (t < 0.04) {
      click =
        (Math.sin(2 * Math.PI * 1650 * t) * 0.5 +
          rand() * 0.35 * Math.exp(-t * 280)) *
        Math.exp(-t * 140);
    }
    // Breve servo/deslizamiento del brazo (0.04 - 0.28s)
    let slide = 0;
    if (t >= 0.04 && t < 0.28) {
      const dt = (t - 0.04) / 0.24;
      const env = Math.sin(Math.PI * dt);
      const f = 320 + 260 * dt;
      slide = Math.sin(2 * Math.PI * f * t) * 0.24 * env;
    }
    // Clic de lectura final (0.28 - 0.34s)
    let readTick = 0;
    if (t >= 0.28) {
      const dt = t - 0.28;
      readTick = Math.sin(2 * Math.PI * 2100 * dt) * Math.exp(-dt * 120) * 0.45;
    }
    buf[i] = (click + slide + readTick) * 0.72;
  }
  writeWav("arm-seek.wav", buf);
}

// 3. crane-hoist.wav — tensión de cable de grúa y golpe pesado de 1 tonelada (~1.8s)
function genCraneHoist() {
  const dur = 1.8;
  const buf = makeBuffer(dur);
  const rand = createRng(1958);
  let lp = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;

    // Zumbido de polea/grúa (0.0 - 1.25s)
    let hoist = 0;
    if (t < 1.25) {
      const env = Math.min(1, t / 0.12) * Math.min(1, (1.25 - t) / 0.15);
      const ratchet = 0.55 + 0.45 * Math.sin(2 * Math.PI * 12 * t);
      const n = rand();
      lp += 0.08 * (n - lp);
      hoist = (Math.sin(2 * Math.PI * 145 * t) * 0.35 + lp * 0.45) * ratchet * env * 0.5;
    }

    // Impacto grave de peso (~1.22s)
    let thud = 0;
    const dt = t - 1.22;
    if (dt >= 0 && dt < 0.45) {
      const env = Math.min(1, dt / 0.008) * Math.exp(-dt * 10);
      const freq = 95 * Math.exp(-dt * 4.5) + 38;
      thud = Math.sin(2 * Math.PI * freq * dt) * env * 0.78;
    }

    buf[i] = (hoist + thud) * (1 - norm * 0.1);
  }
  writeWav("crane-hoist.wav", buf);
}

// 4. scale-whoosh.wav — comparación rápida limpia con ping final (~0.55s)
function genScaleWhoosh() {
  const dur = 0.55;
  const buf = makeBuffer(dur);
  const rand = createRng(1959);
  let lp = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 1.4;
    const cutoff = 420 + 2200 * Math.sin(Math.PI * norm);
    const alpha = Math.min(0.85, (2 * Math.PI * cutoff) / SAMPLE_RATE);
    const n = rand();
    lp += alpha * (n - lp);

    let ping = 0;
    const dt = t - 0.34;
    if (dt >= 0) {
      ping = Math.sin(2 * Math.PI * 1318.5 * dt) * Math.exp(-dt * 14) * 0.35;
    }
    buf[i] = lp * env * 0.55 + ping;
  }
  writeWav("scale-whoosh.wav", buf);
}

genMotorSpin();
genArmSeek();
genCraneHoist();
genScaleWhoosh();
