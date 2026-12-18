import type { BaseVideoProps } from "../../shared/types";

export const VIDEO2_FALLBACK_DURATION_SEC = 66;

export const VIDEO2_DEFAULT_PROPS: BaseVideoProps = {
  seriesBadge: "UN MINUTO CON DIOS",
  voiceoverSrc: "videos/video2/audio.mp3",
  musicSrc: "videos/video2/musica.mp3",
  musicVolume: 0.12,
  musicFadeInSec: 1.8,
  musicFadeOutSec: 2.0,
  verseReference: "1 Samuel 17:45",
  verseQuote: "«Yo vengo a ti en el nombre de Jehová de los ejércitos.»",
  highlightKeywords: [
    "gigante",
    "Goliat",
    "miedo",
    "David",
    "fe",
    "piedra",
    "victoria",
    "Dios",
    "Amén",
  ],
  subtitles: [
    // Escena 1 (0s - 19.1s): El miedo ante el gigante
    { startSec: 0.0, endSec: 1.75, text: "¿Alguna vez sentiste que" },
    { startSec: 1.75, endSec: 3.38, text: "el problema que tenés enfrente" },
    { startSec: 3.55, endSec: 5.95, text: "es demasiado gigante para vos?" },
    { startSec: 7.7, endSec: 9.25, text: "Durante cuarenta días," },
    { startSec: 9.4, endSec: 11.65, text: "un guerrero gigante llamado Goliat" },
    { startSec: 11.85, endSec: 13.95, text: "desafió al ejército de Israel." },
    { startSec: 14.5, endSec: 16.65, text: "Nadie se animaba a enfrentarlo." },
    { startSec: 17.05, endSec: 18.5, text: "Todos tenían miedo." },

    // Escena 2 (19.1s - 34.0s): La fe de David
    { startSec: 19.3, endSec: 20.9, text: "Hasta que apareció David," },
    { startSec: 21.25, endSec: 22.85, text: "un joven pastor," },
    { startSec: 22.85, endSec: 24.65, text: "sin armadura, sin espada," },
    { startSec: 25.05, endSec: 26.8, text: "armado solo con una honda," },
    { startSec: 27.0, endSec: 28.6, text: "cinco piedras lisas" },
    { startSec: 28.85, endSec: 31.45, text: "y una fe inquebrantable en Dios." },
    { startSec: 31.85, endSec: 33.8, text: "Goliat se burló al verlo," },

    // Escena 3 (34.0s - 43.2s): El lanzamiento
    { startSec: 34.1, endSec: 36.55, text: "pero David no retrocedió ni un paso." },
    { startSec: 36.9, endSec: 38.0, text: "Corrió hacia él," },
    { startSec: 38.15, endSec: 39.95, text: "giró su honda con fuerza" },
    { startSec: 39.95, endSec: 41.95, text: "y lanzó una sola piedra." },

    // Escena 4 (43.2s - 49.6s): La caída de Goliat
    { startSec: 42.3, endSec: 44.3, text: "Esa piedra dio justo" },
    { startSec: 44.3, endSec: 46.05, text: "en la frente del gigante," },
    { startSec: 46.3, endSec: 47.15, text: "y Goliat" },
    { startSec: 47.25, endSec: 49.15, text: "cayó derrotado al suelo." },

    // Escena 5 (49.6s - 65.23s): Victoria y cierre
    { startSec: 49.8, endSec: 51.65, text: "No importa qué tan grande" },
    { startSec: 51.65, endSec: 53.75, text: "sea el gigante que hoy te frena." },
    { startSec: 54.15, endSec: 55.8, text: "Cuando vas de la mano de Dios," },
    { startSec: 56.05, endSec: 57.95, text: "la victoria ya es tuya." },
    { startSec: 58.4, endSec: 60.2, text: "Escribí Amén en los comentarios" },
    { startSec: 60.2, endSec: 61.8, text: "si crees en Él," },
    { startSec: 62.05, endSec: 64.95, text: "y compartilo con alguien que necesite fuerzas." },
  ],
};
