import type { BaseVideoProps } from "../../shared/types";

export const VIDEO3_FALLBACK_DURATION_SEC = 59;

export const VIDEO3_DEFAULT_PROPS: BaseVideoProps = {
  seriesBadge: "UN MINUTO CON DIOS",
  voiceoverSrc: "videos/video3/audio.mp3",
  musicSrc: "videos/video3/musica.mp3",
  musicVolume: 0.12,
  musicFadeInSec: 1.8,
  musicFadeOutSec: 2.0,
  verseReference: "Daniel 6:22",
  verseQuote: "«Mi Dios envió su ángel, el cual cerró la boca de los leones.»",
  highlightKeywords: [
    "Dios",
    "Daniel",
    "orar",
    "leones",
    "ángel",
    "fiel",
    "imposible",
    "Amén",
    "fe",
  ],
  /**
   * Synchronized directly with ElevenLabs convert_with_timestamps alignment
   * for public/videos/video3/audio.mp3 (58.32s).
   */
  subtitles: [
    // Escena 1 (0s - 16.5s): El decreto injusto
    { startSec: 0.05, endSec: 1.4, text: "¿Qué harías si orar" },
    { startSec: 1.4, endSec: 3.05, text: "a Dios te costara" },
    { startSec: 3.05, endSec: 4.35, text: "la vida?" },
    { startSec: 4.4, endSec: 6.25, text: "Daniel era un hombre íntegro," },
    { startSec: 6.3, endSec: 7.8, text: "pero sus enemigos lograron" },
    { startSec: 7.8, endSec: 9.25, text: "que el rey firmara una ley:" },
    { startSec: 9.3, endSec: 11.25, text: "durante treinta días," },
    { startSec: 11.3, endSec: 13.45, text: "nadie podía orar a ningún dios," },
    { startSec: 13.5, endSec: 16.45, text: "bajo pena de ir a los leones." },

    // Escena 2 (16.5s - 25.8s): La fidelidad de Daniel
    { startSec: 16.5, endSec: 17.85, text: "Daniel lo sabía." },
    { startSec: 17.9, endSec: 19.75, text: "Aun así, fue a su casa," },
    { startSec: 19.8, endSec: 21.55, text: "abrió las ventanas" },
    { startSec: 21.55, endSec: 22.8, text: "mirando hacia Jerusalén..." },
    { startSec: 22.85, endSec: 24.5, text: "y se arrodilló a orar" },
    { startSec: 24.5, endSec: 25.75, text: "como todos los días." },

    // Escena 3 (25.8s - 34.8s): El foso sellado
    { startSec: 25.8, endSec: 27.45, text: "Por obedecer a Dios," },
    { startSec: 27.5, endSec: 29.05, text: "fue lanzado al foso de los leones" },
    { startSec: 29.1, endSec: 31.85, text: "y cerraron con una piedra enorme." },
    { startSec: 31.95, endSec: 34.75, text: "El rey no pudo dormir en toda la noche." },

    // Escena 4 (34.8s - 47.7s): El ángel y la respuesta al amanecer
    { startSec: 34.8, endSec: 36.45, text: "Al amanecer, corrió al foso" },
    { startSec: 36.45, endSec: 38.2, text: "y gritó angustiado:" },
    { startSec: 38.25, endSec: 40.5, text: "«¡Daniel! ¿Pudo tu Dios librarte?»" },
    { startSec: 40.6, endSec: 43.3, text: "Desde la oscuridad respondió en paz:" },
    { startSec: 43.35, endSec: 45.45, text: "«Mi Dios envió a su ángel," },
    { startSec: 45.45, endSec: 47.65, text: "y cerró la boca de los leones.»" },

    // Escena 5 (47.7s - 58.32s): Reflexión y cierre
    { startSec: 47.7, endSec: 49.65, text: "Cuando sos fiel a Dios en lo secreto," },
    { startSec: 49.7, endSec: 52.3, text: "Él te defiende en lo imposible." },
    { startSec: 52.4, endSec: 54.55, text: "Escribí Amén en los comentarios" },
    { startSec: 54.6, endSec: 55.9, text: "si confiás en su protección," },
    { startSec: 55.9, endSec: 58.3, text: "y compartilo con alguien que necesite fe hoy." },
  ],
};
