export const MICROONDAS_CALOR_CONFIG = {
  id: "Tech18MicroondasCalor",
  title: "¿Cómo calienta el microondas sin calentar el aire?",
  fps: 60,
  totalFrames: 2911, // 48.52s a 60fps (audio de 47.76s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/microondas-calor-voice.mp3",
    volume: 1,
  },
  elevenLabs: {
    voiceId: "htFfPSZGJwjBv1CL0aMD",
    model: "eleven_v4_turbo",
    speed: 1.05,
  },
} as const;

// Tiempos sincronizados con los 7 párrafos detectados en microondas-calor-voice.mp3
export const MICROONDAS_CALOR_SCENES = {
  scene1HotPlateColdAirHook: {
    id: "Scene1HotPlateColdAirHook",
    from: 0,
    durationInFrames: 411, // 0.00s a 6.85s
  },
  scene2OvenVsMagnetron: {
    id: "Scene2OvenVsMagnetron",
    from: 411,
    durationInFrames: 489, // 6.85s a 15.00s
  },
  scene3InvisibleWaves: {
    id: "Scene3InvisibleWaves",
    from: 900,
    durationInFrames: 611, // 15.00s a 25.18s
  },
  scene4WaterMoleculesTarget: {
    id: "Scene4WaterMoleculesTarget",
    from: 1511,
    durationInFrames: 365, // 25.18s a 31.27s
  },
  scene5MolecularFrictionHeat: {
    id: "Scene5MolecularFrictionHeat",
    from: 1876,
    durationInFrames: 551, // 31.27s a 40.45s
  },
  scene6SoupVsEmptyPlate: {
    id: "Scene6SoupVsEmptyPlate",
    from: 2427,
    durationInFrames: 334, // 40.45s a 46.02s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2761,
    durationInFrames: 150, // 46.02s a 48.52s
  },
} as const;

export const MICROWAVE_STAGE_PALETTE = {
  bgDeep: "#0F172A",
  bgStageNight: "#131C31",
  kitchenWall: "#232640",
  kitchenBacksplash: "#2C3252",
  counterWood: "#5C3D2E",
  cabinetWood: "#3B281E",
  metalBody: "#334155",
  metalCavity: "#1B253A",
  mint: "#34D399",
  cyan: "#38BDF8",
  coral: "#FF6B4A",
  amber: "#FBBF24",
  warmLamp: "#FDE68A",
  textWhite: "#F8FAFC",
  textMuted: "#94A3B8",
} as const;
