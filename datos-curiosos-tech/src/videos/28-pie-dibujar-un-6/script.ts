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

export const PIE_SEIS_CONFIG = {
  id: "Tech28PieDibujarUn6",
  title: "¿Por qué no podés girar el pie y dibujar un 6?",
  fps: 60,
  totalFrames: 3000, // 50.0s a 60fps (audio 49.28s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/pie-dibujar-un-6-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const PIE_SEIS_SCENES = {
  scene1FootChallenge: {
    id: "Scene1FootChallenge",
    from: 0,
    durationInFrames: 446, // 0.00s - 7.43s
  },
  scene2HandDrawSix: {
    id: "Scene2HandDrawSix",
    from: 446,
    durationInFrames: 364, // 7.43s - 13.50s
  },
  scene3FootGlitchReverse: {
    id: "Scene3FootGlitchReverse",
    from: 810,
    durationInFrames: 403, // 13.50s - 20.22s
  },
  scene4BrainZoomThrough: {
    id: "Scene4BrainZoomThrough",
    from: 1213,
    durationInFrames: 416, // 20.22s - 27.15s
  },
  scene5AutopilotGear: {
    id: "Scene5AutopilotGear",
    from: 1629,
    durationInFrames: 470, // 27.15s - 34.98s
  },
  scene6ShortCircuit: {
    id: "Scene6ShortCircuit",
    from: 2099,
    durationInFrames: 571, // 34.98s - 44.50s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2670,
    durationInFrames: 330, // 44.50s - 50.00s
  },
} as const;

