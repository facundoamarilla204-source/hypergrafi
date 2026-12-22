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

export const TILDE_AZUL_CONFIG = {
  id: "Tech31TildeAzulWhatsapp",
  title: "¿Por qué te da ansiedad el doble tilde azul de WhatsApp?",
  fps: 60,
  totalFrames: 3040, // 50.67s a 60fps (audio 49.6s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/tilde-azul-whatsapp-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const TILDE_AZUL_SCENES = {
  scene1BlueTicksHook: {
    id: "Scene1BlueTicksHook",
    from: 0,
    durationInFrames: 553, // 0.00s - 9.22s
  },
  scene2ZeigarnikBrain: {
    id: "Scene2ZeigarnikBrain",
    from: 553,
    durationInFrames: 320, // 9.22s - 14.55s
  },
  scene3VintageRestaurant: {
    id: "Scene3VintageRestaurant",
    from: 873,
    durationInFrames: 556, // 14.55s - 23.82s
  },
  scene4OpenVsClosedTasks: {
    id: "Scene4OpenVsClosedTasks",
    from: 1429,
    durationInFrames: 423, // 23.82s - 30.87s
  },
  scene5OpenBrainTab: {
    id: "Scene5OpenBrainTab",
    from: 1852,
    durationInFrames: 474, // 30.87s - 38.77s
  },
  scene6PhoneCheckLoop: {
    id: "Scene6PhoneCheckLoop",
    from: 2326,
    durationInFrames: 401, // 38.77s - 45.45s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2727,
    durationInFrames: 313, // 45.45s - 50.67s
  },
} as const;

export const TILDE_OUTRO_QUESTION_SUBTITLES: SubtitleChunk[] = [
  // P7 pregunta: 2728f -> 2890f (scene7 from 2727 => local 1f -> 163f)
  {
    from: 0,
    to: 165,
    words: [
      { w: "¿Sos", s: 1, e: 9 },
      { w: "de", s: 11, e: 14 },
      { w: "dejar", s: 19, e: 28 },
      { w: "en", s: 33, e: 38 },
      { w: "visto", s: 40, e: 62, highlight: true },
      { w: "o", s: 71, e: 81 },
      { w: "de", s: 86, e: 91 },
      { w: "los", s: 95, e: 100 },
      { w: "que", s: 103, e: 105 },
      { w: "se", s: 107, e: 110 },
      { w: "estresan?", s: 115, e: 163, highlight: true },
    ],
  },
];

