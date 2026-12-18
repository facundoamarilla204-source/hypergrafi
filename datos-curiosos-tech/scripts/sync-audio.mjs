import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/**
 * Sincroniza un audio de 10 párrafos con las 10 escenas del video indicado.
 *
 * Detecta pausas naturales con `ffmpeg` (`silencedetect`), elige los 9 cortes
 * más limpios (para 10 segmentos) y actualiza `script.ts` dejando `voiceover.enabled = true`.
 *
 * Uso:
 *   npm run sync:nfc          (o: node scripts/sync-audio.mjs nfc)
 *   npm run sync:tocadiscos   (o: node scripts/sync-audio.mjs tocadiscos)
 *   npm run sync:alarma       (o: node scripts/sync-audio.mjs alarma)
 */

const FPS = 60;
const OUTRO_TAIL_FRAMES = 45; // 0.75s de respiro final en BrandOutroCTA

const PRESETS = {
  alarma: {
    npmScript: "sync:alarma",
    audioRelPath: "audio/alarma-ropa-voice.mp3",
    scriptRelPath: "src/videos/13-alarma-ropa-tienda/script.ts",
    configExport: "ALARMA_ROPA_CONFIG",
    scenesExport: "ALARMA_ROPA_SCENES",
    compositionId: "Tech13AlarmaRopaTienda",
    title: "¿Cómo funciona la alarma de ropa de las tiendas?",
    sceneKeys: [
      { key: "scene1DoorAlarmHook", id: "Scene1DoorAlarmHook" },
      { key: "scene2RigidTagXray", id: "Scene2RigidTagXray" },
      { key: "scene3MagneticAisle", id: "Scene3MagneticAisle" },
      { key: "scene4ResonanceEcho", id: "Scene4ResonanceEcho" },
      { key: "scene5SirenDetection", id: "Scene5SirenDetection" },
      { key: "scene6AdhesiveTags", id: "Scene6AdhesiveTags" },
      { key: "scene7RfSpiralXray", id: "Scene7RfSpiralXray" },
      { key: "scene8CheckoutDeactivate", id: "Scene8CheckoutDeactivate" },
      { key: "scene9WhyStillBeeps", id: "Scene9WhyStillBeeps" },
      { key: "scene10OutroCTA", id: "Scene10OutroCTA" },
    ],
  },
  tocadiscos: {
    npmScript: "sync:tocadiscos",
    audioRelPath: "audio/tocadisco-vinilo-voice.mp3",
    scriptRelPath: "src/videos/14-tocadiscos-vinilo/script.ts",
    configExport: "TOCADISCOS_VINILO_CONFIG",
    scenesExport: "TOCADISCOS_VINILO_SCENES",
    compositionId: "Tech14TocadiscosVinilo",
    title: "¿Cómo saca música un tocadiscos de un plástico?",
    sceneKeys: [
      { key: "scene1TurntableHook", id: "Scene1TurntableHook" },
      { key: "scene2SpiralGrooveZoom", id: "Scene2SpiralGrooveZoom" },
      { key: "scene3FrozenSoundWaves", id: "Scene3FrozenSoundWaves" },
      { key: "scene4DiamondNeedle", id: "Scene4DiamondNeedle" },
      { key: "scene5NeedleVibration", id: "Scene5NeedleVibration" },
      { key: "scene6CartridgeProblem", id: "Scene6CartridgeProblem" },
      { key: "scene7MagnetCoilXray", id: "Scene7MagnetCoilXray" },
      { key: "scene8StereoGrooveWalls", id: "Scene8StereoGrooveWalls" },
      { key: "scene9AmplifierSpeaker", id: "Scene9AmplifierSpeaker" },
      { key: "scene10OutroCTA", id: "Scene10OutroCTA" },
    ],
  },
  nfc: {
    npmScript: "sync:nfc",
    audioRelPath: "audio/comofunciona-nfc-voice.mp3",
    scriptRelPath: "src/videos/15-como-funciona-nfc/script.ts",
    configExport: "COMO_FUNCIONA_NFC_CONFIG",
    scenesExport: "COMO_FUNCIONA_NFC_SCENES",
    compositionId: "Tech15ComoFuncionaNfc",
    title: "¿Cómo pagás en medio segundo sin contacto?",
    sceneKeys: [
      { key: "scene1TapToPayHook", id: "Scene1TapToPayHook" },
      { key: "scene2NfcFourCmRule", id: "Scene2NfcFourCmRule" },
      { key: "scene3CardCoilXray", id: "Scene3CardCoilXray" },
      { key: "scene4WirelessPowerTransfer", id: "Scene4WirelessPowerTransfer" },
      { key: "scene5ChipWakeUp", id: "Scene5ChipWakeUp" },
      { key: "scene6EncryptedOneTimeCode", id: "Scene6EncryptedOneTimeCode" },
      { key: "scene7PhoneWatchWallet", id: "Scene7PhoneWatchWallet" },
      { key: "scene8TokenizationBiometrics", id: "Scene8TokenizationBiometrics" },
      { key: "scene9FastAndSafeSummary", id: "Scene9FastAndSafeSummary" },
      { key: "scene10OutroCTA", id: "Scene10OutroCTA" },
    ],
  },
  microondas: {
    npmScript: "sync:microondas",
    audioRelPath: "audio/microondas-calor-voice.mp3",
    scriptRelPath: "src/videos/18-microondas-calor/script.ts",
    configExport: "MICROONDAS_CALOR_CONFIG",
    scenesExport: "MICROONDAS_CALOR_SCENES",
    compositionId: "Tech18MicroondasCalor",
    title: "¿Cómo calienta el microondas sin calentar el aire?",
    extraConfigBlock: `  elevenLabs: {\n    voiceId: "htFfPSZGJwjBv1CL0aMD",\n    model: "eleven_v4_turbo",\n    speed: 1.05,\n  },\n`,
    preserveAfterMarker: "\nexport const MICROWAVE_STAGE_PALETTE",
    sceneKeys: [
      { key: "scene1HotPlateColdAirHook", id: "Scene1HotPlateColdAirHook" },
      { key: "scene2OvenVsMagnetron", id: "Scene2OvenVsMagnetron" },
      { key: "scene3InvisibleWaves", id: "Scene3InvisibleWaves" },
      { key: "scene4WaterMoleculesTarget", id: "Scene4WaterMoleculesTarget" },
      { key: "scene5MolecularFrictionHeat", id: "Scene5MolecularFrictionHeat" },
      { key: "scene6SoupVsEmptyPlate", id: "Scene6SoupVsEmptyPlate" },
      { key: "scene7OutroCTA", id: "Scene7OutroCTA" },
    ],
  },
  bug: {
    npmScript: "sync:bug",
    audioRelPath: "audio/primer-bug-literal-voice.mp3",
    scriptRelPath: "src/videos/19-primer-bug-literal/script.ts",
    configExport: "PRIMER_BUG_LITERAL_CONFIG",
    scenesExport: "PRIMER_BUG_LITERAL_SCENES",
    compositionId: "Tech19PrimerBugLiteral",
    title: "El primer bug de la historia fue un insecto real (1947)",
    extraConfigBlock: `  elevenLabs: {\n    voiceId: "htFfPSZGJwjBv1CL0aMD",\n    model: "eleven_v4_turbo",\n    speed: 1.05,\n  },\n`,
    preserveAfterMarker: "\nexport const BUG_STAGE_PALETTE",
    sceneKeys: [
      { key: "scene1ModernBugToMothHook", id: "Scene1ModernBugToMothHook" },
      { key: "scene2HarvardMarkII1947", id: "Scene2HarvardMarkII1947" },
      { key: "scene3CalculationError", id: "Scene3CalculationError" },
      { key: "scene4InspectingRelays", id: "Scene4InspectingRelays" },
      { key: "scene5Relay70MothTrapped", id: "Scene5Relay70MothTrapped" },
      { key: "scene6LogBook1947", id: "Scene6LogBook1947" },
      { key: "scene7OutroCTA", id: "Scene7OutroCTA" },
    ],
  },
  ramac: {
    npmScript: "sync:ramac",
    audioRelPath: "audio/disco-duro-5mb-voice.mp3",
    scriptRelPath: "src/videos/20-disco-duro-5mb/script.ts",
    configExport: "DISCO_DURO_5MB_CONFIG",
    scenesExport: "DISCO_DURO_5MB_SCENES",
    compositionId: "Tech20DiscoDuro5mb",
    title: "En 1956, guardar 5 MB pesaba más de una tonelada",
    extraConfigBlock: `  elevenLabs: {\n    voiceId: "htFfPSZGJwjBv1CL0aMD",\n    model: "eleven_v4_turbo",\n    speed: 1.05,\n  },\n`,
    preserveAfterMarker: "\nexport const RAMAC_STAGE_PALETTE",
    sceneKeys: [
      { key: "scene1ScaleHook", id: "Scene1ScaleHook" },
      { key: "scene2RamacOffice1956", id: "Scene2RamacOffice1956" },
      { key: "scene3FiftyPizzaPlatters", id: "Scene3FiftyPizzaPlatters" },
      { key: "scene4Spinning1200RpmArm", id: "Scene4Spinning1200RpmArm" },
      { key: "scene5CraneWindowLift", id: "Scene5CraneWindowLift" },
      { key: "scene6FiveMbOnePhoto", id: "Scene6FiveMbOnePhoto" },
      { key: "scene7OutroCTA", id: "Scene7OutroCTA" },
    ],
  },
  primeraweb: {
    npmScript: "sync:primeraweb",
    audioRelPath: "audio/primera-web-en-linea-voice.mp3",
    scriptRelPath: "src/videos/21-primera-web-en-linea/script.ts",
    configExport: "PRIMERA_WEB_CONFIG",
    scenesExport: "PRIMERA_WEB_SCENES",
    compositionId: "Tech21PrimeraWebEnLinea",
    title: "La primera página web de la historia sigue en línea desde 1991",
    extraConfigBlock: `  elevenLabs: {\n    voiceId: "htFfPSZGJwjBv1CL0aMD",\n    model: "eleven_v4_turbo",\n    speed: 1.05,\n  },\n`,
    preserveAfterMarker: "\nexport const WEB_STAGE_PALETTE",
    sceneKeys: [
      { key: "scene1FirstWebHook", id: "Scene1FirstWebHook" },
      { key: "scene2CernOffice1991", id: "Scene2CernOffice1991" },
      { key: "scene3PlainTextBlueLinks", id: "Scene3PlainTextBlueLinks" },
      { key: "scene4NextCubeWarningLabel", id: "Scene4NextCubeWarningLabel" },
      { key: "scene5WorldWideConnect", id: "Scene5WorldWideConnect" },
      { key: "scene6LivingMuseumOnline", id: "Scene6LivingMuseumOnline" },
      { key: "scene7OutroCTA", id: "Scene7OutroCTA" },
    ],
  },
  primerawebcam: {
    npmScript: "sync:primerawebcam",
    audioRelPath: "audio/primera-webcam-cafetera-voice.mp3",
    scriptRelPath: "src/videos/22-primera-webcam-cafetera/script.ts",
    configExport: "PRIMERA_WEBCAM_CONFIG",
    scenesExport: "PRIMERA_WEBCAM_SCENES",
    compositionId: "Tech22PrimeraWebcamCafetera",
    title: "La primera webcam de la historia se inventó para vigilar una cafetera",
    extraConfigBlock: `  elevenLabs: {\n    voiceId: "htFfPSZGJwjBv1CL0aMD",\n    model: "eleven_v4_turbo",\n    speed: 1.05,\n  },\n`,
    preserveAfterMarker: "\nexport const WEBCAM_STAGE_PALETTE",
    sceneKeys: [
      { key: "scene1StreamingToCoffeeHook", id: "Scene1StreamingToCoffeeHook" },
      { key: "scene2CambridgeThreeFloors", id: "Scene2CambridgeThreeFloors" },
      { key: "scene3EmptyCarafeDrama", id: "Scene3EmptyCarafeDrama" },
      { key: "scene4FirstWebcamSetup", id: "Scene4FirstWebcamSetup" },
      { key: "scene5BwFeedThreePerMin", id: "Scene5BwFeedThreePerMin" },
      { key: "scene6GlobalCoffeeCam1993", id: "Scene6GlobalCoffeeCam1993" },
      { key: "scene7OutroCTA", id: "Scene7OutroCTA" },
    ],
  },
};

