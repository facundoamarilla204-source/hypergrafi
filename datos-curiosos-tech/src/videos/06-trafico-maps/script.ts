export const TRAFICO_MAPS_CONFIG = {
  id: "Tech06TraficoMaps",
  title: "¿Cómo sabe Google Maps si hay tráfico?",
  fps: 60,
  totalFrames: 2190, // 36.50s a 60fps (audio de 35.97s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/trafico-maps-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en trafico-maps-voice.mp3
export const TRAFICO_MAPS_SCENES = {
  scene1MapRedMystery: {
    id: "Scene1MapRedMystery",
    from: 0,
    durationInFrames: 474, // 0.00s a 7.90s (pausa natural en 7.58s-8.26s)
  },
  scene2PhonesOnStreet: {
    id: "Scene2PhonesOnStreet",
    from: 474,
    durationInFrames: 366, // 7.90s a 14.00s (pausa natural en 13.74s-14.20s)
  },
  scene3LocationSpeed: {
    id: "Scene3LocationSpeed",
    from: 840,
    durationInFrames: 384, // 14.00s a 20.40s (pausa natural en 20.17s-20.59s)
  },
  scene4CollectiveBrake: {
    id: "Scene4CollectiveBrake",
    from: 1224,
    durationInFrames: 336, // 20.40s a 26.00s (pausa natural en 25.83s-26.14s)
  },
  scene5RerouteGreen: {
    id: "Scene5RerouteGreen",
    from: 1560,
    durationInFrames: 498, // 26.00s a 34.30s (pausa natural en 34.15s-34.51s)
  },
  scene6OutroCTA: {
    id: "Scene6OutroCTA",
    from: 2058,
    durationInFrames: 132, // 34.30s a 36.50s ("Seguime para más datos" termina en 35.97s)
  },
} as const;
