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

export const AVIONES_CURVA_CONFIG = {
  id: "Tech30AvionesCurvaMapa",
  title: "¿Por qué los aviones vuelan en curva en el mapa?",
  fps: 60,
  totalFrames: 3120, // 52.0s a 60fps (audio 51.04s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/aviones-curva-mapa-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const AVIONES_CURVA_SCENES = {
  scene1CabinScreenHook: {
    id: "Scene1CabinScreenHook",
    from: 0,
    durationInFrames: 454, // 0.00s - 7.57s
  },
  scene2FlatMapCurve: {
    id: "Scene2FlatMapCurve",
    from: 454,
    durationInFrames: 349, // 7.57s - 13.38s
  },
  scene3MapDeception: {
    id: "Scene3MapDeception",
    from: 803,
    durationInFrames: 317, // 13.38s - 18.67s
  },
  scene4MercatorMorph: {
    id: "Scene4MercatorMorph",
    from: 1120,
    durationInFrames: 620, // 18.67s - 29.00s
  },
  scene5GlobeStringTest: {
    id: "Scene5GlobeStringTest",
    from: 1740,
    durationInFrames: 522, // 29.00s - 37.70s
  },
  scene6OrthodromicSavings: {
    id: "Scene6OrthodromicSavings",
    from: 2262,
    durationInFrames: 590, // 37.70s - 47.53s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2852,
    durationInFrames: 268, // 47.53s - 52.00s
  },
} as const;

export const AVIONES_OUTRO_QUESTION_SUBTITLES: SubtitleChunk[] = [
  // P7 pregunta: 2853f -> 2971f (scene7 from 2852 => local 1f -> 119f)
  {
    from: 0,
    to: 122,
    words: [
      { w: "¿Te", s: 1, e: 4 },
      { w: "habías", s: 6, e: 18 },
      { w: "fijado", s: 23, e: 38, highlight: true },
      { w: "en", s: 40, e: 42 },
      { w: "esto", s: 47, e: 52 },
      { w: "alguna", s: 57, e: 66 },
      { w: "vez?", s: 71, e: 119, highlight: true },
    ],
  },
];