function getAudioDurationSeconds(audioFile) {
  const out = execFileSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      audioFile,
    ],
    { encoding: "utf8" }
  ).trim();
  const duration = Number.parseFloat(out);
  if (!Number.isFinite(duration) || duration <= 0) {
    throw new Error(`No se pudo leer la duración de ${audioFile}`);
  }
  return duration;
}

function detectSilences(audioFile, noiseDb = "-32dB", minDuration = 0.28) {
  const res = spawnSync(
    "ffmpeg",
    [
      "-i",
      audioFile,
      "-af",
      `silencedetect=noise=${noiseDb}:d=${minDuration}`,
      "-f",
      "null",
      "-",
    ],
    { encoding: "utf8" }
  );
  const stderr = String(res.stderr ?? "");

  const silences = [];
  let currentStart = null;
  for (const line of stderr.split(/\r?\n/)) {
    const startMatch = line.match(/silence_start:\s*([0-9.]+)/);
    if (startMatch) {
      currentStart = Number.parseFloat(startMatch[1]);
    }
    const endMatch = line.match(
      /silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/
    );
    if (endMatch) {
      const end = Number.parseFloat(endMatch[1]);
      const duration = Number.parseFloat(endMatch[2]);
      const start = currentStart ?? Math.max(0, end - duration);
      silences.push({
        start,
        end,
        duration,
        midpoint: (start + end) / 2,
      });
      currentStart = null;
    }
  }
  return silences;
}

