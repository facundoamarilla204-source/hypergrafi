export const CORRECTOR_TECLADO_CONFIG = {
  id: "Tech07CorrectorTeclado",
  title: "¿Cómo adivina el teclado lo que querés decir?",
  fps: 60,
  totalFrames: 2412, // 40.20s a 60fps (audio de 39.63s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/corrector-teclado-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en corrector-teclado-voice.mp3
export const CORRECTOR_TECLADO_SCENES = {
  scene1AutocorrectMystery: {
    id: "Scene1AutocorrectMystery",
    from: 0,
    durationInFrames: 474, // 0.00s a 7.90s (pausa natural en 7.56s-8.20s)
  },
  scene2TouchCoordinates: {
    id: "Scene2TouchCoordinates",
    from: 474,
    durationInFrames: 411, // 7.90s a 14.75s (pausa natural en 14.59s-14.92s)
  },
  scene3NeighborKeys: {
    id: "Scene3NeighborKeys",
    from: 885,
    durationInFrames: 588, // 14.75s a 24.55s (pausa natural en 24.31s-24.77s)
  },
  scene4SentenceContext: {
    id: "Scene4SentenceContext",
    from: 1473,
    durationInFrames: 387, // 24.55s a 31.00s (pausa natural en 30.76s-31.24s)
  },
  scene5InstantMatch: {
    id: "Scene5InstantMatch",
    from: 1860,
    durationInFrames: 420, // 31.00s a 38.00s (pausa natural en 37.81s-38.20s)
  },
  scene6OutroCTA: {
    id: "Scene6OutroCTA",
    from: 2280,
    durationInFrames: 132, // 38.00s a 40.20s ("Seguime para más datos" termina en 39.63s)
  },
} as const;
