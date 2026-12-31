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

export const COLECTIVO_CONFIG = {
  id: "Tech51CerebroParadaColectivo",
  coverId: "Tech51CerebroCover",
  title: "¿Cómo sabe tu cerebro que es tu parada?",
  fps: 60,
  totalFrames: 4260, // 71.00s @ 60fps (audio 69.36s + respiro final en BrandOutroCTA)
  defaultCoverFrames: 2,
  voiceover: {
    enabled: true,
    src: "audio/cerebro-parada-colectivo-voice.mp3",
    volume: 1,
  },
} as const;

export const COLECTIVO_CTA_START_LOCAL = 236; // "Seguime" inicia en 4018f global

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const COLECTIVO_SCENES = {
  "scene1HookColectivo": {
    "id": "Scene1HookColectivo",
    "from": 0,
    "durationInFrames": 768
  },
  "scene2CerebroGuardia": {
    "id": "Scene2CerebroGuardia",
    "from": 768,
    "durationInFrames": 472
  },
  "scene3PilotoAutomatico": {
    "id": "Scene3PilotoAutomatico",
    "from": 1240,
    "durationInFrames": 604
  },
  "scene4PistasSilenciosas": {
    "id": "Scene4PistasSilenciosas",
    "from": 1844,
    "durationInFrames": 522
  },
  "scene5Calculadora99": {
    "id": "Scene5Calculadora99",
    "from": 2366,
    "durationInFrames": 464
  },
  "scene6AlertaEsAca": {
    "id": "Scene6AlertaEsAca",
    "from": 2830,
    "durationInFrames": 456
  },
  "scene7DesvioPanico": {
    "id": "Scene7DesvioPanico",
    "from": 3286,
    "durationInFrames": 496
  },
  "scene8OutroCTA": {
    "id": "Scene8OutroCTA",
    "from": 3782,
    "durationInFrames": 478
  }
} as const;

export const COLECTIVO_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 68,
    "words": [
      {
        "w": "¿A",
        "s": 20,
        "e": 24
      },
      {
        "w": "vos",
        "s": 29,
        "e": 34
      },
      {
        "w": "también",
        "s": 39,
        "e": 53
      },
      {
        "w": "te",
        "s": 58,
        "e": 63
      }
    ]
  },
  {
    "from": 68,
    "to": 151,
    "words": [
      {
        "w": "despierta",
        "s": 68,
        "e": 87,
        "highlight": true
      },
      {
        "w": "el",
        "s": 89,
        "e": 92
      },
      {
        "w": "instinto",
        "s": 99,
        "e": 125,
        "highlight": true
      },
      {
        "w": "justo",
        "s": 130,
        "e": 147
      }
    ]
  },
  {
    "from": 149,
    "to": 236,
    "words": [
      {
        "w": "antes",
        "s": 149,
        "e": 164
      },
      {
        "w": "de",
        "s": 166,
        "e": 168
      },
      {
        "w": "bajar?",
        "s": 175,
        "e": 231,
        "highlight": true
      }
    ]
  }
];

