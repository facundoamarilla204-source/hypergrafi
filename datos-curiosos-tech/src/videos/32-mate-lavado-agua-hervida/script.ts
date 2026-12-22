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

export const MATE_LAVADO_CONFIG = {
  id: "Tech32MateLavadoAguaHervida",
  title: "¿Por qué el agua hirviendo lava el mate tan rápido?",
  fps: 60,
  totalFrames: 2880, // 48.0s a 60fps (audio 46.8s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/mate-lavado-agua-hervida-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const MATE_LAVADO_SCENES = {
  scene1BoilingMateHook: {
    id: "Scene1BoilingMateHook",
    from: 0,
    durationInFrames: 536, // 0.00s - 8.93s
  },
  scene2ZoomIntoYerba: {
    id: "Scene2ZoomIntoYerba",
    from: 536,
    durationInFrames: 254, // 8.93s - 13.17s
  },
  scene3LeafEssentialOils: {
    id: "Scene3LeafEssentialOils",
    from: 790,
    durationInFrames: 398, // 13.17s - 19.80s
  },
  scene4BoilingExtraction: {
    id: "Scene4BoilingExtraction",
    from: 1188,
    durationInFrames: 428, // 19.80s - 26.93s
  },
  scene5FlavorCrash: {
    id: "Scene5FlavorCrash",
    from: 1616,
    durationInFrames: 398, // 26.93s - 33.57s
  },
  scene6IdealTempMontanita: {
    id: "Scene6IdealTempMontanita",
    from: 2014,
    durationInFrames: 510, // 33.57s - 42.07s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2524,
    durationInFrames: 356, // 42.07s - 48.00s
  },
} as const;

export const MATE_OUTRO_QUESTION_SUBTITLES: SubtitleChunk[] = [
  // P7 pregunta: 2530f -> 2726f (scene7 from 2524 => local 6f -> 202f)
  {
    from: 0,
    to: 205,
    words: [
      { w: "¿Sos", s: 6, e: 20 },
      { w: "team", s: 27, e: 34 },
      { w: "agua", s: 39, e: 49, highlight: true },
      { w: "hirviendo", s: 54, e: 82, highlight: true },
      { w: "o", s: 92, e: 102 },
      { w: "la", s: 106, e: 111 },
      { w: "tomás", s: 116, e: 130 },
      { w: "a", s: 133, e: 135 },
      { w: "punto", s: 138, e: 150, highlight: true },
      { w: "justo?", s: 154, e: 202, highlight: true },
    ],
  },
];

