import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/doblar-papel");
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

// 1. paper-fold-crisp.wav — crujido seco y limpio de papel al doblar (~0.45s)
function genPaperFoldCrisp() {
  const dur = 0.45;
  const buf = makeBuffer(dur);
  const rand = createRng(5301);
  let hp = 0;
  let prev = 0;
  let bp = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env1 = Math.min(1, t / 0.015) * Math.exp(-t * 9.5);
    const t2 = Math.max(0, t - 0.14);
    const env2 = t >= 0.14 ? Math.min(1, t2 / 0.012) * Math.exp(-t2 * 13) * 0.72 : 0;

    const white = rand();
    hp = 0.88 * (hp + white - prev);
    prev = white;
    bp = bp * 0.58 + hp * 0.42;

    buf[i] = bp * (env1 + env2) * 0.85;
  }
  writeWav("paper-fold-crisp.wav", buf);
}

// 2. pop-ascend.wav — pop ascendente nítido para el contador x2 (~0.26s)
function genPopAscend(filename, baseFreq) {
  const dur = 0.26;
  const buf = makeBuffer(dur);
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.005);
    const decay = Math.exp(-t * 16);
    const freq = baseFreq + t * 650;
    const wave =
      Math.sin(2 * Math.PI * freq * t) * 0.75 +
      Math.sin(2 * Math.PI * freq * 2 * t) * 0.22;
    buf[i] = wave * attack * decay * 0.8;
  }
  writeWav(filename, buf);
}

// 3. strain-grunt.wav — esfuerzo / tensión cartoon suave (~0.75s)
function genStrainGrunt() {
  const dur = 0.75;
  const buf = makeBuffer(dur);
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 1.2;
    const vib = Math.sin(2 * Math.PI * 19 * t) * 14;
    const f = 145 + norm * 55 + vib;
    const tone =
      Math.sin(2 * Math.PI * f * t) * 0.5 +
      Math.sin(2 * Math.PI * f * 2 * t) * 0.25 +
      Math.sin(2 * Math.PI * f * 3 * t) * 0.12;
    buf[i] = tone * env * 0.62;
  }
  writeWav("strain-grunt.wav", buf);
}

// 4. lock-click.wav — clic seco y rígido al trabarse la hoja (~0.28s)
function genLockClick() {
  const dur = 0.28;
  const buf = makeBuffer(dur);
  const rand = createRng(5304);
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.002) * Math.exp(-t * 28);
    const click =
      Math.sin(2 * Math.PI * 240 * t) * 0.55 +
      Math.sin(2 * Math.PI * 680 * t) * 0.3 +
      rand() * 0.35 * Math.exp(-t * 55);
    buf[i] = click * env * 0.88;
  }
  writeWav("lock-click.wav", buf);
}

// 5. whoosh-clean.wav — transición limpia (~0.34s)
function genWhooshClean() {
  const dur = 0.34;
  const buf = makeBuffer(dur);
  const rand = createRng(5305);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 1.6;
    const white = rand();
    const alpha = 0.08 + 0.34 * Math.sin(Math.PI * norm);
    lp = lp * (1 - alpha) + white * alpha;
    hp = 0.8 * (hp + lp - prev);
    prev = lp;
    buf[i] = (hp * 0.82 + Math.sin(2 * Math.PI * (240 + norm * 420) * t) * 0.1) * env * 0.84;
  }
  writeWav("whoosh-clean.wav", buf);
}

genPaperFoldCrisp();
genPopAscend("pop-low.wav", 360);
genPopAscend("pop-mid.wav", 520);
genPopAscend("pop-high.wav", 740);
genPopAscend("pop-max.wav", 980);
genStrainGrunt();
genLockClick();
genWhooshClean();
