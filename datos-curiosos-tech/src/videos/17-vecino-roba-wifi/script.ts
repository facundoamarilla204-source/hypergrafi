export const VECINO_ROBA_WIFI_CONFIG = {
  id: "Tech17VecinoRobaWifi",
  title: "¿Cómo saber si tu vecino te roba el Wi-Fi?",
  fps: 60,
  totalFrames: 2990, // 49.83s @ 60fps (audio de 49.08s + 0.75s de respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/vecino-roba-wifi.voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en vecino-roba-wifi.voice.mp3
export const VECINO_ROBA_WIFI_SCENES = {
  scene1SlowWifiHook: {
    id: "Scene1SlowWifiHook",
    from: 0,
    durationInFrames: 508, // 0.00s – 8.47s
  },
  scene2WavesThroughWall: {
    id: "Scene2WavesThroughWall",
    from: 508,
    durationInFrames: 374, // 8.47s – 14.70s
  },
  scene3OfficialAppMethod: {
    id: "Scene3OfficialAppMethod",
    from: 882,
    durationInFrames: 470, // 14.70s – 22.54s
  },
  scene4BrowserAdminPanel: {
    id: "Scene4BrowserAdminPanel",
    from: 1352,
    durationInFrames: 485, // 22.54s – 30.62s
  },
  scene5DetectIntruder: {
    id: "Scene5DetectIntruder",
    from: 1837,
    durationInFrames: 405, // 30.62s – 37.36s
  },
  scene6ChangePasswordWpa3: {
    id: "Scene6ChangePasswordWpa3",
    from: 2242,
    durationInFrames: 604, // 37.36s – 47.44s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2846,
    durationInFrames: 144, // 47.44s – 49.83s
  },
} as const;

export const WIFI_STAGE_PALETTE = {
  bgDeep: "#0F172A",
  bgStageNight: "#131C31",
  homeLeftWall: "#272740",
  homeRightWall: "#1F2A3E",
  partyWall: "#334155",
  floorWood: "#4D3729",
  mint: "#34D399",
  cyan: "#38BDF8",
  coral: "#FF6B4A",
  amber: "#F59E0B",
  warmLamp: "#FDE68A",
  textWhite: "#F8FAFC",
  textMuted: "#94A3B8",
} as const;
