import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/cerebro-colectivo");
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

// 1. bus-engine-hum.wav — motor grave suave de colectivo en marcha (~10s)
function genBusEngineHum() {
  const dur = 10.0;
  const buf = makeBuffer(dur);
  const rand = createRng(5101);
  let lp1 = 0;
  let lp2 = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const fadeIn = Math.min(1, t / 0.5);
    const fadeOut = Math.min(1, (dur - t) / 0.5);
    const env = fadeIn * fadeOut;

    const rpmMod = 1 + 0.04 * Math.sin(2 * Math.PI * 0.28 * t);
    const f0 = 54 * rpmMod;
    const engine =
      Math.sin(2 * Math.PI * f0 * t) * 0.44 +
      Math.sin(2 * Math.PI * f0 * 1.5 * t) * 0.22 +
      Math.sin(2 * Math.PI * f0 * 2.0 * t) * 0.16 +
      Math.sin(2 * Math.PI * f0 * 3.0 * t) * 0.07;

    const white = rand();
    lp1 = lp1 * 0.985 + white * 0.015;
    lp2 = lp2 * 0.97 + lp1 * 0.03;
    const roadRumble = lp2 * 3.2;

    buf[i] = (engine * 0.48 + roadRumble * 0.45) * env * 0.65;
  }
  writeWav("bus-engine-hum.wav", buf);
}

// 2. bus-stop-bell.wav — timbre clásico de bajada de colectivo (ding metálico cálido ~0.95s)
function genBusStopBell() {
  const dur = 0.95;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.004);
    const decay = Math.exp(-t * 4.6);

    const strike =
      Math.sin(2 * Math.PI * 1380 * t) * 0.55 +
      Math.sin(2 * Math.PI * 2765 * t) * 0.26 * Math.exp(-t * 6.5) +
      Math.sin(2 * Math.PI * 4120 * t) * 0.14 * Math.exp(-t * 9.0) +
      Math.sin(2 * Math.PI * 690 * t) * 0.18 * Math.exp(-t * 5.0);

    // Segundo toque muy breve tipo relé eléctrico del timbre
    const click = t < 0.015 ? Math.sin(2 * Math.PI * 5200 * t) * (1 - t / 0.015) * 0.25 : 0;

    buf[i] = (strike * attack * decay + click) * 0.85;
  }
  writeWav("bus-stop-bell.wav", buf);
}

// 3. brain-radar-blip.wav — radar / blip sutil en el cerebro (~0.45s)
function genBrainRadarBlip() {
  const dur = 0.45;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.006);
    const decay = Math.exp(-t * 11.5);
    const freq = 960 + 280 * Math.exp(-t * 22);
    const ping =
      Math.sin(2 * Math.PI * freq * t) * 0.65 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * 0.2 * Math.exp(-t * 16);

    buf[i] = ping * attack * decay * 0.72;
  }
  writeWav("brain-radar-blip.wav", buf);
}

// 4. air-brake-hiss.wav — frenada neumática suave de colectivo (~0.95s)
function genAirBrakeHiss() {
  const dur = 0.95;
  const buf = makeBuffer(dur);
  const rand = createRng(5104);

  let hpPrev = 0;
  let prevIn = 0;
  let bp = 0;
  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.04) * Math.exp(-t * 3.4);

    const white = rand();
    const hp = 0.86 * (hpPrev + white - prevIn);
    hpPrev = hp;
    prevIn = white;
    bp = bp * 0.72 + hp * 0.28;

    // Silbido metálico suave de freno
    const squeal = Math.sin(2 * Math.PI * (2400 - t * 380) * t) * 0.045 * Math.exp(-t * 4.5);

    buf[i] = (bp * 0.75 + squeal) * env * 0.72;
  }
  writeWav("air-brake-hiss.wav", buf);
}

// 5. speed-bump-thud.wav — sacudida suave de lomo de burro (~0.42s)
function genSpeedBumpThud() {
  const dur = 0.42;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Dos golpes suaves: eje delantero y eje trasero
    const thud1 =
      Math.sin(2 * Math.PI * (88 - t * 35) * t) *
      Math.min(1, t / 0.008) *
      Math.exp(-t * 14);
    const t2 = Math.max(0, t - 0.16);
    const thud2 =
      t >= 0.16
        ? Math.sin(2 * Math.PI * (76 - t2 * 30) * t2) *
          Math.min(1, t2 / 0.008) *
          Math.exp(-t2 * 14) *
          0.78
        : 0;

    buf[i] = (thud1 + thud2) * 0.85;
  }
  writeWav("speed-bump-thud.wav", buf);
}

// 6. alert-ding.wav — alerta rápida de atención ("¡ES ACÁ!") (~0.55s)
function genAlertDing() {
  const dur = 0.55;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const n1 =
      t < 0.18
        ? Math.sin(2 * Math.PI * 880 * t) * Math.min(1, t / 0.005) * Math.exp(-t * 10)
        : 0;
    const t2 = Math.max(0, t - 0.11);
    const n2 =
      t >= 0.11
        ? (Math.sin(2 * Math.PI * 1318.5 * t2) * 0.72 +
            Math.sin(2 * Math.PI * 2637 * t2) * 0.18) *
          Math.min(1, t2 / 0.005) *
          Math.exp(-t2 * 8)
        : 0;

    buf[i] = (n1 * 0.65 + n2 * 0.82) * 0.85;
  }
  writeWav("alert-ding.wav", buf);
}

// 7. whoosh-clean.wav — whoosh limpio para transiciones (~0.36s)
function genWhooshClean() {
  const dur = 0.36;
  const buf = makeBuffer(dur);
  const rand = createRng(5107);
  let lp = 0;
  let hpPrev = 0;
  let prevIn = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;
    const env = Math.sin(Math.PI * norm) ** 1.6;
    const white = rand();

    const alpha = 0.08 + 0.34 * Math.sin(Math.PI * norm);
    lp = lp * (1 - alpha) + white * alpha;
    const hp = 0.8 * (hpPrev + lp - prevIn);
    hpPrev = hp;
    prevIn = lp;

    const airTone = Math.sin(2 * Math.PI * (240 + norm * 420) * t) * 0.12;
    buf[i] = (hp * 0.8 + airTone) * env * 0.85;
  }
  writeWav("whoosh-clean.wav", buf);
}

genBusEngineHum();
genBusStopBell();
genBrainRadarBlip();
genAirBrakeHiss();
genSpeedBumpThud();
genAlertDing();
genWhooshClean();
