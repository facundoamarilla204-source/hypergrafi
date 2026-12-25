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

export const FUEGOS_CONFIG = {
  id: "Tech36ColoresFuegosArtificiales",
  title: "¿Cómo logran los colores los fuegos artificiales?",
  fps: 60,
  totalFrames: 3350, // 55.83s @ 60fps (audio 53.92s + respiro final en BrandOutroCTA)
  voiceover: {
    enabled: true,
    src: "audio/colores-fuegos-artificiales-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (voice: htFfPSZGJwjBv1CL0aMD, eleven_v4_turbo, speed 1.05)
export const FUEGOS_SCENES = {
  scene1HookMulticolor: {
    id: "Scene1HookMulticolor",
    from: 0,
    durationInFrames: 576, // 0.00s - 9.60s (P1: 0f -> 566f)
  },
  scene2CarcasaCorte: {
    id: "Scene2CarcasaCorte",
    from: 576,
    durationInFrames: 574, // 9.60s - 19.17s (P2: 586f -> 1142f)
  },
  scene3QuimicaCalor: {
    id: "Scene3QuimicaCalor",
    from: 1150,
    durationInFrames: 488, // 19.17s - 27.30s (P3: 1157f -> 1630f)
  },
  scene4RojoDorado: {
    id: "Scene4RojoDorado",
    from: 1638,
    durationInFrames: 388, // 27.30s - 33.77s (P4: 1646f -> 2011f)
  },
  scene5VerdeAzul: {
    id: "Scene5VerdeAzul",
    from: 2026,
    durationInFrames: 534, // 33.77s - 42.67s (P5: 2040f -> 2558f)
  },
  scene6QuimicaCielo: {
    id: "Scene6QuimicaCielo",
    from: 2560,
    durationInFrames: 410, // 42.67s - 49.50s (P6: 2563f -> 2952f)
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2970,
    durationInFrames: 380, // 49.50s - 55.83s (P7: 2986f -> 3240f + respiro CTA)
  },
} as const;

export const FUEGOS_OUTRO_QUESTION_SUBTITLES: SubtitleChunk[] = [
  // P7 pregunta: 2986f -> 3134f (scene7 from 2970 => local 16f -> 164f)
  {
    from: 0,
    to: 175,
    words: [
      { w: "¿Cuál", s: 16, e: 23 },
      { w: "es", s: 25, e: 30 },
      { w: "tu", s: 32, e: 35 },
      { w: "color", s: 40, e: 49, highlight: true },
      { w: "favorito", s: 54, e: 78, highlight: true },
      { w: "de", s: 83, e: 85 },
      { w: "fuegos", s: 88, e: 102, highlight: true },
      { w: "artificiales?", s: 107, e: 164, highlight: true },
    ],
  },
];

export const FUEGOS_SUBTITLES: Record<
  Exclude<keyof typeof FUEGOS_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  // P1: 0f -> 566f (scene from 0)
  scene1HookMulticolor: [
    {
      from: 0,
      to: 142,
      words: [
        { w: "Esta", s: 0, e: 17 },
        { w: "noche", s: 19, e: 34, highlight: true },
        { w: "vas", s: 38, e: 46 },
        { w: "a", s: 48, e: 50 },
        { w: "mirar", s: 53, e: 65 },
        { w: "al", s: 67, e: 74 },
        { w: "cielo", s: 77, e: 106, highlight: true },
        { w: "y", s: 115, e: 120 },
        { w: "vas", s: 125, e: 130 },
        { w: "a", s: 132, e: 134 },
        { w: "ver", s: 137, e: 139 },
      ],
    },
    {
      from: 142,
      to: 382,
      words: [
        { w: "explosiones", s: 144, e: 182, highlight: true },
        { w: "rojas,", s: 187, e: 230, highlight: true },
        { w: "verdes,", s: 238, e: 269, highlight: true },
        { w: "azules", s: 276, e: 307, highlight: true },
        { w: "y", s: 312, e: 317 },
        { w: "doradas.", s: 319, e: 372, highlight: true },
      ],
    },
    {
      from: 382,
      to: 576,
      words: [
        { w: "¿Alguna", s: 389, e: 403 },
        { w: "vez", s: 408, e: 413 },
        { w: "te", s: 418, e: 422 },
        { w: "preguntaste", s: 425, e: 456 },
        { w: "cómo", s: 470, e: 485, highlight: true },
        { w: "logran", s: 490, e: 509 },
        { w: "cada", s: 514, e: 523 },
        { w: "color?", s: 528, e: 566, highlight: true },
      ],
    },
  ],

  // P2: 586f -> 1142f (scene from 576 => local 10f -> 566f)
  scene2CarcasaCorte: [
    {
      from: 0,
      to: 154,
      words: [
        { w: "No", s: 10, e: 14, highlight: true },
        { w: "usan", s: 19, e: 29 },
        { w: "pintura", s: 34, e: 62, highlight: true },
        { w: "ni", s: 67, e: 72 },
        { w: "luces", s: 77, e: 91, highlight: true },
        { w: "de", s: 94, e: 96 },
        { w: "colores.", s: 101, e: 144 },
      ],
    },
    {
      from: 154,
      to: 388,
      words: [
        { w: "Adentro", s: 158, e: 182 },
        { w: "de", s: 187, e: 192 },
        { w: "cada", s: 197, e: 211 },
        { w: "fuego", s: 216, e: 226 },
        { w: "artificial", s: 230, e: 269 },
        { w: "hay", s: 274, e: 278 },
        { w: "unas", s: 283, e: 293 },
        { w: "bolitas", s: 298, e: 322, highlight: true },
        { w: "llenas", s: 326, e: 346 },
        { w: "de", s: 350, e: 355 },
        { w: "pólvora", s: 358, e: 384, highlight: true },
      ],
    },
    {
      from: 388,
      to: 574,
      words: [
        { w: "y", s: 389, e: 394 },
        { w: "un", s: 396, e: 398 },
        { w: "mineral", s: 403, e: 422, highlight: true },
        { w: "distinto", s: 427, e: 456 },
        { w: "llamado", s: 461, e: 485 },
        { w: "sal", s: 499, e: 514, highlight: true },
        { w: "metálica.", s: 518, e: 566, highlight: true },
      ],
    },
  ],

  // P3: 1157f -> 1630f (scene from 1150 => local 7f -> 480f)
  scene3QuimicaCalor: [
    {
      from: 0,
      to: 202,
      words: [
        { w: "Cuando", s: 7, e: 16 },
        { w: "el", s: 19, e: 21 },
        { w: "fuego", s: 26, e: 40, highlight: true },
        { w: "llega", s: 45, e: 60 },
        { w: "a", s: 62, e: 64 },
        { w: "ese", s: 69, e: 74 },
        { w: "mineral", s: 79, e: 103 },
        { w: "a", s: 108, e: 112 },
        { w: "más", s: 115, e: 122 },
        { w: "de", s: 127, e: 132 },
        { w: "mil", s: 141, e: 151, highlight: true },
        { w: "grados,", s: 156, e: 199, highlight: true },
      ],
    },
    {
      from: 202,
      to: 342,
      words: [
        { w: "sus", s: 204, e: 213 },
        { w: "átomos", s: 218, e: 232, highlight: true },
        { w: "se", s: 235, e: 237 },
        { w: "excitan", s: 242, e: 276, highlight: true },
        { w: "y", s: 280, e: 283 },
        { w: "liberan", s: 285, e: 304 },
        { w: "energía", s: 314, e: 338, highlight: true },
      ],
    },
    {
      from: 342,
      to: 488,
      words: [
        { w: "en", s: 343, e: 352 },
        { w: "forma", s: 360, e: 367 },
        { w: "de", s: 372, e: 376 },
        { w: "luz", s: 381, e: 396, highlight: true },
        { w: "de", s: 400, e: 405 },
        { w: "un", s: 408, e: 410 },
        { w: "color", s: 415, e: 429, highlight: true },
        { w: "exacto.", s: 444, e: 480, highlight: true },
      ],
    },
  ],

  // P4: 1646f -> 2011f (scene from 1638 => local 8f -> 373f)
  scene4RojoDorado: [
    {
      from: 0,
      to: 218,
      words: [
        { w: "Si", s: 8, e: 13 },
        { w: "querés", s: 18, e: 28 },
        { w: "una", s: 32, e: 37 },
        { w: "explosión", s: 42, e: 66 },
        { w: "roja", s: 71, e: 85, highlight: true },
        { w: "brillante,", s: 90, e: 133, highlight: true },
        { w: "le", s: 136, e: 138 },
        { w: "ponés", s: 143, e: 157 },
        { w: "estroncio.", s: 164, e: 210, highlight: true },
      ],
    },
    {
      from: 218,
      to: 388,
      words: [
        { w: "Para", s: 224, e: 229 },
        { w: "el", s: 234, e: 236 },
        { w: "amarillo", s: 239, e: 258, highlight: true },
        { w: "dorado", s: 263, e: 282, highlight: true },
        { w: "clásico,", s: 287, e: 325 },
        { w: "usan", s: 335, e: 344 },
        { w: "sodio.", s: 347, e: 373, highlight: true },
      ],
    },
  ],

  // P5: 2040f -> 2558f (scene from 2026 => local 14f -> 532f)
  scene5VerdeAzul: [
    {
      from: 0,
      to: 207,
      words: [
        { w: "Si", s: 14, e: 19 },
        { w: "el", s: 21, e: 24 },
        { w: "cielo", s: 28, e: 43 },
        { w: "se", s: 48, e: 52 },
        { w: "tiñe", s: 57, e: 72 },
        { w: "de", s: 74, e: 76 },
        { w: "verde", s: 81, e: 96, highlight: true },
        { w: "intenso,", s: 103, e: 144, highlight: true },
        { w: "es", s: 148, e: 153 },
        { w: "bario.", s: 158, e: 206, highlight: true },
      ],
    },
    {
      from: 207,
      to: 374,
      words: [
        { w: "Y", s: 208, e: 209 },
        { w: "el", s: 211, e: 216 },
        { w: "color", s: 223, e: 230 },
        { w: "más", s: 244, e: 254 },
        { w: "difícil", s: 259, e: 288, highlight: true },
        { w: "y", s: 292, e: 297 },
        { w: "caro", s: 307, e: 321, highlight: true },
        { w: "de", s: 324, e: 326 },
        { w: "lograr", s: 331, e: 350 },
        { w: "es", s: 360, e: 369 },
      ],
    },
    {
      from: 374,
      to: 534,
      words: [
        { w: "el", s: 372, e: 374 },
        { w: "azul", s: 379, e: 393, highlight: true },
        { w: "eléctrico,", s: 398, e: 441, highlight: true },
        { w: "que", s: 444, e: 446 },
        { w: "se", s: 451, e: 456 },
        { w: "hace", s: 459, e: 465 },
        { w: "con", s: 470, e: 480 },
        { w: "cobre.", s: 484, e: 532, highlight: true },
      ],
    },
  ],

  // P6: 2563f -> 2952f (scene from 2560 => local 3f -> 392f)
  scene6QuimicaCielo: [
    {
      from: 0,
      to: 218,
      words: [
        { w: "Así", s: 3, e: 10 },
        { w: "que", s: 13, e: 18 },
        { w: "cada", s: 27, e: 42 },
        { w: "vez", s: 46, e: 51 },
        { w: "que", s: 54, e: 56 },
        { w: "escuchás", s: 61, e: 80 },
        { w: "una", s: 85, e: 87 },
        { w: "explosión", s: 90, e: 118, highlight: true },
        { w: "en", s: 121, e: 123 },
        { w: "Navidad", s: 128, e: 157, highlight: true },
        { w: "o", s: 159, e: 162 },
        { w: "Año", s: 166, e: 176, highlight: true },
        { w: "Nuevo,", s: 181, e: 214, highlight: true },
      ],
    },
    {
      from: 218,
      to: 410,
      words: [
        { w: "en", s: 219, e: 224 },
        { w: "realidad", s: 229, e: 258 },
        { w: "estás", s: 262, e: 272 },
        { w: "viendo", s: 277, e: 286 },
        { w: "una", s: 291, e: 296 },
        { w: "clase", s: 301, e: 320, highlight: true },
        { w: "de", s: 325, e: 330 },
        { w: "química", s: 334, e: 354, highlight: true },
        { w: "en", s: 358, e: 361 },
        { w: "el", s: 363, e: 368 },
        { w: "cielo.", s: 373, e: 392, highlight: true },
      ],
    },
  ],
};
