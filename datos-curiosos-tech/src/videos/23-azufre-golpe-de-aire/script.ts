export interface TimedWord {
  w: string;
  s: number; // start frame relative to scene start
  e: number; // end frame relative to scene start
  highlight?: boolean;
}

export interface SubtitleChunk {
  from: number; // relative to scene start
  to: number; // relative to scene start
  words: TimedWord[];
}

export const AZUFRE_CONFIG = {
  id: "Tech23AzufreGolpeDeAire",
  title: "¿Por qué se parte la barrita de azufre cuando te agarra aire?",
  fps: 60,
  totalFrames: 3120, // 52.0s a 60fps (audio 51.12s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/azufre-golpe-de-aire-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const AZUFRE_SCENES = {
  scene1LivingHook: {
    id: "Scene1LivingHook",
    from: 0,
    durationInFrames: 452, // 0.00s - 7.53s
  },
  scene2CrackCelebration: {
    id: "Scene2CrackCelebration",
    from: 452,
    durationInFrames: 504, // 7.53s - 15.93s
  },
  scene3MuscleXray: {
    id: "Scene3MuscleXray",
    from: 956,
    durationInFrames: 544, // 15.93s - 25.00s
  },
  scene4KeyQuestion: {
    id: "Scene4KeyQuestion",
    from: 1500,
    durationInFrames: 238, // 25.00s - 28.97s
  },
  scene5ThermalShock: {
    id: "Scene5ThermalShock",
    from: 1738,
    durationInFrames: 628, // 28.97s - 39.43s
  },
  scene6PhysicsAndRelief: {
    id: "Scene6PhysicsAndRelief",
    from: 2366,
    durationInFrames: 622, // 39.43s - 49.80s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2988,
    durationInFrames: 132, // 49.80s - 52.00s
  },
} as const;

