import { VIDEO_CONFIG } from "../../theme/brand";
import type { SubtitleFragment } from "./components/SyncedSubtitles";

export interface Episode03SceneTiming {
  id:
    | "01-gancho"
    | "02-precio-no-es-todo"
    | "03-escrituracion"
    | "04-honorarios"
    | "05-quien-paga"
    | "06-planificar"
    | "07-pregunta"
    | "08-cierre";
  label: string;
  startSec: number;
  endSec: number;
  from: number;
  durationInFrames: number;
}

const FPS = VIDEO_CONFIG.fps;

/**
 * Tiempos exactos sincronizados con las pausas reales de public/audio/ep03-voz.mp3 (52.036s)
 * generada con ElevenLabs. Duración total del video: 52.80s (1584 frames @ 30fps).
 */
const RAW_SCENES: Array<{
  id: Episode03SceneTiming["id"];
  label: string;
  startSec: number;
  endSec: number;
}> = [
  { id: "01-gancho", label: "El Gancho", startSec: 0.0, endSec: 6.21 },
  {
    id: "02-precio-no-es-todo",
    label: "El precio no es todo",
    startSec: 6.21,
    endSec: 12.27,
  },
  {
    id: "03-escrituracion",
    label: "Gastos de escrituración",
    startSec: 12.27,
    endSec: 19.87,
  },
  {
    id: "04-honorarios",
    label: "Honorarios inmobiliarios",
    startSec: 19.87,
    endSec: 24.64,
  },
  {
    id: "05-quien-paga",
    label: "¿Quién paga cada gasto?",
    startSec: 24.64,
    endSec: 33.26,
  },
  {
    id: "06-planificar",
    label: "Planificar antes de comprar",
    startSec: 33.26,
    endSec: 39.55,
  },
  {
    id: "07-pregunta",
    label: "Pregunta al espectador",
    startSec: 39.55,
    endSec: 43.31,
  },
  {
    id: "08-cierre",
    label: "Cierre de marca",
    startSec: 43.31,
    endSec: 52.8,
  },
];

export const getEpisode03Scenes = (): Episode03SceneTiming[] => {
  return RAW_SCENES.map((s, idx) => {
    const from = Math.round(s.startSec * FPS);
    const nextFrom =
      idx < RAW_SCENES.length - 1
        ? Math.round(RAW_SCENES[idx + 1].startSec * FPS)
        : Math.round(s.endSec * FPS);
    return {
      ...s,
      from,
      durationInFrames: Math.max(1, nextFrom - from),
    };
  });
};

export const getEpisode03TotalFrames = (): number => {
  const scenes = getEpisode03Scenes();
  const last = scenes[scenes.length - 1];
  return last.from + last.durationInFrames;
};

/**
 * Hitos locales exactos dentro de Escena 3 (en frames locales) sincronizados
 * con el instante real en que se pronuncia cada concepto en ep03-voz.mp3.
 */
export const SCENE_03_CARD_FRAMES = {
  escribano: Math.round((14.45 - 12.27) * FPS), // ~65
  certificados: Math.round((16.4 - 12.27) * FPS), // ~124
  tasas: Math.round((17.08 - 12.27) * FPS), // ~144
  impuestos: Math.round((17.8 - 12.27) * FPS), // ~166
} as const;

/**
 * Subtítulos divididos en fragmentos cortos (máx. 6–9 palabras) para lectura cómoda
 * y sincronización milimétrica con public/audio/ep03-voz.mp3.
 */
