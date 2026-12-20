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

export const AIRE_CONFIG = {
  id: "Tech26AireAcondicionadoPaletas",
  title: "¿Hacia dónde apuntar las paletas del aire acondicionado?",
  fps: 60,
  totalFrames: 2820, // 47.0s a 60fps (audio 45.92s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/aire-acondicionado-paletas-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const AIRE_SCENES = {
  scene1SplitErrorHook: {
    id: "Scene1SplitErrorHook",
    from: 0,
    durationInFrames: 515, // 0.00s - 8.58s
  },
  scene2ColdAirPhysics: {
    id: "Scene2ColdAirPhysics",
    from: 515,
    durationInFrames: 341, // 8.58s - 14.27s
  },
  scene3CoolModeUp: {
    id: "Scene3CoolModeUp",
    from: 856,
    durationInFrames: 576, // 14.27s - 23.87s
  },
  scene4HeatModeTrap: {
    id: "Scene4HeatModeTrap",
    from: 1432,
    durationInFrames: 345, // 23.87s - 29.62s
  },
  scene5HeatModeDown: {
    id: "Scene5HeatModeDown",
    from: 1777,
    durationInFrames: 432, // 29.62s - 36.82s
  },
  scene6DryModeTip: {
    id: "Scene6DryModeTip",
    from: 2209,
    durationInFrames: 462, // 36.82s - 44.52s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2671,
    durationInFrames: 149, // 44.52s - 47.00s
  },
} as const;

