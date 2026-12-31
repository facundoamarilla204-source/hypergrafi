#!/usr/bin/env node
/**
 * Wrapper de sonido.py (del kit de /anim-cartoon) para generar música y SFX procedurales
 * sin licencias, sin narrador y sin voces en off.
 *
 * Uso:
 *   npm run generate:sfx
 *   npm run generate:music -- --out public/audio/music/tema.wav --dur 30 --animo curioso --bpm 108 --bucle
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

const KIT_DIR = path.join(os.homedir(), ".animaciones-ia", "skills", "animaciones", "kit");
const SONIDO_PY = path.join(KIT_DIR, "sonido.py");
const PY_WIN = path.join(KIT_DIR, ".venv", "Scripts", "python.exe");
const PY_UNIX = path.join(KIT_DIR, ".venv", "bin", "python");
const PYTHON = fs.existsSync(PY_WIN) ? PY_WIN : fs.existsSync(PY_UNIX) ? PY_UNIX : "python";

if (!fs.existsSync(SONIDO_PY)) {
  console.error(`No se encontró sonido.py en: ${SONIDO_PY}`);
  process.exit(1);
}

const [mode, ...rest] = process.argv.slice(2);

if (mode === "sfx") {
  const outDir = path.join(PROJECT_ROOT, "public", "audio", "sfx");
  fs.mkdirSync(outDir, { recursive: true });
  const res = spawnSync(PYTHON, [SONIDO_PY, "efectos", outDir, ...rest], {
    stdio: "inherit",
  });
  process.exit(res.status ?? 1);
}

if (mode === "music") {
  let outFile = path.join(PROJECT_ROOT, "public", "audio", "music", "tema.wav");
  const forwardArgs = [];

  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === "--out" && rest[i + 1]) {
      outFile = path.resolve(PROJECT_ROOT, rest[i + 1]);
      i++;
    } else {
      forwardArgs.push(rest[i]);
    }
  }

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const res = spawnSync(PYTHON, [SONIDO_PY, "musica", outFile, ...forwardArgs], {
    stdio: "inherit",
  });
  process.exit(res.status ?? 1);
}

console.error("Uso: node scripts/generate-audio.mjs <sfx|music> [opciones]");
process.exit(1);
