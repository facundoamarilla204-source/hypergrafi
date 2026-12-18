export const ALARMA_ROPA_CONFIG = {
  id: "Tech13AlarmaRopaTienda",
  title: "¿Cómo funciona la alarma de ropa de las tiendas?",
  fps: 60,
  totalFrames: 4685, // 78.08s a 60fps (audio de 77.32s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/alarma-ropa-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con los 10 párrafos detectados en alarma-ropa-voice.mp3
export const ALARMA_ROPA_SCENES = {
  scene1DoorAlarmHook: {
    id: "Scene1DoorAlarmHook",
    from: 0,
    durationInFrames: 549, // 0.00s a 9.15s
  },
  scene2RigidTagXray: {
    id: "Scene2RigidTagXray",
    from: 549,
    durationInFrames: 392, // 9.15s a 15.68s
  },
  scene3MagneticAisle: {
    id: "Scene3MagneticAisle",
    from: 941,
    durationInFrames: 380, // 15.68s a 22.02s
  },
  scene4ResonanceEcho: {
    id: "Scene4ResonanceEcho",
    from: 1321,
    durationInFrames: 483, // 22.02s a 30.07s
  },
  scene5SirenDetection: {
    id: "Scene5SirenDetection",
    from: 1804,
    durationInFrames: 572, // 30.07s a 39.60s
  },
  scene6AdhesiveTags: {
    id: "Scene6AdhesiveTags",
    from: 2376,
    durationInFrames: 708, // 39.60s a 51.40s
  },
  scene7RfSpiralXray: {
    id: "Scene7RfSpiralXray",
    from: 3084,
    durationInFrames: 524, // 51.40s a 60.13s
  },
  scene8CheckoutDeactivate: {
    id: "Scene8CheckoutDeactivate",
    from: 3608,
    durationInFrames: 455, // 60.13s a 67.72s
  },
  scene9WhyStillBeeps: {
    id: "Scene9WhyStillBeeps",
    from: 4063,
    durationInFrames: 480, // 67.72s a 75.72s
  },
  scene10OutroCTA: {
    id: "Scene10OutroCTA",
    from: 4543,
    durationInFrames: 142, // 75.72s a 78.08s
  },
} as const;
