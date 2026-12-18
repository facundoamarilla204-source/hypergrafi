export const TOCADISCOS_VINILO_CONFIG = {
  id: "Tech14TocadiscosVinilo",
  title: "¿Cómo saca música un tocadiscos de un plástico?",
  fps: 60,
  totalFrames: 5034, // 83.90s a 60fps (audio de 83.15s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/tocadisco-vinilo-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con los 10 párrafos detectados en tocadisco-vinilo-voice.mp3
export const TOCADISCOS_VINILO_SCENES = {
  scene1TurntableHook: {
    id: "Scene1TurntableHook",
    from: 0,
    durationInFrames: 565, // 0.00s a 9.42s
  },
  scene2SpiralGrooveZoom: {
    id: "Scene2SpiralGrooveZoom",
    from: 565,
    durationInFrames: 619, // 9.42s a 19.73s
  },
  scene3FrozenSoundWaves: {
    id: "Scene3FrozenSoundWaves",
    from: 1184,
    durationInFrames: 570, // 19.73s a 29.23s
  },
  scene4DiamondNeedle: {
    id: "Scene4DiamondNeedle",
    from: 1754,
    durationInFrames: 502, // 29.23s a 37.60s
  },
  scene5NeedleVibration: {
    id: "Scene5NeedleVibration",
    from: 2256,
    durationInFrames: 543, // 37.60s a 46.65s
  },
  scene6CartridgeProblem: {
    id: "Scene6CartridgeProblem",
    from: 2799,
    durationInFrames: 454, // 46.65s a 54.22s
  },
  scene7MagnetCoilXray: {
    id: "Scene7MagnetCoilXray",
    from: 3253,
    durationInFrames: 561, // 54.22s a 63.57s
  },
  scene8StereoGrooveWalls: {
    id: "Scene8StereoGrooveWalls",
    from: 3814,
    durationInFrames: 569, // 63.57s a 73.05s
  },
  scene9AmplifierSpeaker: {
    id: "Scene9AmplifierSpeaker",
    from: 4383,
    durationInFrames: 507, // 73.05s a 81.50s
  },
  scene10OutroCTA: {
    id: "Scene10OutroCTA",
    from: 4890,
    durationInFrames: 144, // 81.50s a 83.90s
  },
} as const;
