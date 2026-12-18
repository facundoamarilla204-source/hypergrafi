export const PRIMERA_WEB_CONFIG = {
  id: "Tech21PrimeraWebEnLinea",
  title: "La primera página web de la historia sigue en línea desde 1991",
  fps: 60,
  totalFrames: 3223, // 53.72s a 60fps (audio de 52.96s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/primera-web-en-linea-voice.mp3",
    volume: 1,
  },
  elevenLabs: {
    voiceId: "htFfPSZGJwjBv1CL0aMD",
    model: "eleven_v4_turbo",
    speed: 1.05,
  },
} as const;

// Tiempos sincronizados con los 7 párrafos detectados en primera-web-en-linea-voice.mp3
export const PRIMERA_WEB_SCENES = {
  scene1FirstWebHook: {
    id: "Scene1FirstWebHook",
    from: 0,
    durationInFrames: 596, // 0.00s a 9.93s
  },
  scene2CernOffice1991: {
    id: "Scene2CernOffice1991",
    from: 596,
    durationInFrames: 461, // 9.93s a 17.62s
  },
  scene3PlainTextBlueLinks: {
    id: "Scene3PlainTextBlueLinks",
    from: 1057,
    durationInFrames: 545, // 17.62s a 26.70s
  },
  scene4NextCubeWarningLabel: {
    id: "Scene4NextCubeWarningLabel",
    from: 1602,
    durationInFrames: 477, // 26.70s a 34.65s
  },
  scene5WorldWideConnect: {
    id: "Scene5WorldWideConnect",
    from: 2079,
    durationInFrames: 590, // 34.65s a 44.48s
  },
  scene6LivingMuseumOnline: {
    id: "Scene6LivingMuseumOnline",
    from: 2669,
    durationInFrames: 416, // 44.48s a 51.42s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 3085,
    durationInFrames: 138, // 51.42s a 53.72s
  },
} as const;

export const WEB_STAGE_PALETTE = {
  bgDeep: "#0F172A",
  bgStageNight: "#131C31",
  officeWall: "#232942",
  officeWood: "#5C3D2E",
  deskSurface: "#7C533D",
  nextCubeBlack: "#111827",
  nextCubeHighlight: "#334155",
  crtBezel: "#CBD5E1",
  crtScreen: "#E2E8F0",
  mint: "#34D399",
  cyan: "#38BDF8",
  electricBlue: "#3B82F6",
  amber: "#FBBF24",
  warmLamp: "#FDE68A",
  tapeRed: "#EF4444",
  textWhite: "#F8FAFC",
  textMuted: "#94A3B8",
} as const;
