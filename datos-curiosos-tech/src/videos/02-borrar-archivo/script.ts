export const BORRAR_CONFIG = {
  id: "Tech02BorrarArchivo",
  title: "¿Se borra para siempre un archivo al vaciar la papelera?",
  fps: 60,
  totalFrames: 2310, // 38.5s a 60fps (audio de 38.03s + respiro final)
  voiceover: {
    enabled: true,
    src: "audio/borrar-achivo-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en borrar-achivo-voice.mp3
export const BORRAR_SCENES = {
  scene1Trash: {
    id: "Scene1TrashMyth",
    from: 0,
    durationInFrames: 528, // 0.0s a 8.8s (pausa natural en 8.50s-9.09s)
  },
  scene2Book: {
    id: "Scene2BookIndex",
    from: 528,
    durationInFrames: 468, // 8.8s a 16.6s (pausa natural en 16.38s-16.86s)
  },
  scene3RipIndex: {
    id: "Scene3RipIndex",
    from: 996,
    durationInFrames: 459, // 16.6s a 24.25s (pausa natural en 24.05s-24.46s)
  },
  scene4Recovery: {
    id: "Scene4Recovery",
    from: 1455,
    durationInFrames: 477, // 24.25s a 32.2s (pausa natural en 32.00s-32.39s)
  },
  scene5Overwrite: {
    id: "Scene5Overwrite",
    from: 1932,
    durationInFrames: 378, // 32.2s a 38.5s (audio termina en 38.03s)
  },
} as const;
