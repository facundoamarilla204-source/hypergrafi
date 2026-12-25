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

export const PIERNA_DORMIDA_CONFIG = {
  id: "Tech33PiernaDormidaHormigueo",
  title: "¿Por qué se te duerme la pierna y te da hormigueo?",
  fps: 60,
  totalFrames: 2970, // 49.50s a 60fps (audio 47.60s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/pierna-dormida-hormigueo-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const PIERNA_DORMIDA_SCENES = {
  scene1HookHormigueo: {
    id: "Scene1HookHormigueo",
    from: 0,
    durationInFrames: 558, // 0.00s - 9.30s (P1: 0f -> 557f)
  },
  scene2SangreVsNervio: {
    id: "Scene2SangreVsNervio",
    from: 558,
    durationInFrames: 326, // 9.30s - 14.73s (P2: 559f -> 876f)
  },
  scene3NervioCableElectrico: {
    id: "Scene3NervioCableElectrico",
    from: 884,
    durationInFrames: 348, // 14.73s - 20.53s (P3: 893f -> 1224f)
  },
  scene4AplastandoCable: {
    id: "Scene4AplastandoCable",
    from: 1232,
    durationInFrames: 422, // 20.53s - 27.57s (P4: 1238f -> 1646f)
  },
  scene5PiernaDormida: {
    id: "Scene5PiernaDormida",
    from: 1654,
    durationInFrames: 408, // 27.57s - 34.37s (P5: 1661f -> 2052f)
  },
  scene6ExplosionHormigueo: {
    id: "Scene6ExplosionHormigueo",
    from: 2062,
    durationInFrames: 530, // 34.37s - 43.20s (P6: 2069f -> 2578f)
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2592,
    durationInFrames: 378, // 43.20s - 49.50s (P7: 2606f -> 2856f + respiro CTA)
  },
} as const;

export const PIERNA_OUTRO_QUESTION_SUBTITLES: SubtitleChunk[] = [
  // P7 pregunta: 2606f -> 2760f (scene7 from 2592 => local 14f -> 168f)
  {
    from: 0,
    to: 171,
    words: [
      { w: "¿Sos", s: 14, e: 24 },
      { w: "de", s: 26, e: 29 },
      { w: "cruzarte", s: 31, e: 53, highlight: true },
      { w: "de", s: 58, e: 62 },
      { w: "piernas", s: 67, e: 86, highlight: true },
      { w: "hasta", s: 90, e: 96 },
      { w: "que", s: 98, e: 101 },
      { w: "se", s: 106, e: 108 },
      { w: "te", s: 110, e: 115 },
      { w: "duerma?", s: 120, e: 168, highlight: true },
    ],
  },
];

