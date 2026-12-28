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

export const MEMORIA_VIEJA_CONFIG = {
  id: "Tech47MemoriaViejaVsReciente",
  coverId: "Tech47MemoriaCover",
  title: "¿Por qué recordás mejor lo viejo que lo reciente?",
  fps: 60,
  totalFrames: 4110, // 68.50s @ 60fps (audio 66.40s + respiro final en BrandOutroCTA)
  defaultCoverFrames: 2,
  cartoonVideoSrc: "cartoon/47-memoria-vieja-vs-reciente/cartoon-base.mp4",
  coverImageSrc: "cartoon/47-memoria-vieja-vs-reciente/cover-3d.png",
  voiceover: {
    enabled: true,
    src: "audio/memoria-vieja-vs-reciente-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const MEMORIA_VIEJA_SCENES = {
  scene1Hook1980: {
    id: "Scene1Hook1980",
    from: 0,
    durationInFrames: 598,
    videoStartSec: 0,
    videoEndSec: 7,
  },
  scene2CurvaReminiscencia: {
    id: "Scene2CurvaReminiscencia",
    from: 598,
    durationInFrames: 527,
    videoStartSec: 7,
    videoEndSec: 14,
  },
  scene3AutopistaNeuronal: {
    id: "Scene3AutopistaNeuronal",
    from: 1125,
    durationInFrames: 519,
    videoStartSec: 14,
    videoEndSec: 21,
  },
  scene4MemoriaReciente: {
    id: "Scene4MemoriaReciente",
    from: 1644,
    durationInFrames: 547,
    videoStartSec: 21,
    videoEndSec: 28,
  },
  scene5ArchivoCerebral: {
    id: "Scene5ArchivoCerebral",
    from: 2191,
    durationInFrames: 474,
    videoStartSec: 28,
    videoEndSec: 35,
  },
  scene6Reconstruccion: {
    id: "Scene6Reconstruccion",
    from: 2665,
    durationInFrames: 541,
    videoStartSec: 35,
    videoEndSec: 42,
  },
  scene7BalanzaAtencion: {
    id: "Scene7BalanzaAtencion",
    from: 3206,
    durationInFrames: 425,
    videoStartSec: 42,
    videoEndSec: 49,
  },
  scene8OutroCTA: {
    id: "Scene8OutroCTA",
    from: 3631,
    durationInFrames: 479,
    videoStartSec: 0,
    videoEndSec: 5,
  },
} as const;

export const MEMORIA_VIEJA_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 209,
    "words": [
      {
        "w": "¿Cuál",
        "s": 17,
        "e": 27
      },
      {
        "w": "es",
        "s": 29,
        "e": 31
      },
      {
        "w": "el",
        "s": 34,
        "e": 36
      },
      {
        "w": "recuerdo",
        "s": 41,
        "e": 65,
        "highlight": true
      },
      {
        "w": "más",
        "s": 75,
        "e": 84
      },
      {
        "w": "viejo",
        "s": 89,
        "e": 108,
        "highlight": true
      },
      {
        "w": "que",
        "s": 111,
        "e": 113
      },
      {
        "w": "tenés",
        "s": 118,
        "e": 132
      },
      {
        "w": "clarísimo?",
        "s": 137,
        "e": 192,
        "highlight": true
      }
    ]
  }
];

