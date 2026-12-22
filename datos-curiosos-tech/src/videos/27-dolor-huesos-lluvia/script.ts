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

export const HUESOS_LLUVIA_CONFIG = {
  id: "Tech27DolorHuesosLluvia",
  title: "¿Por qué duelen las rodillas antes de que llueva?",
  fps: 60,
  totalFrames: 2760, // 46.0s a 60fps (audio 44.96s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/dolor-huesos-lluvia-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const HUESOS_LLUVIA_SCENES = {
  scene1StormKneeHook: {
    id: "Scene1StormKneeHook",
    from: 0,
    durationInFrames: 516, // 0.00s - 8.60s
  },
  scene2MythBusting: {
    id: "Scene2MythBusting",
    from: 516,
    durationInFrames: 253, // 8.60s - 12.82s
  },
  scene3BarometerDrop: {
    id: "Scene3BarometerDrop",
    from: 769,
    durationInFrames: 344, // 12.82s - 18.55s
  },
  scene4KneeNormalPressure: {
    id: "Scene4KneeNormalPressure",
    from: 1113,
    durationInFrames: 412, // 18.55s - 25.42s
  },
  scene5TissueExpansion: {
    id: "Scene5TissueExpansion",
    from: 1525,
    durationInFrames: 420, // 25.42s - 32.42s
  },
  scene6NerveAlert: {
    id: "Scene6NerveAlert",
    from: 1945,
    durationInFrames: 512, // 32.42s - 40.95s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2457,
    durationInFrames: 303, // 40.95s - 46.00s
  },
} as const;