export const TILDE_AZUL_SUBTITLES: Record<
  Exclude<keyof typeof TILDE_AZUL_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 552f (scene from 0)
  scene1BlueTicksHook: [
    {
      from: 0,
      to: 248,
      words: [
        { w: "Mandás", s: 0, e: 17 },
        { w: "un", s: 19, e: 26 },
        { w: "mensaje", s: 29, e: 47, highlight: true },
        { w: "importante,", s: 48, e: 86 },
        { w: "ves", s: 106, e: 118 },
        { w: "que", s: 120, e: 124 },
        { w: "aparecen", s: 125, e: 146 },
        { w: "los", s: 149, e: 158 },
        { w: "dos", s: 163, e: 173 },
        { w: "tildes", s: 178, e: 192, highlight: true },
        { w: "azules,", s: 197, e: 245, highlight: true },
      ],
    },
    {
      from: 248,
      to: 415,
      words: [
        { w: "pasan", s: 250, e: 269 },
        { w: "veinte", s: 271, e: 283, highlight: true },
        { w: "minutos", s: 288, e: 317, highlight: true },
        { w: "y", s: 326, e: 331 },
        { w: "nadie", s: 336, e: 355 },
        { w: "te", s: 360, e: 365 },
        { w: "responde.", s: 372, e: 398, highlight: true },
      ],
    },
    {
      from: 415,
      to: 553,
      words: [
        { w: "¿Por", s: 427, e: 437 },
        { w: "qué", s: 439, e: 442 },
        { w: "te", s: 446, e: 449 },
        { w: "agarra", s: 451, e: 466 },
        { w: "tanta", s: 475, e: 490 },
        { w: "ansiedad?", s: 494, e: 552, highlight: true },
      ],
    },
  ],

  // P2: 554f -> 859f (scene from 553 => local 1f -> 306f)
  scene2ZeigarnikBrain: [
    {
      from: 0,
      to: 136,
      words: [
        { w: "No", s: 1, e: 4 },
        { w: "es", s: 9, e: 13 },
        { w: "solo", s: 17, e: 23 },
        { w: "que", s: 28, e: 33 },
        { w: "estés", s: 37, e: 47 },
        { w: "esperando", s: 54, e: 71 },
        { w: "una", s: 76, e: 81 },
        { w: "respuesta:", s: 97, e: 133, highlight: true },
      ],
    },
    {
      from: 136,
      to: 320,
      words: [
        { w: "es", s: 138, e: 143 },
        { w: "un", s: 145, e: 148 },
        { w: "truco", s: 153, e: 162 },
        { w: "de", s: 167, e: 172 },
        { w: "tu", s: 174, e: 177 },
        { w: "cerebro", s: 181, e: 201, highlight: true },
        { w: "llamado", s: 203, e: 225 },
        { w: "Efecto", s: 229, e: 258, highlight: true },
        { w: "Zeigarnik.", s: 263, e: 306, highlight: true },
      ],
    },
  ],

  // P3: 883f -> 1423f (scene from 873 => local 10f -> 550f)
  scene3VintageRestaurant: [
    {
      from: 0,
      to: 205,
      words: [
        { w: "En", s: 10, e: 15 },
        { w: "los", s: 17, e: 20 },
        { w: "años", s: 25, e: 34 },
        { w: "veinte,", s: 39, e: 68, highlight: true },
        { w: "una", s: 73, e: 77 },
        { w: "psicóloga", s: 80, e: 106 },
        { w: "notó", s: 113, e: 123 },
        { w: "que", s: 125, e: 130 },
        { w: "los", s: 135, e: 140 },
        { w: "mozos", s: 145, e: 169, highlight: true },
        { w: "recordaban", s: 173, e: 202 },
      ],
    },
    {
      from: 205,
      to: 382,
      words: [
        { w: "de", s: 205, e: 207 },
        { w: "memoria", s: 212, e: 231, highlight: true },
        { w: "los", s: 236, e: 241 },
        { w: "pedidos", s: 245, e: 265, highlight: true },
        { w: "que", s: 269, e: 274 },
        { w: "todavía", s: 284, e: 313 },
        { w: "no", s: 315, e: 317 },
        { w: "habían", s: 320, e: 337 },
        { w: "cobrado,", s: 341, e: 380, highlight: true },
      ],
    },
    {
      from: 382,
      to: 556,
      words: [
        { w: "pero", s: 385, e: 392 },
        { w: "los", s: 394, e: 399 },
        { w: "olvidaban", s: 404, e: 433, highlight: true },
        { w: "al", s: 442, e: 452 },
        { w: "segundo", s: 459, e: 481 },
        { w: "de", s: 483, e: 485 },
        { w: "cerrar", s: 490, e: 505, highlight: true },
        { w: "la", s: 509, e: 514 },
        { w: "cuenta.", s: 519, e: 550, highlight: true },
      ],
    },
  ],

  // P4: 1435f -> 1846f (scene from 1429 => local 6f -> 417f)
  scene4OpenVsClosedTasks: [
    {
      from: 0,
      to: 162,
      words: [
        { w: "Tu", s: 6, e: 11 },
        { w: "cerebro", s: 13, e: 35, highlight: true },
        { w: "funciona", s: 40, e: 59 },
        { w: "exactamente", s: 69, e: 117 },
        { w: "igual:", s: 121, e: 160 },
      ],
    },
    {
      from: 162,
      to: 423,
      words: [
        { w: "recuerda", s: 165, e: 193 },
        { w: "mucho", s: 196, e: 208 },
        { w: "mejor", s: 213, e: 227 },
        { w: "las", s: 232, e: 237 },
        { w: "tareas", s: 241, e: 256 },
        { w: "que", s: 258, e: 261 },
        { w: "quedaron", s: 265, e: 285 },
        { w: "incompletas", s: 289, e: 328, highlight: true },
        { w: "que", s: 333, e: 337 },
        { w: "las", s: 342, e: 347 },
        { w: "que", s: 349, e: 352 },
        { w: "ya", s: 357, e: 366 },
        { w: "terminaste.", s: 371, e: 417, highlight: true },
      ],
    },
  ],

  // P5: 1858f -> 2323f (scene from 1852 => local 6f -> 471f)
  scene5OpenBrainTab: [
    {
      from: 0,
      to: 166,
      words: [
        { w: "Un", s: 6, e: 10 },
        { w: "mensaje", s: 22, e: 34 },
        { w: "con", s: 39, e: 44 },
        { w: "doble", s: 49, e: 63 },
        { w: "tilde", s: 68, e: 78, highlight: true },
        { w: "azul", s: 82, e: 102, highlight: true },
        { w: "y", s: 106, e: 111 },
        { w: "sin", s: 116, e: 126 },
        { w: "respuesta", s: 130, e: 164, highlight: true },
      ],
    },
    {
      from: 166,
      to: 316,
      words: [
        { w: "es", s: 169, e: 178 },
        { w: "como", s: 183, e: 188 },
        { w: "dejar", s: 193, e: 202 },
        { w: "una", s: 207, e: 217 },
        { w: "pestaña", s: 219, e: 241, highlight: true },
        { w: "abierta", s: 243, e: 262, highlight: true },
        { w: "en", s: 265, e: 270 },
        { w: "tu", s: 272, e: 274 },
        { w: "cabeza,", s: 277, e: 313, highlight: true },
      ],
    },
    {
      from: 316,
      to: 474,
      words: [
        { w: "consumiendo", s: 318, e: 342 },
        { w: "energía", s: 349, e: 366, highlight: true },
        { w: "mental", s: 370, e: 390, highlight: true },
        { w: "todo", s: 404, e: 418 },
        { w: "el", s: 421, e: 423 },
        { w: "tiempo.", s: 428, e: 471 },
      ],
    },
  ],

  // P6: 2328f -> 2726f (scene from 2326 => local 2f -> 400f)
  scene6PhoneCheckLoop: [
    {
      from: 0,
      to: 148,
      words: [
        { w: "Por", s: 2, e: 7 },
        { w: "eso,", s: 14, e: 31 },
        { w: "aunque", s: 33, e: 45 },
        { w: "te", s: 50, e: 52 },
        { w: "estés", s: 55, e: 64 },
        { w: "ocupando", s: 69, e: 93 },
        { w: "de", s: 96, e: 98 },
        { w: "otra", s: 103, e: 112 },
        { w: "cosa,", s: 117, e: 146 },
      ],
    },
    {
      from: 148,
      to: 401,
      words: [
        { w: "volvés", s: 151, e: 170 },
        { w: "a", s: 172, e: 175 },
        { w: "mirar", s: 180, e: 189, highlight: true },
        { w: "el", s: 192, e: 194 },
        { w: "celular", s: 199, e: 218, highlight: true },
        { w: "cada", s: 223, e: 237 },
        { w: "dos", s: 242, e: 252 },
        { w: "minutos", s: 256, e: 280, highlight: true },
        { w: "esperando", s: 285, e: 314 },
        { w: "cerrar", s: 319, e: 338, highlight: true },
        { w: "ese", s: 343, e: 352 },
        { w: "bucle.", s: 355, e: 400, highlight: true },
      ],
    },
  ],
};
