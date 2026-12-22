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

export const CELULAR_ESCUCHA_CONFIG = {
  id: "Tech29ElCelularNosEscucha",
  title: "¿El celular te escucha cuando hablás?",
  fps: 60,
  totalFrames: 3200, // 53.33s a 60fps (audio 52.56s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/el-celular-nos-escucha-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const CELULAR_ESCUCHA_SCENES = {
  scene1CafeAdRain: {
    id: "Scene1CafeAdRain",
    from: 0,
    durationInFrames: 648, // 0.00s - 10.80s
  },
  scene2MicCrossedOut: {
    id: "Scene2MicCrossedOut",
    from: 648,
    durationInFrames: 425, // 10.80s - 17.88s
  },
  scene3GpsRadarMap: {
    id: "Scene3GpsRadarMap",
    from: 1073,
    durationInFrames: 422, // 17.88s - 24.92s
  },
  scene4DataCrossLink: {
    id: "Scene4DataCrossLink",
    from: 1495,
    durationInFrames: 542, // 24.92s - 33.95s
  },
  scene5FeedMicroSignals: {
    id: "Scene5FeedMicroSignals",
    from: 2037,
    durationInFrames: 452, // 33.95s - 41.48s
  },
  scene6AlgorithmBrain: {
    id: "Scene6AlgorithmBrain",
    from: 2489,
    durationInFrames: 407, // 41.48s - 48.27s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2896,
    durationInFrames: 304, // 48.27s - 53.33s
  },
} as const;

export const CELULAR_ESCUCHA_OUTRO_QUESTION_SUBTITLES: SubtitleChunk[] = [
  // P7 pregunta: 2904f -> 3062f (scene7 from 2896 => local 8f -> 166f)
  {
    from: 0,
    to: 168,
    words: [
      { w: "¿Qué", s: 8, e: 13 },
      { w: "fue", s: 15, e: 20 },
      { w: "lo", s: 22, e: 27 },
      { w: "más", s: 32, e: 42 },
      { w: "raro", s: 46, e: 56, highlight: true },
      { w: "que", s: 61, e: 66 },
      { w: "te", s: 68, e: 70 },
      { w: "apareció", s: 73, e: 94, highlight: true },
      { w: "después", s: 99, e: 109 },
      { w: "de", s: 114, e: 117 },
      { w: "hablarlo?", s: 120, e: 166, highlight: true },
    ],
  },
];

