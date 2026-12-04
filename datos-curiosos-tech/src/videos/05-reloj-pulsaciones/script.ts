export const PULSE_WATCH_CONFIG = {
  id: "Tech05RelojPulsaciones",
  title: "¿Cómo mide tu pulso un reloj?",
  fps: 60,
  totalFrames: 2100, // 35.00s a 60fps (audio de 34.43s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/reloj-pulsaciones-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en reloj-pulsaciones-voice.mp3
export const PULSE_WATCH_SCENES = {
  scene1WristMystery: {
    id: "Scene1WristMystery",
    from: 0,
    durationInFrames: 474, // 0.00s a 7.90s (pausa natural en 7.54s-8.24s)
  },
  scene2GreenLeds: {
    id: "Scene2GreenLeds",
    from: 474,
    durationInFrames: 372, // 7.90s a 14.10s (pausa natural en 13.89s-14.35s)
  },
  scene3BloodAbsorbsGreen: {
    id: "Scene3BloodAbsorbsGreen",
    from: 846,
    durationInFrames: 450, // 14.10s a 21.60s (pausa natural en 21.40s-21.85s)
  },
  scene4OpticalSensor: {
    id: "Scene4OpticalSensor",
    from: 1296,
    durationInFrames: 330, // 21.60s a 27.10s (pausa natural en 26.89s-27.32s)
  },
  scene5RealtimeBpm: {
    id: "Scene5RealtimeBpm",
    from: 1626,
    durationInFrames: 345, // 27.10s a 32.85s (pausa natural en 32.68s-33.04s)
  },
  scene6OutroCTA: {
    id: "Scene6OutroCTA",
    from: 1971,
    durationInFrames: 129, // 32.85s a 35.00s ("Seguime para más datos" termina en 34.43s)
  },
} as const;
