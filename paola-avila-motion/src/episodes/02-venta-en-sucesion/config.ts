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
 * Duracion base: 39.0 segundos (1170 frames @ 30fps).
 * Lista para ajustar elasticamente a las pausas reales de ElevenLabs (public/audio/ep02-voz.mp3).
 */
export const EPISODE_02_SEGMENTS: Episode02Segment[] = [
  {
    id: "01-gancho",
    label: "Gancho inicial",
    durationSec: 5.0,
    narration: "¿Heredaste una casa y querés venderla,",
    captionLines: {
      text: "¿Heredaste una casa y querés venderla?",
      highlightWords: ["casa", "venderla"],
    },
  },
  {
    id: "02-problema",
    label: "El problema",
    durationSec: 4.0,
    narration: "pero todavía está en sucesión?",
    captionLines: {
      text: "...pero todavía está en sucesión?",
      highlightWords: ["todavía", "sucesión"],
    },
  },
  {
    id: "03-romper-mito",
    label: "Romper el mito",
    durationSec: 4.5,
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
    durationSec: 6.0,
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
    durationSec: 7.0,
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
    durationSec: 5.0,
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
    durationSec: 3.5,
    narration: "¿Tenés una propiedad heredada y no sabés por dónde empezar?",
    captionLines: {
      text: "¿Tenés una propiedad heredada y no sabés por dónde empezar?",
      highlightWords: ["propiedad heredada", "empezar"],
    },
  },
  {
    id: "08-cierre",
    label: "Cierre de marca",
    durationSec: 4.0,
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
 * Canales de audio del Episodio 02.
 * Nota: Cuando coloques la locucion de ElevenLabs en public/audio/ep02-voz.mp3,
 * asigna voiceoverSrc: "audio/ep02-voz.mp3".
 */
export const EPISODE_02_AUDIO = {
  voiceoverSrc: "" as string,
  musicSrc: "audio/ambient-corporate.wav",
  musicVolume: 0.05,
  sfx: {
    tick: "audio/sfx-tick.wav",
    whoosh: "audio/sfx-whoosh.wav",
    seal: "audio/sfx-seal.wav",
    volume: 0.16,
  },
} as const;
