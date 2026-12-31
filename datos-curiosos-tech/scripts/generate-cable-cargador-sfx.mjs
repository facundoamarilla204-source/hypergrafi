import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/cable-cargador");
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

// 1. usbc-plug-click.wav — clic táctil limpio de conector USB-C encajando (~0.24s)
function genUsbcPlugClick() {
  const dur = 0.24;
  const buf = makeBuffer(dur);
  const rand = createRng(5401);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const c1 =
      t < 0.04
        ? (Math.sin(2 * Math.PI * 1900 * t) * 0.45 + rand() * 0.35) *
          Math.min(1, t / 0.002) *
          Math.exp(-t * 95)
        : 0;
    const t2 = Math.max(0, t - 0.065);
    const c2 =
      t >= 0.065
        ? (Math.sin(2 * Math.PI * 2600 * t2) * 0.55 +
            Math.sin(2 * Math.PI * 420 * t2) * 0.35 +
            rand() * 0.25) *
          Math.min(1, t2 / 0.002) *
          Math.exp(-t2 * 75)
        : 0;
    buf[i] = (c1 + c2) * 0.85;
  }
  writeWav("usbc-plug-click.wav", buf);
}

// 2. electric-hum-subtle.wav — zumbido eléctrico mínimo y limpio de corriente (~4.0s)
function genElectricHumSubtle() {
  const dur = 4.0;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const fadeIn = Math.min(1, t / 0.35);
    const fadeOut = Math.min(1, (dur - t) / 0.35);
    const env = fadeIn * fadeOut;

    const hum =
      Math.sin(2 * Math.PI * 120 * t) * 0.38 +
      Math.sin(2 * Math.PI * 240 * t) * 0.2 +
      Math.sin(2 * Math.PI * 360 * t) * 0.08 +
      Math.sin(2 * Math.PI * 720 * t) * 0.03;

    buf[i] = hum * env * 0.48;
  }
  writeWav("electric-hum-subtle.wav", buf);
}

// 3. power-drop-alert.wav — aviso técnico corto descendente de caída de potencia (~0.48s)
function genPowerDropAlert() {
  const dur = 0.48;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const n1 =
      t < 0.19
        ? Math.sin(2 * Math.PI * 780 * t) * Math.min(1, t / 0.006) * Math.exp(-t * 11)
        : 0;
    const t2 = Math.max(0, t - 0.16);
    const n2 =
      t >= 0.16
        ? Math.sin(2 * Math.PI * (520 - t2 * 180) * t2) *
          Math.min(1, t2 / 0.006) *
          Math.exp(-t2 * 9)
        : 0;
    buf[i] = (n1 * 0.65 + n2 * 0.78) * 0.8;
  }
  writeWav("power-drop-alert.wav", buf);
}

// 4. chip-handshake.wav — pulso digital limpio de negociación USB-PD / E-Marker (~0.38s)
function genChipHandshake() {
  const dur = 0.38;
  const buf = makeBuffer(dur);
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const p1 =
      t < 0.12
        ? Math.sin(2 * Math.PI * 1120 * t) * Math.min(1, t / 0.004) * Math.exp(-t * 18)
        : 0;
    const t2 = Math.max(0, t - 0.11);
    const p2 =
      t >= 0.11
        ? Math.sin(2 * Math.PI * 1680 * t2) * Math.min(1, t2 / 0.004) * Math.exp(-t2 * 14)
        : 0;
    buf[i] = (p1 * 0.6 + p2 * 0.75) * 0.78;
  }
  writeWav("chip-handshake.wav", buf);
}

// 5. whoosh-clean.wav — transición editorial limpia (~0.34s)
function genWhooshClean() {
  const dur = 0.34;
  const buf = makeBuffer(dur);
  const rand = createRng(5405);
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
    buf[i] = (hp * 0.8 + Math.sin(2 * Math.PI * (220 + norm * 380) * t) * 0.1) * env * 0.8;
  }
  writeWav("whoosh-clean.wav", buf);
}

genUsbcPlugClick();
genElectricHumSubtle();
genPowerDropAlert();
genChipHandshake();
genWhooshClean();
