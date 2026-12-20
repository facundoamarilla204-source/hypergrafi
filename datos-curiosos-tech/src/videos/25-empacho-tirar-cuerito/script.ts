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

export const EMPACHO_CONFIG = {
  id: "Tech25EmpachoTirarCuerito",
  title: "¿Qué suena cuando te tiran del cuerito para el empacho?",
  fps: 60,
  totalFrames: 3240, // 54.0s a 60fps (audio 53.04s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/empacho-tirar-cuerito-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const EMPACHO_SCENES = {
  scene1BedroomHook: {
    id: "Scene1BedroomHook",
    from: 0,
    durationInFrames: 530, // 0.00s - 8.83s
  },
  scene2CrackQuestion: {
    id: "Scene2CrackQuestion",
    from: 530,
    durationInFrames: 476, // 8.83s - 16.77s
  },
  scene3StomachVsBack: {
    id: "Scene3StomachVsBack",
    from: 1006,
    durationInFrames: 490, // 16.77s - 24.93s
  },
  scene4SpineZoom: {
    id: "Scene4SpineZoom",
    from: 1496,
    durationInFrames: 346, // 24.93s - 30.70s
  },
  scene5FasciaLayers: {
    id: "Scene5FasciaLayers",
    from: 1842,
    durationInFrames: 688, // 30.70s - 42.17s
  },
  scene6PhysicsAndRelief: {
    id: "Scene6PhysicsAndRelief",
    from: 2530,
    durationInFrames: 572, // 42.17s - 51.70s
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 3102,
    durationInFrames: 138, // 51.70s - 54.00s
  },
} as const;

