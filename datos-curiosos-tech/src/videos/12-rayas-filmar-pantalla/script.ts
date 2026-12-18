export const RAYAS_PANTALLA_CONFIG = {
  id: "Tech12RayasFilmarPantalla",
  title: "¿Por qué salen rayas raras al filmar una pantalla?",
  fps: 60,
  totalFrames: 2652, // 44.20s a 60fps (audio de 43.47s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/rayas-filmar-pantalla-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en rayas-filmar-pantalla-voice.mp3
export const RAYAS_PANTALLA_SCENES = {
  scene1ScreenStripesMystery: {
    id: "Scene1ScreenStripesMystery",
    from: 0,
    durationInFrames: 550, // 0.00s a 9.17s (pausa natural en 8.89s-9.44s)
  },
  scene2ScreenRefreshSweep: {
    id: "Scene2ScreenRefreshSweep",
    from: 550,
    durationInFrames: 575, // 9.17s a 18.75s (pausa natural en 18.51s-18.99s)
  },
  scene3RollingShutterScan: {
    id: "Scene3RollingShutterScan",
    from: 1125,
    durationInFrames: 463, // 18.75s a 26.47s (pausa natural en 26.23s-26.68s)
  },
  scene4TwoGridsClash: {
    id: "Scene4TwoGridsClash",
    from: 1588,
    durationInFrames: 440, // 26.47s a 33.80s (pausa natural en 33.54s-34.07s)
  },
  scene5MoireFixTrick: {
    id: "Scene5MoireFixTrick",
    from: 2028,
    durationInFrames: 478, // 33.80s a 41.77s (pausa natural en 41.52s-42.00s)
  },
  scene6OutroCTA: {
    id: "Scene6OutroCTA",
    from: 2506,
    durationInFrames: 146, // 41.77s a 44.20s (voz termina en 43.47s + respiro final)
  },
} as const;
