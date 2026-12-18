import type { BaseVideoProps } from "../../shared/types";

export const VIDEO1_FALLBACK_DURATION_SEC = 68;

export const VIDEO1_DEFAULT_PROPS: BaseVideoProps = {
  seriesBadge: "UN MINUTO CON DIOS",
  voiceoverSrc: "videos/video1/audio.mp3",
  musicSrc: "videos/video1/musica.mp3",
  musicVolume: 0.12,
  musicFadeInSec: 1.8,
  musicFadeOutSec: 2.0,
  verseReference: "Marcos 4:39",
  verseQuote: "«Calla, enmudece.» Y cesó el viento, y se hizo grande bonanza.",
  highlightKeywords: [
    "Calla, enmudece",
    "silencio",
    "tormenta",
    "fe",
    "Amén",
  ],
  subtitles: [
    // Escena 1 (0s - 18.9s): La tormenta
    { startSec: 0.0, endSec: 1.75, text: "¿Alguna vez sentiste que" },
    { startSec: 1.75, endSec: 3.3, text: "los problemas te superan" },
    { startSec: 3.5, endSec: 5.8, text: "y que Dios está en silencio?" },
    { startSec: 6.6, endSec: 8.45, text: "Una noche, los discípulos" },
    { startSec: 8.45, endSec: 10.25, text: "cruzaban el mar en una barca." },
    { startSec: 10.65, endSec: 11.65, text: "De repente," },
    { startSec: 11.7, endSec: 13.85, text: "se desató una tormenta brutal." },
    { startSec: 14.35, endSec: 16.35, text: "Las olas golpeaban con fuerza" },
    { startSec: 16.35, endSec: 18.5, text: "y el agua empezaba a hundirlos." },

    // Escena 2 (18.9s - 32.0s): Jesús durmiendo
    { startSec: 18.95, endSec: 21.8, text: "Desesperados, buscaron a Jesús." },
    { startSec: 22.2, endSec: 23.4, text: "¿Y dónde estaba Él?" },
    { startSec: 23.75, endSec: 25.25, text: "Durmiendo tranquilo" },
    { startSec: 25.25, endSec: 26.85, text: "en la parte trasera de la barca." },
    { startSec: 27.35, endSec: 29.75, text: "Lo despertaron gritando: «¡Maestro," },
    { startSec: 29.85, endSec: 31.7, text: "¿no te importa que nos ahoguemos?»" },

    // Escena 3 (32.0s - 41.0s): "¡Calla, enmudece!"
    { startSec: 32.2, endSec: 33.5, text: "Jesús se levantó," },
    { startSec: 33.7, endSec: 35.5, text: "miró al viento furioso" },
    { startSec: 35.7, endSec: 37.65, text: "y solo dijo dos palabras:" },
    { startSec: 38.1, endSec: 40.2, text: "«Calla, enmudece»." },

    // Escena 4 (41.0s - 54.0s): El mar en calma
    { startSec: 40.85, endSec: 42.0, text: "Al instante," },
    { startSec: 42.05, endSec: 43.6, text: "el viento se detuvo" },
    { startSec: 44.05, endSec: 46.85, text: "y el mar quedó en calma." },
    { startSec: 47.5, endSec: 49.6, text: "Luego los miró y preguntó:" },
    { startSec: 50.1, endSec: 51.4, text: "¿Por qué tuvieron miedo?" },
    { startSec: 51.85, endSec: 53.35, text: "¿Todavía no tienen fe?" },

    // Escena 5 (54.0s - 67.71s): Reflexión y cierre
    { startSec: 54.1, endSec: 55.65, text: "No importa qué tan fuerte" },
    { startSec: 55.65, endSec: 57.25, text: "sea tu tormenta hoy." },
    { startSec: 57.6, endSec: 59.2, text: "Si Jesús está en tu barca," },
    { startSec: 59.2, endSec: 60.85, text: "no te vas a hundir." },
    { startSec: 61.15, endSec: 62.9, text: "Escribí Amén en los comentarios" },
    { startSec: 62.9, endSec: 64.55, text: "si confías en Él," },
    { startSec: 64.75, endSec: 67.55, text: "y compartilo con alguien hoy." },
  ],
};
