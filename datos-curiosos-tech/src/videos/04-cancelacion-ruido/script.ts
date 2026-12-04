export const ANC_CONFIG = {
  id: "Tech04CancelacionRuido",
  title: "¿Cómo borran el ruido tus auriculares?",
  fps: 60,
  totalFrames: 2130, // 35.5s a 60fps (audio de 35.00s + respiro final)
  voiceover: {
    enabled: true,
    src: "audio/cancelacion-ruido-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en cancelacion-ruido-voice.mp3
export const ANC_SCENES = {
  scene1BusMystery: {
    id: "Scene1BusMystery",
    from: 0,
    durationInFrames: 414, // 0.00s a 6.90s (pausa natural en 6.44s-7.40s)
  },
  scene2MoreSound: {
    id: "Scene2MoreSound",
    from: 414,
    durationInFrames: 453, // 6.90s a 14.45s (pausa natural en 14.14s-14.81s)
  },
  scene3ExternalMic: {
    id: "Scene3ExternalMic",
    from: 867,
    durationInFrames: 402, // 14.45s a 21.15s (pausa natural en 20.84s-21.44s)
  },
  scene4OppositeWave: {
    id: "Scene4OppositeWave",
    from: 1269,
    durationInFrames: 438, // 21.15s a 28.45s (pausa natural en 28.13s-28.74s)
  },
  scene5SilenceCancel: {
    id: "Scene5SilenceCancel",
    from: 1707,
    durationInFrames: 423, // 28.45s a 35.50s (audio termina en 35.00s)
  },
} as const;
