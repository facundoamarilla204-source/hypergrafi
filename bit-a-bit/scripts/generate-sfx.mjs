#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");
const SFX_DIR = path.join(PROJECT_ROOT, "public", "audio", "sfx");

const SAMPLE_RATE = 44100;

function writeWav(filePath, samples) {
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

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, buffer);
  console.log(`SFX generado: ${path.relative(PROJECT_ROOT, filePath)}`);
}

function generateUiTick() {
  const dur = 0.08;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 65);
    out[i] = Math.sin(2 * Math.PI * 1150 * t) * env * 0.45;
  }
  return out;
}

function generateKeystroke() {
  const dur = 0.06;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 95);
    const click = Math.sin(2 * Math.PI * 820 * t) * 0.4 + Math.sin(2 * Math.PI * 2200 * t) * 0.25;
    out[i] = click * env;
  }
  return out;
}

function generateWhoosh() {
  const dur = 0.35;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const progress = t / dur;
    const env = Math.sin(Math.PI * progress) ** 1.6;
    const noise = Math.random() * 2 - 1;
    // Simple low-pass filter sweep
    const alpha = 0.08 + 0.25 * Math.sin(Math.PI * progress);
    last = last + alpha * (noise - last);
    out[i] = last * env * 0.4;
  }
  return out;
}

function generateSuccessChime() {
  const dur = 0.55;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  const notes = [587.33, 880, 1174.66]; // D5, A5, D6
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    let val = 0;
    notes.forEach((freq, idx) => {
      const start = idx * 0.065;
      if (t >= start) {
        const dt = t - start;
        const env = Math.exp(-dt * 8.5) * Math.min(1, dt * 120);
        val += Math.sin(2 * Math.PI * freq * dt) * env * 0.28;
      }
    });
    out[i] = val;
  }
  return out;
}

writeWav(path.join(SFX_DIR, "ui-tick.wav"), generateUiTick());
writeWav(path.join(SFX_DIR, "keystroke.wav"), generateKeystroke());
writeWav(path.join(SFX_DIR, "whoosh.wav"), generateWhoosh());
writeWav(path.join(SFX_DIR, "success-chime.wav"), generateSuccessChime());