export const AVIONES_CURVA_SUBTITLES: Record<
  Exclude<keyof typeof AVIONES_CURVA_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 422f (scene from 0)
  scene1CabinScreenHook: [
    {
      from: 0,
      to: 185,
      words: [
        { w: "¿Alguna", s: 0, e: 19 },
        { w: "vez", s: 24, e: 29 },
        { w: "miraste", s: 34, e: 53 },
        { w: "la", s: 55, e: 58 },
        { w: "pantallita", s: 62, e: 91, highlight: true },
        { w: "del", s: 96, e: 101 },
        { w: "avión", s: 103, e: 120, highlight: true },
        { w: "y", s: 122, e: 125 },
        { w: "pensaste:", s: 127, e: 178 },
      ],
    },
    {
      from: 185,
      to: 454,
      words: [
        { w: "por", s: 192, e: 197 },
        { w: "qué", s: 202, e: 206 },
        { w: "el", s: 211, e: 216 },
        { w: "piloto", s: 219, e: 235 },
        { w: "está", s: 240, e: 250 },
        { w: "dando", s: 254, e: 264 },
        { w: "semejante", s: 269, e: 312 },
        { w: "vuelta", s: 317, e: 336, highlight: true },
        { w: "en", s: 338, e: 341 },
        { w: "lugar", s: 346, e: 360 },
        { w: "de", s: 362, e: 365 },
        { w: "ir", s: 367, e: 370 },
        { w: "en", s: 374, e: 379 },
        { w: "línea", s: 382, e: 394, highlight: true },
        { w: "recta?", s: 398, e: 422, highlight: true },
      ],
    },
  ],

  // P2: 466f -> 802f (scene from 454 => local 12f -> 348f)
  scene2FlatMapCurve: [
    {
      from: 0,
      to: 120,
      words: [
        { w: "En", s: 12, e: 16 },
        { w: "el", s: 19, e: 21 },
        { w: "mapa", s: 26, e: 36, highlight: true },
        { w: "plano", s: 45, e: 60, highlight: true },
        { w: "de", s: 64, e: 69 },
        { w: "la", s: 72, e: 74 },
        { w: "pantalla", s: 79, e: 108 },
      ],
    },
    {
      from: 120,
      to: 349,
      words: [
        { w: "parece", s: 112, e: 122 },
        { w: "que", s: 127, e: 132 },
        { w: "el", s: 134, e: 136 },
        { w: "avión", s: 139, e: 151 },
        { w: "hace", s: 154, e: 160 },
        { w: "una", s: 165, e: 170 },
        { w: "curva", s: 175, e: 189, highlight: true },
        { w: "gigante", s: 194, e: 232, highlight: true },
        { w: "y", s: 237, e: 242 },
        { w: "pierde", s: 245, e: 266 },
        { w: "horas", s: 271, e: 285, highlight: true },
        { w: "de", s: 288, e: 290 },
        { w: "viaje.", s: 295, e: 348 },
      ],
    },
  ],

  // P3: 805f -> 1106f (scene from 803 => local 2f -> 303f)
  scene3MapDeception: [
    {
      from: 0,
      to: 192,
      words: [
        { w: "Pero", s: 2, e: 8 },
        { w: "la", s: 11, e: 13 },
        { w: "verdad", s: 18, e: 42, highlight: true },
        { w: "es", s: 47, e: 51 },
        { w: "que", s: 56, e: 58 },
        { w: "el", s: 59, e: 61 },
        { w: "avión", s: 66, e: 85 },
        { w: "sí", s: 87, e: 95, highlight: true },
        { w: "está", s: 99, e: 111 },
        { w: "yendo", s: 114, e: 128 },
        { w: "en", s: 131, e: 133 },
        { w: "línea", s: 135, e: 147, highlight: true },
        { w: "recta:", s: 152, e: 191, highlight: true },
      ],
    },
    {
      from: 192,
      to: 317,
      words: [
        { w: "el", s: 195, e: 200 },
        { w: "que", s: 203, e: 205 },
        { w: "te", s: 210, e: 212 },
        { w: "engaña", s: 215, e: 243, highlight: true },
        { w: "es", s: 248, e: 253 },
        { w: "el", s: 258, e: 263 },
        { w: "mapa.", s: 270, e: 303, highlight: true },
      ],
    },
  ],

  // P4: 1128f -> 1728f (scene from 1120 => local 8f -> 608f)
  scene4MercatorMorph: [
    {
      from: 0,
      to: 288,
      words: [
        { w: "La", s: 8, e: 13 },
        { w: "Tierra", s: 18, e: 42, highlight: true },
        { w: "es", s: 44, e: 46 },
        { w: "una", s: 51, e: 56 },
        { w: "esfera,", s: 61, e: 99, highlight: true },
        { w: "pero", s: 104, e: 111 },
        { w: "los", s: 114, e: 118 },
        { w: "mapas", s: 123, e: 138 },
        { w: "que", s: 140, e: 142 },
        { w: "usamos", s: 147, e: 162 },
        { w: "en", s: 164, e: 166 },
        { w: "las", s: 171, e: 176 },
        { w: "pantallas", s: 181, e: 214 },
        { w: "son", s: 222, e: 229 },
        { w: "planos.", s: 234, e: 279, highlight: true },
      ],
    },
    {
      from: 288,
      to: 620,
      words: [
        { w: "Para", s: 296, e: 301 },
        { w: "estirar", s: 306, e: 325, highlight: true },
        { w: "una", s: 330, e: 334 },
        { w: "esfera", s: 339, e: 356 },
        { w: "en", s: 358, e: 363 },
        { w: "un", s: 366, e: 368 },
        { w: "rectángulo,", s: 375, e: 416, highlight: true },
        { w: "las", s: 421, e: 426 },
        { w: "zonas", s: 430, e: 440 },
        { w: "cercanas", s: 442, e: 469 },
        { w: "a", s: 471, e: 474 },
        { w: "los", s: 478, e: 483 },
        { w: "polos", s: 488, e: 507, highlight: true },
        { w: "se", s: 512, e: 517 },
        { w: "agrandan", s: 519, e: 546, highlight: true },
        { w: "muchísimo.", s: 550, e: 608 },
      ],
    },
  ],

  // P5: 1747f -> 2261f (scene from 1740 => local 7f -> 521f)
  scene5GlobeStringTest: [
    {
      from: 0,
      to: 256,
      words: [
        { w: "Si", s: 7, e: 12 },
        { w: "agarrás", s: 14, e: 31 },
        { w: "un", s: 34, e: 36 },
        { w: "globo", s: 38, e: 50, highlight: true },
        { w: "terráqueo", s: 55, e: 79, highlight: true },
        { w: "real", s: 84, e: 103 },
        { w: "y", s: 113, e: 115 },
        { w: "tirás", s: 118, e: 132 },
        { w: "un", s: 137, e: 142 },
        { w: "hilo", s: 146, e: 156, highlight: true },
        { w: "tenso", s: 161, e: 180, highlight: true },
        { w: "entre", s: 187, e: 194 },
        { w: "dos", s: 199, e: 204 },
        { w: "ciudades,", s: 206, e: 252 },
      ],
    },
    {
      from: 256,
      to: 522,
      words: [
        { w: "vas", s: 257, e: 262 },
        { w: "a", s: 266, e: 270 },
        { w: "ver", s: 273, e: 276 },
        { w: "que", s: 278, e: 281 },
        { w: "el", s: 283, e: 286 },
        { w: "camino", s: 290, e: 310, highlight: true },
        { w: "más", s: 312, e: 324 },
        { w: "corto", s: 329, e: 348, highlight: true },
        { w: "pasa", s: 350, e: 367 },
        { w: "bien", s: 372, e: 391 },
        { w: "por", s: 396, e: 401 },
        { w: "arriba,", s: 406, e: 434, highlight: true },
        { w: "haciendo", s: 437, e: 454 },
        { w: "esa", s: 458, e: 463 },
        { w: "curva.", s: 468, e: 521, highlight: true },
      ],
    },
  ],

  // P6: 2263f -> 2851f (scene from 2262 => local 1f -> 589f)
  scene6OrthodromicSavings: [
    {
      from: 0,
      to: 295,
      words: [
        { w: "En", s: 1, e: 4 },
        { w: "la", s: 6, e: 8 },
        { w: "vida", s: 13, e: 18 },
        { w: "real", s: 23, e: 42 },
        { w: "se", s: 47, e: 52 },
        { w: "llama", s: 54, e: 66 },
        { w: "ruta", s: 80, e: 95, highlight: true },
        { w: "ortodrómica:", s: 104, e: 176, highlight: true },
        { w: "parece", s: 181, e: 196 },
        { w: "más", s: 200, e: 210 },
        { w: "larga", s: 215, e: 229 },
        { w: "en", s: 232, e: 234 },
        { w: "el", s: 236, e: 239 },
        { w: "mapa", s: 244, e: 253 },
        { w: "plano,", s: 258, e: 292 },
      ],
    },
    {
      from: 295,
      to: 590,
      words: [
        { w: "pero", s: 296, e: 303 },
        { w: "en", s: 304, e: 306 },
        { w: "el", s: 311, e: 316 },
        { w: "planeta", s: 320, e: 335 },
        { w: "real", s: 340, e: 359 },
        { w: "te", s: 364, e: 368 },
        { w: "ahorra", s: 371, e: 392, highlight: true },
        { w: "cientos", s: 404, e: 421 },
        { w: "de", s: 424, e: 426 },
        { w: "kilómetros", s: 431, e: 464, highlight: true },
        { w: "y", s: 469, e: 474 },
        { w: "toneladas", s: 479, e: 512 },
        { w: "de", s: 515, e: 517 },
        { w: "combustible.", s: 522, e: 589, highlight: true },
      ],
    },
  ],
};
