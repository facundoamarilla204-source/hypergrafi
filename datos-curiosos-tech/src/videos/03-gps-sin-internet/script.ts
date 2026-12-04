export const GPS_CONFIG = {
  id: "Tech03GpsSinInternet",
  title: "¿Cómo sabe dónde estás sin internet?",
  fps: 60,
  totalFrames: 2088, // 34.8s a 60fps (audio de 34.27s + respiro final)
  voiceover: {
    enabled: true,
    src: "audio/gps-sin-internet-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en gps-sin-internet-voice.mp3
export const GPS_SCENES = {
  scene1NoSignal: {
    id: "Scene1NoSignal",
    from: 0,
    durationInFrames: 339, // 0.00s a 5.65s (pausa natural en 5.25s-6.08s)
  },
  scene2OnlyListens: {
    id: "Scene2OnlyListens",
    from: 339,
    durationInFrames: 438, // 5.65s a 12.95s (pausa natural en 12.66s-13.23s)
  },
  scene3Satellites: {
    id: "Scene3Satellites",
    from: 777,
    durationInFrames: 405, // 12.95s a 19.70s (pausa natural en 19.46s-19.90s)
  },
  scene4TimeDistance: {
    id: "Scene4TimeDistance",
    from: 1182,
    durationInFrames: 468, // 19.70s a 27.50s (pausa natural en 27.24s-27.80s)
  },
  scene5Triangulation: {
    id: "Scene5Triangulation",
    from: 1650,
    durationInFrames: 438, // 27.50s a 34.80s (audio termina en 34.27s)
  },
} as const;
