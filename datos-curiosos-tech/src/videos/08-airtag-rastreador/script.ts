export const AIRTAG_RASTREADOR_CONFIG = {
  id: "Tech08AirtagRastreador",
  title: "¿Cómo te avisa dónde está sin tener internet?",
  fps: 60,
  totalFrames: 2400, // 40.00s a 60fps (audio de 39.39s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/airtag-rastreador-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en airtag-rastreador-voice.mp3
export const AIRTAG_RASTREADOR_SCENES = {
  scene1TrackerMystery: {
    id: "Scene1TrackerMystery",
    from: 0,
    durationInFrames: 579, // 0.00s a 9.65s (pausa natural en 9.38s-9.93s)
  },
  scene2CrowdNetwork: {
    id: "Scene2CrowdNetwork",
    from: 579,
    durationInFrames: 417, // 9.65s a 16.60s (pausa natural en 16.40s-16.80s)
  },
  scene3BluetoothPulse: {
    id: "Scene3BluetoothPulse",
    from: 996,
    durationInFrames: 430, // 16.60s a 23.77s (pausa natural en 23.53s-24.01s)
  },
  scene4PasserbyBridge: {
    id: "Scene4PasserbyBridge",
    from: 1426,
    durationInFrames: 474, // 23.77s a 31.67s (pausa natural en 31.50s-31.84s)
  },
  scene5PrivateMap: {
    id: "Scene5PrivateMap",
    from: 1900,
    durationInFrames: 360, // 31.67s a 37.67s (pausa natural en 37.52s-37.83s)
  },
  scene6OutroCTA: {
    id: "Scene6OutroCTA",
    from: 2260,
    durationInFrames: 140, // 37.67s a 40.00s (voz termina en 39.39s + respiro final)
  },
} as const;
