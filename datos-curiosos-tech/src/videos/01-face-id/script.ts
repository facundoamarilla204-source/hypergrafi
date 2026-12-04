export const FACE_ID_CONFIG = {
  id: "Tech01FaceID",
  title: "Cómo te reconoce Face ID en total oscuridad",
  fps: 60,
  totalFrames: 1938, // 32.3s a 60fps (audio de 31.87s + respiro final)
  voiceover: {
    enabled: true,
    src: "audio/face-id-voicerover.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en face-id-voicerover.mp3
export const FACE_ID_SCENES = {
  scene1Hook: {
    id: "Scene1Hook",
    from: 0,
    durationInFrames: 300, // 0.0s a 5.0s (pausa natural en 4.62s-5.18s)
    figureCode: "FIG. 01 // LUZ VISIBLE",
    pill: "CÁMARA RGB TRADICIONAL • 0% VISIBILIDAD",
  },
  scene2Illuminator: {
    id: "Scene2Illuminator",
    from: 300,
    durationInFrames: 414, // 5.0s a 11.9s (pausa natural en 11.65s-12.12s)
    figureCode: "FIG. 02 // MÓDULO TRUEDEPTH",
    pill: "LUZ INFRARROJA • INVISIBLE AL OJO HUMANO",
  },
  scene3DotProjector: {
    id: "Scene3DotProjector",
    from: 714,
    durationInFrames: 462, // 11.9s a 19.6s (pausa natural en 19.36s-19.83s)
    figureCode: "FIG. 03 // TOPOGRAFÍA 3D",
    pill: "PROYECTOR DE PUNTOS • MAPA DE PROFUNDIDAD",
  },
  scene4NeuralEngine: {
    id: "Scene4NeuralEngine",
    from: 1176,
    durationInFrames: 336, // 19.6s a 25.2s (pausa natural en 25.01s-25.36s)
    figureCode: "FIG. 04 // NEURAL ENGINE",
    pill: "PROCESAMIENTO LOCAL • DATOS ENCRIPTADOS",
  },
  scene5Unlock: {
    id: "Scene5Unlock",
    from: 1512,
    durationInFrames: 426, // 25.2s a 32.3s (audio termina en 31.87s)
    figureCode: "FIG. 05 // VERIFICACIÓN",
    pill: "DESBLOQUEO VERIFICADO",
  },
} as const;
