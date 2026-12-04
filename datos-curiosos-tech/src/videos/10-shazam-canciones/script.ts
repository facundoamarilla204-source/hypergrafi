export const SHAZAM_CANCIONES_CONFIG = {
  id: "Tech10ShazamCanciones",
  title: "¿Cómo adivina Shazam una canción entre tanto ruido?",
  fps: 60,
  totalFrames: 2365, // 39.42s a 60fps (audio de 38.69s + respiro final en el CTA)
  voiceover: {
    enabled: true,
    src: "audio/Shazam-voice.mp3",
    volume: 1,
  },
} as const;

// Tiempos sincronizados con las pausas naturales detectadas en Shazam-voice.mp3
export const SHAZAM_CANCIONES_SCENES = {
  scene1NoisyBarMystery: {
    id: "Scene1NoisyBarMystery",
    from: 0,
    durationInFrames: 511, // 0.00s a 8.52s (pausa natural en 8.15s-8.90s)
  },
  scene2SpectrogramMap: {
    id: "Scene2SpectrogramMap",
    from: 511,
    durationInFrames: 437, // 8.52s a 15.80s (pausa natural en 15.57s-16.03s)
  },
  scene3StrongestPeaks: {
    id: "Scene3StrongestPeaks",
    from: 948,
    durationInFrames: 483, // 15.80s a 23.85s (pausa natural en 23.63s-24.07s)
  },
  scene4AcousticConstellation: {
    id: "Scene4AcousticConstellation",
    from: 1431,
    durationInFrames: 355, // 23.85s a 29.77s (pausa natural en 29.54s-29.98s)
  },
  scene5MillionSongsMatch: {
    id: "Scene5MillionSongsMatch",
    from: 1786,
    durationInFrames: 439, // 29.77s a 37.08s (pausa natural en 36.92s-37.24s)
  },
  scene6OutroCTA: {
    id: "Scene6OutroCTA",
    from: 2225,
    durationInFrames: 140, // 37.08s a 39.42s (voz termina en 38.69s + respiro final)
  },
} as const;
