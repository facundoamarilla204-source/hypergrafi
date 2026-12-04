import { TOKENS } from "../../design-system/tokens";
import type { CaptionPhrase } from "../../design-system/components/TypographyAndCaptions";

export interface Video02SceneConfig {
  id: string;
  label: string;
  durationSec: number;
  narrationRef: string;
}

/**
 * Configuracion temporal sincronizada con las pausas reales de voiceover.mp3 (45.32s).
 * Duracion total: 47.0 segundos (1410 frames @ 30 FPS), con 1.7s de respiro final en el CTA.
 */
export const VIDEO_02_SCENES: Video02SceneConfig[] = [
  {
    id: "s1-hook",
    label: "Hook",
    durationSec: 7.3,
    narrationRef:
      "¿Qué necesita tu negocio? ¿Tenés un negocio y querés llevarlo al mundo digital, pero no sabés por dónde empezar?",
  },
  {
    id: "s2-web",
    label: "Página web",
    durationSec: 6.35,
    narrationRef:
      "Quizás necesitás una página web para mostrar tus servicios, presentar tu marca y recibir consultas.",
  },
  {
    id: "s3-store",
    label: "Tienda online",
    durationSec: 5.35,
    narrationRef:
      "O una tienda online para exhibir tus productos, recibir pedidos y vender por Internet.",
  },
  {
    id: "s4-app",
    label: "Aplicación",
    durationSec: 5.0,
    narrationRef:
      "También puede que necesites una aplicación para ofrecer funcionalidades a tus clientes.",
  },
  {
    id: "s5-system",
    label: "Sistema personalizado",
    durationSec: 8.9,
    narrationRef:
      "¿Y si querés organizar las ventas, administrar clientes o controlar tu negocio? Entonces, quizás necesitás un sistema personalizado.",
  },
  {
    id: "s6-outro",
    label: "Cierre de marca",
    durationSec: 14.1,
    narrationRef:
      "Cada negocio tiene necesidades diferentes y no existe una única solución para todos. En Playcomun desarrollamos soluciones digitales pensadas para hacer crecer tu negocio. ¿Vos cuál necesitás?",
  },
];

export const getVideo02Timing = () => {
  const fps = TOKENS.video.fps;
  let cursor = 0;

  return VIDEO_02_SCENES.map((scene) => {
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

export const getVideo02TotalFrames = () => {
  const timings = getVideo02Timing();
  const last = timings[timings.length - 1];
  return last.from + last.durationInFrames;
};

/**
 * Canales de audio con voz en off real de ElevenLabs integrada y ducking de musica (0.06).
 */
export const VIDEO_02_AUDIO = {
  voiceoverSrc: "audio/pc-20261130-daily-002-voiceover.mp3",
  musicSrc: "music/tech-editorial-bed-40s.wav",
  musicVolume: 0.06,
  sfx: {
    whoosh: "sfx/whoosh.wav",
    pop: "sfx/pop.wav",
    click: "sfx/click.wav",
    impact: "sfx/impact.wav",
    chime: "sfx/chime.wav",
    volume: 0.18,
  },
} as const;

/**
 * Helper para generar timestamps palabra por palabra proporcionales a la longitud silabica
 * dentro de los intervalos exactos detectados por silencedetect en voiceover.mp3.
 */
const buildPhrase = (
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

/**
 * Subtitulos karaoke palabra por palabra (Work Sans SemiBold + resaltado #7C3AED)
 * sincronizados con los bloques reales de habla de voiceover.mp3 (45.32s).
 */
export const VIDEO_02_CAPTIONS: CaptionPhrase[] = [
  buildPhrase("p1", 50, 1500, "¿Qué necesita tu negocio?"),
  buildPhrase("p2a", 2360, 4700, "¿Tenés un negocio y querés llevarlo al mundo digital,"),
  buildPhrase("p2b", 4700, 7060, "pero no sabés por dónde empezar?"),
  buildPhrase("p3a", 7580, 10500, "Quizás necesitás una página web para mostrar tus servicios,"),
  buildPhrase("p3b", 10500, 13460, "presentar tu marca y recibir consultas."),
  buildPhrase("p4a", 13850, 16300, "O una tienda online para exhibir tus productos,"),
  buildPhrase("p4b", 16300, 18770, "recibir pedidos y vender por Internet."),
  buildPhrase("p5a", 19250, 21500, "También puede que necesites una aplicación"),
  buildPhrase("p5b", 21500, 23760, "para ofrecer funcionalidades a tus clientes."),
  buildPhrase("p6a", 24210, 26550, "¿Y si querés organizar las ventas,"),
  buildPhrase("p6b", 26550, 28870, "administrar clientes o controlar tu negocio?"),
  buildPhrase("p7", 29420, 32680, "Entonces, quizás necesitás un sistema personalizado."),
  buildPhrase("p8a", 33140, 35700, "Cada negocio tiene necesidades diferentes"),
  buildPhrase("p8b", 35700, 38230, "y no existe una única solución para todos."),
  buildPhrase("p9a", 38640, 41150, "En Playcomun desarrollamos soluciones digitales"),
  buildPhrase("p9b", 41150, 43660, "pensadas para hacer crecer tu negocio."),
  buildPhrase("p10", 44070, 45320, "¿Vos cuál necesitás?"),
];