export const AZUFRE_SUBTITLES: Record<
  Exclude<keyof typeof AZUFRE_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  scene1LivingHook: [
    {
      from: 0,
      to: 166,
      words: [
        { w: "En", s: 0, e: 7 },
        { w: "Argentina,", s: 10, e: 58, highlight: true },
        { w: "si", s: 62, e: 67 },
        { w: "te", s: 70, e: 74 },
        { w: "levantás", s: 82, e: 96 },
        { w: "con", s: 101, e: 106 },
        { w: "el", s: 108, e: 112 },
        { w: "cuello", s: 115, e: 130, highlight: true },
        { w: "duro,", s: 134, e: 163, highlight: true },
      ],
    },
    {
      from: 166,
      to: 256,
      words: [
        { w: "te", s: 168, e: 173 },
        { w: "dicen", s: 178, e: 187 },
        { w: "que", s: 192, e: 196 },
        { w: "te", s: 197, e: 202 },
        { w: "agarró", s: 204, e: 221, highlight: true },
        { w: "aire", s: 226, e: 245, highlight: true },
      ],
    },
    {
      from: 256,
      to: 452,
      words: [
        { w: "y", s: 259, e: 264 },
        { w: "al", s: 269, e: 274 },
        { w: "toque", s: 283, e: 298 },
        { w: "te", s: 302, e: 307 },
        { w: "pasan", s: 312, e: 326 },
        { w: "una", s: 331, e: 336 },
        { w: "barrita", s: 341, e: 360, highlight: true },
        { w: "de", s: 362, e: 366 },
        { w: "azufre", s: 370, e: 389, highlight: true },
        { w: "por", s: 391, e: 395 },
        { w: "la", s: 398, e: 402 },
        { w: "espalda.", s: 403, e: 444 },
      ],
    },
  ],

  scene2CrackCelebration: [
    {
      from: 0,
      to: 145,
      words: [
        { w: "Y", s: 9, e: 13 },
        { w: "cuando", s: 14, e: 23 },
        { w: "la", s: 26, e: 30 },
        { w: "barra", s: 33, e: 42 },
        { w: "se", s: 47, e: 57 },
        { w: "parte", s: 66, e: 81, highlight: true },
        { w: "y", s: 83, e: 87 },
        { w: "hace", s: 88, e: 100 },
        { w: "ruido,", s: 102, e: 138, highlight: true },
      ],
    },
    {
      from: 145,
      to: 356,
      words: [
        { w: "todos", s: 148, e: 158 },
        { w: "celebran", s: 165, e: 186, highlight: true },
        { w: "porque", s: 191, e: 206 },
        { w: "supuestamente", s: 215, e: 268 },
        { w: "te", s: 278, e: 282 },
        { w: "sacó", s: 287, e: 304, highlight: true },
        { w: "el", s: 306, e: 311 },
        { w: "aire.", s: 321, e: 347, highlight: true },
      ],
    },
    {
      from: 356,
      to: 504,
      words: [
        { w: "Pero", s: 364, e: 374 },
        { w: "la", s: 376, e: 380 },
        { w: "ciencia", s: 383, e: 407, highlight: true },
        { w: "tiene", s: 412, e: 431 },
        { w: "otra", s: 436, e: 446 },
        { w: "explicación.", s: 450, e: 489, highlight: true },
      ],
    },
  ],

  scene3MuscleXray: [
    {
      from: 0,
      to: 266,
      words: [
        { w: "Lo", s: 14, e: 18 },
        { w: "que", s: 21, e: 25 },
        { w: "llamamos", s: 26, e: 47 },
        { w: "golpe", s: 52, e: 71 },
        { w: "de", s: 76, e: 81 },
        { w: "aire", s: 86, e: 105 },
        { w: "en", s: 110, e: 119 },
        { w: "realidad", s: 124, e: 148 },
        { w: "es", s: 153, e: 158 },
        { w: "una", s: 162, e: 167 },
        { w: "contractura", s: 172, e: 206, highlight: true },
        { w: "muscular:", s: 210, e: 263, highlight: true },
      ],
    },
    {
      from: 266,
      to: 380,
      words: [
        { w: "cuando", s: 268, e: 278 },
        { w: "pasás", s: 282, e: 297 },
        { w: "del", s: 302, e: 306 },
        { w: "calor", s: 311, e: 326, highlight: true },
        { w: "al", s: 330, e: 340 },
        { w: "frío,", s: 345, e: 378, highlight: true },
      ],
    },
    {
      from: 380,
      to: 544,
      words: [
        { w: "el", s: 381, e: 385 },
        { w: "músculo", s: 388, e: 407, highlight: true },
        { w: "se", s: 412, e: 417 },
        { w: "defiende", s: 422, e: 446 },
        { w: "tensándose", s: 455, e: 494, highlight: true },
        { w: "de", s: 496, e: 500 },
        { w: "golpe.", s: 503, e: 527, highlight: true },
      ],
    },
  ],

  scene4KeyQuestion: [
    {
      from: 0,
      to: 135,
      words: [
        { w: "¿Y", s: 17, e: 22 },
        { w: "por", s: 26, e: 36 },
        { w: "qué", s: 41, e: 46, highlight: true },
        { w: "se", s: 53, e: 60 },
        { w: "parte", s: 67, e: 76, highlight: true },
        { w: "la", s: 78, e: 82 },
        { w: "barrita", s: 84, e: 103, highlight: true },
        { w: "de", s: 106, e: 110 },
        { w: "azufre", s: 113, e: 132, highlight: true },
      ],
    },
    {
      from: 135,
      to: 238,
      words: [
        { w: "cuando", s: 137, e: 146 },
        { w: "te", s: 149, e: 153 },
        { w: "la", s: 156, e: 160 },
        { w: "pasan", s: 161, e: 175 },
        { w: "por", s: 180, e: 185 },
        { w: "la", s: 187, e: 191 },
        { w: "piel?", s: 194, e: 228, highlight: true },
      ],
    },
  ],

  scene5ThermalShock: [
    {
      from: 0,
      to: 266,
      words: [
        { w: "El", s: 9, e: 14 },
        { w: "azufre", s: 19, e: 48, highlight: true },
        { w: "es", s: 52, e: 57 },
        { w: "un", s: 60, e: 64 },
        { w: "mineral", s: 67, e: 86 },
        { w: "muy", s: 96, e: 105 },
        { w: "frágil", s: 110, e: 134, highlight: true },
        { w: "y", s: 144, e: 148 },
        { w: "reacciona", s: 151, e: 182 },
        { w: "al", s: 187, e: 192 },
        { w: "choque", s: 196, e: 206, highlight: true },
        { w: "térmico:", s: 211, e: 264, highlight: true },
      ],
    },
    {
      from: 266,
      to: 448,
      words: [
        { w: "al", s: 268, e: 273 },
        { w: "tocar", s: 278, e: 288 },
        { w: "tu", s: 292, e: 297 },
        { w: "piel", s: 302, e: 307, highlight: true },
        { w: "tibia,", s: 312, e: 340, highlight: true },
        { w: "que", s: 343, e: 347 },
        { w: "está", s: 350, e: 360 },
        { w: "a", s: 362, e: 366 },
        { w: "treinta", s: 369, e: 384, highlight: true },
        { w: "y", s: 387, e: 391 },
        { w: "seis", s: 393, e: 400, highlight: true },
        { w: "grados,", s: 403, e: 446, highlight: true },
      ],
    },
    {
      from: 448,
      to: 628,
      words: [
        { w: "se", s: 451, e: 456 },
        { w: "dilata", s: 458, e: 480, highlight: true },
        { w: "de", s: 484, e: 489 },
        { w: "forma", s: 496, e: 504 },
        { w: "despareja", s: 508, e: 537, highlight: true },
        { w: "y", s: 547, e: 551 },
        { w: "se", s: 552, e: 556 },
        { w: "quiebra", s: 561, e: 580, highlight: true },
        { w: "sola.", s: 585, e: 619, highlight: true },
      ],
    },
  ],

  scene6PhysicsAndRelief: [
    {
      from: 0,
      to: 196,
      words: [
        { w: "Ese", s: 10, e: 24 },
        { w: "ruido", s: 29, e: 39, highlight: true },
        { w: "seco", s: 44, e: 68, highlight: true },
        { w: "no", s: 77, e: 87 },
        { w: "es", s: 94, e: 101 },
        { w: "aire", s: 108, e: 116 },
        { w: "saliendo", s: 118, e: 140 },
        { w: "de", s: 142, e: 146 },
        { w: "tu", s: 149, e: 154 },
        { w: "cuerpo,", s: 159, e: 192 },
      ],
    },
    {
      from: 196,
      to: 328,
      words: [
        { w: "es", s: 200, e: 207 },
        { w: "pura", s: 212, e: 226 },
        { w: "física", s: 231, e: 250, highlight: true },
        { w: "de", s: 255, e: 259 },
        { w: "temperatura,", s: 260, e: 327, highlight: true },
      ],
    },
    {
      from: 328,
      to: 622,
      words: [
        { w: "aunque", s: 329, e: 351 },
        { w: "el", s: 356, e: 360 },
        { w: "masaje", s: 365, e: 384, highlight: true },
        { w: "suave", s: 389, e: 418, highlight: true },
        { w: "y", s: 420, e: 424 },
        { w: "el", s: 425, e: 429 },
        { w: "efecto", s: 432, e: 449, highlight: true },
        { w: "placebo", s: 452, e: 495, highlight: true },
        { w: "sí", s: 497, e: 504 },
        { w: "ayudan", s: 509, e: 528 },
        { w: "a", s: 533, e: 537 },
        { w: "que", s: 536, e: 540 },
        { w: "te", s: 543, e: 548 },
        { w: "sientas", s: 550, e: 567 },
        { w: "mejor.", s: 572, e: 620, highlight: true },
      ],
    },
  ],
};
