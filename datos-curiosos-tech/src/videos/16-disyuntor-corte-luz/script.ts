export const DISYUNTOR_CORTE_LUZ_CONFIG = {
  id: "Tech16DisyuntorCorteLuz",
  title: "¿Por qué salta el disyuntor y corta toda la luz en 0.03s?",
  fps: 60,
  totalFrames: 3230, // 53.83s @ 60fps (audio de 53.08s + 0.75s de respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/disyuntor-corte-luz-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en disyuntor-corte-luz-voice.mp3
export const DISYUNTOR_CORTE_LUZ_SCENES = {
  scene1BlackoutHook: {
    id: "Scene1BlackoutHook",
    from: 0,
    durationInFrames: 654, // 0.00s – 10.90s
  },
  scene2TermicaVsDisyuntor: {
    id: "Scene2TermicaVsDisyuntor",
    from: 654,
    durationInFrames: 674, // 10.90s – 22.13s
  },
  scene3ToroidBodyguard: {
    id: "Scene3ToroidBodyguard",
    from: 1328,
    durationInFrames: 300, // 22.13s – 27.14s
  },
  scene4CountInAndOut: {
    id: "Scene4CountInAndOut",
    from: 1628,
    durationInFrames: 495, // 27.14s – 35.38s
  },
  scene5PerfectBalance: {
    id: "Scene5PerfectBalance",
    from: 2123,
    durationInFrames: 368, // 35.38s – 41.51s
  },
  scene6BodyLeakageCutoff: {
    id: "Scene6BodyLeakageCutoff",
    from: 2491,
    durationInFrames: 597, // 41.51s – 51.47s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 3088,
    durationInFrames: 142, // 51.47s – 53.83s
  },
} as const;

export const CROSS_SECTION_PALETTE = {
  bgDeep: "#0F172A",
  bgStageNight: "#131C31",
  wallExterior: "#293548",
  wallInteriorWarm: "#2B2538",
  wallKitchen: "#233044",
  wallBedroom: "#262842",
  wallLiving: "#2B283E",
  floorWood: "#4A3528",
  floorTile: "#2C3A4E",
  warmLamp: "#FDE68A",
  warmAmber: "#F59E0B",
  mint: "#34D399",
  cyan: "#38BDF8",
  coral: "#FF6B4A",
  textWhite: "#F8FAFC",
  textMuted: "#94A3B8",
} as const;
