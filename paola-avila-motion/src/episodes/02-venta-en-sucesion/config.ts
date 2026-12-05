import { VIDEO_CONFIG } from "../../theme/brand";

export interface Episode02Segment {
  id: string;
  label: string;
  durationSec: number;
  narration: string;
  captionLines: {
    text: string;
    highlightWords?: string[];
  };
}

/**
 * Configuracion central de tiempos del Episodio 02:
 * "¿Se puede vender una casa que está en sucesión?"
 * Duracion total: 35.8 segundos (1074 frames @ 30fps),
 * sincronizada con las pausas reales de public/audio/ep02-voz.mp3 (34.93s).
 */
export const EPISODE_02_SEGMENTS: Episode02Segment[] = [
  {
    id: "01-gancho",
    label: "Gancho inicial",
    durationSec: 2.3,
    narration: "¿Heredaste una casa y querés venderla,",
    captionLines: {
      text: "¿Heredaste una casa y querés venderla?",
      highlightWords: ["casa", "venderla"],
    },
  },
  {
    id: "02-problema",
    label: "El problema",
    durationSec: 1.8,
    narration: "pero todavía está en sucesión?",
    captionLines: {
      text: "...pero todavía está en sucesión?",
      highlightWords: ["todavía", "sucesión"],
    },
  },
  {
    id: "03-romper-mito",
    label: "Romper el mito",
    durationSec: 4.7,
    narration:
      "Aunque muchos piensan que hay que esperar a que termine todo el trámite, no siempre es así.",
    captionLines: {
      text: "Muchos creen que hay que esperar al final: no siempre es así",
      highlightWords: ["esperar", "no siempre es así"],
    },
  },
  {
    id: "04-declaratoria",
    label: "Declaratoria de herederos",
    durationSec: 6.1,
    narration:
      "Una vez que se obtiene la declaratoria de herederos y se cumplen los requisitos legales, es posible avanzar con la venta.",
    captionLines: {
      text: "Con la declaratoria de herederos y requisitos legales, podés avanzar",
      highlightWords: ["declaratoria de herederos", "avanzar"],
    },
  },
  {
    id: "05-tracto-abreviado",
    label: "Tracto abreviado",
    durationSec: 8.9,
    narration:
      "Incluso, mediante un procedimiento llamado tracto abreviado, la propiedad puede pasar directamente al comprador, sin inscribirla primero a nombre de los herederos.",
    captionLines: {
      text: "Por tracto abreviado pasa directo al comprador, sin inscripción previa",
      highlightWords: ["tracto abreviado", "comprador", "sin inscripción previa"],
    },
  },
  {
    id: "06-revision-documentacion",
    label: "Revisión de documentación",
    durationSec: 5.3,
    narration:
      "Eso sí, es importante revisar la documentación y el estado de la sucesión antes de avanzar.",
    captionLines: {
      text: "Es clave revisar la documentación y el estado de la sucesión",
      highlightWords: ["documentación", "estado de la sucesión"],
    },
  },
  {
    id: "07-pregunta",
    label: "Pregunta al espectador",
    durationSec: 3.4,
    narration: "¿Tenés una propiedad heredada y no sabés por dónde empezar?",
    captionLines: {
      text: "¿Tenés una propiedad heredada y no sabés por dónde empezar?",
      highlightWords: ["propiedad heredada", "empezar"],
    },
  },
  {
    id: "08-cierre",
    label: "Cierre de marca",
    durationSec: 3.3,
    narration:
      "Dejanos tu consulta. En Paola Avila Propiedades te orientamos.",
    captionLines: {
      text: "Dejanos tu consulta · En Paola Ávila Propiedades te orientamos",
      highlightWords: ["consulta", "orientamos"],
    },
  },
];

export const EPISODE_02_OVERLAP_FRAMES = 8;

export const getEpisode02SegmentTiming = () => {
  const fps = VIDEO_CONFIG.fps;
  let cursor = 0;

  return EPISODE_02_SEGMENTS.map((seg) => {
    const durationInFrames = Math.round(seg.durationSec * fps);
    const from = cursor;
    cursor += durationInFrames;
    return {
      ...seg,
      from,
      durationInFrames,
    };
  });
};

export const getEpisode02TotalFrames = () => {
  const timings = getEpisode02SegmentTiming();
  const last = timings[timings.length - 1];
  return last.from + last.durationInFrames;
};

/**
 * Placas fotograficas cinematograficas 9:16 para las escenas 1, 2, 6 y 7.
 */
export const EPISODE_02_PLATES = {
  scene01Casa: "episodes/ep02/scene01-casa-argentina.jpg",
  scene02Escritorio: "episodes/ep02/scene02-escritorio-llaves.jpg",
  scene06Revision: "episodes/ep02/scene06-revision-documentos.jpg",
  scene07Propiedad: "episodes/ep02/scene07-propiedad-luminosa.jpg",
} as const;

/**
 * Canales de audio del Episodio 02 con voz en off real integrada.
 */
export const EPISODE_02_AUDIO = {
  voiceoverSrc: "audio/ep02-voz.mp3",
  musicSrc: "audio/ambient-corporate.wav",
  musicVolume: 0.05,
  sfx: {
    tick: "audio/sfx-tick.wav",
    whoosh: "audio/sfx-whoosh.wav",
    seal: "audio/sfx-seal.wav",
    volume: 0.16,
  },
} as const;
