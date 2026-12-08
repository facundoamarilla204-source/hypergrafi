export const RAYAS_PANTALLA_CONFIG = {
  id: "Tech12RayasFilmarPantalla",
  title: "¿Por qué salen rayas raras al filmar una pantalla?",
  fps: 60,
  totalFrames: 1710, // 28.5s a 60fps (6 escenas: 5 explicativas + cierre CTA)
  voiceover: {
    enabled: false, // Cambiar a true cuando exista public/audio/rayas-filmar-pantalla-voice.mp3
    src: "audio/rayas-filmar-pantalla-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos iniciales listos para ajustar automáticamente con sync-audio.mjs (6 escenas)
export const RAYAS_PANTALLA_SCENES = {
  scene1ScreenStripesMystery: {
    id: "Scene1ScreenStripesMystery",
    from: 0,
    durationInFrames: 300, // 0.0s a 5.0s
  },
  scene2ScreenRefreshSweep: {
    id: "Scene2ScreenRefreshSweep",
    from: 300,
    durationInFrames: 330, // 5.0s a 10.5s
  },
  scene3RollingShutterScan: {
    id: "Scene3RollingShutterScan",
    from: 630,
    durationInFrames: 360, // 10.5s a 16.5s
  },
  scene4TwoGridsClash: {
    id: "Scene4TwoGridsClash",
    from: 990,
    durationInFrames: 330, // 16.5s a 22.0s
  },
  scene5MoireFixTrick: {
    id: "Scene5MoireFixTrick",
    from: 1320,
    durationInFrames: 270, // 22.0s a 26.5s
  },
  scene6OutroCTA: {
    id: "Scene6OutroCTA",
    from: 1590,
    durationInFrames: 120, // 26.5s a 28.5s
  },
} as const;
