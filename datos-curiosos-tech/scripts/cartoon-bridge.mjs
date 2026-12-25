#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

const ANIM_ROOT = path.join(os.homedir(), ".animaciones-ia", "skills");
const MOTOR_DIR = path.join(ANIM_ROOT, "anim-cartoon", "motor");
const CORTO_MJS = path.join(MOTOR_DIR, "herramientas", "corto.mjs");

function printHelp() {
  console.log(`
Puente entre datos-curiosos-tech y la skill anim-cartoon.
Crea un proyecto en cartoon/<slug>/ y, opcionalmente, convierte el MP3 + timestamps de ElevenLabs
al formato de anim-cartoon (voz/voz.wav, voz/palabras.json y escena/palabras.json).

Uso:
  node scripts/cartoon-bridge.mjs --slug <NN-nombre> [--audio public/audio/<slug>-voice.mp3] [--timestamps <ruta.json>]

Opciones:
  --slug <nombre>         Nombre de la carpeta en cartoon/<nombre>/ (requerido)
  --audio <ruta.mp3>      MP3 generado por generate:voice (opcional; convierte a voz/voz.wav)
  --timestamps <ruta>     JSON generado con --timestamps-out (opcional; genera palabras.json)
  -h, --help              Muestra esta ayuda
`);
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "-h" || token === "--help") {
      args.help = true;
    } else if (token.startsWith("--")) {
      const key = token.slice(2);
      const val = argv[i + 1];
      if (val === undefined || val.startsWith("--")) {
        throw new Error(`Falta valor para --${key}`);
      }
      args[key] = val;
      i++;
    }
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  if (!args.slug) {
    printHelp();
    throw new Error("Debes indicar --slug <nombre>.");
  }

  if (!fs.existsSync(CORTO_MJS)) {
    throw new Error(
      `No se encontró anim-cartoon preparado en ${CORTO_MJS}. Ejecuta primero /anim-cartoon para inicializar el motor.`
    );
  }

  const projectDir = path.join(PROJECT_ROOT, "cartoon", args.slug);
  const escenaDir = path.join(projectDir, "escena");
  const vozDir = path.join(projectDir, "voz");
  const rendersDir = path.join(projectDir, "renders");

  fs.mkdirSync(vozDir, { recursive: true });
  fs.mkdirSync(rendersDir, { recursive: true });

  if (!fs.existsSync(path.join(escenaDir, "historia.js"))) {
    execFileSync(process.execPath, [CORTO_MJS, "nuevo", escenaDir], { stdio: "inherit" });
  } else {
    console.log(`La escena ya existe en ${escenaDir}`);
  }

  if (args.audio) {
    const audioPath = path.resolve(PROJECT_ROOT, args.audio);
    if (!fs.existsSync(audioPath)) {
      throw new Error(`No existe el audio: ${audioPath}`);
    }
    const wavOut = path.join(vozDir, "voz.wav");
    execFileSync("ffmpeg", ["-y", "-i", audioPath, "-ar", "44100", "-ac", "1", wavOut], {
      stdio: "inherit",
    });
    console.log(`Voz convertida a ${wavOut}`);
  }

  if (args.timestamps) {
    const tsPath = path.resolve(PROJECT_ROOT, args.timestamps);
    if (!fs.existsSync(tsPath)) {
      throw new Error(`No existe el archivo de timestamps: ${tsPath}`);
    }
    const tsData = JSON.parse(fs.readFileSync(tsPath, "utf8"));
    const palabras = [];
    let idx = 0;
    for (const para of tsData.paragraphs ?? []) {
      for (const w of para.words ?? []) {
        palabras.push({
          i: idx++,
          texto: w.w,
          ini: w.startSec,
          fin: w.endSec,
        });
      }
    }
    const vozPalabras = path.join(vozDir, "palabras.json");
    const escenaPalabras = path.join(escenaDir, "palabras.json");
    const jsonText = JSON.stringify(palabras, null, 2);
    fs.writeFileSync(vozPalabras, jsonText, "utf8");
    fs.writeFileSync(escenaPalabras, jsonText, "utf8");

    const totalDur = Number(((tsData.totalDurationSec ?? 0) + 0.35).toFixed(2));
    const indexHtmlPath = path.join(escenaDir, "index.html");
    if (fs.existsSync(indexHtmlPath) && totalDur > 0.35) {
      const html = fs.readFileSync(indexHtmlPath, "utf8");
      const updated = html.replace(/data-duration="[^"]*"/, `data-duration="${totalDur}"`);
      fs.writeFileSync(indexHtmlPath, updated, "utf8");
    }
    console.log(
      `Sincronizadas ${palabras.length} palabras en palabras.json (duración sugerida: ${totalDur}s)`
    );
  }

  console.log(`\nProyecto cartoon listo en: ${projectDir}`);
}

main();