export const PIERNA_DORMIDA_SUBTITLES: Record<
  Exclude<keyof typeof PIERNA_DORMIDA_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 557f (scene from 0)
  scene1HookHormigueo: [
    {
      from: 0,
      to: 166,
      words: [
        { w: "Te", s: 0, e: 4 },
        { w: "quedás", s: 5, e: 17 },
        { w: "sentado", s: 19, e: 43, highlight: true },
        { w: "en", s: 46, e: 48 },
        { w: "el", s: 50, e: 53 },
        { w: "sillón", s: 58, e: 77, highlight: true },
        { w: "un", s: 82, e: 86 },
        { w: "rato", s: 91, e: 110 },
        { w: "largo,", s: 115, e: 163 },
      ],
    },
    {
      from: 166,
      to: 388,
      words: [
        { w: "te", s: 168, e: 173 },
        { w: "parás", s: 178, e: 202, highlight: true },
        { w: "y", s: 206, e: 211 },
        { w: "sentís", s: 218, e: 230 },
        { w: "que", s: 235, e: 240 },
        { w: "tenés", s: 245, e: 264 },
        { w: "mil", s: 269, e: 278, highlight: true },
        { w: "agujas", s: 283, e: 307, highlight: true },
        { w: "pinchándote", s: 314, e: 341 },
        { w: "la", s: 343, e: 346 },
        { w: "pierna.", s: 350, e: 374, highlight: true },
      ],
    },
    {
      from: 388,
      to: 558,
      words: [
        { w: "¿Por", s: 403, e: 413 },
        { w: "qué", s: 415, e: 418 },
        { w: "se", s: 422, e: 427 },
        { w: "te", s: 432, e: 437 },
        { w: "duerme", s: 442, e: 461, highlight: true },
        { w: "y", s: 463, e: 466 },
        { w: "te", s: 470, e: 475 },
        { w: "da", s: 478, e: 480 },
        { w: "ese", s: 485, e: 490 },
        { w: "hormigueo?", s: 493, e: 557, highlight: true },
      ],
    },
  ],

  // P2: 559f -> 876f (scene from 558 => local 1f -> 318f)
  scene2SangreVsNervio: [
    {
      from: 0,
      to: 154,
      words: [
        { w: "Aunque", s: 1, e: 13 },
        { w: "muchos", s: 20, e: 32 },
        { w: "creen", s: 40, e: 47 },
        { w: "que", s: 52, e: 56 },
        { w: "es", s: 61, e: 66 },
        { w: "porque", s: 71, e: 80 },
        { w: "se", s: 85, e: 90 },
        { w: "cortó", s: 93, e: 104, highlight: true },
        { w: "la", s: 107, e: 109 },
        { w: "sangre,", s: 114, e: 152, highlight: true },
      ],
    },
    {
      from: 154,
      to: 326,
      words: [
        { w: "el", s: 155, e: 157 },
        { w: "verdadero", s: 162, e: 186 },
        { w: "culpable", s: 191, e: 224, highlight: true },
        { w: "es", s: 232, e: 239 },
        { w: "uno", s: 244, e: 248 },
        { w: "de", s: 253, e: 258 },
        { w: "tus", s: 263, e: 268 },
        { w: "nervios.", s: 272, e: 318, highlight: true },
      ],
    },
  ],

  // P3: 893f -> 1224f (scene from 884 => local 9f -> 340f)
  scene3NervioCableElectrico: [
    {
      from: 0,
      to: 184,
      words: [
        { w: "Tus", s: 9, e: 14 },
        { w: "nervios", s: 18, e: 42, highlight: true },
        { w: "son", s: 50, e: 57 },
        { w: "como", s: 62, e: 66 },
        { w: "cables", s: 71, e: 90, highlight: true },
        { w: "eléctricos", s: 95, e: 124, highlight: true },
        { w: "que", s: 126, e: 129 },
        { w: "llevan", s: 134, e: 148 },
        { w: "mensajes", s: 155, e: 182, highlight: true },
      ],
    },
    {
      from: 184,
      to: 348,
      words: [
        { w: "sin", s: 186, e: 196 },
        { w: "parar", s: 201, e: 220, highlight: true },
        { w: "entre", s: 225, e: 239 },
        { w: "tu", s: 244, e: 249 },
        { w: "pierna", s: 254, e: 278, highlight: true },
        { w: "y", s: 282, e: 287 },
        { w: "tu", s: 290, e: 292 },
        { w: "cerebro.", s: 297, e: 340, highlight: true },
      ],
    },
  ],

  // P4: 1238f -> 1646f (scene from 1232 => local 6f -> 414f)
  scene4AplastandoCable: [
    {
      from: 0,
      to: 209,
      words: [
        { w: "Cuando", s: 6, e: 21 },
        { w: "te", s: 23, e: 26 },
        { w: "sentás", s: 30, e: 50 },
        { w: "en", s: 52, e: 54 },
        { w: "una", s: 59, e: 64 },
        { w: "mala", s: 69, e: 78, highlight: true },
        { w: "posición", s: 83, e: 117, highlight: true },
        { w: "o", s: 126, e: 131 },
        { w: "cruzás", s: 136, e: 150, highlight: true },
        { w: "las", s: 155, e: 160 },
        { w: "piernas,", s: 165, e: 208, highlight: true },
      ],
    },
    {
      from: 209,
      to: 422,
      words: [
        { w: "tu", s: 210, e: 213 },
        { w: "propio", s: 218, e: 237 },
        { w: "peso", s: 242, e: 261, highlight: true },
        { w: "aplasta", s: 266, e: 297, highlight: true },
        { w: "ese", s: 299, e: 309 },
        { w: "cable", s: 314, e: 333, highlight: true },
        { w: "y", s: 338, e: 342 },
        { w: "frena", s: 352, e: 366, highlight: true },
        { w: "la", s: 371, e: 376 },
        { w: "señal.", s: 381, e: 414, highlight: true },
      ],
    },
  ],

  // P5: 1661f -> 2052f (scene from 1654 => local 7f -> 398f)
  scene5PiernaDormida: [
    {
      from: 0,
      to: 180,
      words: [
        { w: "Por", s: 7, e: 12 },
        { w: "eso", s: 16, e: 26 },
        { w: "tu", s: 31, e: 36 },
        { w: "cerebro", s: 40, e: 60, highlight: true },
        { w: "deja", s: 64, e: 79, highlight: true },
        { w: "de", s: 84, e: 86 },
        { w: "recibir", s: 88, e: 108 },
        { w: "noticias", s: 115, e: 136, highlight: true },
        { w: "de", s: 139, e: 141 },
        { w: "esa", s: 146, e: 151 },
        { w: "zona", s: 156, e: 175 },
      ],
    },
    {
      from: 180,
      to: 408,
      words: [
        { w: "y", s: 184, e: 189 },
        { w: "la", s: 192, e: 194 },
        { w: "pierna", s: 199, e: 213, highlight: true },
        { w: "queda", s: 218, e: 237 },
        { w: "literalmente", s: 242, e: 285 },
        { w: "dormida", s: 290, e: 324, highlight: true },
        { w: "y", s: 333, e: 338 },
        { w: "sin", s: 343, e: 352, highlight: true },
        { w: "control.", s: 357, e: 398, highlight: true },
      ],
    },
  ],

  // P6: 2069f -> 2578f (scene from 2062 => local 7f -> 516f)
  scene6ExplosionHormigueo: [
    {
      from: 0,
      to: 128,
      words: [
        { w: "Al", s: 7, e: 12 },
        { w: "levantarte", s: 21, e: 50, highlight: true },
        { w: "y", s: 52, e: 55 },
        { w: "liberar", s: 60, e: 74, highlight: true },
        { w: "la", s: 79, e: 84 },
        { w: "presión,", s: 96, e: 127, highlight: true },
      ],
    },
    {
      from: 128,
      to: 246,
      words: [
        { w: "el", s: 129, e: 132 },
        { w: "nervio", s: 136, e: 156, highlight: true },
        { w: "vuelve", s: 160, e: 175 },
        { w: "a", s: 177, e: 180 },
        { w: "encenderse", s: 184, e: 208, highlight: true },
        { w: "de", s: 213, e: 216 },
        { w: "golpe", s: 218, e: 242, highlight: true },
      ],
    },
    {
      from: 246,
      to: 390,
      words: [
        { w: "y", s: 247, e: 252 },
        { w: "dispara", s: 259, e: 276, highlight: true },
        { w: "impulsos", s: 283, e: 304, highlight: true },
        { w: "eléctricos", s: 309, e: 338, highlight: true },
        { w: "desordenados", s: 343, e: 386, highlight: true },
      ],
    },
    {
      from: 390,
      to: 530,
      words: [
        { w: "que", s: 391, e: 396 },
        { w: "tu", s: 400, e: 405 },
        { w: "cerebro", s: 408, e: 429, highlight: true },
        { w: "traduce", s: 436, e: 458 },
        { w: "como", s: 463, e: 477 },
        { w: "hormigueo.", s: 482, e: 516, highlight: true },
      ],
    },
  ],
};
