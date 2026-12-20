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

export const CTRL_ALT_CONFIG = {
  id: "Tech24CtrlAltSupr",
  title: "¿Por qué existe Control + Alt + Suprimir?",
  fps: 60,
  totalFrames: 2885, // 48.08s @ 60fps (audio real 47.23s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/ctrl-alt-supr-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const CTRL_ALT_SCENES = {
  scene1FrozenHook: {
    id: "Scene1FrozenHook",
    from: 0,
    durationInFrames: 439, // 0.00s - 7.32s
  },
  scene2InternalBlueprint: {
    id: "Scene2InternalBlueprint",
    from: 439,
    durationInFrames: 296, // 7.32s - 12.25s
  },
  scene3IbmLab1981: {
    id: "Scene3IbmLab1981",
    from: 735,
    durationInFrames: 485, // 12.25s - 20.33s
  },
  scene4OneMinuteWait: {
    id: "Scene4OneMinuteWait",
    from: 1220,
    durationInFrames: 466, // 20.33s - 28.10s
  },
  scene5FiveMinuteShortcut: {
    id: "Scene5FiveMinuteShortcut",
    from: 1686,
    durationInFrames: 517, // 28.10s - 36.72s
  },
  scene6GlobalLifesaver: {
    id: "Scene6GlobalLifesaver",
    from: 2203,
    durationInFrames: 535, // 36.72s - 45.63s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2738,
    durationInFrames: 147, // 45.63s - 48.08s
  },
} as const;