export const HUESOS_LLUVIA_SUBTITLES: Record<
  Exclude<keyof typeof HUESOS_LLUVIA_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 506f (scene from 0)
  scene1StormKneeHook: [
    {
      from: 0,
      to: 130,
      words: [
        { w: "¿Alguna", s: 0, e: 17 },
        { w: "vez", s: 19, e: 27 },
        { w: "escuchaste", s: 29, e: 62 },
        { w: "a", s: 65, e: 67 },
        { w: "alguien", s: 70, e: 82 },
        { w: "decir:", s: 89, e: 110 },
      ],
    },
    {
      from: 130,
      to: 315,
      words: [
        { w: "me", s: 134, e: 139 },
        { w: "duelen", s: 144, e: 158, highlight: true },
        { w: "las", s: 163, e: 168 },
        { w: "rodillas,", s: 175, e: 221, highlight: true },
        { w: "seguro", s: 226, e: 250 },
        { w: "va", s: 252, e: 254 },
        { w: "a", s: 257, e: 259 },
        { w: "llover?", s: 267, e: 302, highlight: true },
      ],
    },
    {
      from: 315,
      to: 516,
      words: [
        { w: "Aunque", s: 322, e: 336 },
        { w: "suene", s: 341, e: 350 },
        { w: "a", s: 353, e: 355 },
        { w: "mito", s: 360, e: 370 },
        { w: "de", s: 372, e: 374 },
        { w: "abuela,", s: 379, e: 413, highlight: true },
        { w: "tiene", s: 415, e: 427 },
        { w: "una", s: 430, e: 432 },
        { w: "explicación", s: 437, e: 470, highlight: true },
        { w: "real.", s: 480, e: 506, highlight: true },
      ],
    },
  ],

  // P2: 523f -> 768f (scene from 516 => local 7f -> 252f)
  scene2MythBusting: [
    {
      from: 0,
      to: 128,
      words: [
        { w: "No", s: 7, e: 12, highlight: true },
        { w: "es", s: 17, e: 19 },
        { w: "que", s: 22, e: 26 },
        { w: "tus", s: 29, e: 36 },
        { w: "huesos", s: 41, e: 55, highlight: true },
        { w: "adivinen", s: 60, e: 84 },
        { w: "el", s: 89, e: 94 },
        { w: "futuro", s: 98, e: 122, highlight: true },
      ],
    },
    {
      from: 128,
      to: 253,
      words: [
        { w: "ni", s: 132, e: 137 },
        { w: "que", s: 142, e: 146 },
        { w: "el", s: 151, e: 156 },
        { w: "agua", s: 161, e: 175, highlight: true },
        { w: "entre", s: 182, e: 190 },
        { w: "en", s: 192, e: 194 },
        { w: "tu", s: 199, e: 204 },
        { w: "cuerpo.", s: 209, e: 252, highlight: true },
      ],
    },
  ],

  // P3: 770f -> 1109f (scene from 769 => local 1f -> 340f)
  scene3BarometerDrop: [
    {
      from: 0,
      to: 164,
      words: [
        { w: "Lo", s: 1, e: 4 },
        { w: "que", s: 9, e: 13 },
        { w: "pasa", s: 20, e: 33 },
        { w: "es", s: 37, e: 47 },
        { w: "que,", s: 52, e: 66 },
        { w: "horas", s: 71, e: 85 },
        { w: "antes", s: 90, e: 105 },
        { w: "de", s: 107, e: 109 },
        { w: "una", s: 114, e: 119 },
        { w: "tormenta,", s: 124, e: 162, highlight: true },
      ],
    },
    {
      from: 164,
      to: 344,
      words: [
        { w: "la", s: 165, e: 167 },
        { w: "presión", s: 172, e: 191, highlight: true },
        { w: "atmosférica", s: 196, e: 229, highlight: true },
        { w: "del", s: 234, e: 239 },
        { w: "aire", s: 244, e: 258 },
        { w: "baja", s: 268, e: 282, highlight: true },
        { w: "de", s: 287, e: 289 },
        { w: "golpe.", s: 292, e: 340, highlight: true },
      ],
    },
  ],

  // P4: 1118f -> 1517f (scene from 1113 => local 5f -> 404f)
  scene4KneeNormalPressure: [
    {
      from: 0,
      to: 210,
      words: [
        { w: "Normalmente,", s: 5, e: 39 },
        { w: "la", s: 41, e: 44 },
        { w: "presión", s: 49, e: 68, highlight: true },
        { w: "del", s: 73, e: 77 },
        { w: "aire", s: 85, e: 92 },
        { w: "empuja", s: 97, e: 125, highlight: true },
        { w: "suavemente", s: 130, e: 169 },
        { w: "desde", s: 173, e: 183 },
        { w: "afuera", s: 188, e: 207, highlight: true },
      ],
    },
    {
      from: 210,
      to: 412,
      words: [
        { w: "y", s: 212, e: 217 },
        { w: "mantiene", s: 221, e: 241 },
        { w: "contenidos", s: 245, e: 284, highlight: true },
        { w: "a", s: 286, e: 289 },
        { w: "los", s: 291, e: 293 },
        { w: "tejidos", s: 298, e: 322, highlight: true },
        { w: "de", s: 325, e: 327 },
        { w: "tus", s: 332, e: 337 },
        { w: "articulaciones.", s: 341, e: 404, highlight: true },
      ],
    },
  ],

  // P5: 1531f -> 1944f (scene from 1525 => local 6f -> 419f)
  scene5TissueExpansion: [
    {
      from: 0,
      to: 238,
      words: [
        { w: "Cuando", s: 6, e: 21 },
        { w: "esa", s: 25, e: 30 },
        { w: "presión", s: 35, e: 54, highlight: true },
        { w: "baja,", s: 57, e: 88, highlight: true },
        { w: "el", s: 93, e: 97 },
        { w: "líquido", s: 102, e: 121, highlight: true },
        { w: "y", s: 124, e: 126 },
        { w: "los", s: 131, e: 136 },
        { w: "tejidos", s: 141, e: 160, highlight: true },
        { w: "un", s: 174, e: 184 },
        { w: "poco", s: 189, e: 198 },
        { w: "inflamados", s: 201, e: 237 },
      ],
    },
    {
      from: 238,
      to: 420,
      words: [
        { w: "se", s: 241, e: 246 },
        { w: "expanden", s: 251, e: 275, highlight: true },
        { w: "apenas", s: 280, e: 309 },
        { w: "un", s: 318, e: 328 },
        { w: "milímetro", s: 333, e: 361, highlight: true },
        { w: "hacia", s: 365, e: 371 },
        { w: "afuera.", s: 376, e: 419, highlight: true },
      ],
    },
  ],

  // P6: 1946f -> 2446f (scene from 1945 => local 1f -> 501f)
  scene6NerveAlert: [
    {
      from: 0,
      to: 204,
      words: [
        { w: "Ese", s: 1, e: 13 },
        { w: "cambio", s: 18, e: 28 },
        { w: "diminuto", s: 33, e: 71 },
        { w: "alcanza", s: 78, e: 105 },
        { w: "para", s: 109, e: 114 },
        { w: "apretar", s: 119, e: 138, highlight: true },
        { w: "los", s: 143, e: 148 },
        { w: "nervios", s: 153, e: 167, highlight: true },
        { w: "cercanos", s: 169, e: 201 },
      ],
    },
    {
      from: 204,
      to: 348,
      words: [
        { w: "y", s: 205, e: 208 },
        { w: "avisarte", s: 210, e: 239, highlight: true },
        { w: "que", s: 241, e: 244 },
        { w: "el", s: 249, e: 253 },
        { w: "clima", s: 258, e: 277, highlight: true },
        { w: "está", s: 285, e: 297 },
        { w: "cambiando,", s: 301, e: 345, highlight: true },
      ],
    },
    {
      from: 348,
      to: 512,
      words: [
        { w: "incluso", s: 349, e: 388 },
        { w: "antes", s: 397, e: 407, highlight: true },
        { w: "de", s: 409, e: 412 },
        { w: "que", s: 417, e: 421 },
        { w: "caiga", s: 424, e: 436 },
        { w: "la", s: 441, e: 445 },
        { w: "primera", s: 450, e: 465 },
        { w: "gota.", s: 474, e: 501, highlight: true },
      ],
    },
  ],
};
