export interface TimedWord {
  w: string;
  s: number; // start frame relative to scene start (60fps)
  e: number; // end frame relative to scene start (60fps)
  highlight?: boolean;
}

export interface SubtitleChunk {
  from: number; // relative to scene start
  to: number; // relative to scene start
  words: TimedWord[];
}

export const SONAS_CAES_CONFIG = {
  id: "Tech41SonasQueTeCaesSalto",
  title: "¿Por qué soñás que te caés y pegás un salto?",
  fps: 60,
  totalFrames: 3620, // 60.33s @ 60fps (audio 58.32s = 3499f + respiro final en BrandOutroCTA)
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/41-sonas-que-te-caes-salto/cartoon-base.mp4",
  voiceover: {
    enabled: true,
    src: "audio/sonas-que-te-caes-salto-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const SONAS_CAES_SCENES = {
  scene1SaltoCama: {
    id: "Scene1SaltoCama",
    from: 0,
    durationInFrames: 560,
    videoStartSec: 0,
    videoEndSec: 7,
  },
  scene2SacudidaHipnica: {
    id: "Scene2SacudidaHipnica",
    from: 560,
    durationInFrames: 500,
    videoStartSec: 7,
    videoEndSec: 14,
  },
  scene3CuerpoRelajado: {
    id: "Scene3CuerpoRelajado",
    from: 1060,
    durationInFrames: 437,
    videoStartSec: 14,
    videoEndSec: 21,
  },
  scene4PanicoArbol: {
    id: "Scene4PanicoArbol",
    from: 1497,
    durationInFrames: 449,
    videoStartSec: 21,
    videoEndSec: 28,
  },
  scene5BotonEmergencia: {
    id: "Scene5BotonEmergencia",
    from: 1946,
    durationInFrames: 415,
    videoStartSec: 28,
    videoEndSec: 35,
  },
  scene6DespertarColchon: {
    id: "Scene6DespertarColchon",
    from: 2361,
    durationInFrames: 479,
    videoStartSec: 35,
    videoEndSec: 42,
  },
  scene7TresDisparadores: {
    id: "Scene7TresDisparadores",
    from: 2840,
    durationInFrames: 420,
    videoStartSec: 42,
    videoEndSec: 49,
  },
  scene8OutroCTA: {
    id: "Scene8OutroCTA",
    from: 3260,
    durationInFrames: 360,
    videoStartSec: 49,
    videoEndSec: 56,
  },
} as const;

export const SONAS_CAES_CTA_START_LOCAL = 94;

export const SONAS_CAES_SUBTITLES: Record<
  Exclude<keyof typeof SONAS_CAES_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  scene1SaltoCama: [
  {
    "from": 0,
    "to": 115,
    "words": [
      {
        "w": "Te",
        "s": 0,
        "e": 4
      },
      {
        "w": "estás",
        "s": 5,
        "e": 17
      },
      {
        "w": "quedando",
        "s": 19,
        "e": 43
      },
      {
        "w": "dormido,",
        "s": 46,
        "e": 106,
        "highlight": true
      }
    ]
  },
  {
    "from": 115,
    "to": 210,
    "words": [
      {
        "w": "todo",
        "s": 115,
        "e": 125
      },
      {
        "w": "está",
        "s": 130,
        "e": 139
      },
      {
        "w": "en",
        "s": 144,
        "e": 149
      },
      {
        "w": "paz...",
        "s": 151,
        "e": 206,
        "highlight": true
      }
    ]
  },
  {
    "from": 209,
    "to": 273,
    "words": [
      {
        "w": "y",
        "s": 209,
        "e": 211
      },
      {
        "w": "de",
        "s": 214,
        "e": 216
      },
      {
        "w": "golpe",
        "s": 221,
        "e": 240
      },
      {
        "w": "sentís",
        "s": 250,
        "e": 269
      }
    ]
  },
  {
    "from": 271,
    "to": 319,
    "words": [
      {
        "w": "que",
        "s": 271,
        "e": 274
      },
      {
        "w": "te",
        "s": 278,
        "e": 283
      },
      {
        "w": "caés",
        "s": 288,
        "e": 302,
        "highlight": true
      },
      {
        "w": "al",
        "s": 307,
        "e": 312
      }
    ]
  },
  {
    "from": 319,
    "to": 389,
    "words": [
      {
        "w": "vacío",
        "s": 319,
        "e": 336,
        "highlight": true
      },
      {
        "w": "y",
        "s": 346,
        "e": 355
      },
      {
        "w": "pegás",
        "s": 360,
        "e": 374
      },
      {
        "w": "un",
        "s": 379,
        "e": 384
      }
    ]
  },
  {
    "from": 389,
    "to": 464,
    "words": [
      {
        "w": "salto",
        "s": 389,
        "e": 398,
        "highlight": true
      },
      {
        "w": "en",
        "s": 401,
        "e": 403
      },
      {
        "w": "la",
        "s": 406,
        "e": 408
      },
      {
        "w": "cama.",
        "s": 413,
        "e": 446,
        "highlight": true
      }
    ]
  },
  {
    "from": 466,
    "to": 560,
    "words": [
      {
        "w": "¿Por",
        "s": 466,
        "e": 475
      },
      {
        "w": "qué",
        "s": 478,
        "e": 480
      },
      {
        "w": "nos",
        "s": 485,
        "e": 490
      },
      {
        "w": "pasa",
        "s": 494,
        "e": 509,
        "highlight": true
      },
      {
        "w": "eso?",
        "s": 518,
        "e": 550
      }
    ]
  }
],
  scene2SacudidaHipnica: [
  {
    "from": 7,
    "to": 107,
    "words": [
      {
        "w": "Eso",
        "s": 11,
        "e": 26
      },
      {
        "w": "se",
        "s": 30,
        "e": 35
      },
      {
        "w": "llama",
        "s": 40,
        "e": 54
      },
      {
        "w": "\"sacudida",
        "s": 64,
        "e": 98,
        "highlight": true
      }
    ]
  },
  {
    "from": 107,
    "to": 246,
    "words": [
      {
        "w": "hípnica\"",
        "s": 107,
        "e": 143,
        "highlight": true
      },
      {
        "w": "o",
        "s": 150,
        "e": 155
      },
      {
        "w": "\"tirón",
        "s": 165,
        "e": 184,
        "highlight": true
      },
      {
        "w": "hípnico\",",
        "s": 189,
        "e": 242,
        "highlight": true
      }
    ]
  },
  {
    "from": 246,
    "to": 290,
    "words": [
      {
        "w": "y",
        "s": 246,
        "e": 250
      },
      {
        "w": "es",
        "s": 253,
        "e": 256
      },
      {
        "w": "un",
        "s": 258,
        "e": 261
      },
      {
        "w": "pequeño",
        "s": 266,
        "e": 285
      }
    ]
  },
  {
    "from": 290,
    "to": 376,
    "words": [
      {
        "w": "error",
        "s": 290,
        "e": 304,
        "highlight": true
      },
      {
        "w": "de",
        "s": 306,
        "e": 309
      },
      {
        "w": "comunicación",
        "s": 314,
        "e": 352
      },
      {
        "w": "entre",
        "s": 357,
        "e": 371
      }
    ]
  },
  {
    "from": 376,
    "to": 500,
    "words": [
      {
        "w": "tu",
        "s": 376,
        "e": 381
      },
      {
        "w": "cerebro",
        "s": 386,
        "e": 414,
        "highlight": true
      },
      {
        "w": "y",
        "s": 419,
        "e": 422
      },
      {
        "w": "tus",
        "s": 424,
        "e": 434
      },
      {
        "w": "músculos.",
        "s": 438,
        "e": 491,
        "highlight": true
      }
    ]
  }
],
  scene3CuerpoRelajado: [
  {
    "from": 6,
    "to": 96,
    "words": [
      {
        "w": "Cuando",
        "s": 10,
        "e": 20
      },
      {
        "w": "empezás",
        "s": 22,
        "e": 39
      },
      {
        "w": "a",
        "s": 44,
        "e": 46
      },
      {
        "w": "dormirte,",
        "s": 49,
        "e": 92
      }
    ]
  },
  {
    "from": 94,
    "to": 145,
    "words": [
      {
        "w": "tu",
        "s": 94,
        "e": 97
      },
      {
        "w": "cuerpo",
        "s": 102,
        "e": 116
      },
      {
        "w": "se",
        "s": 118,
        "e": 121
      },
      {
        "w": "apaga",
        "s": 126,
        "e": 140,
        "highlight": true
      }
    ]
  },
  {
    "from": 145,
    "to": 202,
    "words": [
      {
        "w": "de",
        "s": 145,
        "e": 150
      },
      {
        "w": "golpe:",
        "s": 152,
        "e": 198
      }
    ]
  },
  {
    "from": 200,
    "to": 279,
    "words": [
      {
        "w": "baja",
        "s": 200,
        "e": 212
      },
      {
        "w": "tu",
        "s": 217,
        "e": 222
      },
      {
        "w": "ritmo",
        "s": 226,
        "e": 236,
        "highlight": true
      },
      {
        "w": "cardíaco",
        "s": 241,
        "e": 274,
        "highlight": true
      }
    ]
  },
  {
    "from": 279,
    "to": 337,
    "words": [
      {
        "w": "y",
        "s": 279,
        "e": 284
      },
      {
        "w": "tus",
        "s": 289,
        "e": 294
      },
      {
        "w": "músculos",
        "s": 298,
        "e": 322,
        "highlight": true
      },
      {
        "w": "se",
        "s": 327,
        "e": 332
      }
    ]
  },
  {
    "from": 337,
    "to": 437,
    "words": [
      {
        "w": "relajan",
        "s": 337,
        "e": 361,
        "highlight": true
      },
      {
        "w": "por",
        "s": 370,
        "e": 375
      },
      {
        "w": "completo.",
        "s": 385,
        "e": 423,
        "highlight": true
      }
    ]
  }
],
  scene4PanicoArbol: [
  {
    "from": 11,
    "to": 97,
    "words": [
      {
        "w": "A",
        "s": 15,
        "e": 20
      },
      {
        "w": "veces",
        "s": 25,
        "e": 44
      },
      {
        "w": "esa",
        "s": 49,
        "e": 58
      },
      {
        "w": "relajación",
        "s": 63,
        "e": 92,
        "highlight": true
      }
    ]
  },
  {
    "from": 97,
    "to": 163,
    "words": [
      {
        "w": "es",
        "s": 97,
        "e": 101
      },
      {
        "w": "tan",
        "s": 106,
        "e": 116
      },
      {
        "w": "rápida",
        "s": 121,
        "e": 145,
        "highlight": true
      },
      {
        "w": "que",
        "s": 154,
        "e": 159
      }
    ]
  },
  {
    "from": 161,
    "to": 225,
    "words": [
      {
        "w": "la",
        "s": 161,
        "e": 164
      },
      {
        "w": "parte",
        "s": 169,
        "e": 183
      },
      {
        "w": "más",
        "s": 188,
        "e": 197
      },
      {
        "w": "antigua",
        "s": 205,
        "e": 221,
        "highlight": true
      }
    ]
  },
  {
    "from": 224,
    "to": 269,
    "words": [
      {
        "w": "de",
        "s": 224,
        "e": 226
      },
      {
        "w": "tu",
        "s": 231,
        "e": 236
      },
      {
        "w": "cerebro",
        "s": 238,
        "e": 255,
        "highlight": true
      },
      {
        "w": "se",
        "s": 260,
        "e": 265
      }
    ]
  },
  {
    "from": 269,
    "to": 362,
    "words": [
      {
        "w": "confunde...",
        "s": 269,
        "e": 327,
        "highlight": true
      },
      {
        "w": "y",
        "s": 330,
        "e": 333
      },
      {
        "w": "piensa",
        "s": 337,
        "e": 351
      },
      {
        "w": "que",
        "s": 356,
        "e": 358
      }
    ]
  },
  {
    "from": 361,
    "to": 410,
    "words": [
      {
        "w": "te",
        "s": 361,
        "e": 365
      },
      {
        "w": "estás",
        "s": 368,
        "e": 380
      },
      {
        "w": "cayendo",
        "s": 383,
        "e": 399,
        "highlight": true
      },
      {
        "w": "de",
        "s": 404,
        "e": 406
      }
    ]
  },
  {
    "from": 409,
    "to": 449,
    "words": [
      {
        "w": "un",
        "s": 409,
        "e": 413
      },
      {
        "w": "árbol.",
        "s": 416,
        "e": 437,
        "highlight": true
      }
    ]
  }
],
  scene5BotonEmergencia: [
  {
    "from": 8,
    "to": 75,
    "words": [
      {
        "w": "Así",
        "s": 12,
        "e": 24
      },
      {
        "w": "que",
        "s": 27,
        "e": 36
      },
      {
        "w": "aprieta",
        "s": 41,
        "e": 65
      },
      {
        "w": "el",
        "s": 68,
        "e": 70
      }
    ]
  },
  {
    "from": 75,
    "to": 137,
    "words": [
      {
        "w": "botón",
        "s": 75,
        "e": 84,
        "highlight": true
      },
      {
        "w": "de",
        "s": 87,
        "e": 89
      },
      {
        "w": "emergencia",
        "s": 92,
        "e": 123,
        "highlight": true
      },
      {
        "w": "y",
        "s": 128,
        "e": 132
      }
    ]
  },
  {
    "from": 137,
    "to": 224,
    "words": [
      {
        "w": "manda",
        "s": 137,
        "e": 147
      },
      {
        "w": "una",
        "s": 152,
        "e": 156
      },
      {
        "w": "descarga",
        "s": 161,
        "e": 185,
        "highlight": true
      },
      {
        "w": "eléctrica",
        "s": 190,
        "e": 214,
        "highlight": true
      }
    ]
  },
  {
    "from": 224,
    "to": 291,
    "words": [
      {
        "w": "a",
        "s": 224,
        "e": 228
      },
      {
        "w": "todos",
        "s": 238,
        "e": 252
      },
      {
        "w": "tus",
        "s": 255,
        "e": 262
      },
      {
        "w": "músculos",
        "s": 267,
        "e": 286,
        "highlight": true
      }
    ]
  },
  {
    "from": 291,
    "to": 344,
    "words": [
      {
        "w": "para",
        "s": 291,
        "e": 296
      },
      {
        "w": "que",
        "s": 300,
        "e": 305
      },
      {
        "w": "te",
        "s": 308,
        "e": 310
      },
      {
        "w": "agarres",
        "s": 315,
        "e": 339,
        "highlight": true
      }
    ]
  },
  {
    "from": 344,
    "to": 415,
    "words": [
      {
        "w": "y",
        "s": 344,
        "e": 348
      },
      {
        "w": "no",
        "s": 353,
        "e": 358
      },
      {
        "w": "te",
        "s": 360,
        "e": 363
      },
      {
        "w": "golpees.",
        "s": 368,
        "e": 401,
        "highlight": true
      }
    ]
  }
],
  scene6DespertarColchon: [
  {
    "from": 11,
    "to": 125,
    "words": [
      {
        "w": "Resultado:",
        "s": 15,
        "e": 68
      },
      {
        "w": "pegás",
        "s": 73,
        "e": 87
      },
      {
        "w": "un",
        "s": 89,
        "e": 92
      },
      {
        "w": "sacudón",
        "s": 97,
        "e": 121,
        "highlight": true
      }
    ]
  },
  {
    "from": 125,
    "to": 221,
    "words": [
      {
        "w": "gigante,",
        "s": 125,
        "e": 178,
        "highlight": true
      },
      {
        "w": "abrís",
        "s": 183,
        "e": 193
      },
      {
        "w": "los",
        "s": 197,
        "e": 202
      },
      {
        "w": "ojos",
        "s": 207,
        "e": 217
      }
    ]
  },
  {
    "from": 221,
    "to": 289,
    "words": [
      {
        "w": "asustado",
        "s": 221,
        "e": 255,
        "highlight": true
      },
      {
        "w": "y",
        "s": 265,
        "e": 267
      },
      {
        "w": "te",
        "s": 269,
        "e": 274
      },
      {
        "w": "das",
        "s": 279,
        "e": 284
      }
    ]
  },
  {
    "from": 289,
    "to": 322,
    "words": [
      {
        "w": "cuenta",
        "s": 289,
        "e": 298
      },
      {
        "w": "de",
        "s": 303,
        "e": 308
      },
      {
        "w": "que",
        "s": 310,
        "e": 313
      },
      {
        "w": "en",
        "s": 315,
        "e": 317
      }
    ]
  },
  {
    "from": 322,
    "to": 417,
    "words": [
      {
        "w": "realidad",
        "s": 322,
        "e": 346
      },
      {
        "w": "nunca",
        "s": 365,
        "e": 380
      },
      {
        "w": "te",
        "s": 385,
        "e": 389
      },
      {
        "w": "moviste",
        "s": 394,
        "e": 413,
        "highlight": true
      }
    ]
  },
  {
    "from": 416,
    "to": 479,
    "words": [
      {
        "w": "del",
        "s": 416,
        "e": 418
      },
      {
        "w": "colchón.",
        "s": 423,
        "e": 469,
        "highlight": true
      }
    ]
  }
],
  scene7TresDisparadores: [
  {
    "from": 7,
    "to": 114,
    "words": [
      {
        "w": "Es",
        "s": 11,
        "e": 21
      },
      {
        "w": "completamente",
        "s": 28,
        "e": 64
      },
      {
        "w": "normal",
        "s": 76,
        "e": 88,
        "highlight": true
      },
      {
        "w": "y",
        "s": 102,
        "e": 107
      }
    ]
  },
  {
    "from": 114,
    "to": 174,
    "words": [
      {
        "w": "pasa",
        "s": 114,
        "e": 126,
        "highlight": true
      },
      {
        "w": "mucho",
        "s": 129,
        "e": 141
      },
      {
        "w": "más",
        "s": 146,
        "e": 155
      },
      {
        "w": "cuando",
        "s": 158,
        "e": 170
      }
    ]
  },
  {
    "from": 172,
    "to": 237,
    "words": [
      {
        "w": "estás",
        "s": 172,
        "e": 184
      },
      {
        "w": "estresado,",
        "s": 189,
        "e": 232,
        "highlight": true
      }
    ]
  },
  {
    "from": 237,
    "to": 323,
    "words": [
      {
        "w": "muy",
        "s": 237,
        "e": 246
      },
      {
        "w": "cansado",
        "s": 251,
        "e": 280,
        "highlight": true
      },
      {
        "w": "o",
        "s": 290,
        "e": 294
      },
      {
        "w": "tomaste",
        "s": 299,
        "e": 318
      }
    ]
  },
  {
    "from": 323,
    "to": 420,
    "words": [
      {
        "w": "cafeína",
        "s": 323,
        "e": 347,
        "highlight": true
      },
      {
        "w": "antes",
        "s": 354,
        "e": 362
      },
      {
        "w": "de",
        "s": 366,
        "e": 371
      },
      {
        "w": "dormir.",
        "s": 374,
        "e": 412,
        "highlight": true
      }
    ]
  }
],
};

export const SONAS_CAES_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 5,
    "to": 98,
    "words": [
      {
        "w": "¿A",
        "s": 9,
        "e": 14
      },
      {
        "w": "vos",
        "s": 16,
        "e": 18
      },
      {
        "w": "te",
        "s": 23,
        "e": 26
      },
      {
        "w": "pasa",
        "s": 28,
        "e": 38,
        "highlight": true
      },
      {
        "w": "seguido?",
        "s": 42,
        "e": 95,
        "highlight": true
      }
    ]
  }
];