function selectCutPoints(silences, totalDuration, requiredCuts = 9) {
  const interior = silences
    .filter((s) => s.midpoint > 1.2 && s.midpoint < totalDuration - 0.8)
    .sort((a, b) => a.midpoint - b.midpoint);

  if (interior.length >= requiredCuts) {
    // Si hay una pausa natural en los últimos 4 segundos, la reservamos para el inicio del CTA
    const lastSilence = interior[interior.length - 1];
    const hasOutroCut = totalDuration - lastSilence.midpoint <= 4.0;
    const outroCut = hasOutroCut ? lastSilence : null;
    const mainLimit = outroCut ? outroCut.midpoint : totalDuration;
    const mainCutsNeeded = outroCut ? requiredCuts - 1 : requiredCuts;

    const selected = [];
    let minAllowed = 0;

    for (let i = 1; i <= mainCutsNeeded; i++) {
      const target = (mainLimit * i) / (mainCutsNeeded + 1);
      const remaining = mainCutsNeeded - i;
      const candidates = interior.filter(
        (s) =>
          s.midpoint > minAllowed + 2.5 &&
          s.midpoint < mainLimit - remaining * 2.5
      );
      if (candidates.length === 0) break;

      // Elegimos la pausa más cercana al objetivo ideal (con leve preferencia por pausas más largas)
      const best = candidates.reduce((acc, cur) => {
        const curScore = Math.abs(cur.midpoint - target) - cur.duration * 2.0;
        const accScore = Math.abs(acc.midpoint - target) - acc.duration * 2.0;
        return curScore < accScore ? cur : acc;
      });
      selected.push(best);
      minAllowed = best.midpoint;
    }

    if (outroCut) {
      selected.push(outroCut);
    }

    if (selected.length === requiredCuts) {
      return selected.sort((a, b) => a.midpoint - b.midpoint);
    }
  }

  // Fallback proporcional si el audio tiene menos de 9 pausas detectables
  const cuts = [];
  for (let i = 1; i <= requiredCuts; i++) {
    const t = (totalDuration * i) / (requiredCuts + 1);
    cuts.push({ start: t, end: t, duration: 0, midpoint: t });
  }
  return cuts;
}

