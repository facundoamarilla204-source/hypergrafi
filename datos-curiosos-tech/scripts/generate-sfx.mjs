import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/tech");
const SAMPLE_RATE = 48000;

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

function writeWav(filename, samples) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);

  // RIFF header
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write("WAVE", 8);

  // fmt chunk
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16); // PCM
  buffer.writeUInt16LE(1, 20); // Linear PCM
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);

  // data chunk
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

// Determinístico para ruido filtrado reproducible
function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 0xffffffff) * 2 - 1;
  };
}

// 1. transition-whoosh.wav — aire filtrado suave y preciso (~0.32s)
function genTransitionWhoosh() {
  const dur = 0.32;
  const buf = makeBuffer(dur);
  const rand = createRng(101);
  let lp1 = 0;
  let lp2 = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 1.6;

    // Frecuencia de corte que sube y baja suavemente
    const cutoff = 320 + 1850 * Math.sin(Math.PI * norm);
    const alpha = Math.min(0.9, (2 * Math.PI * cutoff) / SAMPLE_RATE);

    const n = rand();
    lp1 += alpha * (n - lp1);
    lp2 += alpha * (lp1 - lp2);
    const band = lp1 - lp2 * 0.55;

    // Leve cuerpo sub-tonal limpio
    const tone = Math.sin(2 * Math.PI * (120 + 90 * norm) * t) * 0.14;
    buf[i] = (band * 0.85 + tone) * env * 0.72;
  }
  writeWav("transition-whoosh.wav", buf);
}

// 2. ui-tick.wav — click táctil seco y muy corto estilo Taptic (~0.045s)
function genUiTick() {
  const dur = 0.045;
  const buf = makeBuffer(dur);
  const rand = createRng(202);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const envFast = Math.exp(-t * 165);
    const envClick = Math.exp(-t * 420);
    const body = Math.sin(2 * Math.PI * 1450 * t) * 0.55;
    const harmonic = Math.sin(2 * Math.PI * 2900 * t) * 0.28;
    const transient = rand() * 0.35 * envClick;
    buf[i] = (body + harmonic) * envFast * 0.75 + transient * 0.45;
  }
  writeWav("ui-tick.wav", buf);
}

// 3. error-lock.wav — doble pulso grave sutil y seco (~0.36s)
function genErrorLock() {
  const dur = 0.36;
  const buf = makeBuffer(dur);

  const pulses = [
    { start: 0.0, freq: 155 },
    { start: 0.14, freq: 118 },
  ];

  for (const p of pulses) {
    const startIdx = Math.floor(p.start * SAMPLE_RATE);
    for (let i = startIdx; i < buf.length; i++) {
      const t = (i - startIdx) / SAMPLE_RATE;
      if (t > 0.18) break;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 26);
      const fund = Math.sin(2 * Math.PI * p.freq * t);
      const sub = Math.sin(2 * Math.PI * (p.freq * 0.5) * t) * 0.35;
      const click = Math.sin(2 * Math.PI * 620 * t) * Math.exp(-t * 120) * 0.2;
      buf[i] += (fund * 0.65 + sub + click) * env * 0.68;
    }
  }
  writeWav("error-lock.wav", buf);
}

// 4. ir-hum.wav — pulso electrónico infrarrojo limpio y suave (~1.15s)
function genIrHum() {
  const dur = 1.15;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const attack = Math.min(1, t / 0.14);
    const release = norm > 0.72 ? Math.max(0, (1 - norm) / 0.28) : 1;
    const env = attack * release * release;

    // Ligero swell armónico limpio
    const f0 = 210 + 24 * Math.sin(Math.PI * norm);
    const mod = 0.88 + 0.12 * Math.sin(2 * Math.PI * 6 * t);
    const s1 = Math.sin(2 * Math.PI * f0 * t) * 0.52;
    const s2 = Math.sin(2 * Math.PI * f0 * 2 * t) * 0.24;
    const s3 = Math.sin(2 * Math.PI * f0 * 3 * t) * 0.09;
    buf[i] = (s1 + s2 + s3) * mod * env * 0.52;
  }
  writeWav("ir-hum.wav", buf);
}

// 5. scan-sweep.wav — barrido digital óptico sutil para malla 3D (~1.25s)
function genScanSweep() {
  const dur = 1.25;
  const buf = makeBuffer(dur);
  let phase = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 0.75;

    // Barrido logarítmico suave de 420Hz a 1320Hz
    const freq = 420 * Math.pow(3.1, norm);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;

    // Micro-pulsos rítmicos de escaneo (18 Hz)
    const pulse = 0.65 + 0.35 * Math.pow(0.5 + 0.5 * Math.sin(2 * Math.PI * 18 * t), 2);
    const s1 = Math.sin(phase) * 0.45;
    const s2 = Math.sin(phase * 1.5) * 0.18;
    buf[i] = (s1 + s2) * pulse * env * 0.48;
  }
  writeWav("scan-sweep.wav", buf);
}

// 6. data-sync.wav — secuencia limpia de 4 impulsos de alineación (~0.68s)
function genDataSync() {
  const dur = 0.68;
  const buf = makeBuffer(dur);
  const steps = [
    { start: 0.0, freq: 660 },
    { start: 0.11, freq: 784 },
    { start: 0.22, freq: 988 },
    { start: 0.35, freq: 1318.5 },
  ];

  for (const st of steps) {
    const startIdx = Math.floor(st.start * SAMPLE_RATE);
    for (let i = startIdx; i < buf.length; i++) {
      const t = (i - startIdx) / SAMPLE_RATE;
      if (t > 0.26) break;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 22);
      const tone =
        Math.sin(2 * Math.PI * st.freq * t) * 0.6 +
        Math.sin(2 * Math.PI * st.freq * 2 * t) * 0.18;
      buf[i] += tone * env * 0.5;
    }
  }
  writeWav("data-sync.wav", buf);
}

// 7. unlock-chime.wav — click mecánico nítido + acorde limpio de confirmación (~0.72s)
function genUnlockChime() {
  const dur = 0.72;
  const buf = makeBuffer(dur);
  const rand = createRng(707);

  // Parte A: click mecánico del arco abriéndose (0.0s - 0.05s)
  for (let i = 0; i < Math.floor(0.05 * SAMPLE_RATE); i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 140);
    const mech =
      Math.sin(2 * Math.PI * 1850 * t) * 0.5 +
      Math.sin(2 * Math.PI * 3400 * t) * 0.25 +
      rand() * 0.25 * Math.exp(-t * 360);
    buf[i] += mech * env * 0.65;
  }

  // Parte B: confirmación armónica limpia estilo Apple (C6 + E6 + G6 escalonado sutil)
  const notes = [
    { start: 0.06, freq: 1046.5, amp: 0.42 },
    { start: 0.125, freq: 1318.5, amp: 0.38 },
    { start: 0.125, freq: 1567.98, amp: 0.24 },
  ];

  for (const n of notes) {
    const startIdx = Math.floor(n.start * SAMPLE_RATE);
    for (let i = startIdx; i < buf.length; i++) {
      const t = (i - startIdx) / SAMPLE_RATE;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 6.8);
      const tone =
        Math.sin(2 * Math.PI * n.freq * t) * 0.78 +
        Math.sin(2 * Math.PI * n.freq * 2 * t) * 0.14;
      buf[i] += tone * env * n.amp;
    }
  }

  writeWav("unlock-chime.wav", buf);
}

genTransitionWhoosh();
genUiTick();
genErrorLock();
genIrHum();
genScanSweep();
genDataSync();
genUnlockChime();
