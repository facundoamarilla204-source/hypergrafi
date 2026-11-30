import { TOKENS } from "../../design-system/tokens";
import type { CaptionPhrase } from "../../design-system/components/TypographyAndCaptions";

export interface Video03SceneConfig {
  id: string;
  label: string;
  durationSec: number;
  narrationRef: string;
}

/**
 * Configuracion temporal sincronizada con las pausas reales de voiceover.mp3 (39.63s).
 * Duracion total: 41.2 segundos (1236 frames @ 30 FPS), con 1.57s de respiro final en el cierre Playcomun.
 */
export const VIDEO_03_SCENES: Video03SceneConfig[] = [
  {
    id: "s1-hook",
    label: "Hook",
    durationSec: 3.15,
    narrationRef: "Tu página web no debería ser solamente bonita.",
  },
  {
    id: "s2-problem",
    label: "El Problema",
    durationSec: 9.75,
    narrationRef:
      "Una página web puede verse increíble, pero si no consigue resultados, algo está fallando. Una buena web tiene que hacer mucho más que mostrar información.",
  },
  {
    id: "s3-communication",
    label: "Comunicación y Confianza",
    durationSec: 7.15,
    narrationRef:
      "Tiene que comunicar claramente qué ofrecés, transmitir confianza y ayudar a tus visitantes a encontrar lo que buscan.",
  },
  {
    id: "s4-ux",
    label: "Experiencia de Usuario",
    durationSec: 3.8,
    narrationRef: "También tiene que funcionar rápido, adaptarse a celulares...",
  },
  {
    id: "s5-conversion",
    label: "Conversión",
    durationSec: 3.15,
    narrationRef:
      "...y tener llamados a la acción que inviten a dar el siguiente paso.",
  },
  {
    id: "s6-outro",
    label: "Cierre de Marca",
    durationSec: 14.2,
    narrationRef:
      "Porque no se trata solamente de tener una web bonita. Se trata de tener una web que trabaje para tu negocio. En Playcomun combinamos diseño y desarrollo para crear experiencias digitales que generan resultados.",
  },
];

export const getVideo03Timing = () => {
  const fps = TOKENS.video.fps;
  let cursor = 0;

  return VIDEO_03_SCENES.map((scene) => {
    const durationInFrames = Math.round(scene.durationSec * fps);
    const from = cursor;
    cursor += durationInFrames;
    return {
      ...scene,
      from,
      durationInFrames,
    };
  });
};

export const getVideo03TotalFrames = () => {
  const timings = getVideo03Timing();
  const last = timings[timings.length - 1];
  return last.from + last.durationInFrames;
};

/**
 * Canales de audio con voz en off real de ElevenLabs integrada y ducking de musica (0.06).
 */
export const VIDEO_03_AUDIO = {
  voiceoverSrc: "audio/pc-20261130-daily-003-voiceover.mp3" as string | null,
  musicSrc: "music/tech-editorial-bed-40s.wav",
  musicVolume: 0.06,
  sfx: {
    whoosh: "sfx/whoosh.wav",
    pop: "sfx/pop.wav",
    click: "sfx/click.wav",
    impact: "sfx/impact.wav",
    chime: "sfx/chime.wav",
    typing: "sfx/typing.wav",
    notification: "sfx/notification.wav",
    volume: 0.14,
  },
} as const;

/**
 * Helper para generar frases karaoke palabra por palabra (Work Sans SemiBold + palabra activa #7C3AED)
 * proporcionales a la longitud silabica dentro de los intervalos exactos detectados en voiceover.mp3.
 */
export const buildKaraokePhrase = (
  id: string,
  startMs: number,
  endMs: number,
  text: string
): CaptionPhrase => {
  const rawWords = text.split(" ");
  const weights = rawWords.map((w) => Math.max(2, w.replace(/[¿?¡!.,]/g, "").length));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const span = Math.max(100, endMs - startMs);

  let cursor = startMs;
  const words = rawWords.map((word, idx) => {
    const slice = Math.round((weights[idx] / totalWeight) * span);
    const wStart = cursor;
    const wEnd = idx === rawWords.length - 1 ? endMs : cursor + slice;
    cursor = wEnd;
    return { word, startMs: wStart, endMs: wEnd };
  });

  return { id, startMs, endMs, words };
};

export const ENABLE_KARAOKE_CAPTIONS = true;

/**
 * Subtitulos karaoke sincronizados con los bloques reales de habla de voiceover.mp3 (39.63s).
 * Maximo 2 lineas por bloque, Work Sans SemiBold, palabra activa en #7C3AED.
 */
export const VIDEO_03_CAPTIONS_TEMPLATE: CaptionPhrase[] = [
  buildKaraokePhrase("p1", 40, 2830, "Tu página web no debería ser solamente bonita."),
  buildKaraokePhrase("p2", 3390, 5730, "Una página web puede verse increíble,"),
  buildKaraokePhrase("p3", 6080, 9040, "pero si no consigue resultados, algo está fallando."),
  buildKaraokePhrase("p4a", 9470, 11350, "Una buena web tiene que hacer mucho más"),
  buildKaraokePhrase("p4b", 11350, 12700, "que mostrar información."),
  buildKaraokePhrase("p5", 13130, 15660, "Tiene que comunicar claramente qué ofrecés,"),
  buildKaraokePhrase("p6a", 15960, 17950, "transmitir confianza y ayudar a tus visitantes"),
  buildKaraokePhrase("p6b", 17950, 19880, "a encontrar lo que buscan."),
  buildKaraokePhrase("p7", 20250, 22040, "También tiene que funcionar rápido,"),
  buildKaraokePhrase("p8a", 22390, 24150, "adaptarse a celulares y tener llamados a la acción"),
  buildKaraokePhrase("p8b", 24150, 26790, "que inviten a dar el siguiente paso."),
  buildKaraokePhrase("p9", 27200, 30030, "Porque no se trata solamente de tener una web bonita."),
  buildKaraokePhrase("p10", 30450, 33300, "Se trata de tener una web que trabaje para tu negocio."),
  buildKaraokePhrase("p11a", 33760, 36700, "En Playcomun combinamos diseño y desarrollo"),
  buildKaraokePhrase("p11b", 36700, 39630, "para crear experiencias digitales que generan resultados."),
];

export const VIDEO_03_CAPTIONS: CaptionPhrase[] = ENABLE_KARAOKE_CAPTIONS
  ? VIDEO_03_CAPTIONS_TEMPLATE
  : [];
