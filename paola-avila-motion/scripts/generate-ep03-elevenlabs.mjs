#!/usr/bin/env node
/**
 * Generador oficial de locución con ElevenLabs (eleven_multilingual_v2) + timestamps exactos
 * para Paola Avila Propiedades — Video 03: "¿Qué gastos adicionales tenés al comprar una propiedad?"
 *
 * Uso:
 *   ELEVENLABS_API_KEY="tu_api_key" ELEVENLABS_VOICE_ID="tu_voice_id_argentina" node scripts/generate-ep03-elevenlabs.mjs
 *
 * El script genera cada fragmento con contexto previo/siguiente (previous_text / next_text)
 * para mantener prosodia natural continua en español rioplatense, mide la duración exacta
 * de cada fragmento con `remotion ffprobe`, ensambla `public/audio/ep03-voz.mp3` y actualiza
 * automáticamente `public/audio/ep03-timestamps.json` para que escenas, tarjetas y subtítulos
 * queden 100% sincronizados al milisegundo.
 */

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

const API_KEY = process.env.ELEVENLABS_API_KEY;
// Voice ID configurable (por defecto permite pasar cualquier voz femenina argentina de ElevenLabs)
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID;

if (!API_KEY || !VOICE_ID) {
  console.error(
    "Faltan variables de entorno: definí ELEVENLABS_API_KEY y ELEVENLABS_VOICE_ID antes de ejecutar este script."
  );
  process.exit(1);
}

const FRAGMENTS = [
  {
    id: "s01_f01",
    sceneId: "01-gancho",
    text: "¿Estás pensando en comprar una casa o un departamento?",
    highlights: ["comprar", "casa", "departamento"],
    pauseAfterSec: 0.16,
  },
  {
    id: "s01_f02",
    sceneId: "01-gancho",
    text: "¡Hay algo que tenés que saber antes de dar el paso!",
    highlights: ["tenés que saber", "dar el paso"],
    pauseAfterSec: 0.28,
  },
  {
    id: "s02_f01",
    sceneId: "02-precio-no-es-todo",
    text: "El precio publicado no es lo único que vas a tener que pagar.",
    highlights: ["precio publicado", "no es lo único"],
    pauseAfterSec: 0.18,
  },
  {
    id: "s02_f02",
    sceneId: "02-precio-no-es-todo",
    text: "También existen gastos propios de la operación.",
    highlights: ["gastos propios", "operación"],
    pauseAfterSec: 0.28,
  },
  {
    id: "s03_f01",
    sceneId: "03-escrituracion",
    text: "Por ejemplo, los gastos de escrituración,",
    highlights: ["gastos de escrituración"],
    pauseAfterSec: 0.1,
  },
  {
    id: "s03_f02",
    sceneId: "03-escrituracion",
    text: "que incluyen honorarios del escribano,",
    highlights: ["honorarios del escribano"],
    pauseAfterSec: 0.12,
  },
  {
    id: "s03_f03",
    sceneId: "03-escrituracion",
    text: "certificados, tasas",
    highlights: ["certificados", "tasas"],
    pauseAfterSec: 0.1,
  },
  {
    id: "s03_f04",
    sceneId: "03-escrituracion",
    text: "y los impuestos que correspondan.",
    highlights: ["impuestos"],
    pauseAfterSec: 0.28,
  },
  {
    id: "s04_f01",
    sceneId: "04-honorarios",
    text: "Además, pueden existir honorarios inmobiliarios,",
    highlights: ["honorarios inmobiliarios"],
    pauseAfterSec: 0.1,
  },
  {
    id: "s04_f02",
    sceneId: "04-honorarios",
    text: "según las condiciones de la operación.",
    highlights: ["condiciones", "operación"],
    pauseAfterSec: 0.28,
  },
  {
    id: "s05_f01",
    sceneId: "05-quien-paga",
    text: "Y atención: no todos estos gastos los paga siempre la misma parte.",
    highlights: ["atención", "no todos", "misma parte"],
    pauseAfterSec: 0.18,
  },
  {
    id: "s05_f02",
    sceneId: "05-quien-paga",
    text: "Depende del tipo de operación, la normativa y los acuerdos correspondientes.",
    highlights: ["tipo de operación", "normativa", "acuerdos"],
    pauseAfterSec: 0.28,
  },
  {
    id: "s06_f01",
    sceneId: "06-planificar",
    text: "Por eso, antes de comprar, pedí un detalle de los gastos",
    highlights: ["antes de comprar", "detalle de los gastos"],
    pauseAfterSec: 0.1,
  },
  {
    id: "s06_f02",
    sceneId: "06-planificar",
    text: "y calculá cuánto dinero vas a necesitar en total.",
    highlights: ["calculá", "en total"],
    pauseAfterSec: 0.3,
  },
  {
    id: "s07_f01",
    sceneId: "07-pregunta",
    text: "¿Estás buscando tu primera propiedad y no sabés por dónde empezar?",
    highlights: ["primera propiedad", "por dónde empezar"],
    pauseAfterSec: 0.3,
  },
  {
    id: "s08_f01",
    sceneId: "08-cierre",
    text: "En Paola Avila Propiedades podemos orientarte para que tomes una decisión informada y sin sorpresas.",
    highlights: ["Paola Avila Propiedades", "decisión informada", "sin sorpresas"],
    pauseAfterSec: 0.2,
  },
  {
    id: "s08_f02",
    sceneId: "08-cierre",
    text: "¡Dejanos tu consulta o escribinos por privado!",
    highlights: ["Dejanos tu consulta", "escribinos"],
    pauseAfterSec: 0.55,
  },
];

