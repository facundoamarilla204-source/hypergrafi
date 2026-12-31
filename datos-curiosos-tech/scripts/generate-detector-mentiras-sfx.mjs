import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../public/sfx/detector-mentiras");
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

// 1. needle-scratch.wav — rasgueo rápido de aguja del polígrafo sobre papel (~1.2s)
function genNeedleScratch() {
  const dur = 1.2;
  const buf = makeBuffer(dur);
  const rand = createRng(5201);
  let hp = 0;
  let prev = 0;
  let bp = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.04) * Math.min(1, (dur - t) / 0.08);
    // Ráfagas rápidas tipo zigzag de aguja mecánica
    const zigzag = 0.45 + 0.55 * Math.abs(Math.sin(2 * Math.PI * 14 * t));
    const white = rand();
    hp = 0.85 * (hp + white - prev);
    prev = white;
    bp = bp * 0.65 + hp * 0.35;

    const mech = Math.sin(2 * Math.PI * (780 + Math.sin(t * 90) * 240) * t) * 0.14;
    buf[i] = (bp * 0.78 + mech) * zigzag * env * 0.75;
  }
  writeWav("needle-scratch.wav", buf);
}

// 2. lie-beep.wav — pitido breve de máquina detectora ("¡MENTIRA!") (~0.45s)
function genLieBeep() {
  const dur = 0.45;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.005);
    const decay = t > 0.32 ? Math.max(0, 1 - (t - 0.32) / 0.13) : 1;
    const tone =
      Math.sin(2 * Math.PI * 1040 * t) * 0.65 +
      Math.sin(2 * Math.PI * 2080 * t) * 0.2 +
      Math.sin(2 * Math.PI * 520 * t) * 0.15;
    buf[i] = tone * attack * decay * 0.72;
  }
  writeWav("lie-beep.wav", buf);
}

// 3. heartbeat-nerves.wav — latido sutil acelerado de nervios (~3.2s)
function genHeartbeatNerves() {
  const dur = 3.2;
  const buf = makeBuffer(dur);
  const beats = [0.1, 0.72, 1.32, 1.88, 2.42, 2.9];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (const b of beats) {
      const dt1 = t - b;
      if (dt1 >= 0 && dt1 < 0.18) {
        sum +=
          Math.sin(2 * Math.PI * (64 - dt1 * 90) * dt1) *
          Math.min(1, dt1 / 0.012) *
          Math.exp(-dt1 * 22);
      }
      const dt2 = t - (b + 0.16);
      if (dt2 >= 0 && dt2 < 0.15) {
        sum +=
          Math.sin(2 * Math.PI * (54 - dt2 * 70) * dt2) *
          Math.min(1, dt2 / 0.01) *
          Math.exp(-dt2 * 26) *
          0.72;
      }
    }
    buf[i] = sum * 0.85;
  }
  writeWav("heartbeat-nerves.wav", buf);
}

// 4. sweat-comic-alert.wav — gota + alerta cómica en FALSO POSITIVO (~0.6s)
function genSweatComicAlert() {
  const dur = 0.6;
  const buf = makeBuffer(dur);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Gota plop ascendente (0..0.16s)
    const drop =
      t < 0.16
        ? Math.sin(2 * Math.PI * (420 + t * 2400) * t) *
          Math.min(1, t / 0.008) *
          Math.exp(-t * 16) *
          0.75
        : 0;
    // Alerta cómica doble tono (0.18..0.58s)
    const t2 = Math.max(0, t - 0.18);
    const alert =
      t >= 0.18
        ? (Math.sin(2 * Math.PI * (760 - t2 * 220) * t2) * 0.55 +
            Math.sin(2 * Math.PI * (1140 - t2 * 300) * t2) * 0.25) *
          Math.min(1, t2 / 0.008) *
          Math.exp(-t2 * 7.5)
        : 0;
    buf[i] = (drop + alert) * 0.82;
  }
  writeWav("sweat-comic-alert.wav", buf);
}

// 5. gavel-strike.wav — golpe suave de martillo judicial de madera (~0.65s)
function genGavelStrike() {
  const dur = 0.65;
  const buf = makeBuffer(dur);
  const rand = createRng(5205);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    // Doble golpe clásico de mazo de juez (0.0s y 0.26s)
    let sum = 0;
    for (const hit of [0.0, 0.26]) {
      const dt = t - hit;
      if (dt >= 0 && dt < 0.35) {
        const wood =
          Math.sin(2 * Math.PI * 195 * dt) * 0.55 +
          Math.sin(2 * Math.PI * 415 * dt) * 0.3 +
          Math.sin(2 * Math.PI * 860 * dt) * 0.12 +
          rand() * 0.22 * Math.exp(-dt * 65);
        sum += wood * Math.min(1, dt / 0.003) * Math.exp(-dt * 16);
      }
    }
    buf[i] = sum * 0.85;
  }
  writeWav("gavel-strike.wav", buf);
}

// 6. whoosh-clean.wav — transición limpia (~0.34s)
function genWhooshClean() {
  const dur = 0.34;
  const buf = makeBuffer(dur);
  const rand = createRng(5206);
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

genNeedleScratch();
genLieBeep();
genHeartbeatNerves();
genSweatComicAlert();
genGavelStrike();
genWhooshClean();