export const AIRE_SUBTITLES: Record<
  Exclude<keyof typeof AIRE_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 514f (scene from 0)
  scene1SplitErrorHook: [
    {
      from: 0,
      to: 135,
      words: [
        { w: "Seguro", s: 0, e: 18 },
        { w: "ponés", s: 19, e: 36 },
        { w: "el", s: 38, e: 42 },
        { w: "aire", s: 43, e: 52, highlight: true },
        { w: "acondicionado", s: 53, e: 91, highlight: true },
        { w: "en", s: 96, e: 101 },
        { w: "frío", s: 106, e: 125, highlight: true },
      ],
    },
    {
      from: 135,
      to: 376,
      words: [
        { w: "y", s: 130, e: 134 },
        { w: "dejás", s: 137, e: 149 },
        { w: "las", s: 154, e: 158 },
        { w: "paletas", s: 163, e: 182, highlight: true },
        { w: "apuntando", s: 187, e: 221 },
        { w: "directo", s: 233, e: 246 },
        { w: "hacia", s: 248, e: 259 },
        { w: "abajo", s: 269, e: 278, highlight: true },
        { w: "para", s: 283, e: 288 },
        { w: "que", s: 290, e: 293 },
        { w: "te", s: 298, e: 307 },
        { w: "pegue", s: 312, e: 318 },
        { w: "en", s: 320, e: 322 },
        { w: "la", s: 326, e: 329 },
        { w: "cara.", s: 331, e: 374, highlight: true },
      ],
    },
    {
      from: 376,
      to: 515,
      words: [
        { w: "Y", s: 379, e: 384 },
        { w: "ese", s: 389, e: 408 },
        { w: "es", s: 413, e: 418 },
        { w: "el", s: 422, e: 427 },
        { w: "error", s: 437, e: 446, highlight: true },
        { w: "más", s: 451, e: 461 },
        { w: "común.", s: 466, e: 514, highlight: true },
      ],
    },
  ],

  // P2: 516f -> 854f (scene from 515 => local 1f -> 339f)
  scene2ColdAirPhysics: [
    {
      from: 0,
      to: 165,
      words: [
        { w: "El", s: 1, e: 3 },
        { w: "aire", s: 8, e: 18 },
        { w: "frío", s: 23, e: 47, highlight: true },
        { w: "es", s: 54, e: 61 },
        { w: "más", s: 66, e: 75 },
        { w: "pesado", s: 83, e: 95, highlight: true },
        { w: "que", s: 99, e: 102 },
        { w: "el", s: 104, e: 107 },
        { w: "aire", s: 109, e: 119 },
        { w: "caliente,", s: 123, e: 162, highlight: true },
      ],
    },
    {
      from: 165,
      to: 341,
      words: [
        { w: "así", s: 167, e: 174 },
        { w: "que", s: 176, e: 191 },
        { w: "siempre", s: 195, e: 215 },
        { w: "tiende", s: 219, e: 229 },
        { w: "a", s: 231, e: 234 },
        { w: "bajar", s: 236, e: 258, highlight: true },
        { w: "solo", s: 263, e: 272 },
        { w: "hasta", s: 275, e: 282 },
        { w: "el", s: 287, e: 291 },
        { w: "piso.", s: 294, e: 339, highlight: true },
      ],
    },
  ],

  // P3: 857f -> 1430f (scene from 856 => local 1f -> 574f)
  scene3CoolModeUp: [
    {
      from: 0,
      to: 286,
      words: [
        { w: "Si", s: 1, e: 3 },
        { w: "lo", s: 6, e: 8 },
        { w: "ponés", s: 13, e: 22 },
        { w: "en", s: 27, e: 32 },
        { w: "modo", s: 39, e: 46 },
        { w: "frío,", s: 49, e: 78, highlight: true },
        { w: "las", s: 82, e: 85 },
        { w: "paletas", s: 90, e: 109, highlight: true },
        { w: "tienen", s: 114, e: 123 },
        { w: "que", s: 126, e: 128 },
        { w: "apuntar", s: 130, e: 157 },
        { w: "hacia", s: 159, e: 176 },
        { w: "arriba", s: 181, e: 210, highlight: true },
        { w: "o", s: 212, e: 214 },
        { w: "en", s: 217, e: 219 },
        { w: "horizontal:", s: 224, e: 282, highlight: true },
      ],
    },
    {
      from: 286,
      to: 576,
      words: [
        { w: "así", s: 289, e: 310 },
        { w: "el", s: 313, e: 315 },
        { w: "aire", s: 320, e: 330 },
        { w: "helado", s: 334, e: 354, highlight: true },
        { w: "cae", s: 361, e: 368 },
        { w: "parejo", s: 375, e: 397, highlight: true },
        { w: "por", s: 404, e: 411 },
        { w: "toda", s: 414, e: 426 },
        { w: "la", s: 430, e: 435 },
        { w: "pieza", s: 440, e: 459 },
        { w: "y", s: 462, e: 464 },
        { w: "enfría", s: 469, e: 498, highlight: true },
        { w: "mucho", s: 500, e: 517 },
        { w: "más", s: 519, e: 524 },
        { w: "rápido.", s: 526, e: 574, highlight: true },
      ],
    },
  ],

  // P4: 1435f -> 1776f (scene from 1432 => local 3f -> 344f)
  scene4HeatModeTrap: [
    {
      from: 0,
      to: 155,
      words: [
        { w: "En", s: 3, e: 8 },
        { w: "cambio,", s: 10, e: 37 },
        { w: "si", s: 39, e: 42 },
        { w: "en", s: 46, e: 49 },
        { w: "invierno", s: 51, e: 70, highlight: true },
        { w: "lo", s: 75, e: 80 },
        { w: "ponés", s: 85, e: 94 },
        { w: "en", s: 99, e: 104 },
        { w: "modo", s: 109, e: 114 },
        { w: "calor,", s: 118, e: 152, highlight: true },
      ],
    },
    {
      from: 155,
      to: 345,
      words: [
        { w: "el", s: 154, e: 157 },
        { w: "aire", s: 162, e: 171 },
        { w: "caliente", s: 176, e: 195, highlight: true },
        { w: "es", s: 200, e: 205 },
        { w: "más", s: 207, e: 214 },
        { w: "liviano", s: 219, e: 248, highlight: true },
        { w: "y", s: 253, e: 258 },
        { w: "tiende", s: 260, e: 272 },
        { w: "a", s: 274, e: 275 },
        { w: "subir", s: 277, e: 291, highlight: true },
        { w: "al", s: 296, e: 301 },
        { w: "techo.", s: 303, e: 344, highlight: true },
      ],
    },
  ],

  // P5: 1778f -> 2208f (scene from 1777 => local 1f -> 431f)
  scene5HeatModeDown: [
    {
      from: 0,
      to: 226,
      words: [
        { w: "Por", s: 1, e: 4 },
        { w: "eso", s: 9, e: 28 },
        { w: "en", s: 33, e: 37 },
        { w: "modo", s: 42, e: 47 },
        { w: "calor", s: 52, e: 76, highlight: true },
        { w: "tenés", s: 81, e: 90 },
        { w: "que", s: 93, e: 95 },
        { w: "apuntar", s: 97, e: 114 },
        { w: "las", s: 119, e: 124 },
        { w: "paletas", s: 129, e: 157, highlight: true },
        { w: "bien", s: 160, e: 172 },
        { w: "hacia", s: 177, e: 186 },
        { w: "abajo,", s: 191, e: 225, highlight: true },
      ],
    },
    {
      from: 226,
      to: 432,
      words: [
        { w: "para", s: 227, e: 229 },
        { w: "empujar", s: 237, e: 258, highlight: true },
        { w: "ese", s: 265, e: 273 },
        { w: "calor", s: 277, e: 287, highlight: true },
        { w: "hacia", s: 290, e: 297 },
        { w: "el", s: 299, e: 301 },
        { w: "piso", s: 306, e: 330, highlight: true },
        { w: "antes", s: 340, e: 349 },
        { w: "de", s: 352, e: 354 },
        { w: "que", s: 357, e: 359 },
        { w: "se", s: 364, e: 369 },
        { w: "suba", s: 373, e: 388 },
        { w: "todo.", s: 395, e: 431 },
      ],
    },
  ],

  // P6: 2210f -> 2669f (scene from 2209 => local 1f -> 460f)
  scene6DryModeTip: [
    {
      from: 0,
      to: 204,
      words: [
        { w: "Y", s: 1, e: 4 },
        { w: "un", s: 6, e: 9 },
        { w: "tip", s: 16, e: 23, highlight: true },
        { w: "extra:", s: 33, e: 61, highlight: true },
        { w: "en", s: 66, e: 71 },
        { w: "días", s: 73, e: 85 },
        { w: "húmedos", s: 90, e: 109, highlight: true },
        { w: "usá", s: 119, e: 133 },
        { w: "el", s: 136, e: 138 },
        { w: "modo", s: 143, e: 153 },
        { w: "Dry;", s: 162, e: 201, highlight: true },
      ],
    },
    {
      from: 204,
      to: 462,
      words: [
        { w: "saca", s: 205, e: 220 },
        { w: "la", s: 225, e: 227 },
        { w: "humedad", s: 229, e: 244, highlight: true },
        { w: "del", s: 249, e: 253 },
        { w: "ambiente,", s: 258, e: 297 },
        { w: "te", s: 299, e: 301 },
        { w: "refresca", s: 306, e: 325, highlight: true },
        { w: "igual", s: 330, e: 345 },
        { w: "y", s: 354, e: 357 },
        { w: "consume", s: 359, e: 383 },
        { w: "menos", s: 393, e: 407, highlight: true },
        { w: "energía.", s: 414, e: 460, highlight: true },
      ],
    },
  ],
};
