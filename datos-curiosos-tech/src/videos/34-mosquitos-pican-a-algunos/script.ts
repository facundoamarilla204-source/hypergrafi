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

export const MOSQUITOS_CONFIG = {
  id: "Tech34MosquitosPicanAAlgunos",
  title: "¿Por qué los mosquitos siempre pican a los mismos?",
  fps: 60,
  totalFrames: 3540, // 59.00s @ 60fps (audio 57.12s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/mosquitos-pican-a-algunos-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const MOSQUITOS_SCENES = {
  scene1HookPatio: {
    id: "Scene1HookPatio",
    from: 0,
    durationInFrames: 505, // 0.00s - 8.42s (P1: 0f -> 497f)
  },
  scene2SangreDulceRadar: {
    id: "Scene2SangreDulceRadar",
    from: 505,
    durationInFrames: 477, // 8.42s - 16.37s (P2: 514f -> 974f)
  },
  scene3RadarCO2: {
    id: "Scene3RadarCO2",
    from: 982,
    durationInFrames: 585, // 16.37s - 26.12s (P3: 989f -> 1550f)
  },
  scene4RadarCalorLactico: {
    id: "Scene4RadarCalorLactico",
    from: 1567,
    durationInFrames: 495, // 26.12s - 34.37s (P4: 1584f -> 2054f)
  },
  scene5RadarBacteriasTipoO: {
    id: "Scene5RadarBacteriasTipoO",
    from: 2062,
    durationInFrames: 609, // 34.37s - 44.52s (P5: 2069f -> 2664f)
  },
  scene6InvitacionPerfecta: {
    id: "Scene6InvitacionPerfecta",
    from: 2671,
    durationInFrames: 474, // 44.52s - 52.42s (P6: 2678f -> 3144f)
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 3145,
    durationInFrames: 395, // 52.42s - 59.00s (P7: 3146f -> 3427f + respiro CTA)
  },
} as const;

export const MOSQUITOS_OUTRO_QUESTION_SUBTITLES: SubtitleChunk[] = [
  // P7 pregunta: 3146f -> 3341f (scene7 from 3145 => local 1f -> 196f)
  {
    from: 0,
    to: 198,
    words: [
      { w: "¿Sos", s: 1, e: 13 },
      { w: "el", s: 16, e: 18 },
      { w: "imán", s: 23, e: 33, highlight: true },
      { w: "de", s: 35, e: 37 },
      { w: "mosquitos", s: 42, e: 61, highlight: true },
      { w: "de", s: 64, e: 66 },
      { w: "tu", s: 71, e: 76 },
      { w: "grupo", s: 85, e: 95 },
      { w: "o", s: 105, e: 109 },
      { w: "te", s: 119, e: 124 },
      { w: "salvás", s: 129, e: 143, highlight: true },
      { w: "siempre?", s: 148, e: 196 },
    ],
  },
];