function main() {
  const targetName = (process.argv[2] ?? "nfc").toLowerCase();
  const preset = PRESETS[targetName];

  if (!preset) {
    console.error(
      `❌ Target desconocido: "${targetName}". Opciones disponibles: ${Object.keys(PRESETS).join(", ")}`
    );
    process.exit(1);
  }

  const audioAbsPath = path.resolve("public", preset.audioRelPath);
  const scriptAbsPath = path.resolve(preset.scriptRelPath);

  if (!fs.existsSync(audioAbsPath)) {
    console.error(
      `❌ No se encontró el archivo de voz: ${audioAbsPath}\n` +
        `Colocá tu audio de 10 párrafos en public/${preset.audioRelPath} y volvé a ejecutar \`npm run ${preset.npmScript}\`.`
    );
    process.exit(1);
  }

  const durationSec = getAudioDurationSeconds(audioAbsPath);
  const totalFrames = Math.ceil(durationSec * FPS) + OUTRO_TAIL_FRAMES;

  const silences = detectSilences(audioAbsPath);
  const cuts = selectCutPoints(silences, durationSec, preset.sceneKeys.length - 1);

  const boundaries = [
    0,
    ...cuts.map((c) => Math.round(c.midpoint * FPS)),
    totalFrames,
  ];

  const sceneEntries = preset.sceneKeys
    .map((scene, idx) => {
      const from = boundaries[idx];
      const to = boundaries[idx + 1];
      const durationInFrames = Math.max(60, to - from);
      const startSec = (from / FPS).toFixed(2);
      const endSec = ((from + durationInFrames) / FPS).toFixed(2);
      return `  ${scene.key}: {\n    id: "${scene.id}",\n    from: ${from},\n    durationInFrames: ${durationInFrames}, // ${startSec}s a ${endSec}s\n  },`;
    })
    .join("\n");

  let preservedTail = "";
  if (preset.preserveAfterMarker && fs.existsSync(scriptAbsPath)) {
    const existing = fs.readFileSync(scriptAbsPath, "utf8");
    const markerIdx = existing.indexOf(preset.preserveAfterMarker);
    if (markerIdx !== -1) {
      preservedTail = existing.slice(markerIdx);
    }
  }

  const extraConfigBlock = preset.extraConfigBlock ?? "";
  const nextScript = `export const ${preset.configExport} = {
  id: "${preset.compositionId}",
  title: "${preset.title}",
  fps: ${FPS},
  totalFrames: ${totalFrames}, // ${(totalFrames / FPS).toFixed(2)}s a ${FPS}fps (audio de ${durationSec.toFixed(2)}s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "${preset.audioRelPath}",
    volume: 1,
  },
${extraConfigBlock}} as const;

// Tiempos sincronizados con los ${preset.sceneKeys.length} párrafos detectados en ${path.basename(preset.audioRelPath)}
export const ${preset.scenesExport} = {
${sceneEntries}
} as const;
${preservedTail}`;

  fs.writeFileSync(scriptAbsPath, nextScript, "utf8");
  console.log(
    `✅ Sincronizado ${scriptAbsPath} (${totalFrames} frames = ${(totalFrames / FPS).toFixed(2)}s, ${preset.sceneKeys.length} escenas).`
  );
}

main();
