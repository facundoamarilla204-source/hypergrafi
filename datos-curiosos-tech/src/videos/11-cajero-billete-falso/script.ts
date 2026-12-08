export const CAJERO_BILLETE_CONFIG = {
  id: "Tech11CajeroBilleteFalso",
  title: "¿Cómo sabe un cajero si un billete es falso?",
  fps: 60,
  totalFrames: 2285, // 38.08s a 60fps (audio de 37.33s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/cajero-billete-falso-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en cajero-billete-falso-voice.mp3
export const CAJERO_BILLETE_SCENES = {
  scene1AtmMystery: {
    id: "Scene1AtmMystery",
    from: 0,
    durationInFrames: 511, // 0.00s a 8.52s (pausa natural en 8.27s-8.75s)
  },
  scene2RollerTunnel: {
    id: "Scene2RollerTunnel",
    from: 511,
    durationInFrames: 385, // 8.52s a 14.93s (pausa natural en 14.71s-15.17s)
  },
  scene3UvInfraredPaper: {
    id: "Scene3UvInfraredPaper",
    from: 896,
    durationInFrames: 427, // 14.93s a 22.05s (pausa natural en 21.82s-22.27s)
  },
  scene4MagneticInkThread: {
    id: "Scene4MagneticInkThread",
    from: 1323,
    durationInFrames: 372, // 22.05s a 28.25s (pausa natural en 28.06s-28.44s)
  },
  scene5OfficialTemplateMatch: {
    id: "Scene5OfficialTemplateMatch",
    from: 1695,
    durationInFrames: 446, // 28.25s a 35.68s (pausa natural en 35.49s-35.87s)
  },
  scene6OutroCTA: {
    id: "Scene6OutroCTA",
    from: 2141,
    durationInFrames: 144, // 35.68s a 38.08s (voz termina en 37.33s + respiro final)
  },
} as const;