export const EPISODE_03_SUBTITLES: SubtitleFragment[] = [
  {
    id: "s01_f01",
    sceneId: "01-gancho",
    text: "¿Estás pensando en comprar una casa o un departamento?",
    highlights: ["comprar", "casa", "departamento"],
    startSec: 0.06,
    endSec: 3.0,
  },
  {
    id: "s01_f02",
    sceneId: "01-gancho",
    text: "¡Hay algo que tenés que saber antes de dar el paso!",
    highlights: ["tenés", "saber", "paso"],
    startSec: 3.24,
    endSec: 5.94,
  },
  {
    id: "s02_f01a",
    sceneId: "02-precio-no-es-todo",
    text: "El precio publicado no es lo único",
    highlights: ["precio", "publicado", "único"],
    startSec: 6.5,
    endSec: 8.2,
  },
  {
    id: "s02_f01b",
    sceneId: "02-precio-no-es-todo",
    text: "que vas a tener que pagar.",
    highlights: ["pagar"],
    startSec: 8.2,
    endSec: 9.74,
  },
  {
    id: "s02_f02",
    sceneId: "02-precio-no-es-todo",
    text: "También existen gastos propios de la operación.",
    highlights: ["gastos", "propios", "operación"],
    startSec: 10.04,
    endSec: 12.18,
  },
  {
    id: "s03_f01",
    sceneId: "03-escrituracion",
    text: "Por ejemplo, los gastos de escrituración,",
    highlights: ["gastos", "escrituración"],
    startSec: 12.38,
    endSec: 14.45,
  },
  {
    id: "s03_f02",
    sceneId: "03-escrituracion",
    text: "que incluyen honorarios del escribano,",
    highlights: ["honorarios", "escribano"],
    startSec: 14.45,
    endSec: 16.4,
  },
  {
    id: "s03_f03",
    sceneId: "03-escrituracion",
    text: "certificados, tasas",
    highlights: ["certificados", "tasas"],
    startSec: 16.4,
    endSec: 17.64,
  },
  {
    id: "s03_f04",
    sceneId: "03-escrituracion",
    text: "y los impuestos que correspondan.",
    highlights: ["impuestos"],
    startSec: 17.8,
    endSec: 19.78,
  },
  {
    id: "s04_f01",
    sceneId: "04-honorarios",
    text: "Además, pueden existir honorarios inmobiliarios,",
    highlights: ["honorarios", "inmobiliarios"],
    startSec: 19.96,
    endSec: 22.55,
  },
  {
    id: "s04_f02",
    sceneId: "04-honorarios",
    text: "según las condiciones de la operación.",
    highlights: ["condiciones", "operación"],
    startSec: 22.55,
    endSec: 24.48,
  },
  {
    id: "s05_f01a",
    sceneId: "05-quien-paga",
    text: "Y atención: no todos estos gastos",
    highlights: ["atención", "gastos"],
    startSec: 24.82,
    endSec: 26.85,
  },
  {
    id: "s05_f01b",
    sceneId: "05-quien-paga",
    text: "los paga siempre la misma parte.",
    highlights: ["misma", "parte"],
    startSec: 26.85,
    endSec: 28.84,
  },
  {
    id: "s05_f02a",
    sceneId: "05-quien-paga",
    text: "Depende del tipo de operación,",
    highlights: ["tipo", "operación"],
    startSec: 29.04,
    endSec: 31.05,
  },
  {
    id: "s05_f02b",
    sceneId: "05-quien-paga",
    text: "la normativa y los acuerdos correspondientes.",
    highlights: ["normativa", "acuerdos"],
    startSec: 31.05,
    endSec: 33.2,
  },
  {
    id: "s06_f01",
    sceneId: "06-planificar",
    text: "Por eso, antes de comprar, pedí un detalle de los gastos",
    highlights: ["comprar", "detalle", "gastos"],
    startSec: 33.34,
    endSec: 36.6,
  },
  {
    id: "s06_f02",
    sceneId: "06-planificar",
    text: "y calculá cuánto dinero vas a necesitar en total.",
    highlights: ["calculá", "total"],
    startSec: 36.6,
    endSec: 39.36,
  },
  {
    id: "s07_f01",
    sceneId: "07-pregunta",
    text: "¿Estás buscando tu primera propiedad y no sabés por dónde empezar?",
    highlights: ["primera", "propiedad", "empezar"],
    startSec: 39.76,
    endSec: 43.16,
  },
  {
    id: "s08_f01a",
    sceneId: "08-cierre",
    text: "En Paola Avila Propiedades podemos orientarte",
    highlights: ["Paola", "Avila", "Propiedades", "orientarte"],
    startSec: 43.48,
    endSec: 46.25,
  },
  {
    id: "s08_f01b",
    sceneId: "08-cierre",
    text: "para que tomes una decisión informada y sin sorpresas.",
    highlights: ["informada", "sorpresas"],
    startSec: 46.25,
    endSec: 49.08,
  },
  {
    id: "s08_f02",
    sceneId: "08-cierre",
    text: "¡Dejanos tu consulta o escribinos por privado!",
    highlights: ["consulta", "escribinos"],
    startSec: 49.32,
    endSec: 51.72,
  },
];

export const EPISODE_03_AUDIO = {
  voiceoverSrc: "audio/ep03-voz.mp3",
  musicSrc: "audio/ambient-corporate.wav",
  musicVolume: 0.055,
  sfx: {
    houseBuild: "audio/ep03-sfx/house-build.wav",
    paperSlide: "audio/ep03-sfx/paper-slide.wav",
    coinClink: "audio/ep03-sfx/coin-clink.wav",
    cardPop: "audio/ep03-sfx/card-pop.wav",
    whoosh: "audio/ep03-sfx/transition-whoosh.wav",
    brandChime: "audio/ep03-sfx/brand-chime.wav",
    volume: 0.16,
  },
} as const;