export const MATE_LAVADO_SUBTITLES: Record<
  Exclude<keyof typeof MATE_LAVADO_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 518f (scene from 0)
  scene1BoilingMateHook: [
    {
      from: 0,
      to: 165,
      words: [
        { w: "Todos", s: 0, e: 19 },
        { w: "tenemos", s: 24, e: 38 },
        { w: "un", s: 43, e: 46 },
        { w: "amigo", s: 48, e: 67 },
        { w: "que", s: 72, e: 77 },
        { w: "hierve", s: 79, e: 96, highlight: true },
        { w: "el", s: 98, e: 101 },
        { w: "agua", s: 108, e: 115, highlight: true },
        { w: "para", s: 120, e: 125 },
        { w: "el", s: 127, e: 130 },
        { w: "mate", s: 134, e: 158, highlight: true },
      ],
    },
    {
      from: 165,
      to: 300,
      words: [
        { w: "o", s: 168, e: 178 },
        { w: "la", s: 182, e: 187 },
        { w: "tira", s: 192, e: 206 },
        { w: "siempre", s: 211, e: 230 },
        { w: "en", s: 233, e: 235 },
        { w: "el", s: 240, e: 245 },
        { w: "mismo", s: 250, e: 259, highlight: true },
        { w: "lugar.", s: 266, e: 293, highlight: true },
      ],
    },
    {
      from: 300,
      to: 536,
      words: [
        { w: "A", s: 307, e: 312 },
        { w: "los", s: 317, e: 322 },
        { w: "tres", s: 326, e: 331, highlight: true },
        { w: "mates", s: 336, e: 360, highlight: true },
        { w: "ya", s: 365, e: 370 },
        { w: "es", s: 374, e: 379 },
        { w: "agua", s: 384, e: 389 },
        { w: "caliente", s: 394, e: 418 },
        { w: "sin", s: 422, e: 432 },
        { w: "sabor:", s: 437, e: 480 },
        { w: "se", s: 485, e: 494 },
        { w: "lavó.", s: 502, e: 518, highlight: true },
      ],
    },
  ],

  // P2: 547f -> 763f (scene from 536 => local 11f -> 227f)
  scene2ZoomIntoYerba: [
    {
      from: 0,
      to: 254,
      words: [
        { w: "Pero", s: 11, e: 26 },
        { w: "¿por", s: 45, e: 54 },
        { w: "qué", s: 59, e: 64 },
        { w: "el", s: 69, e: 74 },
        { w: "agua", s: 78, e: 83, highlight: true },
        { w: "hirviendo", s: 88, e: 112, highlight: true },
        { w: "arruina", s: 117, e: 131 },
        { w: "tan", s: 141, e: 155 },
        { w: "rápido", s: 160, e: 179 },
        { w: "la", s: 182, e: 184 },
        { w: "yerba", s: 189, e: 203, highlight: true },
        { w: "mate?", s: 208, e: 227, highlight: true },
      ],
    },
  ],

  // P3: 802f -> 1181f (scene from 790 => local 12f -> 391f)
  scene3LeafEssentialOils: [
    {
      from: 0,
      to: 188,
      words: [
        { w: "Adentro", s: 12, e: 31 },
        { w: "de", s: 36, e: 40 },
        { w: "cada", s: 45, e: 55 },
        { w: "hoja", s: 60, e: 74, highlight: true },
        { w: "de", s: 76, e: 79 },
        { w: "yerba", s: 84, e: 108, highlight: true },
        { w: "hay", s: 112, e: 117 },
        { w: "aceites", s: 122, e: 141, highlight: true },
        { w: "esenciales", s: 146, e: 184, highlight: true },
      ],
    },
    {
      from: 188,
      to: 398,
      words: [
        { w: "y", s: 189, e: 194 },
        { w: "compuestos", s: 199, e: 228, highlight: true },
        { w: "que", s: 230, e: 232 },
        { w: "le", s: 237, e: 242 },
        { w: "dan", s: 247, e: 252 },
        { w: "ese", s: 256, e: 261 },
        { w: "sabor", s: 264, e: 280, highlight: true },
        { w: "amargo", s: 285, e: 309 },
        { w: "y", s: 312, e: 314 },
        { w: "parejo", s: 319, e: 338, highlight: true },
        { w: "que", s: 340, e: 343 },
        { w: "nos", s: 348, e: 352 },
        { w: "gusta.", s: 357, e: 391 },
      ],
    },
  ],

  // P4: 1195f -> 1610f (scene from 1188 => local 7f -> 422f)
  scene4BoilingExtraction: [
    {
      from: 0,
      to: 230,
      words: [
        { w: "Si", s: 7, e: 12 },
        { w: "le", s: 17, e: 19 },
        { w: "tirás", s: 22, e: 36 },
        { w: "agua", s: 41, e: 55 },
        { w: "a", s: 60, e: 65 },
        { w: "cien", s: 74, e: 84, highlight: true },
        { w: "grados,", s: 89, e: 127, highlight: true },
        { w: "el", s: 130, e: 132 },
        { w: "calor", s: 137, e: 151 },
        { w: "extremo", s: 158, e: 180 },
        { w: "quema", s: 185, e: 199, highlight: true },
        { w: "la", s: 204, e: 209 },
        { w: "hoja", s: 214, e: 228, highlight: true },
      ],
    },
    {
      from: 230,
      to: 428,
      words: [
        { w: "y", s: 233, e: 238 },
        { w: "extrae", s: 247, e: 262, highlight: true },
        { w: "todo", s: 271, e: 286 },
        { w: "ese", s: 290, e: 295 },
        { w: "sabor", s: 300, e: 314, highlight: true },
        { w: "de", s: 317, e: 319 },
        { w: "golpe", s: 324, e: 343, highlight: true },
        { w: "en", s: 346, e: 348 },
        { w: "las", s: 353, e: 358 },
        { w: "primeras", s: 362, e: 379 },
        { w: "cebadas.", s: 382, e: 422, highlight: true },
      ],
    },
  ],

  // P5: 1622f -> 2011f (scene from 1616 => local 6f -> 395f)
  scene5FlavorCrash: [
    {
      from: 0,
      to: 178,
      words: [
        { w: "Por", s: 6, e: 16 },
        { w: "eso", s: 23, e: 30 },
        { w: "el", s: 35, e: 45 },
        { w: "primer", s: 54, e: 64, highlight: true },
        { w: "mate", s: 71, e: 78, highlight: true },
        { w: "te", s: 83, e: 88 },
        { w: "pega", s: 93, e: 102 },
        { w: "fortísimo,", s: 112, e: 174, highlight: true },
      ],
    },
    {
      from: 178,
      to: 398,
      words: [
        { w: "pero", s: 177, e: 184 },
        { w: "enseguida", s: 191, e: 213 },
        { w: "la", s: 218, e: 222 },
        { w: "yerba", s: 227, e: 237 },
        { w: "se", s: 242, e: 244 },
        { w: "agota", s: 246, e: 270, highlight: true },
        { w: "y", s: 275, e: 280 },
        { w: "queda", s: 287, e: 294 },
        { w: "completamente", s: 302, e: 342 },
        { w: "lavada.", s: 347, e: 395, highlight: true },
      ],
    },
  ],

  // P6: 2016f -> 2515f (scene from 2014 => local 2f -> 501f)
  scene6IdealTempMontanita: [
    {
      from: 0,
      to: 288,
      words: [
        { w: "En", s: 2, e: 7 },
        { w: "cambio,", s: 9, e: 40 },
        { w: "entre", s: 48, e: 55 },
        { w: "setenta", s: 60, e: 79, highlight: true },
        { w: "y", s: 84, e: 88 },
        { w: "cinco", s: 93, e: 103, highlight: true },
        { w: "y", s: 108, e: 112 },
        { w: "ochenta", s: 117, e: 136, highlight: true },
        { w: "grados,", s: 141, e: 180, highlight: true },
        { w: "junto", s: 184, e: 194 },
        { w: "con", s: 196, e: 199 },
        { w: "la", s: 204, e: 208 },
        { w: "famosa", s: 211, e: 230 },
        { w: "montañita,", s: 232, e: 285, highlight: true },
      ],
    },
    {
      from: 288,
      to: 510,
      words: [
        { w: "la", s: 290, e: 295 },
        { w: "yerba", s: 300, e: 309 },
        { w: "libera", s: 314, e: 328, highlight: true },
        { w: "el", s: 333, e: 338 },
        { w: "sabor", s: 343, e: 352, highlight: true },
        { w: "de", s: 357, e: 362 },
        { w: "a", s: 367, e: 372 },
        { w: "poco", s: 374, e: 396, highlight: true },
        { w: "y", s: 398, e: 400 },
        { w: "te", s: 405, e: 410 },
        { w: "rinde", s: 415, e: 439, highlight: true },
        { w: "todo", s: 444, e: 458 },
        { w: "el", s: 460, e: 463 },
        { w: "termo.", s: 468, e: 501, highlight: true },
      ],
    },
  ],
};