export const COLECTIVO_SUBTITLES: Record<
  Exclude<keyof typeof COLECTIVO_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  "scene1HookColectivo": [
    {
      "from": 0,
      "to": 125,
      "words": [
        {
          "w": "Te",
          "s": 0,
          "e": 4
        },
        {
          "w": "subís",
          "s": 5,
          "e": 19
        },
        {
          "w": "al",
          "s": 24,
          "e": 28
        },
        {
          "w": "colectivo",
          "s": 29,
          "e": 54,
          "highlight": true
        },
        {
          "w": "cansado,",
          "s": 58,
          "e": 120
        }
      ]
    },
    {
      "from": 125,
      "to": 221,
      "words": [
        {
          "w": "te",
          "s": 125,
          "e": 130
        },
        {
          "w": "quedás",
          "s": 133,
          "e": 144
        },
        {
          "w": "medio",
          "s": 149,
          "e": 158
        },
        {
          "w": "dormido",
          "s": 163,
          "e": 202,
          "highlight": true
        },
        {
          "w": "o",
          "s": 211,
          "e": 216
        }
      ]
    },
    {
      "from": 221,
      "to": 302,
      "words": [
        {
          "w": "mirando",
          "s": 221,
          "e": 240
        },
        {
          "w": "el",
          "s": 242,
          "e": 245
        },
        {
          "w": "celu…",
          "s": 250,
          "e": 274
        }
      ]
    },
    {
      "from": 302,
      "to": 417,
      "words": [
        {
          "w": "y",
          "s": 302,
          "e": 307
        },
        {
          "w": "justo",
          "s": 317,
          "e": 341
        },
        {
          "w": "diez",
          "s": 355,
          "e": 367
        },
        {
          "w": "segundos",
          "s": 370,
          "e": 398
        },
        {
          "w": "antes",
          "s": 406,
          "e": 413
        }
      ]
    },
    {
      "from": 415,
      "to": 499,
      "words": [
        {
          "w": "de",
          "s": 415,
          "e": 418
        },
        {
          "w": "tu",
          "s": 422,
          "e": 427
        },
        {
          "w": "parada,",
          "s": 432,
          "e": 466,
          "highlight": true
        },
        {
          "w": "abrís",
          "s": 473,
          "e": 485
        },
        {
          "w": "los",
          "s": 490,
          "e": 494
        }
      ]
    },
    {
      "from": 499,
      "to": 566,
      "words": [
        {
          "w": "ojos",
          "s": 499,
          "e": 509
        },
        {
          "w": "de",
          "s": 511,
          "e": 514
        },
        {
          "w": "golpe",
          "s": 518,
          "e": 533,
          "highlight": true
        },
        {
          "w": "y",
          "s": 542,
          "e": 545
        },
        {
          "w": "tocás",
          "s": 547,
          "e": 562
        }
      ]
    },
    {
      "from": 566,
      "to": 629,
      "words": [
        {
          "w": "el",
          "s": 566,
          "e": 569
        },
        {
          "w": "timbre.",
          "s": 571,
          "e": 595,
          "highlight": true
        }
      ]
    },
    {
      "from": 629,
      "to": 706,
      "words": [
        {
          "w": "¿Cómo",
          "s": 629,
          "e": 643
        },
        {
          "w": "hace",
          "s": 646,
          "e": 658
        },
        {
          "w": "tu",
          "s": 662,
          "e": 667
        },
        {
          "w": "cerebro",
          "s": 670,
          "e": 691,
          "highlight": true
        },
        {
          "w": "para",
          "s": 696,
          "e": 701
        }
      ]
    },
    {
      "from": 706,
      "to": 768,
      "words": [
        {
          "w": "saberlo?",
          "s": 706,
          "e": 756
        }
      ]
    }
  ],
  "scene2CerebroGuardia": [
    {
      "from": 0,
      "to": 132,
      "words": [
        {
          "w": "No",
          "s": 10,
          "e": 14
        },
        {
          "w": "es",
          "s": 17,
          "e": 19
        },
        {
          "w": "magia",
          "s": 24,
          "e": 48,
          "highlight": true
        },
        {
          "w": "ni",
          "s": 53,
          "e": 58
        },
        {
          "w": "telepatía:",
          "s": 65,
          "e": 125,
          "highlight": true
        }
      ]
    },
    {
      "from": 132,
      "to": 259,
      "words": [
        {
          "w": "incluso",
          "s": 132,
          "e": 154
        },
        {
          "w": "cuando",
          "s": 156,
          "e": 168
        },
        {
          "w": "te",
          "s": 170,
          "e": 173
        },
        {
          "w": "sentís",
          "s": 178,
          "e": 192
        },
        {
          "w": "desconectado,",
          "s": 197,
          "e": 254
        }
      ]
    },
    {
      "from": 259,
      "to": 336,
      "words": [
        {
          "w": "una",
          "s": 259,
          "e": 269
        },
        {
          "w": "parte",
          "s": 274,
          "e": 288
        },
        {
          "w": "de",
          "s": 290,
          "e": 293
        },
        {
          "w": "tu",
          "s": 298,
          "e": 302
        },
        {
          "w": "cerebro",
          "s": 305,
          "e": 326,
          "highlight": true
        }
      ]
    },
    {
      "from": 336,
      "to": 427,
      "words": [
        {
          "w": "sigue",
          "s": 336,
          "e": 350
        },
        {
          "w": "haciendo",
          "s": 354,
          "e": 370
        },
        {
          "w": "guardia",
          "s": 374,
          "e": 394,
          "highlight": true
        },
        {
          "w": "en",
          "s": 396,
          "e": 398
        },
        {
          "w": "segundo",
          "s": 403,
          "e": 422,
          "highlight": true
        }
      ]
    },
    {
      "from": 427,
      "to": 475,
      "words": [
        {
          "w": "plano.",
          "s": 427,
          "e": 463,
          "highlight": true
        }
      ]
    }
  ],
  "scene3PilotoAutomatico": [
    {
      "from": 0,
      "to": 114,
      "words": [
        {
          "w": "Funciona",
          "s": 8,
          "e": 27
        },
        {
          "w": "como",
          "s": 32,
          "e": 42
        },
        {
          "w": "un",
          "s": 44,
          "e": 46
        },
        {
          "w": "piloto",
          "s": 51,
          "e": 70,
          "highlight": true
        },
        {
          "w": "automático",
          "s": 80,
          "e": 109,
          "highlight": true
        }
      ]
    },
    {
      "from": 114,
      "to": 210,
      "words": [
        {
          "w": "armado",
          "s": 114,
          "e": 128
        },
        {
          "w": "por",
          "s": 133,
          "e": 138
        },
        {
          "w": "repetición:",
          "s": 142,
          "e": 205,
          "highlight": true
        }
      ]
    },
    {
      "from": 210,
      "to": 324,
      "words": [
        {
          "w": "ya",
          "s": 210,
          "e": 214
        },
        {
          "w": "tiene",
          "s": 219,
          "e": 229
        },
        {
          "w": "memorizado",
          "s": 234,
          "e": 262
        },
        {
          "w": "tu",
          "s": 267,
          "e": 272
        },
        {
          "w": "recorrido,",
          "s": 277,
          "e": 320,
          "highlight": true
        }
      ]
    },
    {
      "from": 322,
      "to": 421,
      "words": [
        {
          "w": "la",
          "s": 322,
          "e": 325
        },
        {
          "w": "cantidad",
          "s": 330,
          "e": 349
        },
        {
          "w": "de",
          "s": 354,
          "e": 356
        },
        {
          "w": "frenadas,",
          "s": 358,
          "e": 402,
          "highlight": true
        },
        {
          "w": "las",
          "s": 406,
          "e": 411
        }
      ]
    },
    {
      "from": 421,
      "to": 517,
      "words": [
        {
          "w": "curvas",
          "s": 421,
          "e": 445,
          "highlight": true
        },
        {
          "w": "y",
          "s": 464,
          "e": 466
        },
        {
          "w": "hasta",
          "s": 467,
          "e": 478
        },
        {
          "w": "los",
          "s": 483,
          "e": 488
        },
        {
          "w": "ruidos",
          "s": 490,
          "e": 507
        }
      ]
    },
    {
      "from": 517,
      "to": 606,
      "words": [
        {
          "w": "clásicos",
          "s": 517,
          "e": 541
        },
        {
          "w": "del",
          "s": 546,
          "e": 550
        },
        {
          "w": "barrio.",
          "s": 555,
          "e": 594,
          "highlight": true
        }
      ]
    }
  ],
  "scene4PistasSilenciosas": [
    {
      "from": 0,
      "to": 109,
      "words": [
        {
          "w": "Unas",
          "s": 9,
          "e": 18
        },
        {
          "w": "cuadras",
          "s": 23,
          "e": 42
        },
        {
          "w": "antes,",
          "s": 54,
          "e": 76
        },
        {
          "w": "el",
          "s": 78,
          "e": 81
        },
        {
          "w": "sonido",
          "s": 86,
          "e": 105
        }
      ]
    },
    {
      "from": 107,
      "to": 196,
      "words": [
        {
          "w": "del",
          "s": 107,
          "e": 110
        },
        {
          "w": "motor,",
          "s": 114,
          "e": 158,
          "highlight": true
        },
        {
          "w": "un",
          "s": 160,
          "e": 162
        },
        {
          "w": "lomo",
          "s": 167,
          "e": 177
        },
        {
          "w": "de",
          "s": 182,
          "e": 186
        }
      ]
    },
    {
      "from": 196,
      "to": 258,
      "words": [
        {
          "w": "burro,",
          "s": 196,
          "e": 225,
          "highlight": true
        },
        {
          "w": "la",
          "s": 230,
          "e": 234
        },
        {
          "w": "luz",
          "s": 237,
          "e": 244
        },
        {
          "w": "de",
          "s": 246,
          "e": 249
        },
        {
          "w": "una",
          "s": 251,
          "e": 254
        }
      ]
    },
    {
      "from": 258,
      "to": 330,
      "words": [
        {
          "w": "esquina",
          "s": 258,
          "e": 282,
          "highlight": true
        },
        {
          "w": "o",
          "s": 287,
          "e": 292
        },
        {
          "w": "el",
          "s": 297,
          "e": 302
        },
        {
          "w": "ritmo",
          "s": 306,
          "e": 321
        },
        {
          "w": "de",
          "s": 323,
          "e": 326
        }
      ]
    },
    {
      "from": 328,
      "to": 460,
      "words": [
        {
          "w": "los",
          "s": 328,
          "e": 330
        },
        {
          "w": "semáforos",
          "s": 335,
          "e": 369,
          "highlight": true
        },
        {
          "w": "funcionan",
          "s": 383,
          "e": 412
        },
        {
          "w": "como",
          "s": 417,
          "e": 426
        },
        {
          "w": "pistas",
          "s": 436,
          "e": 455,
          "highlight": true
        }
      ]
    },
    {
      "from": 460,
      "to": 520,
      "words": [
        {
          "w": "silenciosas.",
          "s": 460,
          "e": 508,
          "highlight": true
        }
      ]
    }
  ],
  "scene5Calculadora99": [
    {
      "from": 0,
      "to": 116,
      "words": [
        {
          "w": "Tu",
          "s": 15,
          "e": 20
        },
        {
          "w": "cerebro",
          "s": 22,
          "e": 44,
          "highlight": true
        },
        {
          "w": "suma",
          "s": 48,
          "e": 63
        },
        {
          "w": "todas",
          "s": 72,
          "e": 92
        },
        {
          "w": "esas",
          "s": 96,
          "e": 106
        }
      ]
    },
    {
      "from": 116,
      "to": 236,
      "words": [
        {
          "w": "micro-señales",
          "s": 116,
          "e": 168,
          "highlight": true
        },
        {
          "w": "y",
          "s": 173,
          "e": 178
        },
        {
          "w": "calcula",
          "s": 188,
          "e": 202,
          "highlight": true
        },
        {
          "w": "el",
          "s": 204,
          "e": 205
        },
        {
          "w": "tiempo",
          "s": 207,
          "e": 226
        }
      ]
    },
    {
      "from": 236,
      "to": 332,
      "words": [
        {
          "w": "casi",
          "s": 236,
          "e": 250
        },
        {
          "w": "al",
          "s": 255,
          "e": 260
        },
        {
          "w": "segundo,",
          "s": 267,
          "e": 308,
          "highlight": true
        },
        {
          "w": "sin",
          "s": 312,
          "e": 322
        },
        {
          "w": "que",
          "s": 324,
          "e": 327
        }
      ]
    },
    {
      "from": 332,
      "to": 404,
      "words": [
        {
          "w": "tengas",
          "s": 332,
          "e": 346
        },
        {
          "w": "que",
          "s": 351,
          "e": 353
        },
        {
          "w": "mirar",
          "s": 356,
          "e": 370
        },
        {
          "w": "el",
          "s": 372,
          "e": 375
        },
        {
          "w": "reloj",
          "s": 380,
          "e": 399,
          "highlight": true
        }
      ]
    },
    {
      "from": 404,
      "to": 459,
      "words": [
        {
          "w": "ni",
          "s": 404,
          "e": 408
        },
        {
          "w": "la",
          "s": 411,
          "e": 413
        },
        {
          "w": "ventana.",
          "s": 418,
          "e": 447,
          "highlight": true
        }
      ]
    }
  ],
  "scene6AlertaEsAca": [
    {
      "from": 0,
      "to": 112,
      "words": [
        {
          "w": "Cuando",
          "s": 16,
          "e": 26
        },
        {
          "w": "el",
          "s": 28,
          "e": 31
        },
        {
          "w": "patrón",
          "s": 36,
          "e": 50,
          "highlight": true
        },
        {
          "w": "coincide",
          "s": 55,
          "e": 84
        },
        {
          "w": "con",
          "s": 91,
          "e": 98
        }
      ]
    },
    {
      "from": 112,
      "to": 217,
      "words": [
        {
          "w": "'esta",
          "s": 112,
          "e": 128
        },
        {
          "w": "es",
          "s": 130,
          "e": 132
        },
        {
          "w": "mi",
          "s": 134,
          "e": 136
        },
        {
          "w": "parada',",
          "s": 141,
          "e": 189,
          "highlight": true
        },
        {
          "w": "dispara",
          "s": 196,
          "e": 213
        }
      ]
    },
    {
      "from": 216,
      "to": 337,
      "words": [
        {
          "w": "una",
          "s": 216,
          "e": 218
        },
        {
          "w": "alerta",
          "s": 223,
          "e": 242,
          "highlight": true
        },
        {
          "w": "rápida",
          "s": 252,
          "e": 271
        },
        {
          "w": "de",
          "s": 273,
          "e": 276
        },
        {
          "w": "atención…",
          "s": 280,
          "e": 333,
          "highlight": true
        }
      ]
    },
    {
      "from": 336,
      "to": 416,
      "words": [
        {
          "w": "y",
          "s": 336,
          "e": 338
        },
        {
          "w": "te",
          "s": 343,
          "e": 348
        },
        {
          "w": "despierta",
          "s": 352,
          "e": 376,
          "highlight": true
        },
        {
          "w": "justo",
          "s": 391,
          "e": 408
        },
        {
          "w": "a",
          "s": 410,
          "e": 412
        }
      ]
    },
    {
      "from": 415,
      "to": 451,
      "words": [
        {
          "w": "tiempo.",
          "s": 415,
          "e": 439,
          "highlight": true
        }
      ]
    }
  ],
  "scene7DesvioPanico": [
    {
      "from": 0,
      "to": 79,
      "words": [
        {
          "w": "Por",
          "s": 16,
          "e": 21
        },
        {
          "w": "eso",
          "s": 26,
          "e": 36
        },
        {
          "w": "te",
          "s": 38,
          "e": 40
        },
        {
          "w": "suele",
          "s": 45,
          "e": 55
        },
        {
          "w": "salir",
          "s": 60,
          "e": 74
        }
      ]
    },
    {
      "from": 79,
      "to": 150,
      "words": [
        {
          "w": "perfecto",
          "s": 79,
          "e": 109,
          "highlight": true
        },
        {
          "w": "en",
          "s": 111,
          "e": 112
        },
        {
          "w": "una",
          "s": 117,
          "e": 122
        },
        {
          "w": "ruta",
          "s": 127,
          "e": 141
        },
        {
          "w": "que",
          "s": 144,
          "e": 146
        }
      ]
    },
    {
      "from": 149,
      "to": 242,
      "words": [
        {
          "w": "hacés",
          "s": 149,
          "e": 160
        },
        {
          "w": "siempre,",
          "s": 165,
          "e": 208
        },
        {
          "w": "pero",
          "s": 213,
          "e": 220
        },
        {
          "w": "si",
          "s": 223,
          "e": 228
        },
        {
          "w": "un",
          "s": 232,
          "e": 237
        }
      ]
    },
    {
      "from": 242,
      "to": 328,
      "words": [
        {
          "w": "día",
          "s": 242,
          "e": 247
        },
        {
          "w": "el",
          "s": 249,
          "e": 252
        },
        {
          "w": "colectivo",
          "s": 256,
          "e": 280,
          "highlight": true
        },
        {
          "w": "se",
          "s": 285,
          "e": 290
        },
        {
          "w": "desvía",
          "s": 295,
          "e": 319,
          "highlight": true
        }
      ]
    },
    {
      "from": 328,
      "to": 372,
      "words": [
        {
          "w": "o",
          "s": 328,
          "e": 333
        },
        {
          "w": "vas",
          "s": 338,
          "e": 343
        },
        {
          "w": "a",
          "s": 345,
          "e": 348
        },
        {
          "w": "un",
          "s": 350,
          "e": 352
        },
        {
          "w": "lugar",
          "s": 357,
          "e": 367
        }
      ]
    },
    {
      "from": 372,
      "to": 458,
      "words": [
        {
          "w": "nuevo,",
          "s": 372,
          "e": 405,
          "highlight": true
        },
        {
          "w": "te",
          "s": 410,
          "e": 415
        },
        {
          "w": "podés",
          "s": 420,
          "e": 429
        },
        {
          "w": "pasar",
          "s": 434,
          "e": 448
        },
        {
          "w": "de",
          "s": 451,
          "e": 453
        }
      ]
    },
    {
      "from": 458,
      "to": 489,
      "words": [
        {
          "w": "largo.",
          "s": 458,
          "e": 477,
          "highlight": true
        }
      ]
    }
  ]
};