export const PIE_SEIS_SUBTITLES: Record<
  Exclude<keyof typeof PIE_SEIS_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 422f (scene from 0)
  scene1FootChallenge: [
    {
      from: 0,
      to: 126,
      words: [
        { w: "Hacé", s: 0, e: 10 },
        { w: "esta", s: 14, e: 23 },
        { w: "prueba", s: 24, e: 41, highlight: true },
        { w: "ahora", s: 43, e: 69 },
        { w: "mismo:", s: 72, e: 120, highlight: true },
      ],
    },
    {
      from: 126,
      to: 252,
      words: [
        { w: "sentate,", s: 130, e: 173 },
        { w: "levantá", s: 182, e: 197 },
        { w: "tu", s: 202, e: 206 },
        { w: "pie", s: 209, e: 211, highlight: true },
        { w: "derecho", s: 216, e: 245, highlight: true },
      ],
    },
    {
      from: 252,
      to: 446,
      words: [
        { w: "y", s: 254, e: 259 },
        { w: "giralo", s: 264, e: 283, highlight: true },
        { w: "en", s: 286, e: 288 },
        { w: "el", s: 290, e: 293 },
        { w: "aire", s: 298, e: 312 },
        { w: "en", s: 317, e: 322 },
        { w: "sentido", s: 331, e: 350 },
        { w: "de", s: 353, e: 355 },
        { w: "las", s: 360, e: 365 },
        { w: "agujas", s: 370, e: 389, highlight: true },
        { w: "del", s: 391, e: 394 },
        { w: "reloj.", s: 398, e: 422, highlight: true },
      ],
    },
  ],

  // P2: 456f -> 799f (scene from 446 => local 10f -> 353f)
  scene2HandDrawSix: [
    {
      from: 0,
      to: 142,
      words: [
        { w: "Ahora,", s: 10, e: 44 },
        { w: "sin", s: 48, e: 58 },
        { w: "dejar", s: 63, e: 77 },
        { w: "de", s: 80, e: 82 },
        { w: "girar", s: 87, e: 96, highlight: true },
        { w: "el", s: 101, e: 106 },
        { w: "pie,", s: 111, e: 140, highlight: true },
      ],
    },
    {
      from: 142,
      to: 364,
      words: [
        { w: "levantá", s: 144, e: 168 },
        { w: "tu", s: 171, e: 173 },
        { w: "mano", s: 178, e: 188, highlight: true },
        { w: "derecha", s: 192, e: 216, highlight: true },
        { w: "y", s: 221, e: 226 },
        { w: "dibujá", s: 228, e: 250 },
        { w: "un", s: 252, e: 255 },
        { w: "número", s: 260, e: 279 },
        { w: "seis", s: 288, e: 303, highlight: true },
        { w: "en", s: 308, e: 312 },
        { w: "el", s: 315, e: 317 },
        { w: "aire.", s: 322, e: 353 },
      ],
    },
  ],

  // P3: 816f -> 1205f (scene from 810 => local 6f -> 395f)
  scene3FootGlitchReverse: [
    {
      from: 0,
      to: 205,
      words: [
        { w: "¡Fijate", s: 6, e: 25, highlight: true },
        { w: "en", s: 28, e: 30 },
        { w: "tu", s: 32, e: 35 },
        { w: "pie!", s: 40, e: 66, highlight: true },
        { w: "¿Acaba", s: 78, e: 102 },
        { w: "de", s: 104, e: 107 },
        { w: "cambiar", s: 112, e: 126, highlight: true },
        { w: "de", s: 131, e: 133 },
        { w: "dirección", s: 136, e: 160, highlight: true },
        { w: "solo?", s: 169, e: 188, highlight: true },
      ],
    },
    {
      from: 205,
      to: 403,
      words: [
        { w: "No", s: 222, e: 232 },
        { w: "estás", s: 236, e: 251 },
        { w: "loco,", s: 256, e: 284 },
        { w: "es", s: 289, e: 294 },
        { w: "tu", s: 299, e: 304 },
        { w: "cerebro", s: 308, e: 332, highlight: true },
        { w: "rindiéndose.", s: 337, e: 395, highlight: true },
      ],
    },
  ],

  // P4: 1219f -> 1613f (scene from 1213 => local 6f -> 400f)
  scene4BrainZoomThrough: [
    {
      from: 0,
      to: 182,
      words: [
        { w: "Lo", s: 6, e: 11 },
        { w: "que", s: 16, e: 21 },
        { w: "pasa", s: 25, e: 35 },
        { w: "es", s: 45, e: 49 },
        { w: "que", s: 52, e: 54 },
        { w: "tu", s: 59, e: 64 },
        { w: "pie", s: 69, e: 78, highlight: true },
        { w: "derecho", s: 85, e: 102, highlight: true },
        { w: "y", s: 105, e: 107 },
        { w: "tu", s: 112, e: 114 },
        { w: "mano", s: 117, e: 131, highlight: true },
        { w: "derecha", s: 136, e: 155, highlight: true },
      ],
    },
    {
      from: 182,
      to: 416,
      words: [
        { w: "están", s: 160, e: 179 },
        { w: "controlados", s: 189, e: 213 },
        { w: "por", s: 217, e: 222 },
        { w: "el", s: 227, e: 232 },
        { w: "mismo", s: 237, e: 256, highlight: true },
        { w: "lado", s: 261, e: 270 },
        { w: "del", s: 275, e: 280 },
        { w: "cerebro:", s: 285, e: 328, highlight: true },
        { w: "el", s: 333, e: 337 },
        { w: "hemisferio", s: 340, e: 364, highlight: true },
        { w: "izquierdo.", s: 366, e: 400, highlight: true },
      ],
    },
  ],

  // P5: 1637f -> 2098f (scene from 1629 => local 8f -> 469f)
  scene5AutopilotGear: [
    {
      from: 0,
      to: 218,
      words: [
        { w: "Esa", s: 8, e: 17 },
        { w: "zona", s: 22, e: 37 },
        { w: "maneja", s: 41, e: 56 },
        { w: "el", s: 58, e: 61 },
        { w: "movimiento", s: 65, e: 94 },
        { w: "como", s: 101, e: 109 },
        { w: "un", s: 113, e: 118 },
        { w: "solo", s: 128, e: 142, highlight: true },
        { w: "piloto", s: 147, e: 161, highlight: true },
        { w: "automático.", s: 169, e: 205, highlight: true },
      ],
    },
    {
      from: 218,
      to: 470,
      words: [
        { w: "Cuando", s: 229, e: 238 },
        { w: "girás", s: 243, e: 257 },
        { w: "el", s: 260, e: 262 },
        { w: "pie", s: 267, e: 272 },
        { w: "en", s: 274, e: 277 },
        { w: "sentido", s: 281, e: 301 },
        { w: "horario,", s: 305, e: 339, highlight: true },
        { w: "todo", s: 346, e: 353 },
        { w: "el", s: 356, e: 358 },
        { w: "sistema", s: 363, e: 387, highlight: true },
        { w: "entra", s: 392, e: 406 },
        { w: "en", s: 409, e: 411 },
        { w: "ese", s: 416, e: 421 },
        { w: "ritmo.", s: 425, e: 469, highlight: true },
      ],
    },
  ],

  // P6: 2100f -> 2662f (scene from 2099 => local 1f -> 563f)
  scene6ShortCircuit: [
    {
      from: 0,
      to: 226,
      words: [
        { w: "Pero", s: 1, e: 8 },
        { w: "al", s: 11, e: 13 },
        { w: "dibujar", s: 15, e: 32 },
        { w: "un", s: 37, e: 42 },
        { w: "seis,", s: 47, e: 75, highlight: true },
        { w: "tu", s: 78, e: 80 },
        { w: "mano", s: 85, e: 99 },
        { w: "arranca", s: 104, e: 123 },
        { w: "en", s: 126, e: 128 },
        { w: "sentido", s: 135, e: 152 },
        { w: "antihorario.", s: 162, e: 224, highlight: true },
      ],
    },
    {
      from: 226,
      to: 414,
      words: [
        { w: "Tu", s: 229, e: 234 },
        { w: "cerebro", s: 236, e: 258, highlight: true },
        { w: "no", s: 263, e: 272, highlight: true },
        { w: "puede", s: 277, e: 287 },
        { w: "mandar", s: 291, e: 306 },
        { w: "dos", s: 311, e: 320 },
        { w: "órdenes", s: 325, e: 344, highlight: true },
        { w: "opuestas", s: 349, e: 368, highlight: true },
        { w: "a", s: 371, e: 373 },
        { w: "la", s: 375, e: 378 },
        { w: "vez,", s: 383, e: 411 },
      ],
    },
    {
      from: 414,
      to: 571,
      words: [
        { w: "así", s: 416, e: 426 },
        { w: "que", s: 431, e: 435 },
        { w: "sabotea", s: 438, e: 469, highlight: true },
        { w: "a", s: 471, e: 472 },
        { w: "tu", s: 474, e: 479 },
        { w: "pie", s: 486, e: 493, highlight: true },
        { w: "y", s: 503, e: 507 },
        { w: "lo", s: 512, e: 517 },
        { w: "da", s: 519, e: 522 },
        { w: "vuelta.", s: 527, e: 563, highlight: true },
      ],
    },
  ],
};