export const CELULAR_ESCUCHA_SUBTITLES: Record<
  Exclude<keyof typeof CELULAR_ESCUCHA_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 624f (scene from 0)
  scene1CafeAdRain: [
    {
      from: 0,
      to: 165,
      words: [
        { w: "Estabas", s: 0, e: 17 },
        { w: "hablando", s: 19, e: 43 },
        { w: "con", s: 48, e: 53 },
        { w: "un", s: 55, e: 58 },
        { w: "amigo", s: 62, e: 82 },
        { w: "sobre", s: 86, e: 101 },
        { w: "viajar", s: 106, e: 120, highlight: true },
        { w: "a", s: 122, e: 123 },
        { w: "Brasil.", s: 125, e: 154, highlight: true },
      ],
    },
    {
      from: 165,
      to: 350,
      words: [
        { w: "A", s: 173, e: 178 },
        { w: "los", s: 182, e: 187 },
        { w: "cinco", s: 192, e: 206 },
        { w: "minutos", s: 211, e: 230 },
        { w: "agarrás", s: 235, e: 254 },
        { w: "el", s: 257, e: 259 },
        { w: "celular", s: 264, e: 283, highlight: true },
        { w: "y", s: 288, e: 293 },
        { w: "¡pam!,", s: 307, e: 346, highlight: true },
      ],
    },
    {
      from: 350,
      to: 525,
      words: [
        { w: "anuncios", s: 353, e: 374, highlight: true },
        { w: "de", s: 379, e: 384 },
        { w: "vuelos", s: 389, e: 408, highlight: true },
        { w: "y", s: 410, e: 413 },
        { w: "hoteles", s: 418, e: 437, highlight: true },
        { w: "por", s: 442, e: 451 },
        { w: "todos", s: 461, e: 480 },
        { w: "lados.", s: 482, e: 518 },
      ],
    },
    {
      from: 525,
      to: 648,
      words: [
        { w: "¿El", s: 533, e: 538 },
        { w: "celular", s: 542, e: 562, highlight: true },
        { w: "te", s: 566, e: 571 },
        { w: "está", s: 576, e: 584 },
        { w: "escuchando?", s: 587, e: 624, highlight: true },
      ],
    },
  ],

  // P2: 662f -> 1056f (scene from 648 => local 14f -> 408f)
  scene2MicCrossedOut: [
    {
      from: 0,
      to: 296,
      words: [
        { w: "La", s: 14, e: 19 },
        { w: "respuesta", s: 31, e: 43 },
        { w: "corta", s: 48, e: 67 },
        { w: "es", s: 72, e: 82 },
        { w: "que", s: 86, e: 91 },
        { w: "casi", s: 96, e: 115 },
        { w: "nunca", s: 125, e: 144, highlight: true },
        { w: "necesitan", s: 146, e: 173 },
        { w: "prender", s: 178, e: 192 },
        { w: "tu", s: 197, e: 202 },
        { w: "micrófono", s: 206, e: 230, highlight: true },
        { w: "para", s: 235, e: 240 },
        { w: "lograr", s: 245, e: 259 },
        { w: "eso.", s: 264, e: 290 },
      ],
    },
    {
      from: 296,
      to: 425,
      words: [
        { w: "La", s: 302, e: 307 },
        { w: "verdad", s: 312, e: 336, highlight: true },
        { w: "es", s: 341, e: 350 },
        { w: "mucho", s: 360, e: 374 },
        { w: "más", s: 379, e: 384 },
        { w: "loca.", s: 389, e: 408, highlight: true },
      ],
    },
  ],

  // P3: 1085f -> 1478f (scene from 1073 => local 12f -> 405f)
  scene3GpsRadarMap: [
    {
      from: 0,
      to: 170,
      words: [
        { w: "Tus", s: 12, e: 21 },
        { w: "apps", s: 26, e: 45, highlight: true },
        { w: "saben", s: 55, e: 69 },
        { w: "dónde", s: 74, e: 89 },
        { w: "estás", s: 93, e: 108 },
        { w: "por", s: 113, e: 117 },
        { w: "el", s: 120, e: 122 },
        { w: "GPS", s: 127, e: 161, highlight: true },
      ],
    },
    {
      from: 170,
      to: 422,
      words: [
        { w: "y", s: 170, e: 175 },
        { w: "detectan", s: 185, e: 199 },
        { w: "que", s: 201, e: 204 },
        { w: "tu", s: 209, e: 213 },
        { w: "celular", s: 218, e: 237, highlight: true },
        { w: "estuvo", s: 242, e: 257 },
        { w: "al", s: 261, e: 266 },
        { w: "lado", s: 269, e: 281 },
        { w: "del", s: 285, e: 290 },
        { w: "celular", s: 295, e: 314 },
        { w: "de", s: 317, e: 319 },
        { w: "tu", s: 324, e: 329 },
        { w: "amigo", s: 333, e: 348, highlight: true },
        { w: "durante", s: 353, e: 372 },
        { w: "una", s: 377, e: 386 },
        { w: "hora.", s: 391, e: 405, highlight: true },
      ],
    },
  ],

  // P4: 1507f -> 2028f (scene from 1495 => local 12f -> 533f)
  scene4DataCrossLink: [
    {
      from: 0,
      to: 198,
      words: [
        { w: "Si", s: 12, e: 17 },
        { w: "tu", s: 19, e: 22 },
        { w: "amigo", s: 27, e: 36, highlight: true },
        { w: "buscó", s: 41, e: 55 },
        { w: "vuelos", s: 58, e: 75, highlight: true },
        { w: "en", s: 79, e: 84 },
        { w: "Google", s: 89, e: 108, highlight: true },
        { w: "o", s: 113, e: 118 },
        { w: "miró", s: 123, e: 134 },
        { w: "hoteles", s: 135, e: 156, highlight: true },
        { w: "ayer,", s: 166, e: 195 },
      ],
    },
    {
      from: 198,
      to: 332,
      words: [
        { w: "el", s: 199, e: 204 },
        { w: "algoritmo", s: 207, e: 233, highlight: true },
        { w: "cruza", s: 238, e: 257, highlight: true },
        { w: "los", s: 262, e: 267 },
        { w: "datos", s: 276, e: 286, highlight: true },
        { w: "y", s: 291, e: 294 },
        { w: "asume:", s: 297, e: 319 },
      ],
    },
    {
      from: 332,
      to: 542,
      words: [
        { w: "como", s: 339, e: 348 },
        { w: "están", s: 351, e: 363 },
        { w: "juntos,", s: 365, e: 401, highlight: true },
        { w: "probablemente", s: 408, e: 444 },
        { w: "planean", s: 449, e: 468 },
        { w: "viajar", s: 473, e: 487, highlight: true },
        { w: "juntos.", s: 492, e: 533, highlight: true },
      ],
    },
  ],

  // P5: 2045f -> 2472f (scene from 2037 => local 8f -> 435f)
  scene5FeedMicroSignals: [
    {
      from: 0,
      to: 215,
      words: [
        { w: "Además,", s: 8, e: 41 },
        { w: "las", s: 49, e: 56 },
        { w: "apps", s: 63, e: 70 },
        { w: "saben", s: 73, e: 85 },
        { w: "qué", s: 94, e: 99 },
        { w: "pausás,", s: 104, e: 147, highlight: true },
        { w: "qué", s: 149, e: 152 },
        { w: "mirás", s: 157, e: 171 },
        { w: "dos", s: 176, e: 181, highlight: true },
        { w: "veces", s: 185, e: 209, highlight: true },
      ],
    },
    {
      from: 215,
      to: 452,
      words: [
        { w: "y", s: 219, e: 224 },
        { w: "cuánto", s: 229, e: 248 },
        { w: "tiempo", s: 253, e: 267, highlight: true },
        { w: "te", s: 272, e: 277 },
        { w: "quedás", s: 279, e: 296 },
        { w: "en", s: 298, e: 301 },
        { w: "un", s: 303, e: 305 },
        { w: "posteo", s: 310, e: 334 },
        { w: "sin", s: 339, e: 349 },
        { w: "ni", s: 353, e: 358 },
        { w: "siquiera", s: 363, e: 392 },
        { w: "darle", s: 397, e: 411 },
        { w: "like.", s: 421, e: 435, highlight: true },
      ],
    },
  ],

  // P6: 2501f -> 2887f (scene from 2489 => local 12f -> 398f)
  scene6AlgorithmBrain: [
    {
      from: 0,
      to: 112,
      words: [
        { w: "No", s: 12, e: 17, highlight: true },
        { w: "te", s: 19, e: 21 },
        { w: "están", s: 26, e: 36 },
        { w: "escuchando", s: 41, e: 60 },
        { w: "la", s: 65, e: 69 },
        { w: "voz:", s: 74, e: 108, highlight: true },
      ],
    },
    {
      from: 112,
      to: 246,
      words: [
        { w: "están", s: 113, e: 127 },
        { w: "prediciendo", s: 134, e: 165, highlight: true },
        { w: "tu", s: 170, e: 180 },
        { w: "próximo", s: 182, e: 204 },
        { w: "pensamiento", s: 209, e: 242, highlight: true },
      ],
    },
    {
      from: 246,
      to: 407,
      words: [
        { w: "con", s: 247, e: 257 },
        { w: "tanta", s: 266, e: 281 },
        { w: "precisión", s: 285, e: 314, highlight: true },
        { w: "que", s: 319, e: 329 },
        { w: "parece", s: 336, e: 348 },
        { w: "brujería.", s: 353, e: 398, highlight: true },
      ],
    },
  ],
};
