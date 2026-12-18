export const PRIMERA_WEBCAM_CONFIG = {
  id: "Tech22PrimeraWebcamCafetera",
  title: "La primera webcam de la historia se inventó para vigilar una cafetera",
  fps: 60,
  totalFrames: 3007, // 50.12s a 60fps (audio de 49.36s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/primera-webcam-cafetera-voice.mp3",
    volume: 1,
  },
  elevenLabs: {
    voiceId: "htFfPSZGJwjBv1CL0aMD",
    model: "eleven_v4_turbo",
    speed: 1.05,
  },
} as const;

// Tiempos sincronizados con los 7 párrafos detectados en primera-webcam-cafetera-voice.mp3
export const PRIMERA_WEBCAM_SCENES = {
  scene1StreamingToCoffeeHook: {
    id: "Scene1StreamingToCoffeeHook",
    from: 0,
    durationInFrames: 573, // 0.00s a 9.55s
  },
  scene2CambridgeThreeFloors: {
    id: "Scene2CambridgeThreeFloors",
    from: 573,
    durationInFrames: 551, // 9.55s a 18.73s
  },
  scene3EmptyCarafeDrama: {
    id: "Scene3EmptyCarafeDrama",
    from: 1124,
    durationInFrames: 381, // 18.73s a 25.08s
  },
  scene4FirstWebcamSetup: {
    id: "Scene4FirstWebcamSetup",
    from: 1505,
    durationInFrames: 375, // 25.08s a 31.33s
  },
  scene5BwFeedThreePerMin: {
    id: "Scene5BwFeedThreePerMin",
    from: 1880,
    durationInFrames: 454, // 31.33s a 38.90s
  },
  scene6GlobalCoffeeCam1993: {
    id: "Scene6GlobalCoffeeCam1993",
    from: 2334,
    durationInFrames: 523, // 38.90s a 47.62s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2857,
    durationInFrames: 150, // 47.62s a 50.12s
  },
} as const;

export const WEBCAM_STAGE_PALETTE = {
  bgDeep: "#0F172A",
  bgStageNight: "#131C31",
  brickDark: "#4B2E2B",
  wallWarm: "#2B253A",
  wallBreakRoom: "#2F2A3E",
  woodFloor: "#5C3D2E",
  tableWood: "#7C533D",
  coffeeDark: "#3B1F14",
  coffeeRich: "#6F3E28",
  mint: "#34D399",
  cyan: "#38BDF8",
  coral: "#FF6B4A",
  amber: "#FBBF24",
  warmLamp: "#FDE68A",
  textWhite: "#F8FAFC",
  textMuted: "#94A3B8",
} as const;