export const CTRL_ALT_SUBTITLES: Record<
  Exclude<keyof typeof CTRL_ALT_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  scene1FrozenHook: [
    {
      from: 0,
      to: 132,
      words: [
        { w: "Cuando", s: 0, e: 12 },
        { w: "tu", s: 14, e: 22 },
        { w: "compu", s: 24, e: 36, highlight: true },
        { w: "se", s: 38, e: 49 },
        { w: "tilda", s: 53, e: 70, highlight: true },
        { w: "por", s: 72, e: 82 },
        { w: "completo,", s: 89, e: 130, highlight: true },
      ],
    },
    {
      from: 132,
      to: 318,
      words: [
        { w: "seguro", s: 134, e: 149 },
        { w: "apretás", s: 151, e: 178 },
        { w: "tres", s: 182, e: 192, highlight: true },
        { w: "teclas", s: 197, e: 216, highlight: true },
        { w: "mágicas", s: 221, e: 240, highlight: true },
        { w: "al", s: 245, e: 250 },
        { w: "mismo", s: 254, e: 264 },
        { w: "tiempo:", s: 269, e: 312 },
      ],
    },
    {
      from: 318,
      to: 439,
      words: [
        { w: "Control,", s: 326, e: 348, highlight: true },
        { w: "Alt", s: 355, e: 374, highlight: true },
        { w: "y", s: 384, e: 388 },
        { w: "Suprimir.", s: 389, e: 422, highlight: true },
      ],
    },
  ],

  scene2InternalBlueprint: [
    {
      from: 0,
      to: 158,
      words: [
        { w: "Lo", s: 17, e: 22 },
        { w: "más", s: 27, e: 31 },
        { w: "loco", s: 36, e: 55, highlight: true },
        { w: "es", s: 60, e: 70 },
        { w: "que", s: 77, e: 84 },
        { w: "ese", s: 91, e: 99 },
        { w: "atajo", s: 106, e: 127, highlight: true },
        { w: "nunca", s: 137, e: 156, highlight: true },
      ],
    },
    {
      from: 158,
      to: 296,
      words: [
        { w: "se", s: 161, e: 166 },
        { w: "pensó", s: 171, e: 185, highlight: true },
        { w: "para", s: 190, e: 195 },
        { w: "que", s: 199, e: 204 },
        { w: "lo", s: 207, e: 211 },
        { w: "use", s: 214, e: 228 },
        { w: "todo", s: 233, e: 243, highlight: true },
        { w: "el", s: 247, e: 252 },
        { w: "mundo.", s: 259, e: 288, highlight: true },
      ],
    },
  ],

  scene3IbmLab1981: [
    {
      from: 0,
      to: 275,
      words: [
        { w: "En", s: 9, e: 14 },
        { w: "1981,", s: 19, e: 105, highlight: true },
        { w: "un", s: 107, e: 111 },
        { w: "ingeniero", s: 115, e: 139 },
        { w: "de", s: 143, e: 151 },
        { w: "IBM", s: 158, e: 187, highlight: true },
        { w: "llamado", s: 191, e: 211 },
        { w: "David", s: 220, e: 235, highlight: true },
        { w: "Bradley", s: 239, e: 273, highlight: true },
      ],
    },
    {
      from: 275,
      to: 485,
      words: [
        { w: "estaba", s: 278, e: 292 },
        { w: "programando", s: 302, e: 326 },
        { w: "la", s: 331, e: 335 },
        { w: "primera", s: 345, e: 359, highlight: true },
        { w: "computadora", s: 364, e: 398, highlight: true },
        { w: "personal", s: 403, e: 427, highlight: true },
        { w: "de", s: 429, e: 433 },
        { w: "la", s: 436, e: 440 },
        { w: "marca.", s: 441, e: 477 },
      ],
    },
  ],

  scene4OneMinuteWait: [
    {
      from: 0,
      to: 103,
      words: [
        { w: "Cada", s: 9, e: 18 },
        { w: "vez", s: 23, e: 28 },
        { w: "que", s: 30, e: 34 },
        { w: "su", s: 38, e: 42 },
        { w: "código", s: 47, e: 62, highlight: true },
        { w: "fallaba,", s: 66, e: 100, highlight: true },
      ],
    },
    {
      from: 103,
      to: 290,
      words: [
        { w: "tenía", s: 105, e: 114 },
        { w: "que", s: 119, e: 124 },
        { w: "reiniciar", s: 129, e: 158, highlight: true },
        { w: "la", s: 162, e: 167 },
        { w: "máquina", s: 172, e: 196 },
        { w: "y", s: 201, e: 205 },
        { w: "esperar", s: 206, e: 225 },
        { w: "casi", s: 230, e: 249 },
        { w: "un", s: 254, e: 263, highlight: true },
        { w: "minuto", s: 268, e: 287, highlight: true },
      ],
    },
    {
      from: 290,
      to: 466,
      words: [
        { w: "de", s: 292, e: 297 },
        { w: "pruebas", s: 299, e: 316, highlight: true },
        { w: "automáticas", s: 326, e: 359 },
        { w: "antes", s: 364, e: 383 },
        { w: "de", s: 386, e: 390 },
        { w: "volver", s: 390, e: 402 },
        { w: "a", s: 407, e: 411 },
        { w: "trabajar.", s: 412, e: 458 },
      ],
    },
  ],

  scene5FiveMinuteShortcut: [
    {
      from: 0,
      to: 184,
      words: [
        { w: "Cansado", s: 8, e: 37 },
        { w: "de", s: 40, e: 44 },
        { w: "perder", s: 47, e: 61 },
        { w: "tiempo,", s: 66, e: 100, highlight: true },
        { w: "en", s: 104, e: 109 },
        { w: "solo", s: 112, e: 124 },
        { w: "cinco", s: 133, e: 148, highlight: true },
        { w: "minutos", s: 152, e: 181, highlight: true },
      ],
    },
    {
      from: 184,
      to: 400,
      words: [
        { w: "inventó", s: 186, e: 210 },
        { w: "un", s: 215, e: 220 },
        { w: "atajo", s: 227, e: 239, highlight: true },
        { w: "imposible", s: 248, e: 296, highlight: true },
        { w: "de", s: 299, e: 303 },
        { w: "tocar", s: 306, e: 320 },
        { w: "por", s: 325, e: 330 },
        { w: "accidente:", s: 335, e: 392, highlight: true },
      ],
    },
    {
      from: 400,
      to: 517,
      words: [
        { w: "Control,", s: 407, e: 428, highlight: true },
        { w: "Alt", s: 436, e: 455, highlight: true },
        { w: "y", s: 464, e: 468 },
        { w: "Suprimir.", s: 469, e: 503, highlight: true },
      ],
    },
  ],

  scene6GlobalLifesaver: [
    {
      from: 0,
      to: 181,
      words: [
        { w: "Pensó", s: 15, e: 29 },
        { w: "que", s: 34, e: 39 },
        { w: "solo", s: 41, e: 53 },
        { w: "lo", s: 58, e: 63 },
        { w: "usarían", s: 67, e: 87 },
        { w: "los", s: 89, e: 93 },
        { w: "técnicos", s: 96, e: 120, highlight: true },
        { w: "de", s: 123, e: 127 },
        { w: "laboratorio,", s: 130, e: 178, highlight: true },
      ],
    },
    {
      from: 181,
      to: 308,
      words: [
        { w: "pero", s: 183, e: 190 },
        { w: "cuando", s: 192, e: 202 },
        { w: "el", s: 207, e: 211 },
        { w: "sistema", s: 211, e: 235, highlight: true },
        { w: "se", s: 238, e: 242 },
        { w: "volvió", s: 245, e: 259 },
        { w: "popular,", s: 274, e: 303, highlight: true },
      ],
    },
    {
      from: 308,
      to: 535,
      words: [
        { w: "terminó", s: 312, e: 327 },
        { w: "convirtiéndose", s: 331, e: 370 },
        { w: "en", s: 372, e: 376 },
        { w: "el", s: 377, e: 381 },
        { w: "salvavidas", s: 384, e: 423, highlight: true },
        { w: "de", s: 427, e: 432 },
        { w: "millones", s: 437, e: 471, highlight: true },
        { w: "de", s: 473, e: 477 },
        { w: "personas.", s: 480, e: 528, highlight: true },
      ],
    },
  ],
};