export const EMPACHO_SUBTITLES: Record<
  Exclude<keyof typeof EMPACHO_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 504f (scene from 0)
  scene1BedroomHook: [
    {
      from: 0,
      to: 152,
      words: [
        { w: "Si", s: 0, e: 7 },
        { w: "te", s: 10, e: 13 },
        { w: "comiste", s: 14, e: 35 },
        { w: "todo", s: 38, e: 62, highlight: true },
        { w: "y", s: 67, e: 70 },
        { w: "te", s: 72, e: 82 },
        { w: "duele", s: 86, e: 96 },
        { w: "la", s: 101, e: 106 },
        { w: "panza,", s: 113, e: 149, highlight: true },
      ],
    },
    {
      from: 152,
      to: 280,
      words: [
        { w: "en", s: 154, e: 158 },
        { w: "Argentina", s: 175, e: 192, highlight: true },
        { w: "seguro", s: 202, e: 226 },
        { w: "aparece", s: 230, e: 250 },
        { w: "una", s: 252, e: 254 },
        { w: "abuela", s: 259, e: 278, highlight: true },
      ],
    },
    {
      from: 280,
      to: 530,
      words: [
        { w: "que", s: 281, e: 283 },
        { w: "te", s: 288, e: 290 },
        { w: "acuesta", s: 293, e: 312 },
        { w: "boca", s: 314, e: 326 },
        { w: "abajo", s: 338, e: 350 },
        { w: "y", s: 355, e: 360 },
        { w: "te", s: 365, e: 370 },
        { w: "tira", s: 379, e: 394 },
        { w: "del", s: 398, e: 403 },
        { w: "cuerito", s: 408, e: 427, highlight: true },
        { w: "hasta", s: 430, e: 442 },
        { w: "que", s: 444, e: 446 },
        { w: "hace", s: 449, e: 461 },
        { w: "crac.", s: 475, e: 504, highlight: true },
      ],
    },
  ],

  // P2: 542f -> 974f (scene from 530 => local 12f -> 444f)
  scene2CrackQuestion: [
    {
      from: 0,
      to: 250,
      words: [
        { w: "Según", s: 12, e: 24 },
        { w: "la", s: 27, e: 32 },
        { w: "tradición,", s: 36, e: 80, highlight: true },
        { w: "ese", s: 87, e: 94 },
        { w: "ruido", s: 96, e: 113, highlight: true },
        { w: "significa", s: 120, e: 142 },
        { w: "que", s: 147, e: 152 },
        { w: "te", s: 156, e: 161 },
        { w: "despegó", s: 168, e: 190 },
        { w: "el", s: 192, e: 195 },
        { w: "empacho.", s: 202, e: 228, highlight: true },
      ],
    },
    {
      from: 250,
      to: 476,
      words: [
        { w: "Pero", s: 257, e: 272 },
        { w: "¿qué", s: 291, e: 300, highlight: true },
        { w: "está", s: 305, e: 315 },
        { w: "pasando", s: 320, e: 344 },
        { w: "realmente", s: 348, e: 382, highlight: true },
        { w: "adentro", s: 387, e: 401 },
        { w: "de", s: 406, e: 408 },
        { w: "tu", s: 411, e: 416 },
        { w: "espalda?", s: 418, e: 444, highlight: true },
      ],
    },
  ],

  // P3: 1018f -> 1474f (scene from 1006 => local 12f -> 468f)
  scene3StomachVsBack: [
    {
      from: 0,
      to: 245,
      words: [
        { w: "Cuando", s: 12, e: 21 },
        { w: "comés", s: 26, e: 40, highlight: true },
        { w: "de", s: 43, e: 45 },
        { w: "más,", s: 50, e: 74, highlight: true },
        { w: "tu", s: 76, e: 79 },
        { w: "estómago", s: 84, e: 108, highlight: true },
        { w: "solo", s: 110, e: 122 },
        { w: "trabaja", s: 127, e: 151 },
        { w: "más", s: 156, e: 165 },
        { w: "lento", s: 170, e: 184, highlight: true },
        { w: "para", s: 189, e: 199 },
        { w: "digerir,", s: 201, e: 242 },
      ],
    },
    {
      from: 245,
      to: 490,
      words: [
        { w: "produciendo", s: 249, e: 271 },
        { w: "pesadez", s: 276, e: 314, highlight: true },
        { w: "y", s: 319, e: 324 },
        { w: "gases:", s: 326, e: 376, highlight: true },
        { w: "nada", s: 386, e: 405, highlight: true },
        { w: "se", s: 410, e: 415 },
        { w: "pega", s: 420, e: 429 },
        { w: "en", s: 432, e: 434 },
        { w: "tu", s: 436, e: 439 },
        { w: "espalda.", s: 444, e: 468 },
      ],
    },
  ],

  // P4: 1507f -> 1826f (scene from 1496 => local 11f -> 330f)
  scene4SpineZoom: [
    {
      from: 0,
      to: 155,
      words: [
        { w: "Entonces,", s: 11, e: 54 },
        { w: "¿por", s: 64, e: 74 },
        { w: "qué", s: 78, e: 83 },
        { w: "se", s: 86, e: 88 },
        { w: "escucha", s: 93, e: 112 },
        { w: "ese", s: 117, e: 122 },
        { w: "chasquido", s: 126, e: 150, highlight: true },
      ],
    },
    {
      from: 155,
      to: 346,
      words: [
        { w: "tan", s: 160, e: 174 },
        { w: "fuerte", s: 184, e: 203, highlight: true },
        { w: "cuando", s: 206, e: 218 },
        { w: "te", s: 220, e: 222 },
        { w: "pellizcan", s: 227, e: 251, highlight: true },
        { w: "cerca", s: 256, e: 266 },
        { w: "de", s: 270, e: 273 },
        { w: "la", s: 275, e: 278 },
        { w: "columna?", s: 280, e: 330, highlight: true },
      ],
    },
  ],

  // P5: 1853f -> 2520f (scene from 1842 => local 11f -> 678f)
  scene5FasciaLayers: [
    {
      from: 0,
      to: 280,
      words: [
        { w: "Entre", s: 11, e: 25 },
        { w: "la", s: 28, e: 30 },
        { w: "piel", s: 40, e: 49, highlight: true },
        { w: "y", s: 52, e: 54 },
        { w: "el", s: 56, e: 59 },
        { w: "músculo", s: 64, e: 92, highlight: true },
        { w: "hay", s: 97, e: 107 },
        { w: "una", s: 112, e: 116 },
        { w: "capa", s: 121, e: 131 },
        { w: "muy", s: 140, e: 150 },
        { w: "fina", s: 160, e: 174 },
        { w: "de", s: 176, e: 179 },
        { w: "tejido", s: 184, e: 203 },
        { w: "llamada", s: 208, e: 227 },
        { w: "fascia.", s: 236, e: 265, highlight: true },
      ],
    },
    {
      from: 280,
      to: 480,
      words: [
        { w: "Al", s: 289, e: 294 },
        { w: "levantarla", s: 304, e: 323, highlight: true },
        { w: "rápido,", s: 328, e: 361, highlight: true },
        { w: "la", s: 366, e: 371 },
        { w: "tensión", s: 373, e: 404, highlight: true },
        { w: "y", s: 409, e: 414 },
        { w: "las", s: 419, e: 424 },
        { w: "microburbujas", s: 433, e: 476, highlight: true },
      ],
    },
    {
      from: 480,
      to: 688,
      words: [
        { w: "de", s: 479, e: 481 },
        { w: "aire", s: 486, e: 496, highlight: true },
        { w: "en", s: 500, e: 505 },
        { w: "el", s: 508, e: 510 },
        { w: "tejido", s: 515, e: 539 },
        { w: "se", s: 544, e: 548 },
        { w: "liberan", s: 553, e: 572, highlight: true },
        { w: "de", s: 577, e: 582 },
        { w: "golpe", s: 587, e: 611, highlight: true },
        { w: "y", s: 620, e: 623 },
        { w: "suenan", s: 625, e: 640 },
        { w: "así.", s: 644, e: 678, highlight: true },
      ],
    },
  ],

  // P6: 2539f -> 3101f (scene from 2530 => local 9f -> 571f)
  scene6PhysicsAndRelief: [
    {
      from: 0,
      to: 226,
      words: [
        { w: "Es", s: 9, e: 24 },
        { w: "pura", s: 28, e: 38 },
        { w: "física", s: 48, e: 67, highlight: true },
        { w: "de", s: 69, e: 72 },
        { w: "tejidos,", s: 76, e: 120, highlight: true },
        { w: "no", s: 124, e: 134, highlight: true },
        { w: "comida", s: 139, e: 158 },
        { w: "despegándose;", s: 163, e: 225 },
      ],
    },
    {
      from: 226,
      to: 572,
      words: [
        { w: "aunque", s: 228, e: 254 },
        { w: "el", s: 259, e: 264 },
        { w: "masaje", s: 271, e: 288, highlight: true },
        { w: "suave", s: 292, e: 307 },
        { w: "en", s: 309, e: 312 },
        { w: "la", s: 314, e: 316 },
        { w: "espalda", s: 321, e: 350 },
        { w: "y", s: 352, e: 355 },
        { w: "el", s: 357, e: 360 },
        { w: "efecto", s: 364, e: 379 },
        { w: "placebo", s: 384, e: 417, highlight: true },
        { w: "sí", s: 427, e: 436 },
        { w: "ayudan", s: 441, e: 460 },
        { w: "a", s: 463, e: 465 },
        { w: "que", s: 468, e: 470 },
        { w: "te", s: 472, e: 475 },
        { w: "sientas", s: 480, e: 499 },
        { w: "más", s: 501, e: 508 },
        { w: "aliviado.", s: 511, e: 571, highlight: true },
      ],
    },
  ],
};
