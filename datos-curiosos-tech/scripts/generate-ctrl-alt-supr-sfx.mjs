import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/ctrl-alt-supr");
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

// 1. mech-key.wav — click mecánico vintage estilo IBM Model F (~0.09s)
function genMechKey() {
  const dur = 0.09;
  const buf = makeBuffer(dur);
  const rand = createRng(1981);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Transitorio de resorte metálico (buckling spring) + bottom-out hueco
    const clickEnv = Math.exp(-t * 280);
    const springEnv = Math.exp(-t * 95);
    const thockEnv = Math.exp(-Math.max(0, t - 0.008) * 120) * (t >= 0.008 ? 1 : 0);

    const clickNoise = rand() * 0.65 * clickEnv;
    const metalPing =
      (Math.sin(2 * Math.PI * 3150 * t) * 0.35 +
        Math.sin(2 * Math.PI * 4850 * t) * 0.2) *
      springEnv;
    const plasticThock =
      (Math.sin(2 * Math.PI * 440 * t) * 0.55 +
        Math.sin(2 * Math.PI * 860 * t) * 0.28) *
      thockEnv;

    buf[i] = (clickNoise + metalPing + plasticThock) * 0.78;
  }
  writeWav("mech-key.wav", buf);
}

// 2. pc-beep.wav — clásico beep de PC IBM 1981 (880Hz onda cuadrada suavizada, ~0.24s)
function genPcBeep() {
  const dur = 0.24;
  const buf = makeBuffer(dur);
  const freq = 880;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.006);
    const release = t > dur - 0.025 ? Math.max(0, (dur - t) / 0.025) : 1;
    const env = attack * release;

    // Onda cuadrada limitada en banda (armónicos impares 1, 3, 5) para sonido speaker interno
    const sq =
      Math.sin(2 * Math.PI * freq * t) * 0.62 +
      Math.sin(2 * Math.PI * freq * 3 * t) * 0.22 +
      Math.sin(2 * Math.PI * freq * 5 * t) * 0.1;

    buf[i] = sq * env * 0.55;
  }
  writeWav("pc-beep.wav", buf);
}

// 3. fast-reboot.wav — pulso eléctrico de reinicio rápido + confirmación CRT (~0.62s)
function genFastReboot() {
  const dur = 0.62;
  const buf = makeBuffer(dur);
  const rand = createRng(8088);
  let phase = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;

    // Relay click inicial
    const relay =
      t < 0.03 ? (rand() * 0.45 + Math.sin(2 * Math.PI * 1900 * t) * 0.35) * Math.exp(-t * 180) : 0;

    // Barrido ascendente rápido de energía (280Hz -> 1240Hz)
    const freq = 280 * Math.pow(4.4, Math.min(1, norm * 1.35));
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const sweepEnv = Math.sin(Math.PI * Math.min(1, norm * 1.25)) ** 0.85;
    const sweep = (Math.sin(phase) * 0.5 + Math.sin(phase * 2) * 0.18) * sweepEnv * 0.45;

    // Doble bip corto de pantalla lista al final (0.34s y 0.44s)
    let ready = 0;
    if (t >= 0.34) {
      const tr1 = t - 0.34;
      ready += Math.sin(2 * Math.PI * 1046.5 * tr1) * Math.exp(-tr1 * 22) * 0.38;
    }
    if (t >= 0.44) {
      const tr2 = t - 0.44;
      ready += Math.sin(2 * Math.PI * 1567.98 * tr2) * Math.exp(-tr2 * 16) * 0.42;
    }

    buf[i] = relay + sweep + ready;
  }
  writeWav("fast-reboot.wav", buf);
}

// 4. relief-pulse.wav — pulso armónico cian/menta de éxito y alivio global (~1.1s)
function genReliefPulse() {
  const dur = 1.1;
  const buf = makeBuffer(dur);

  const chord = [
    { start: 0.0, freq: 523.25, amp: 0.32 }, // C5
    { start: 0.06, freq: 659.25, amp: 0.28 }, // E5
    { start: 0.12, freq: 783.99, amp: 0.26 }, // G5
    { start: 0.18, freq: 1046.5, amp: 0.22 }, // C6
  ];

  for (const note of chord) {
    const startIdx = Math.floor(note.start * SAMPLE_RATE);
    for (let i = startIdx; i < buf.length; i++) {
      const t = (i - startIdx) / SAMPLE_RATE;
      const env = Math.min(1, t / 0.04) * Math.exp(-t * 3.4);
      const wave =
        Math.sin(2 * Math.PI * note.freq * t) * 0.78 +
        Math.sin(2 * Math.PI * note.freq * 2 * t) * 0.16;
      buf[i] += wave * env * note.amp;
    }
  }
  writeWav("relief-pulse.wav", buf);
}

genMechKey();
genPcBeep();
genFastReboot();
genReliefPulse();
