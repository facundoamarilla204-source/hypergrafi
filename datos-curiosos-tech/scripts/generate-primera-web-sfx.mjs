import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/primera-web");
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

// 1. crt-poweron.wav — encendido clásico de monitor CRT (degauss grave + tono de tubo) (~1.1s)
function genCrtPowerOn() {
  const dur = 1.1;
  const buf = makeBuffer(dur);
  const rand = createRng(1991);
  let lp = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Interruptor mecánico inicial (0 - 0.03s)
    const switchClick =
      t < 0.03
        ? (Math.sin(2 * Math.PI * 1450 * t) * 0.45 + rand() * 0.35) *
          Math.exp(-t * 160)
        : 0;

    // Degauss / zumbido cálido que decae suavemente
    const humEnv = Math.min(1, t / 0.05) * Math.exp(-t * 2.8);
    const hum =
      (Math.sin(2 * Math.PI * 100 * t) * 0.48 +
        Math.sin(2 * Math.PI * 200 * t) * 0.22) *
      humEnv;

    // Estática suave del tubo encendiéndose
    const n = rand();
    lp += 0.14 * (n - lp);
    const staticEnv =
      t >= 0.04 ? Math.min(1, (t - 0.04) / 0.06) * Math.exp(-(t - 0.04) * 5.2) : 0;

    // Brillo electrónico sutil al aparecer la pantalla (~0.22s)
    let bloom = 0;
    const dt = t - 0.22;
    if (dt >= 0) {
      bloom =
        (Math.sin(2 * Math.PI * 880 * dt) * 0.18 +
          Math.sin(2 * Math.PI * 1320 * dt) * 0.12) *
        Math.exp(-dt * 7.5);
    }

    buf[i] = (switchClick + hum * 0.52 + lp * staticEnv * 0.34 + bloom) * 0.78;
  }
  writeWav("crt-poweron.wav", buf);
}

// 2. mouse-click.wav — clic táctil de mouse vintage (press + release microswitch) (~0.24s)
function genMouseClick() {
  const dur = 0.24;
  const buf = makeBuffer(dur);
  const rand = createRng(1992);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;

    // Microswitch down (0.00 - 0.035s)
    let down = 0;
    if (t < 0.035) {
      down =
        (Math.sin(2 * Math.PI * 2400 * t) * 0.55 +
          Math.sin(2 * Math.PI * 4100 * t) * 0.25 +
          rand() * 0.45) *
        Math.exp(-t * 220);
    }

    // Microswitch up (0.075 - 0.12s)
    let up = 0;
    const dtUp = t - 0.075;
    if (dtUp >= 0 && dtUp < 0.045) {
      up =
        (Math.sin(2 * Math.PI * 3100 * dtUp) * 0.42 + rand() * 0.32) *
        Math.exp(-dtUp * 250);
    }

    // Pequeño destello limpio de salto de hipervínculo (0.09 - 0.24s)
    let linkPop = 0;
    const dtLink = t - 0.09;
    if (dtLink >= 0) {
      linkPop =
        (Math.sin(2 * Math.PI * 1174.66 * dtLink) * 0.22 +
          Math.sin(2 * Math.PI * 1760 * dtLink) * 0.12) *
        Math.exp(-dtLink * 18);
    }

    buf[i] = (down * 0.85 + up * 0.65 + linkPop) * 0.82;
  }
  writeWav("mouse-click.wav", buf);
}

// 3. server-hum.wav — zumbido cálido y constante de computadora NeXT Cube (~3.0s)
function genServerHum() {
  const dur = 3.0;
  const buf = makeBuffer(dur);
  const rand = createRng(1993);
  let fanLp = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.28);
    const release = t > dur - 0.35 ? Math.max(0, (dur - t) / 0.35) : 1;
    const env = attack * release;

    // Ventilador + fuente de alimentación 50 Hz (CERN, Europa!) + armónicos suaves
    const psu =
      Math.sin(2 * Math.PI * 50 * t) * 0.3 +
      Math.sin(2 * Math.PI * 100 * t) * 0.34 +
      Math.sin(2 * Math.PI * 150 * t) * 0.15 +
      Math.sin(2 * Math.PI * 200 * t) * 0.08;

    const n = rand();
    fanLp += 0.032 * (n - fanLp);
    const subtlePulse = 0.94 + 0.06 * Math.sin(2 * Math.PI * 3.5 * t);

    buf[i] = (psu * 0.48 + fanLp * 0.62) * subtlePulse * env * 0.45;
  }
  writeWav("server-hum.wav", buf);
}

// 4. net-connect.wav — destello ascendente de conexión/red global (arpegio cian/menta) (~1.35s)
function genNetConnect() {
  const dur = 1.35;
  const buf = makeBuffer(dur);
  const rand = createRng(1994);
  let lp = 0;

  const notes = [
    { start: 0.02, freq: 523.25 }, // C5
    { start: 0.14, freq: 659.25 }, // E5
    { start: 0.26, freq: 783.99 }, // G5
    { start: 0.38, freq: 1046.5 }, // C6
    { start: 0.54, freq: 1318.51 }, // E6
  ];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const norm = t / dur;

    // Barrido de señal suave
    const sweepEnv = Math.sin(Math.PI * Math.min(1, norm * 1.15)) ** 1.3;
    const n = rand();
    lp += 0.09 * (n - lp);
    const air = lp * sweepEnv * 0.24;

    // Nodos conectándose con destello cristalino
    let shimmer = 0;
    for (const note of notes) {
      const dt = t - note.start;
      if (dt >= 0) {
        const nEnv = Math.min(1, dt / 0.012) * Math.exp(-dt * 4.8);
        shimmer +=
          (Math.sin(2 * Math.PI * note.freq * dt) * 0.24 +
            Math.sin(2 * Math.PI * note.freq * 2 * dt) * 0.07) *
          nEnv;
      }
    }

    buf[i] = (air + shimmer) * 0.72;
  }
  writeWav("net-connect.wav", buf);
}

genCrtPowerOn();
genMouseClick();
genServerHum();
genNetConnect();