function probeDuration(filePath) {
  const out = execFileSync(
    "npx",
    [
      "remotion",
      "ffprobe",
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      filePath,
    ],
    { cwd: PROJECT_ROOT, encoding: "utf8" }
  );
  return parseFloat(out.trim());
}

async function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "paola-ep03-11labs-"));
  const concatEntries = [];
  const timedFragments = [];
  let cursorSec = 0.18;

  // Silencio inicial de 0.18s
  const leadSilence = path.join(tmpDir, "lead.wav");
  execFileSync(
    "npx",
    [
      "remotion",
      "ffmpeg",
      "-y",
      "-f",
      "lavfi",
      "-i",
      "anullsrc=r=48000:cl=stereo",
      "-t",
      "0.18",
      leadSilence,
    ],
    { cwd: PROJECT_ROOT, stdio: "ignore" }
  );
  concatEntries.push(leadSilence);

  for (let i = 0; i < FRAGMENTS.length; i++) {
    const item = FRAGMENTS[i];
    const prevText = i > 0 ? FRAGMENTS[i - 1].text : undefined;
    const nextText = i < FRAGMENTS.length - 1 ? FRAGMENTS[i + 1].text : undefined;

    console.log(`[ElevenLabs] Sintetizando ${item.id}: "${item.text}"`);
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": API_KEY,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text: item.text,
          model_id: "eleven_multilingual_v2",
          previous_text: prevText,
          next_text: nextText,
          voice_settings: {
            stability: 0.48,
            similarity_boost: 0.78,
            style: 0.28,
            use_speaker_boost: true,
          },
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`ElevenLabs HTTP ${res.status}: ${errText}`);
    }

    const rawMp3 = path.join(tmpDir, `${item.id}-raw.mp3`);
    const cleanWav = path.join(tmpDir, `${item.id}.wav`);
    fs.writeFileSync(rawMp3, Buffer.from(await res.arrayBuffer()));

    execFileSync(
      "npx",
      [
        "remotion",
        "ffmpeg",
        "-y",
        "-i",
        rawMp3,
        "-ar",
        "48000",
        "-ac",
        "2",
        cleanWav,
      ],
      { cwd: PROJECT_ROOT, stdio: "ignore" }
    );

    const dur = probeDuration(cleanWav);
    const startSec = Number(cursorSec.toFixed(3));
    const endSec = Number((cursorSec + dur).toFixed(3));

    timedFragments.push({
      ...item,
      startSec,
      endSec,
      durationSec: Number(dur.toFixed(3)),
    });

    concatEntries.push(cleanWav);

    const pauseWav = path.join(tmpDir, `${item.id}-pause.wav`);
    execFileSync(
      "npx",
      [
        "remotion",
        "ffmpeg",
        "-y",
        "-f",
        "lavfi",
        "-i",
        "anullsrc=r=48000:cl=stereo",
        "-t",
        String(item.pauseAfterSec),
        pauseWav,
      ],
      { cwd: PROJECT_ROOT, stdio: "ignore" }
    );
    concatEntries.push(pauseWav);
    cursorSec += dur + item.pauseAfterSec;
  }

  const listFile = path.join(tmpDir, "concat.txt");
  fs.writeFileSync(
    listFile,
    concatEntries.map((p) => `file '${p}'`).join("\n"),
    "utf8"
  );

  const outMp3 = path.join(PROJECT_ROOT, "public/audio/ep03-voz.mp3");
  execFileSync(
    "npx",
    [
      "remotion",
      "ffmpeg",
      "-y",
      "-f",
      "concat",
      "-safe",
      "0",
      "-i",
      listFile,
      "-af",
      "loudnorm=I=-16:TP=-1.5:LRA=11",
      "-ar",
      "48000",
      "-ac",
      "2",
      "-b:a",
      "192k",
      outMp3,
    ],
    { cwd: PROJECT_ROOT, stdio: "ignore" }
  );

  const totalDurationSec = Number(probeDuration(outMp3).toFixed(3));
  const manifestPath = path.join(
    PROJECT_ROOT,
    "public/audio/ep03-timestamps.json"
  );
  fs.writeFileSync(
    manifestPath,
    JSON.stringify(
      {
        provider: "elevenlabs",
        model: "eleven_multilingual_v2",
        totalDurationSec,
        fragments: timedFragments,
      },
      null,
      2
    ),
    "utf8"
  );

  console.log(`Listo: ${outMp3} (${totalDurationSec}s)`);
  console.log(`Timestamps actualizados en: ${manifestPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
