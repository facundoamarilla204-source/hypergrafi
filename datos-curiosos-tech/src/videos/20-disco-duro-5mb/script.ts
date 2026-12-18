export const DISCO_DURO_5MB_CONFIG = {
  id: "Tech20DiscoDuro5mb",
  title: "En 1956, guardar 5 MB pesaba más de una tonelada",
  fps: 60,
  totalFrames: 2839, // 47.32s a 60fps (audio de 46.56s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/disco-duro-5mb-voice.mp3",
    volume: 1,
  },
  elevenLabs: {
    voiceId: "htFfPSZGJwjBv1CL0aMD",
    model: "eleven_v4_turbo",
    speed: 1.05,
  },
} as const;

// Tiempos sincronizados con los 7 párrafos detectados en disco-duro-5mb-voice.mp3
export const DISCO_DURO_5MB_SCENES = {
  scene1ScaleHook: {
    id: "Scene1ScaleHook",
    from: 0,
    durationInFrames: 611, // 0.00s a 10.18s
  },
  scene2RamacOffice1956: {
    id: "Scene2RamacOffice1956",
    from: 611,
    durationInFrames: 359, // 10.18s a 16.17s
  },
  scene3FiftyPizzaPlatters: {
    id: "Scene3FiftyPizzaPlatters",
    from: 970,
    durationInFrames: 507, // 16.17s a 24.62s
  },
  scene4Spinning1200RpmArm: {
    id: "Scene4Spinning1200RpmArm",
    from: 1477,
    durationInFrames: 486, // 24.62s a 32.72s
  },
  scene5CraneWindowLift: {
    id: "Scene5CraneWindowLift",
    from: 1963,
    durationInFrames: 345, // 32.72s a 38.47s
  },
  scene6FiveMbOnePhoto: {
    id: "Scene6FiveMbOnePhoto",
    from: 2308,
    durationInFrames: 395, // 38.47s a 45.05s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2703,
    durationInFrames: 136, // 45.05s a 47.32s
  },
} as const;

export const RAMAC_STAGE_PALETTE = {
  bgDeep: "#0F172A",
  bgStageNight: "#131C31",
  officeWall: "#262B44",
  officeFloor: "#4C382A",
  ramacSteel: "#3B4B64",
  ramacTeal: "#2B5B6C",
  mint: "#34D399",
  cyan: "#38BDF8",
  coral: "#FF6B4A",
  amber: "#FBBF24",
  warmLamp: "#FDE68A",
  textWhite: "#F8FAFC",
  textMuted: "#94A3B8",
} as const;
