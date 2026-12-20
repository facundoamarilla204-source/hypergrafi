import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/pie-6");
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

// 1. clock-tick.wav — "tick-tock" rítmico de reloj para sentido horario (~0.9s)
function genClockTick() {
  const dur = 0.9;
  const buf = makeBuffer(dur);
  const rand = createRng(2801);
  const hits = [0.02, 0.32, 0.62];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (let h = 0; h < hits.length; h++) {
      const dt = t - hits[h];
      if (dt >= 0 && dt < 0.08) {
        const freq = h % 2 === 0 ? 1950 : 1580;
        const env = Math.exp(-dt * 110);
        sum += (Math.sin(2 * Math.PI * freq * dt) * 0.7 + rand() * 0.3) * env;
      }
    }
    buf[i] = sum * 0.62;
  }
  writeWav("clock-tick.wav", buf);
}

// 2. draw-swoosh.wav — trazo ágil en el aire dibujando el número 6 (~0.75s)
function genDrawSwoosh() {
  const dur = 0.75;
  const buf = makeBuffer(dur);
  const rand = createRng(2802);

  let lp1 = 0;
  let lp2 = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) * Math.pow(1 - norm * 0.25, 0.5);
    const white = rand();
    const alpha = 0.08 + norm * 0.16;
    lp1 = lp1 * (1 - alpha) + white * alpha;
    lp2 = lp2 * 0.97 + white * 0.03;

    const chime = Math.sin(2 * Math.PI * (520 + norm * 620) * t) * 0.18;
    buf[i] = ((lp1 - lp2) * 3.2 + chime) * env * 0.72;
  }
  writeWav("draw-swoosh.wav", buf);
}

// 3. brain-glitch.wav — efecto divertido de glitch / cortocircuito (~0.45s)
function genBrainGlitch() {
  const dur = 0.45;
  const buf = makeBuffer(dur);
  const rand = createRng(2803);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.01) * Math.exp(-t * 5.2);

    // Saltos rápidos de frecuencia tipo error retro/cortocircuito
    const step = Math.floor(t * 28);
    const freqs = [920, 410, 1340, 290, 1180, 340, 760];
    const f = freqs[step % freqs.length];
    const sq = Math.sign(Math.sin(2 * Math.PI * f * t)) * 0.42;
    const zap = rand() * 0.35 * (step % 2 === 0 ? 1 : 0.25);

    buf[i] = (sq + zap) * env * 0.68;
  }
  writeWav("brain-glitch.wav", buf);
}

genClockTick();
genDrawSwoosh();
genBrainGlitch();
