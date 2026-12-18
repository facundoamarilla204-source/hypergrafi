import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/microondas");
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

// 1. microwave-hum.wav — zumbido suave y cálido de transformador/magnetrón (~3.2s)
function genMicrowaveHum() {
  const dur = 3.2;
  const buf = makeBuffer(dur);
  const rand = createRng(1801);
  let fanLp = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.18);
    const release = t > dur - 0.28 ? Math.max(0, (dur - t) / 0.28) : 1;
    const env = attack * release;

    // Zumbido de red 100/120Hz suave + armónico cálido + aire de ventilador filtrado
    const hum =
      Math.sin(2 * Math.PI * 100 * t) * 0.42 +
      Math.sin(2 * Math.PI * 200 * t) * 0.22 +
      Math.sin(2 * Math.PI * 300 * t) * 0.08;

    const n = rand();
    fanLp += 0.03 * (n - fanLp);
    const wobble = 0.94 + 0.06 * Math.sin(2 * Math.PI * 1.8 * t);
    buf[i] = (hum * 0.65 + fanLp * 0.55) * wobble * env * 0.48;
  }
  writeWav("microwave-hum.wav", buf);
}

// 2. microwave-sizzle.wav — chisporroteo térmico creciente de moléculas / vapor (~3.0s)
function genMicrowaveSizzle() {
  const dur = 3.0;
  const buf = makeBuffer(dur);
  const rand = createRng(1802);
  let hpPrev = 0;
  let lp = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const rise = Math.min(1, norm / 0.6);
    const release = t > dur - 0.35 ? Math.max(0, (dur - t) / 0.35) : 1;
    const env = (0.25 + 0.75 * rise) * release;

    const n = rand();
    const hp = n - hpPrev * 0.85;
    hpPrev = n;
    lp += 0.22 * (hp - lp);

    // Pequeños pops térmicos esporádicos
    const pop = Math.abs(n) > 0.994 ? n * 0.9 : 0;
    const shimmer = Math.sin(2 * Math.PI * (340 + 220 * norm) * t) * 0.06;
    buf[i] = (lp * 0.58 + pop * 0.45 + shimmer) * env * 0.52;
  }
  writeWav("microwave-sizzle.wav", buf);
}

// 3. microwave-ding.wav — timbre clásico metálico "¡DING!" de microondas (~1.55s)
function genMicrowaveDing() {
  const dur = 1.55;
  const buf = makeBuffer(dur);
  const rand = createRng(1803);

  const partials = [
    { freq: 2349.3, amp: 0.58, decay: 2.6 }, // D7 fundamental brillante
    { freq: 4698.6, amp: 0.24, decay: 4.2 }, // 2do armónico
    { freq: 5873.3, amp: 0.16, decay: 6.5 }, // timbre metálico
    { freq: 7048.0, amp: 0.09, decay: 8.5 },
  ];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.0025);
    let sample = 0;
    for (const p of partials) {
      sample += Math.sin(2 * Math.PI * p.freq * t) * p.amp * Math.exp(-t * p.decay);
    }
    // Golpe metálico inicial del percutor
    const strike = rand() * Math.exp(-t * 280) * 0.35;
    buf[i] = (sample + strike) * attack * 0.82;
  }
  writeWav("microwave-ding.wav", buf);
}

genMicrowaveHum();
genMicrowaveSizzle();
genMicrowaveDing();
