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

export const PUNTADA_CONFIG = {
  id: "Tech35PuntadaCostadoCorrer",
  title: "¿Por qué te da puntada en el costado cuando corrés?",
  fps: 60,
  totalFrames: 3545, // 59.08s @ 60fps (audio 57.20s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/puntada-costado-correr-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const PUNTADA_SCENES = {
  scene1HookPuntada: {
    id: "Scene1HookPuntada",
    from: 0,
    durationInFrames: 598, // 0.00s - 9.97s (P1: 0f -> 581f)
  },
  scene2MitoBazo: {
    id: "Scene2MitoBazo",
    from: 598,
    durationInFrames: 322, // 9.97s - 15.33s (P2: 614f -> 914f)
  },
  scene3DiafragmaLigamentos: {
    id: "Scene3DiafragmaLigamentos",
    from: 920,
    durationInFrames: 548, // 15.33s - 24.47s (P3: 926f -> 1454f)
  },
  scene4ReboteZancada: {
    id: "Scene4ReboteZancada",
    from: 1468,
    durationInFrames: 692, // 24.47s - 36.00s (P4: 1483f -> 2146f)
  },
  scene5AlertaDolor: {
    id: "Scene5AlertaDolor",
    from: 2160,
    durationInFrames: 441, // 36.00s - 43.35s (P5: 2174f -> 2592f)
  },
  scene6TrucoRespiracion: {
    id: "Scene6TrucoRespiracion",
    from: 2601,
    durationInFrames: 534, // 43.35s - 52.25s (P6: 2611f -> 3125f)
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 3135,
    durationInFrames: 410, // 52.25s - 59.08s (P7: 3144f -> 3432f + respiro CTA)
  },
} as const;

export const PUNTADA_OUTRO_QUESTION_SUBTITLES: SubtitleChunk[] = [
  // P7 pregunta: 3144f -> 3350f (scene7 from 3135 => local 9f -> 215f)
  {
    from: 0,
    to: 216,
    words: [
      { w: "¿Sos", s: 9, e: 19 },
      { w: "de", s: 21, e: 23 },
      { w: "los", s: 26, e: 28 },
      { w: "que", s: 33, e: 35 },
      { w: "se", s: 38, e: 43 },
      { w: "les", s: 47, e: 52 },
      { w: "clava", s: 57, e: 67, highlight: true },
      { w: "la", s: 71, e: 76 },
      { w: "puntada", s: 79, e: 100, highlight: true },
      { w: "apenas", s: 110, e: 139 },
      { w: "arrancan", s: 143, e: 163 },
      { w: "a", s: 164, e: 166 },
      { w: "correr?", s: 167, e: 215, highlight: true },
    ],
  },
];

