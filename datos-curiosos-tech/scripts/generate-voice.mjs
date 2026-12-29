#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

const DEFAULTS = {
  voiceId: "htFfPSZGJwjBv1CL0aMD",
  modelId: "eleven_v4_turbo",
  languageCode: "es",
  speed: 1.05,
  outputFormat: "mp3_44100_128",
  fps: 60,
};

function printHelp() {
  console.log(`
Genera la voz en off oficial de datos-curiosos-tech con ElevenLabs + timestamps a 60fps.

Defaults del proyecto:
  voice_id:      ${DEFAULTS.voiceId}
  model_id:      ${DEFAULTS.modelId}
  language_code: ${DEFAULTS.languageCode}
  speed:         ${DEFAULTS.speed}
  output_format: ${DEFAULTS.outputFormat}

Uso:
  node scripts/generate-voice.mjs --slug <nombre> --text "Texto completo..."
  node scripts/generate-voice.mjs --out public/audio/mi-video-voice.mp3 --file guion.txt

Opciones:
  --slug <nombre>           Genera public/audio/<nombre>-voice.mp3
  --out <ruta>              Ruta de salida del MP3 (relativa al proyecto o absoluta)
  --text <texto>            Guion completo (párrafos separados por línea en blanco)
  --file <ruta>             Archivo .txt con el guion completo
  --speed <num>             Velocidad de voz (default: ${DEFAULTS.speed})
  --timestamps-out <ruta>   Guarda JSON con timestamps por párrafo y palabra
  -h, --help                Muestra esta ayuda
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

function resolveElevenLabsCommand() {
  if (process.platform === "win32" && process.env.APPDATA) {
    const cliJs = path.join(
      process.env.APPDATA,
      "npm",
      "node_modules",
      "@elevenlabs",
      "cli",
      "bin",
      "cli.js"
    );
    if (fs.existsSync(cliJs)) {
      return { cmd: process.execPath, prefixArgs: [cliJs] };
    }
  }
  const unixCliJs = path.join(
    os.homedir(),
    ".npm-global",
    "lib",
    "node_modules",
    "@elevenlabs",
    "cli",
    "bin",
    "cli.js"
  );
  if (fs.existsSync(unixCliJs)) {
    return { cmd: process.execPath, prefixArgs: [unixCliJs] };
  }
  const candidates = [
    path.join(os.homedir(), ".npm-global", "bin", "elevenlabs"),
    "/usr/local/bin/elevenlabs",
    "/opt/homebrew/bin/elevenlabs",
  ];
  for (const bin of candidates) {
    if (fs.existsSync(bin)) {
      return { cmd: bin, prefixArgs: [] };
    }
  }
  return { cmd: "elevenlabs", prefixArgs: [] };
}

function computeTimestamps(alignment, fps) {
  const chars = alignment.characters;
  const starts = alignment.character_start_times_seconds;
  const ends = alignment.character_end_times_seconds;
  const fullText = chars.join("");

  const paragraphs = fullText
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  let cursor = 0;
  const paragraphTimings = [];

  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    const startIdx = fullText.indexOf(p, cursor);
    const endIdx = startIdx + p.length - 1;
    cursor = endIdx + 1;

    const words = [];
    for (const match of p.matchAll(/\S+/g)) {
      const wStart = starts[startIdx + match.index];
      const wEnd = ends[startIdx + match.index + match[0].length - 1];
      words.push({
        w: match[0],
        startSec: Number(wStart.toFixed(3)),
        endSec: Number(wEnd.toFixed(3)),
        startFrame: Math.round(wStart * fps),
        endFrame: Math.round(wEnd * fps),
      });
    }

    paragraphTimings.push({
      paragraph: i + 1,
      startSec: Number(starts[startIdx].toFixed(3)),
      endSec: Number(ends[endIdx].toFixed(3)),
      startFrame: Math.round(starts[startIdx] * fps),
      endFrame: Math.round(ends[endIdx] * fps),
      text: p,
      words,
    });
  }

  return {
    totalDurationSec: Number(ends[ends.length - 1].toFixed(3)),
    totalFrames: Math.round(ends[ends.length - 1] * fps),
    paragraphs: paragraphTimings,
  };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  const text = args.file
    ? fs.readFileSync(path.resolve(PROJECT_ROOT, args.file), "utf8").trim()
    : args.text?.trim();

  if (!text) {
    printHelp();
    throw new Error("Debes indicar --text o --file con el guion.");
  }

  const outRel =
    args.out ??
    (args.slug ? `public/audio/${args.slug}-voice.mp3` : null);

  if (!outRel) {
    throw new Error("Debes indicar --slug <nombre> o --out <ruta.mp3>.");
  }

  const outPath = path.resolve(PROJECT_ROOT, outRel);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const speed = args.speed ? Number(args.speed) : DEFAULTS.speed;
  const { cmd, prefixArgs } = resolveElevenLabsCommand();

  const rawJson = execFileSync(
    cmd,
    [
      ...prefixArgs,
      "text-to-speech",
      "convert_with_timestamps",
      "--voice-id",
      DEFAULTS.voiceId,
      "--model-id",
      DEFAULTS.modelId,
      "--language-code",
      DEFAULTS.languageCode,
      "--output-format",
      DEFAULTS.outputFormat,
      "--voice-settings",
      JSON.stringify({ speed }),
      "--format",
      "json",
      "--text",
      text,
    ],
    { encoding: "utf8", maxBuffer: 50 * 1024 * 1024 }
  );

  const payload = JSON.parse(rawJson);
  const audioBuffer = Buffer.from(payload.audio_base64, "base64");
  fs.writeFileSync(outPath, audioBuffer);

  const alignment = payload.alignment || payload.normalized_alignment;
  const summary = computeTimestamps(alignment, DEFAULTS.fps);

  console.log(`\nAudio generado: ${path.relative(PROJECT_ROOT, outPath)} (${audioBuffer.length} bytes)`);
  console.log(`Voz: ${DEFAULTS.voiceId} | Modelo: ${DEFAULTS.modelId} | Speed: ${speed}`);
  console.log(`Duración: ${summary.totalDurationSec}s (${summary.totalFrames} frames @ ${DEFAULTS.fps}fps)\n`);

  for (const p of summary.paragraphs) {
    console.log(
      `P${p.paragraph}: ${p.startSec}s (${p.startFrame}f) -> ${p.endSec}s (${p.endFrame}f) | ${p.text.slice(0, 60)}...`
    );
  }

  if (args["timestamps-out"]) {
    const tsPath = path.resolve(PROJECT_ROOT, args["timestamps-out"]);
    fs.mkdirSync(path.dirname(tsPath), { recursive: true });
    fs.writeFileSync(tsPath, JSON.stringify(summary, null, 2));
    console.log(`\nTimestamps guardados en: ${path.relative(PROJECT_ROOT, tsPath)}`);
  }
}

main();
