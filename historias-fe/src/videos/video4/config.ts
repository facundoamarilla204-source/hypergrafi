import type { BaseVideoProps } from "../../shared/types";

export const VIDEO4_FALLBACK_DURATION_SEC = 56;

export const VIDEO4_SFX_PATHS = {
  vientoNoche: "videos/video4/sfx/viento-noche.mp3",
  aguaAbriendose: "videos/video4/sfx/agua-abriéndose.mp3",
  luzAmanecer: "videos/video4/sfx/luz-amanecer.mp3",
} as const;

export const VIDEO4_DEFAULT_PROPS: BaseVideoProps = {
  seriesBadge: "UN MINUTO CON DIOS",
  voiceoverSrc: "videos/video4/audio.mp3",
  musicSrc: "videos/video4/musica.mp3",
  musicVolume: 0.12,
  musicFadeInSec: 1.8,
  musicFadeOutSec: 2.0,
  verseReference: "Éxodo 14:13",
  verseQuote:
    "«No teman; quédense firmes y vean la salvación que el Señor obrará hoy.»",
  highlightKeywords: [
    "salida",
    "Mar Rojo",
    "miedo",
    "Moisés",
    "firmes",
    "salvación",
    "Dios",
    "partió",
    "tierra seca",
    "caminos",
    "Amén",
  ],
  /**
   * Synchronized directly with ElevenLabs convert_with_timestamps alignment
   * for public/videos/video4/audio.mp3 (55.28s, voice: El faraon, eleven_v4_turbo).
   */
  subtitles: [
    // Escena 1 (0.0s - 17.4s): Acorralados
    { startSec: 0.0, endSec: 2.35, text: "¿Alguna vez llegaste a un punto..." },
    { startSec: 2.4, endSec: 5.3, text: "donde mirás adelante y no ves salida?" },
    { startSec: 5.65, endSec: 8.2, text: "El pueblo de Israel estaba acorralado." },
    { startSec: 8.6, endSec: 11.0, text: "Adelante tenían el Mar Rojo." },
    { startSec: 11.04, endSec: 13.1, text: "Atrás, el ejército del faraón" },
    { startSec: 13.15, endSec: 15.1, text: "avanzando a toda velocidad." },
    { startSec: 15.55, endSec: 17.3, text: "El miedo los paralizó." },

    // Escena 2 (17.4s - 25.7s): La calma de Moisés
    { startSec: 17.5, endSec: 19.45, text: "Pero Moisés les dijo con calma:" },
    { startSec: 19.8, endSec: 21.05, text: "«No tengan miedo." },
    { startSec: 21.35, endSec: 23.08, text: "Quédense firmes y verán" },
    { startSec: 23.12, endSec: 25.7, text: "la salvación que Dios obrará hoy.»" },

    // Escena 3 (25.7s - 34.8s): El mar se abre
    { startSec: 25.75, endSec: 28.0, text: "Moisés levantó su vara sobre el agua." },
    { startSec: 28.38, endSec: 30.04, text: "Durante toda la noche," },
    { startSec: 30.08, endSec: 32.1, text: "un viento fuerte sopló..." },
    { startSec: 32.12, endSec: 34.72, text: "hasta que el mar se partió en dos." },

    // Escena 4 (34.8s - 41.35s): El cruce
    { startSec: 34.92, endSec: 37.64, text: "Se formaron dos muros gigantes de agua," },
    { startSec: 37.68, endSec: 39.68, text: "y el pueblo cruzó por tierra seca" },
    { startSec: 39.74, endSec: 41.05, text: "hasta la otra orilla." },

    // Escena 5 (41.35s - 55.28s): Reflexión y cierre
    { startSec: 41.5, endSec: 44.1, text: "Cuando creas que se te terminaron los caminos," },
    { startSec: 44.15, endSec: 46.12, text: "recordá que Dios puede abrir uno" },
    { startSec: 46.16, endSec: 48.2, text: "donde nadie más lo ve." },
    { startSec: 48.24, endSec: 50.45, text: "Escribí Amén en los comentarios" },
    { startSec: 50.52, endSec: 51.94, text: "si confiás en Él," },
    { startSec: 51.96, endSec: 53.6, text: "y compartilo con alguien que hoy" },
    { startSec: 53.65, endSec: 55.28, text: "necesite una salida." },
  ],
};