export const MOSQUITOS_SUBTITLES: Record<
  Exclude<keyof typeof MOSQUITOS_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 497f (scene from 0)
  scene1HookPatio: [
    {
      from: 0,
      to: 165,
      words: [
        { w: "Están", s: 0, e: 14 },
        { w: "cinco", s: 19, e: 36 },
        { w: "personas", s: 38, e: 65, highlight: true },
        { w: "sentadas", s: 67, e: 96 },
        { w: "en", s: 98, e: 101 },
        { w: "el", s: 103, e: 106 },
        { w: "patio", s: 115, e: 127, highlight: true },
        { w: "en", s: 130, e: 132 },
        { w: "verano", s: 134, e: 158 },
      ],
    },
    {
      from: 165,
      to: 358,
      words: [
        { w: "y", s: 168, e: 173 },
        { w: "los", s: 178, e: 182 },
        { w: "mosquitos", s: 187, e: 221, highlight: true },
        { w: "siempre", s: 226, e: 250 },
        { w: "atacan", s: 257, e: 274, highlight: true },
        { w: "a", s: 276, e: 278 },
        { w: "la", s: 283, e: 288 },
        { w: "misma", s: 293, e: 307 },
        { w: "persona.", s: 312, e: 350, highlight: true },
      ],
    },
    {
      from: 358,
      to: 505,
      words: [
        { w: "No", s: 365, e: 370 },
        { w: "es", s: 372, e: 374 },
        { w: "mala", s: 379, e: 389 },
        { w: "suerte:", s: 391, e: 432 },
        { w: "es", s: 439, e: 446 },
        { w: "química.", s: 451, e: 497, highlight: true },
      ],
    },
  ],

  // P2: 514f -> 974f (scene from 505 => local 9f -> 469f)
  scene2SangreDulceRadar: [
    {
      from: 0,
      to: 152,
      words: [
        { w: "Muchos", s: 9, e: 23 },
        { w: "creen", s: 30, e: 37 },
        { w: "que", s: 42, e: 45 },
        { w: "es", s: 49, e: 52 },
        { w: "porque", s: 57, e: 66 },
        { w: "tenés", s: 71, e: 85 },
        { w: "la", s: 88, e: 90 },
        { w: "sangre", s: 95, e: 109, highlight: true },
        { w: "dulce,", s: 112, e: 148, highlight: true },
      ],
    },
    {
      from: 152,
      to: 328,
      words: [
        { w: "pero", s: 153, e: 160 },
        { w: "los", s: 162, e: 167 },
        { w: "mosquitos", s: 172, e: 201, highlight: true },
        { w: "en", s: 205, e: 215 },
        { w: "realidad", s: 222, e: 244 },
        { w: "eligen", s: 249, e: 273 },
        { w: "a", s: 275, e: 277 },
        { w: "su", s: 280, e: 282 },
        { w: "víctima", s: 287, e: 306, highlight: true },
        { w: "desde", s: 313, e: 325 },
      ],
    },
    {
      from: 328,
      to: 477,
      words: [
        { w: "lejos", s: 330, e: 349 },
        { w: "con", s: 354, e: 369 },
        { w: "tres", s: 376, e: 383, highlight: true },
        { w: "radares", s: 388, e: 412, highlight: true },
        { w: "invisibles.", s: 417, e: 469, highlight: true },
      ],
    },
  ],

  // P3: 989f -> 1550f (scene from 982 => local 7f -> 568f)
  scene3RadarCO2: [
    {
      from: 0,
      to: 235,
      words: [
        { w: "El", s: 7, e: 12 },
        { w: "primero", s: 16, e: 40, highlight: true },
        { w: "es", s: 45, e: 50 },
        { w: "el", s: 52, e: 55 },
        { w: "dióxido", s: 60, e: 84, highlight: true },
        { w: "de", s: 88, e: 91 },
        { w: "carbono", s: 93, e: 115, highlight: true },
        { w: "que", s: 117, e: 122 },
        { w: "largás", s: 129, e: 151 },
        { w: "cada", s: 153, e: 165 },
        { w: "vez", s: 170, e: 175 },
        { w: "que", s: 180, e: 184 },
        { w: "respirás.", s: 189, e: 223, highlight: true },
      ],
    },
    {
      from: 235,
      to: 455,
      words: [
        { w: "Si", s: 247, e: 252 },
        { w: "tenés", s: 256, e: 266 },
        { w: "el", s: 271, e: 273 },
        { w: "metabolismo", s: 276, e: 309, highlight: true },
        { w: "más", s: 314, e: 324 },
        { w: "rápido", s: 328, e: 352, highlight: true },
        { w: "o", s: 357, e: 362 },
        { w: "agitás", s: 372, e: 391 },
        { w: "la", s: 393, e: 396 },
        { w: "respiración,", s: 400, e: 453 },
      ],
    },
    {
      from: 455,
      to: 585,
      words: [
        { w: "brillás", s: 458, e: 482, highlight: true },
        { w: "como", s: 487, e: 492 },
        { w: "un", s: 496, e: 501 },
        { w: "faro", s: 511, e: 520, highlight: true },
        { w: "en", s: 525, e: 528 },
        { w: "la", s: 530, e: 532 },
        { w: "oscuridad.", s: 535, e: 568, highlight: true },
      ],
    },
  ],

  // P4: 1584f -> 2054f (scene from 1567 => local 17f -> 487f)
  scene4RadarCalorLactico: [
    {
      from: 0,
      to: 202,
      words: [
        { w: "El", s: 17, e: 22 },
        { w: "segundo", s: 27, e: 46, highlight: true },
        { w: "es", s: 55, e: 60 },
        { w: "tu", s: 65, e: 70 },
        { w: "calor", s: 75, e: 84, highlight: true },
        { w: "corporal", s: 89, e: 118 },
        { w: "y", s: 123, e: 125 },
        { w: "la", s: 127, e: 132 },
        { w: "transpiración:", s: 137, e: 199, highlight: true },
      ],
    },
    {
      from: 202,
      to: 320,
      words: [
        { w: "cuando", s: 204, e: 214 },
        { w: "tu", s: 219, e: 223 },
        { w: "piel", s: 228, e: 238, highlight: true },
        { w: "libera", s: 243, e: 257 },
        { w: "ácido", s: 262, e: 276, highlight: true },
        { w: "láctico,", s: 281, e: 315, highlight: true },
      ],
    },
    {
      from: 320,
      to: 495,
      words: [
        { w: "para", s: 319, e: 324 },
        { w: "el", s: 326, e: 327 },
        { w: "mosquito", s: 329, e: 353, highlight: true },
        { w: "es", s: 358, e: 367 },
        { w: "como", s: 372, e: 382 },
        { w: "olor", s: 391, e: 401 },
        { w: "a", s: 403, e: 404 },
        { w: "comida", s: 406, e: 425, highlight: true },
        { w: "recién", s: 430, e: 454 },
        { w: "hecha.", s: 459, e: 487, highlight: true },
      ],
    },
  ],

  // P5: 2069f -> 2664f (scene from 2062 => local 7f -> 602f)
  scene5RadarBacteriasTipoO: [
    {
      from: 0,
      to: 132,
      words: [
        { w: "Y", s: 7, e: 9 },
        { w: "el", s: 12, e: 14 },
        { w: "tercero", s: 16, e: 40, highlight: true },
        { w: "—el", s: 55, e: 64 },
        { w: "más", s: 74, e: 84 },
        { w: "loco—", s: 88, e: 127, highlight: true },
      ],
    },
    {
      from: 132,
      to: 350,
      words: [
        { w: "son", s: 132, e: 136 },
        { w: "las", s: 139, e: 141 },
        { w: "bacterias", s: 146, e: 170, highlight: true },
        { w: "naturales", s: 172, e: 204 },
        { w: "que", s: 208, e: 213 },
        { w: "viven", s: 216, e: 228 },
        { w: "en", s: 230, e: 232 },
        { w: "tu", s: 237, e: 242 },
        { w: "piel", s: 247, e: 261, highlight: true },
        { w: "y", s: 266, e: 268 },
        { w: "el", s: 271, e: 276 },
        { w: "tipo", s: 280, e: 295 },
        { w: "de", s: 297, e: 300 },
        { w: "sangre:", s: 304, e: 348, highlight: true },
      ],
    },
    {
      from: 350,
      to: 609,
      words: [
        { w: "quienes", s: 350, e: 362 },
        { w: "tienen", s: 367, e: 376 },
        { w: "sangre", s: 381, e: 396, highlight: true },
        { w: "tipo", s: 400, e: 415, highlight: true },
        { w: "O", s: 424, e: 439, highlight: true },
        { w: "suelen", s: 448, e: 463 },
        { w: "ser", s: 468, e: 472 },
        { w: "mucho", s: 487, e: 501 },
        { w: "más", s: 511, e: 516 },
        { w: "atractivos", s: 520, e: 549, highlight: true },
        { w: "para", s: 554, e: 564 },
        { w: "ellos.", s: 568, e: 602 },
      ],
    },
  ],

  // P6: 2678f -> 3144f (scene from 2671 => local 7f -> 473f)
  scene6InvitacionPerfecta: [
    {
      from: 0,
      to: 245,
      words: [
        { w: "Así", s: 7, e: 19 },
        { w: "que", s: 22, e: 27 },
        { w: "cuando", s: 29, e: 41 },
        { w: "un", s: 43, e: 46 },
        { w: "mosquito", s: 51, e: 70, highlight: true },
        { w: "te", s: 75, e: 79 },
        { w: "persigue", s: 84, e: 103, highlight: true },
        { w: "toda", s: 113, e: 127 },
        { w: "la", s: 130, e: 132 },
        { w: "noche,", s: 137, e: 166 },
        { w: "no", s: 175, e: 180 },
        { w: "es", s: 185, e: 190 },
        { w: "personal:", s: 195, e: 243, highlight: true },
      ],
    },
    {
      from: 245,
      to: 474,
      words: [
        { w: "tu", s: 247, e: 252 },
        { w: "cuerpo", s: 255, e: 276, highlight: true },
        { w: "literalmente", s: 293, e: 324 },
        { w: "le", s: 329, e: 334 },
        { w: "mandó", s: 339, e: 348 },
        { w: "la", s: 353, e: 358 },
        { w: "mejor", s: 365, e: 382, highlight: true },
        { w: "invitación", s: 387, e: 411, highlight: true },
        { w: "del", s: 415, e: 420 },
        { w: "patio.", s: 425, e: 473, highlight: true },
      ],
    },
  ],
};
