import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/tilde-azul");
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

// 1. msg-send-ticks.wav — pop suave de mensaje enviado + doble "tick" (~0.42s)
function genMsgSendTicks() {
  const dur = 0.42;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Pop de envío
    const s1 =
      t < 0.12
        ? Math.sin(2 * Math.PI * (520 + t * 2200) * t) * Math.exp(-t * 32) * 0.5
        : 0;
    // Tick 1
    const dt1 = t - 0.18;
    const tick1 =
      dt1 >= 0 && dt1 < 0.08
        ? Math.sin(2 * Math.PI * 1680 * dt1) * Math.exp(-dt1 * 55) * 0.45
        : 0;
    // Tick 2 (ligeramente más agudo)
    const dt2 = t - 0.25;
    const tick2 =
      dt2 >= 0 && dt2 < 0.12
        ? Math.sin(2 * Math.PI * 2120 * dt2) * Math.exp(-dt2 * 45) * 0.5
        : 0;

    buf[i] = (s1 + tick1 + tick2) * 0.78;
  }
  writeWav("msg-send-ticks.wav", buf);
}

// 2. clock-tictac.wav — tic-tac sutil de reloj (~1.0s)
function genClockTicTac() {
  const dur = 1.0;
  const buf = makeBuffer(dur);
  const rand = createRng(3102);
  const hits = [0.02, 0.27, 0.52, 0.77];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (let h = 0; h < hits.length; h++) {
      const dt = t - hits[h];
      if (dt >= 0 && dt < 0.06) {
        const freq = h % 2 === 0 ? 1850 : 1480;
        sum +=
          (Math.sin(2 * Math.PI * freq * dt) * 0.65 + rand() * 0.35) *
          Math.exp(-dt * 120);
      }
    }
    buf[i] = sum * 0.55;
  }
  writeWav("clock-tictac.wav", buf);
}

// 3. restaurant-bell.wav — campanita cálida de comanda / restaurante (~0.85s)
function genRestaurantBell() {
  const dur = 0.85;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 4.8);
    const bell =
      Math.sin(2 * Math.PI * 2240 * t) * 0.55 +
      Math.sin(2 * Math.PI * 4480 * t) * 0.22 +
      Math.sin(2 * Math.PI * 6120 * t) * 0.12;

    buf[i] = bell * env * 0.65;
  }
  writeWav("restaurant-bell.wav", buf);
}

// 4. tab-alert.wav — notificación / pulso de pestaña abierta drenando energía (~0.32s)
function genTabAlert() {
  const dur = 0.32;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 14);
    const sig =
      Math.sin(2 * Math.PI * 880 * t) * 0.5 +
      Math.sin(2 * Math.PI * 1318.5 * t) * 0.35;

    buf[i] = sig * env * 0.65;
  }
  writeWav("tab-alert.wav", buf);
}

genMsgSendTicks();
genClockTicTac();
genRestaurantBell();
genTabAlert();
