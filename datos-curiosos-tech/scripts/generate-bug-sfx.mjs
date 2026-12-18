import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/primer-bug");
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

// 1. relay-clatter.wav — clics rápidos de relés electromecánicos de 1947 (~2.6s)
function genRelayClatter() {
  const dur = 2.6;
  const buf = makeBuffer(dur);
  const rand = createRng(1947);

  // Secuencia rítmica semi-aleatoria de clics metálicos
  let tCursor = 0.04;
  while (tCursor < dur - 0.08) {
    const startIdx = Math.floor(tCursor * SAMPLE_RATE);
    const pitch = 1250 + (rand() * 0.5 + 0.5) * 950;
    const amp = 0.35 + (rand() * 0.5 + 0.5) * 0.35;
    for (let i = startIdx; i < buf.length; i++) {
      const t = (i - startIdx) / SAMPLE_RATE;
      if (t > 0.032) break;
      const env = Math.exp(-t * 190);
      const click =
        Math.sin(2 * Math.PI * pitch * t) * 0.55 +
        Math.sin(2 * Math.PI * pitch * 2.1 * t) * 0.25 +
        rand() * 0.45 * Math.exp(-t * 360);
      buf[i] += click * env * amp;
    }
    tCursor += 0.055 + (rand() * 0.5 + 0.5) * 0.095;
  }
  writeWav("relay-clatter.wav", buf);
}

// 2. spark-error.wav — chispa eléctrica + alerta seca de fallo en Escena 3 (~0.75s)
function genSparkError() {
  const dur = 0.75;
  const buf = makeBuffer(dur);
  const rand = createRng(1948);
  let hpPrev = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Chispa eléctrica inicial (0.0 - 0.24s)
    let spark = 0;
    if (t < 0.24) {
      const n = rand();
      const hp = n - hpPrev * 0.9;
      hpPrev = n;
      const crackleEnv = Math.exp(-t * 14) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 58 * t));
      spark = hp * crackleEnv * 0.65;
    }
    // Doble tono grave de error (0.12s y 0.30s)
    let buzz = 0;
    for (const start of [0.12, 0.32]) {
      const dt = t - start;
      if (dt >= 0 && dt < 0.16) {
        const env = Math.min(1, dt / 0.005) * Math.exp(-dt * 20);
        buzz +=
          (Math.sin(2 * Math.PI * 195 * dt) * 0.55 +
            Math.sin(2 * Math.PI * 390 * dt) * 0.25) *
          env *
          0.55;
      }
    }
    buf[i] = spark + buzz;
  }
  writeWav("spark-error.wav", buf);
}

// 3. discovery-chime.wav — acorde limpio de descubrimiento al hallar la polilla en Relé #70 (~0.9s)
function genDiscoveryChime() {
  const dur = 0.9;
  const buf = makeBuffer(dur);
  const notes = [
    { start: 0.0, freq: 587.33, amp: 0.38 }, // D5
    { start: 0.09, freq: 880.0, amp: 0.36 }, // A5
    { start: 0.18, freq: 1174.66, amp: 0.42 }, // D6
  ];

  for (const n of notes) {
    const startIdx = Math.floor(n.start * SAMPLE_RATE);
    for (let i = startIdx; i < buf.length; i++) {
      const t = (i - startIdx) / SAMPLE_RATE;
      const env = Math.min(1, t / 0.01) * Math.exp(-t * 4.8);
      const tone =
        Math.sin(2 * Math.PI * n.freq * t) * 0.78 +
        Math.sin(2 * Math.PI * n.freq * 2 * t) * 0.16;
      buf[i] += tone * env * n.amp;
    }
  }
  writeWav("discovery-chime.wav", buf);
}

// 4. tape-paper.wav — roce de hoja y tirita de cinta adhesiva pegándose en el cuaderno (~0.62s)
function genTapePaper() {
  const dur = 0.62;
  const buf = makeBuffer(dur);
  const rand = createRng(1949);
  let lp1 = 0;
  let lp2 = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 1.25;

    // Barrido de ruido tipo cinta adhesiva (alta frecuencia suave) + presión sobre papel
    const cutoff = 1800 + 2600 * Math.sin(Math.PI * norm);
    const alpha = Math.min(0.88, (2 * Math.PI * cutoff) / SAMPLE_RATE);
    const n = rand();
    lp1 += alpha * (n - lp1);
    lp2 += alpha * 0.45 * (lp1 - lp2);
    const band = lp1 - lp2 * 0.75;

    // Pequeño tap final al presionar la cinta (0.48s)
    let tap = 0;
    const dt = t - 0.46;
    if (dt >= 0 && dt < 0.06) {
      tap = Math.sin(2 * Math.PI * 260 * dt) * Math.exp(-dt * 70) * 0.4;
    }

    buf[i] = band * env * 0.58 + tap;
  }
  writeWav("tape-paper.wav", buf);
}

genRelayClatter();
genSparkError();
genDiscoveryChime();
genTapePaper();