export const MEMORIA_VIEJA_SUBTITLES: Record<
  Exclude<keyof typeof MEMORIA_VIEJA_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  "scene1Hook1980": [
    {
      "from": 0,
      "to": 130,
      "words": [
        {
          "w": "¿Es",
          "s": 0,
          "e": 10
        },
        {
          "w": "verdad",
          "s": 14,
          "e": 29
        },
        {
          "w": "que",
          "s": 34,
          "e": 38
        },
        {
          "w": "cuando",
          "s": 41,
          "e": 53
        },
        {
          "w": "sos",
          "s": 58,
          "e": 67
        },
        {
          "w": "grande",
          "s": 72,
          "e": 91
        },
        {
          "w": "recordás",
          "s": 101,
          "e": 125
        }
      ]
    },
    {
      "from": 130,
      "to": 240,
      "words": [
        {
          "w": "mejor",
          "s": 130,
          "e": 144
        },
        {
          "w": "lo",
          "s": 149,
          "e": 154
        },
        {
          "w": "que",
          "s": 156,
          "e": 158
        },
        {
          "w": "pasó",
          "s": 166,
          "e": 174
        },
        {
          "w": "hace",
          "s": 176,
          "e": 192
        },
        {
          "w": "décadas",
          "s": 194,
          "e": 226,
          "highlight": true
        },
        {
          "w": "que",
          "s": 230,
          "e": 235
        }
      ]
    },
    {
      "from": 240,
      "to": 398,
      "words": [
        {
          "w": "lo",
          "s": 240,
          "e": 242
        },
        {
          "w": "que",
          "s": 245,
          "e": 250
        },
        {
          "w": "desayunaste",
          "s": 254,
          "e": 283,
          "highlight": true
        },
        {
          "w": "ayer?",
          "s": 293,
          "e": 322,
          "highlight": true
        },
        {
          "w": "Tiene",
          "s": 341,
          "e": 350
        },
        {
          "w": "bastante",
          "s": 355,
          "e": 384
        },
        {
          "w": "de",
          "s": 389,
          "e": 394
        }
      ]
    },
    {
      "from": 398,
      "to": 533,
      "words": [
        {
          "w": "cierto,",
          "s": 398,
          "e": 437
        },
        {
          "w": "pero",
          "s": 442,
          "e": 456
        },
        {
          "w": "no",
          "s": 461,
          "e": 466
        },
        {
          "w": "es",
          "s": 470,
          "e": 475
        },
        {
          "w": "magia",
          "s": 485,
          "e": 504,
          "highlight": true
        },
        {
          "w": "ni",
          "s": 509,
          "e": 518
        },
        {
          "w": "un",
          "s": 523,
          "e": 528
        }
      ]
    },
    {
      "from": 533,
      "to": 598,
      "words": [
        {
          "w": "borrado",
          "s": 533,
          "e": 547
        },
        {
          "w": "total.",
          "s": 552,
          "e": 590,
          "highlight": true
        }
      ]
    }
  ],
  "scene2CurvaReminiscencia": [
    {
      "from": 0,
      "to": 189,
      "words": [
        {
          "w": "En",
          "s": 7,
          "e": 12
        },
        {
          "w": "psicología",
          "s": 14,
          "e": 50
        },
        {
          "w": "se",
          "s": 55,
          "e": 60
        },
        {
          "w": "llama",
          "s": 62,
          "e": 74
        },
        {
          "w": "curva",
          "s": 84,
          "e": 103,
          "highlight": true
        },
        {
          "w": "de",
          "s": 105,
          "e": 108
        },
        {
          "w": "reminiscencia:",
          "s": 112,
          "e": 184,
          "highlight": true
        }
      ]
    },
    {
      "from": 189,
      "to": 309,
      "words": [
        {
          "w": "entre",
          "s": 189,
          "e": 199
        },
        {
          "w": "los",
          "s": 204,
          "e": 213
        },
        {
          "w": "diez",
          "s": 218,
          "e": 232,
          "highlight": true
        },
        {
          "w": "y",
          "s": 237,
          "e": 242
        },
        {
          "w": "los",
          "s": 249,
          "e": 256
        },
        {
          "w": "treinta",
          "s": 259,
          "e": 276,
          "highlight": true
        },
        {
          "w": "años",
          "s": 280,
          "e": 300
        }
      ]
    },
    {
      "from": 309,
      "to": 474,
      "words": [
        {
          "w": "vivís",
          "s": 309,
          "e": 324
        },
        {
          "w": "un",
          "s": 328,
          "e": 333
        },
        {
          "w": "montón",
          "s": 338,
          "e": 367
        },
        {
          "w": "de",
          "s": 372,
          "e": 376
        },
        {
          "w": "'primeras",
          "s": 379,
          "e": 405,
          "highlight": true
        },
        {
          "w": "veces'",
          "s": 410,
          "e": 434,
          "highlight": true
        },
        {
          "w": "cargadas",
          "s": 439,
          "e": 472
        }
      ]
    },
    {
      "from": 474,
      "to": 527,
      "words": [
        {
          "w": "de",
          "s": 474,
          "e": 476
        },
        {
          "w": "emoción.",
          "s": 477,
          "e": 520,
          "highlight": true
        }
      ]
    }
  ],
  "scene3AutopistaNeuronal": [
    {
      "from": 0,
      "to": 176,
      "words": [
        {
          "w": "Esos",
          "s": 8,
          "e": 17
        },
        {
          "w": "recuerdos",
          "s": 22,
          "e": 51
        },
        {
          "w": "quedan",
          "s": 53,
          "e": 65
        },
        {
          "w": "grabados",
          "s": 70,
          "e": 89
        },
        {
          "w": "con",
          "s": 94,
          "e": 99
        },
        {
          "w": "autopistas",
          "s": 109,
          "e": 133,
          "highlight": true
        },
        {
          "w": "neuronales",
          "s": 135,
          "e": 171,
          "highlight": true
        }
      ]
    },
    {
      "from": 176,
      "to": 373,
      "words": [
        {
          "w": "recontra",
          "s": 176,
          "e": 214
        },
        {
          "w": "reforzadas.",
          "s": 219,
          "e": 274,
          "highlight": true
        },
        {
          "w": "Por",
          "s": 286,
          "e": 291
        },
        {
          "w": "eso",
          "s": 298,
          "e": 305
        },
        {
          "w": "una",
          "s": 315,
          "e": 320
        },
        {
          "w": "canción",
          "s": 325,
          "e": 358,
          "highlight": true
        },
        {
          "w": "o",
          "s": 363,
          "e": 368
        }
      ]
    },
    {
      "from": 373,
      "to": 519,
      "words": [
        {
          "w": "un",
          "s": 373,
          "e": 377
        },
        {
          "w": "primer",
          "s": 387,
          "e": 397
        },
        {
          "w": "auto",
          "s": 406,
          "e": 416,
          "highlight": true
        },
        {
          "w": "se",
          "s": 421,
          "e": 425
        },
        {
          "w": "sienten",
          "s": 430,
          "e": 454
        },
        {
          "w": "nítidos.",
          "s": 459,
          "e": 512,
          "highlight": true
        }
      ]
    }
  ],
  "scene4MemoriaReciente": [
    {
      "from": 0,
      "to": 127,
      "words": [
        {
          "w": "En",
          "s": 7,
          "e": 12
        },
        {
          "w": "cambio,",
          "s": 17,
          "e": 46
        },
        {
          "w": "lo",
          "s": 50,
          "e": 55
        },
        {
          "w": "de",
          "s": 58,
          "e": 60
        },
        {
          "w": "hace",
          "s": 62,
          "e": 74
        },
        {
          "w": "diez",
          "s": 79,
          "e": 89,
          "highlight": true
        },
        {
          "w": "minutos",
          "s": 94,
          "e": 122
        }
      ]
    },
    {
      "from": 127,
      "to": 266,
      "words": [
        {
          "w": "depende",
          "s": 127,
          "e": 149
        },
        {
          "w": "de",
          "s": 151,
          "e": 154
        },
        {
          "w": "la",
          "s": 156,
          "e": 161
        },
        {
          "w": "memoria",
          "s": 166,
          "e": 180,
          "highlight": true
        },
        {
          "w": "reciente:",
          "s": 185,
          "e": 238,
          "highlight": true
        },
        {
          "w": "si",
          "s": 242,
          "e": 247
        },
        {
          "w": "estás",
          "s": 250,
          "e": 262
        }
      ]
    },
    {
      "from": 266,
      "to": 420,
      "words": [
        {
          "w": "cansado,",
          "s": 266,
          "e": 305
        },
        {
          "w": "en",
          "s": 310,
          "e": 314
        },
        {
          "w": "piloto",
          "s": 319,
          "e": 334,
          "highlight": true
        },
        {
          "w": "automático",
          "s": 343,
          "e": 377,
          "highlight": true
        },
        {
          "w": "o",
          "s": 386,
          "e": 391
        },
        {
          "w": "mirando",
          "s": 396,
          "e": 410
        },
        {
          "w": "el",
          "s": 413,
          "e": 415
        }
      ]
    },
    {
      "from": 420,
      "to": 547,
      "words": [
        {
          "w": "celu,",
          "s": 420,
          "e": 449,
          "highlight": true
        },
        {
          "w": "ni",
          "s": 454,
          "e": 458
        },
        {
          "w": "siquiera",
          "s": 463,
          "e": 482
        },
        {
          "w": "se",
          "s": 487,
          "e": 492
        },
        {
          "w": "guarda",
          "s": 497,
          "e": 509
        },
        {
          "w": "bien.",
          "s": 511,
          "e": 540,
          "highlight": true
        }
      ]
    }
  ],
  "scene5ArchivoCerebral": [
    {
      "from": 0,
      "to": 147,
      "words": [
        {
          "w": "Además,",
          "s": 7,
          "e": 41
        },
        {
          "w": "cuando",
          "s": 43,
          "e": 55
        },
        {
          "w": "hay",
          "s": 58,
          "e": 60
        },
        {
          "w": "deterioro",
          "s": 63,
          "e": 89
        },
        {
          "w": "cognitivo",
          "s": 91,
          "e": 123
        },
        {
          "w": "como",
          "s": 127,
          "e": 137
        },
        {
          "w": "el",
          "s": 139,
          "e": 142
        }
      ]
    },
    {
      "from": 147,
      "to": 324,
      "words": [
        {
          "w": "Alzheimer,",
          "s": 147,
          "e": 190,
          "highlight": true
        },
        {
          "w": "la",
          "s": 195,
          "e": 199
        },
        {
          "w": "memoria",
          "s": 204,
          "e": 219,
          "highlight": true
        },
        {
          "w": "nueva",
          "s": 223,
          "e": 238,
          "highlight": true
        },
        {
          "w": "falla",
          "s": 247,
          "e": 262
        },
        {
          "w": "primero",
          "s": 267,
          "e": 295,
          "highlight": true
        },
        {
          "w": "mientras",
          "s": 305,
          "e": 319
        }
      ]
    },
    {
      "from": 324,
      "to": 474,
      "words": [
        {
          "w": "las",
          "s": 324,
          "e": 329
        },
        {
          "w": "historias",
          "s": 336,
          "e": 353
        },
        {
          "w": "viejas",
          "s": 358,
          "e": 382,
          "highlight": true
        },
        {
          "w": "resisten",
          "s": 389,
          "e": 411,
          "highlight": true
        },
        {
          "w": "más",
          "s": 415,
          "e": 425
        },
        {
          "w": "tiempo.",
          "s": 427,
          "e": 466
        }
      ]
    }
  ],
  "scene6Reconstruccion": [
    {
      "from": 0,
      "to": 181,
      "words": [
        {
          "w": "Ojo",
          "s": 9,
          "e": 23
        },
        {
          "w": "con",
          "s": 28,
          "e": 33
        },
        {
          "w": "un",
          "s": 35,
          "e": 37
        },
        {
          "w": "detalle:",
          "s": 52,
          "e": 90
        },
        {
          "w": "recordar",
          "s": 95,
          "e": 119
        },
        {
          "w": "vívido",
          "s": 129,
          "e": 157,
          "highlight": true
        },
        {
          "w": "no",
          "s": 172,
          "e": 177
        }
      ]
    },
    {
      "from": 181,
      "to": 345,
      "words": [
        {
          "w": "significa",
          "s": 181,
          "e": 210
        },
        {
          "w": "exacto.",
          "s": 220,
          "e": 263,
          "highlight": true
        },
        {
          "w": "Cada",
          "s": 287,
          "e": 297
        },
        {
          "w": "vez",
          "s": 301,
          "e": 306
        },
        {
          "w": "que",
          "s": 311,
          "e": 316
        },
        {
          "w": "contás",
          "s": 321,
          "e": 335
        },
        {
          "w": "una",
          "s": 337,
          "e": 340
        }
      ]
    },
    {
      "from": 345,
      "to": 503,
      "words": [
        {
          "w": "anécdota",
          "s": 345,
          "e": 369
        },
        {
          "w": "vieja,",
          "s": 376,
          "e": 402
        },
        {
          "w": "tu",
          "s": 405,
          "e": 407
        },
        {
          "w": "cerebro",
          "s": 412,
          "e": 431
        },
        {
          "w": "la",
          "s": 436,
          "e": 441
        },
        {
          "w": "reescribe",
          "s": 445,
          "e": 474,
          "highlight": true
        },
        {
          "w": "un",
          "s": 489,
          "e": 498
        }
      ]
    },
    {
      "from": 503,
      "to": 541,
      "words": [
        {
          "w": "poquito.",
          "s": 503,
          "e": 532,
          "highlight": true
        }
      ]
    }
  ],
  "scene7BalanzaAtencion": [
    {
      "from": 0,
      "to": 101,
      "words": [
        {
          "w": "Así",
          "s": 10,
          "e": 22
        },
        {
          "w": "que",
          "s": 24,
          "e": 34
        },
        {
          "w": "no",
          "s": 44,
          "e": 48
        },
        {
          "w": "es",
          "s": 51,
          "e": 53
        },
        {
          "w": "que",
          "s": 58,
          "e": 63
        },
        {
          "w": "lo",
          "s": 65,
          "e": 68
        },
        {
          "w": "viejo",
          "s": 72,
          "e": 92,
          "highlight": true
        }
      ]
    },
    {
      "from": 101,
      "to": 250,
      "words": [
        {
          "w": "'gane'",
          "s": 101,
          "e": 125
        },
        {
          "w": "siempre:",
          "s": 130,
          "e": 173
        },
        {
          "w": "es",
          "s": 176,
          "e": 178
        },
        {
          "w": "que",
          "s": 183,
          "e": 185
        },
        {
          "w": "lo",
          "s": 188,
          "e": 192
        },
        {
          "w": "repetiste",
          "s": 197,
          "e": 226,
          "highlight": true
        },
        {
          "w": "mil",
          "s": 231,
          "e": 245,
          "highlight": true
        }
      ]
    },
    {
      "from": 250,
      "to": 365,
      "words": [
        {
          "w": "veces",
          "s": 250,
          "e": 274,
          "highlight": true
        },
        {
          "w": "y",
          "s": 279,
          "e": 284
        },
        {
          "w": "lo",
          "s": 288,
          "e": 293
        },
        {
          "w": "de",
          "s": 296,
          "e": 298
        },
        {
          "w": "hoy",
          "s": 303,
          "e": 312
        },
        {
          "w": "compite",
          "s": 317,
          "e": 346
        },
        {
          "w": "contra",
          "s": 351,
          "e": 360
        }
      ]
    },
    {
      "from": 365,
      "to": 425,
      "words": [
        {
          "w": "la",
          "s": 365,
          "e": 370
        },
        {
          "w": "distracción.",
          "s": 375,
          "e": 408,
          "highlight": true
        }
      ]
    }
  ]
};