export const PUNTADA_SUBTITLES: Record<
  Exclude<keyof typeof PUNTADA_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 581f (scene from 0)
  scene1HookPuntada: [
    {
      from: 0,
      to: 160,
      words: [
        { w: "Salís", s: 0, e: 19 },
        { w: "a", s: 22, e: 24 },
        { w: "correr,", s: 29, e: 67, highlight: true },
        { w: "van", s: 74, e: 82 },
        { w: "cinco", s: 91, e: 106 },
        { w: "minutos", s: 110, e: 139, highlight: true },
        { w: "y", s: 144, e: 149 },
      ],
    },
    {
      from: 160,
      to: 345,
      words: [
        { w: "de", s: 154, e: 158 },
        { w: "golpe", s: 163, e: 182 },
        { w: "te", s: 187, e: 192 },
        { w: "clavan", s: 194, e: 211 },
        { w: "un", s: 214, e: 216 },
        { w: "cuchillazo", s: 221, e: 259, highlight: true },
        { w: "abajo", s: 266, e: 274 },
        { w: "de", s: 278, e: 281 },
        { w: "las", s: 283, e: 288 },
        { w: "costillas.", s: 293, e: 338, highlight: true },
      ],
    },
    {
      from: 345,
      to: 598,
      words: [
        { w: "El", s: 350, e: 360 },
        { w: "clásico", s: 370, e: 398 },
        { w: "dolor", s: 403, e: 418, highlight: true },
        { w: "de", s: 422, e: 427 },
        { w: "bazo.", s: 434, e: 451, highlight: true },
        { w: "¿Qué", s: 480, e: 485 },
        { w: "pasa", s: 494, e: 509 },
        { w: "realmente", s: 514, e: 542 },
        { w: "ahí", s: 545, e: 552 },
        { w: "adentro?", s: 554, e: 581, highlight: true },
      ],
    },
  ],

  // P2: 614f -> 914f (scene from 598 => local 16f -> 316f)
  scene2MitoBazo: [
    {
      from: 0,
      to: 205,
      words: [
        { w: "Primero", s: 16, e: 31 },
        { w: "el", s: 36, e: 40 },
        { w: "mito:", s: 48, e: 84, highlight: true },
        { w: "casi", s: 86, e: 103 },
        { w: "nunca", s: 112, e: 127 },
        { w: "es", s: 132, e: 136 },
        { w: "tu", s: 141, e: 146 },
        { w: "bazo", s: 149, e: 156, highlight: true },
        { w: "explotando", s: 160, e: 199, highlight: true },
      ],
    },
    {
      from: 205,
      to: 322,
      words: [
        { w: "ni", s: 208, e: 213 },
        { w: "una", s: 218, e: 228 },
        { w: "falta", s: 232, e: 247, highlight: true },
        { w: "de", s: 252, e: 254 },
        { w: "aire", s: 256, e: 266, highlight: true },
        { w: "misteriosa.", s: 271, e: 316 },
      ],
    },
  ],

  // P3: 926f -> 1454f (scene from 920 => local 6f -> 534f)
  scene3DiafragmaLigamentos: [
    {
      from: 0,
      to: 220,
      words: [
        { w: "La", s: 6, e: 11 },
        { w: "explicación", s: 16, e: 45 },
        { w: "más", s: 50, e: 59 },
        { w: "aceptada", s: 64, e: 98 },
        { w: "es", s: 102, e: 107 },
        { w: "un", s: 112, e: 117 },
        { w: "tirón", s: 119, e: 136, highlight: true },
        { w: "en", s: 138, e: 141 },
        { w: "los", s: 146, e: 150 },
        { w: "ligamentos", s: 155, e: 179, highlight: true },
        { w: "que", s: 184, e: 189 },
        { w: "sostienen", s: 191, e: 213 },
      ],
    },
    {
      from: 220,
      to: 380,
      words: [
        { w: "tus", s: 218, e: 227 },
        { w: "órganos", s: 232, e: 256, highlight: true },
        { w: "—como", s: 266, e: 275 },
        { w: "el", s: 278, e: 280 },
        { w: "hígado", s: 285, e: 304, highlight: true },
        { w: "y", s: 306, e: 309 },
        { w: "el", s: 311, e: 314 },
        { w: "estómago—", s: 318, e: 366, highlight: true },
      ],
    },
    {
      from: 380,
      to: 548,
      words: [
        { w: "unidos", s: 371, e: 390 },
        { w: "al", s: 393, e: 395 },
        { w: "diafragma,", s: 402, e: 443, highlight: true },
        { w: "el", s: 446, e: 448 },
        { w: "músculo", s: 453, e: 477 },
        { w: "que", s: 479, e: 482 },
        { w: "te", s: 486, e: 491 },
        { w: "hace", s: 494, e: 501 },
        { w: "respirar.", s: 506, e: 534, highlight: true },
      ],
    },
  ],

  // P4: 1483f -> 2146f (scene from 1468 => local 15f -> 678f)
  scene4ReboteZancada: [
    {
      from: 0,
      to: 245,
      words: [
        { w: "Cuando", s: 15, e: 25 },
        { w: "corrés,", s: 30, e: 68 },
        { w: "cada", s: 71, e: 78 },
        { w: "zancada", s: 82, e: 116, highlight: true },
        { w: "hace", s: 118, e: 130 },
        { w: "rebotar", s: 135, e: 159, highlight: true },
        { w: "tus", s: 164, e: 174 },
        { w: "órganos", s: 176, e: 193, highlight: true },
        { w: "hacia", s: 198, e: 207 },
        { w: "abajo", s: 212, e: 231, highlight: true },
      ],
    },
    {
      from: 245,
      to: 420,
      words: [
        { w: "mientras", s: 236, e: 255 },
        { w: "tus", s: 260, e: 265 },
        { w: "pulmones", s: 270, e: 298, highlight: true },
        { w: "empujan", s: 308, e: 332 },
        { w: "el", s: 334, e: 337 },
        { w: "diafragma", s: 344, e: 366, highlight: true },
        { w: "hacia", s: 369, e: 375 },
        { w: "arriba.", s: 380, e: 414, highlight: true },
      ],
    },
    {
      from: 420,
      to: 692,
      words: [
        { w: "Si", s: 428, e: 433 },
        { w: "comiste", s: 438, e: 466, highlight: true },
        { w: "o", s: 469, e: 471 },
        { w: "tomaste", s: 476, e: 495 },
        { w: "mucho", s: 500, e: 514 },
        { w: "líquido", s: 517, e: 534, highlight: true },
        { w: "antes,", s: 538, e: 567 },
        { w: "el", s: 570, e: 572 },
        { w: "tirón", s: 577, e: 596, highlight: true },
        { w: "es", s: 601, e: 606 },
        { w: "todavía", s: 610, e: 634 },
        { w: "más", s: 639, e: 649 },
        { w: "fuerte.", s: 654, e: 678, highlight: true },
      ],
    },
  ],

  // P5: 2174f -> 2592f (scene from 2160 => local 14f -> 432f)
  scene5AlertaDolor: [
    {
      from: 0,
      to: 235,
      words: [
        { w: "Ese", s: 14, e: 24 },
        { w: "estiramiento", s: 29, e: 58, highlight: true },
        { w: "constante", s: 62, e: 101 },
        { w: "irrita", s: 110, e: 134, highlight: true },
        { w: "la", s: 137, e: 139 },
        { w: "membrana", s: 144, e: 168, highlight: true },
        { w: "que", s: 170, e: 173 },
        { w: "recubre", s: 178, e: 197 },
        { w: "tu", s: 202, e: 206 },
        { w: "abdomen", s: 209, e: 230 },
      ],
    },
    {
      from: 235,
      to: 441,
      words: [
        { w: "y", s: 240, e: 245 },
        { w: "manda", s: 252, e: 259 },
        { w: "una", s: 264, e: 269 },
        { w: "señal", s: 274, e: 288, highlight: true },
        { w: "aguda", s: 298, e: 322, highlight: true },
        { w: "de", s: 324, e: 326 },
        { w: "dolor", s: 331, e: 350, highlight: true },
        { w: "justo", s: 360, e: 377 },
        { w: "al", s: 379, e: 384 },
        { w: "costado.", s: 391, e: 432, highlight: true },
      ],
    },
  ],

  // P6: 2611f -> 3125f (scene from 2601 => local 10f -> 524f)
  scene6TrucoRespiracion: [
    {
      from: 0,
      to: 215,
      words: [
        { w: "El", s: 10, e: 15 },
        { w: "truco", s: 20, e: 34, highlight: true },
        { w: "rápido", s: 39, e: 53 },
        { w: "si", s: 58, e: 63 },
        { w: "te", s: 65, e: 68 },
        { w: "agarra", s: 73, e: 82 },
        { w: "corriendo:", s: 87, e: 145 },
        { w: "bajá", s: 147, e: 164, highlight: true },
        { w: "el", s: 166, e: 169 },
        { w: "ritmo,", s: 173, e: 212, highlight: true },
      ],
    },
    {
      from: 215,
      to: 410,
      words: [
        { w: "exhalá", s: 217, e: 236, highlight: true },
        { w: "profundo", s: 241, e: 265, highlight: true },
        { w: "cuando", s: 269, e: 279 },
        { w: "apoyás", s: 281, e: 298 },
        { w: "el", s: 303, e: 308 },
        { w: "pie", s: 313, e: 317, highlight: true },
        { w: "contrario", s: 327, e: 346, highlight: true },
        { w: "al", s: 349, e: 351 },
        { w: "lado", s: 356, e: 365 },
        { w: "que", s: 368, e: 370 },
        { w: "te", s: 375, e: 380 },
        { w: "duele", s: 385, e: 404 },
      ],
    },
    {
      from: 410,
      to: 534,
      words: [
        { w: "y", s: 413, e: 416 },
        { w: "apretá", s: 418, e: 442, highlight: true },
        { w: "suave", s: 447, e: 471, highlight: true },
        { w: "con", s: 476, e: 481 },
        { w: "la", s: 483, e: 485 },
        { w: "mano.", s: 490, e: 524, highlight: true },
      ],
    },
  ],
};
