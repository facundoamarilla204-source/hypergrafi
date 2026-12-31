#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

const cfgPath = path.join(PROJECT_ROOT, "voiceover.config.json");
const cfg = fs.existsSync(cfgPath)
  ? JSON.parse(fs.readFileSync(cfgPath, "utf8")).tts ?? {}
  : {};

const DEFAULTS = {
  voiceId: cfg.voiceId || "htFfPSZGJwjBv1CL0aMD",
  modelId: cfg.model || "eleven_v4_turbo",
  languageCode: cfg.languageCode || "es",
  speed: cfg.speed ?? 1.05,
  outputFormat: "mp3_44100_128",
  fps: cfg.fps ?? 30,
};

function printHelp() {
  console.log(`
Genera la voz en off con ElevenLabs + timestamps a ${DEFAULTS.fps}fps.

Uso:
  node scripts/generate-voice.mjs --slug <nombre> --text "Texto completo..."
  node scripts/generate-voice.mjs --slug <nombre> --file guion.txt --timestamps-out data/<nombre>-timestamps.json

Opciones:
  --slug <nombre>           Genera public/audio/<nombre>/voiceover.mp3
  --out <ruta>              Ruta de salida del MP3 (relativa al proyecto o absoluta)
  --text <texto>            Guion completo (párrafos separados por línea en blanco)
  --file <ruta>             Archivo .txt con el guion completo
  --voice-id <id>           Voice ID de ElevenLabs (default: ${DEFAULTS.voiceId})
  --speed <num>             Velocidad de voz (default: ${DEFAULTS.speed})
  --fps <num>               FPS para calcular frames (default: ${DEFAULTS.fps})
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

function resolveElevenLabsBin() {
  const candidates =
    process.platform === "win32"
      ? [
          path.join(
            os.homedir(),
            "AppData",
            "Roaming",
            "npm",
            "node_modules",
            "@elevenlabs",
            "cli",
            "node_modules",
            "@elevenlabs",
            "cli-win32-x64",
            "elevenlabs.exe"
          ),
          path.join(os.homedir(), "AppData", "Roaming", "npm", "elevenlabs.cmd"),
          path.join(os.homedir(), ".npm-global", "elevenlabs.cmd"),
        ]
      : [
          path.join(os.homedir(), ".npm-global", "bin", "elevenlabs"),
          "/usr/local/bin/elevenlabs",
          "/opt/homebrew/bin/elevenlabs",
        ];
  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  return "elevenlabs";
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
    fps,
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
    args.out ?? (args.slug ? `public/audio/${args.slug}/voiceover.mp3` : null);
  if (!outRel) {
    throw new Error("Debes indicar --slug <nombre> o --out <ruta.mp3>.");
  }

  const outPath = path.resolve(PROJECT_ROOT, outRel);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const voiceId = args["voice-id"] || DEFAULTS.voiceId;
  const speed = args.speed ? Number(args.speed) : DEFAULTS.speed;
  const fps = args.fps ? Number(args.fps) : DEFAULTS.fps;
  const bin = resolveElevenLabsBin();

  const rawJson = execFileSync(
    bin,
    [
      "text-to-speech",
      "convert_with_timestamps",
      "--voice-id",
      voiceId,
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
    {
      encoding: "utf8",
      maxBuffer: 50 * 1024 * 1024,
      shell: bin.endsWith(".cmd") || bin.endsWith(".bat"),
    }
  );

  const payload = JSON.parse(rawJson);
  const audioBuffer = Buffer.from(payload.audio_base64, "base64");
  fs.writeFileSync(outPath, audioBuffer);

  const alignment = payload.alignment || payload.normalized_alignment;
  const summary = computeTimestamps(alignment, fps);

  console.log(`\nAudio generado: ${path.relative(PROJECT_ROOT, outPath)} (${audioBuffer.length} bytes)`);
  console.log(`Voz: ${voiceId} | Modelo: ${DEFAULTS.modelId} | Speed: ${speed}`);
  console.log(`Duración: ${summary.totalDurationSec}s (${summary.totalFrames} frames @ ${fps}fps)\n`);

  const tsOutRel =
    args["timestamps-out"] ?? (args.slug ? `data/${args.slug}-timestamps.json` : null);
  if (tsOutRel) {
    const tsPath = path.resolve(PROJECT_ROOT, tsOutRel);
    fs.mkdirSync(path.dirname(tsPath), { recursive: true });
    fs.writeFileSync(tsPath, JSON.stringify(summary, null, 2));
    console.log(`Timestamps guardados en: ${path.relative(PROJECT_ROOT, tsPath)}`);
  }
}

main();
