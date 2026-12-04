export const CAMARA_TERMICA_CONFIG = {
  id: "Tech09CamaraTermica",
  title: "¿Cómo puede una cámara ver el calor?",
  fps: 60,
  totalFrames: 2574, // 42.90s a 60fps (audio de 42.27s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/Camara-termica-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en Camara-termica-voice.mp3
export const CAMARA_TERMICA_SCENES = {
  scene1DarkHeatMystery: {
    id: "Scene1DarkHeatMystery",
    from: 0,
    durationInFrames: 562, // 0.00s a 9.37s (pausa natural en 9.01s-9.71s)
  },
  scene2InfraredEmission: {
    id: "Scene2InfraredEmission",
    from: 562,
    durationInFrames: 478, // 9.37s a 17.33s (pausa natural en 17.04s-17.62s)
  },
  scene3BeyondVisibleLight: {
    id: "Scene3BeyondVisibleLight",
    from: 1040,
    durationInFrames: 387, // 17.33s a 23.78s (pausa natural en 23.53s-24.06s)
  },
  scene4MicroSensorsGrid: {
    id: "Scene4MicroSensorsGrid",
    from: 1427,
    durationInFrames: 543, // 23.78s a 32.83s (pausa natural en 32.59s-33.07s)
  },
  scene5ColorHeatmap: {
    id: "Scene5ColorHeatmap",
    from: 1970,
    durationInFrames: 464, // 32.83s a 40.57s (pausa natural en 40.35s-40.80s)
  },
  scene6OutroCTA: {
    id: "Scene6OutroCTA",
    from: 2434,
    durationInFrames: 140, // 40.57s a 42.90s (voz termina en 42.27s + respiro final)
  },
} as const;
