import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/primera-webcam");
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

// 1. stairs-steps.wav — pasos cansados bajando 3 pisos de escalera de madera (~2.2s)
function genStairsSteps() {
  const dur = 2.2;
  const buf = makeBuffer(dur);
  const rand = createRng(199101);
  const stepTimes = [0.06, 0.36, 0.68, 1.02, 1.38, 1.76];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    let sample = 0;

    for (let sIdx = 0; sIdx < stepTimes.length; sIdx++) {
      const dt = t - stepTimes[sIdx];
      if (dt >= 0 && dt < 0.14) {
        const thumpEnv = Math.min(1, dt / 0.006) * Math.exp(-dt * 34);
        const pitch = 118 - sIdx * 4;
        const wood =
          Math.sin(2 * Math.PI * pitch * dt) * 0.55 +
          Math.sin(2 * Math.PI * (pitch * 2.15) * dt) * 0.22;
        const scuff = rand() * Math.exp(-dt * 55) * 0.32;
        sample += (wood + scuff) * thumpEnv * 0.68;
      }
    }

    buf[i] = sample;
  }
  writeWav("stairs-steps.wav", buf);
}

// 2. empty-buzz.wav — tono descendente suave de decepción al ver la jarra vacía (~0.52s)
function genEmptyBuzz() {
  const dur = 0.52;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    let out = 0;

    // Dos notas descendentes suaves ("uh-oh")
    if (t < 0.22) {
      const env = Math.min(1, t / 0.015) * Math.exp(-t * 8.5);
      out +=
        (Math.sin(2 * Math.PI * 330 * t) * 0.5 +
          Math.sin(2 * Math.PI * 660 * t) * 0.15) *
        env;
    }
    const dt2 = t - 0.19;
    if (dt2 >= 0) {
      const env = Math.min(1, dt2 / 0.015) * Math.exp(-dt2 * 7.2);
      const freq = 246.94 - dt2 * 45;
      out +=
        (Math.sin(2 * Math.PI * freq * dt2) * 0.55 +
          Math.sin(2 * Math.PI * freq * 2 * dt2) * 0.14) *
        env;
    }

    buf[i] = out * 0.72;
  }
  writeWav("empty-buzz.wav", buf);
}

// 3. camera-shutter.wav — clic mecánico de obturador de cámara antigua (~0.28s)
function genCameraShutter() {
  const dur = 0.28;
  const buf = makeBuffer(dur);
  const rand = createRng(199102);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;

    // Primera cortinilla metálica (0.00 - 0.045s)
    let first = 0;
    if (t < 0.045) {
      first =
        (Math.sin(2 * Math.PI * 2650 * t) * 0.48 +
          Math.sin(2 * Math.PI * 4200 * t) * 0.26 +
          rand() * 0.52) *
        Math.exp(-t * 165);
    }

    // Segunda cortinilla + leve retorno mecánico (0.068 - 0.15s)
    let second = 0;
    const dt = t - 0.068;
    if (dt >= 0 && dt < 0.085) {
      second =
        (Math.sin(2 * Math.PI * 1950 * dt) * 0.4 +
          Math.sin(2 * Math.PI * 3500 * dt) * 0.2 +
          rand() * 0.42) *
        Math.exp(-dt * 125);
    }

    buf[i] = (first * 0.85 + second * 0.72) * 0.85;
  }
  writeWav("camera-shutter.wav", buf);
}

// 4. global-connect.wav — destello luminoso de conexión global 1993 (~1.4s)
function genGlobalConnect() {
  const dur = 1.4;
  const buf = makeBuffer(dur);
  const rand = createRng(199301);
  let lp = 0;

  const notes = [
    { start: 0.02, freq: 587.33 }, // D5
    { start: 0.13, freq: 739.99 }, // F#5
    { start: 0.24, freq: 880.0 }, // A5
    { start: 0.36, freq: 1174.66 }, // D6
    { start: 0.52, freq: 1479.98 }, // F#6
  ];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;

    const sweepEnv = Math.sin(Math.PI * Math.min(1, norm * 1.12)) ** 1.3;
    const n = rand();
    lp += 0.085 * (n - lp);
    const air = lp * sweepEnv * 0.22;

    let shimmer = 0;
    for (const note of notes) {
      const dt = t - note.start;
      if (dt >= 0) {
        const nEnv = Math.min(1, dt / 0.012) * Math.exp(-dt * 4.5);
        shimmer +=
          (Math.sin(2 * Math.PI * note.freq * dt) * 0.24 +
            Math.sin(2 * Math.PI * note.freq * 2 * dt) * 0.07) *
          nEnv;
      }
    }

    buf[i] = (air + shimmer) * 0.72;
  }
  writeWav("global-connect.wav", buf);
}

genStairsSteps();
genEmptyBuzz();
genCameraShutter();
genGlobalConnect();
