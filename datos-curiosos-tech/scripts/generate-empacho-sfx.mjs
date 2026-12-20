import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/empacho");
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

// 1. cuerito-crack.wav — chasquido seco y claro de tejido/fascia (~0.28s)
function genCueritoCrack() {
  const dur = 0.28;
  const buf = makeBuffer(dur);
  const rand = createRng(2501);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Transitorio inicial bien seco (snap) + resonancia corta de cavidad
    const snapEnv = Math.exp(-t * 140);
    const bodyEnv = Math.exp(-Math.max(0, t - 0.005) * 42) * (t >= 0.005 ? 1 : 0);
    const tailEnv = Math.exp(-Math.max(0, t - 0.014) * 22) * (t >= 0.014 ? 1 : 0);

    const snapNoise = rand() * 0.8 * snapEnv;
    const popTone =
      (Math.sin(2 * Math.PI * 1480 * t) * 0.45 +
        Math.sin(2 * Math.PI * 2420 * t) * 0.28) *
      snapEnv;
    const tissueThud =
      (Math.sin(2 * Math.PI * 310 * t) * 0.5 +
        Math.sin(2 * Math.PI * 520 * t) * 0.24) *
      bodyEnv;
    const airMicroBubble = rand() * 0.16 * tailEnv;

    buf[i] = (snapNoise + popTone + tissueThud + airMicroBubble) * 0.82;
  }
  writeWav("cuerito-crack.wav", buf);
}

// 2. stomach-heaviness.wav — sonido grave y burbujeante de panza llena / digestión lenta (~1.4s)
function genStomachHeaviness() {
  const dur = 1.4;
  const buf = makeBuffer(dur);
  const rand = createRng(2502);

  let lp = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.12);
    const release = t > dur - 0.3 ? Math.max(0, (dur - t) / 0.3) : 1;
    const env = attack * release;

    // Ruido filtrado grave + dos burbujas suaves ascendentes
    lp = lp * 0.96 + rand() * 0.04;
    const rumble =
      Math.sin(2 * Math.PI * (68 + Math.sin(t * 7) * 9) * t) * 0.38 +
      lp * 1.6;

    const b1Start = 0.22;
    const b1T = t - b1Start;
    const b1 =
      b1T >= 0 && b1T < 0.26
        ? Math.sin(2 * Math.PI * (180 + b1T * 420) * b1T) *
          Math.exp(-b1T * 14) *
          0.42
        : 0;

    const b2Start = 0.72;
    const b2T = t - b2Start;
    const b2 =
      b2T >= 0 && b2T < 0.3
        ? Math.sin(2 * Math.PI * (150 + b2T * 360) * b2T) *
          Math.exp(-b2T * 12) *
          0.38
        : 0;

    buf[i] = (rumble + b1 + b2) * env * 0.65;
  }
  writeWav("stomach-heaviness.wav", buf);
}

// 3. relief-pulse.wav — pulso cálido y suave de alivio en verde menta (~1.5s)
function genReliefPulse() {
  const dur = 1.5;
  const buf = makeBuffer(dur);

  const notes = [329.63, 440.0, 523.25, 659.25]; // E4 - A4 - C5 - E5
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.18) * Math.exp(-Math.max(0, t - 0.18) * 2.2);

    let sum = 0;
    for (let n = 0; n < notes.length; n++) {
      const f = notes[n];
      sum += Math.sin(2 * Math.PI * f * t) * (0.28 / (1 + n * 0.35));
    }

    const shimmer = Math.sin(2 * Math.PI * 1.8 * t) * 0.12 + 0.88;
    buf[i] = sum * env * shimmer * 0.72;
  }
  writeWav("relief-pulse.wav", buf);
}

genCueritoCrack();
genStomachHeaviness();
genReliefPulse();
