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

export const WD40_CONFIG = {
  id: "Tech50ComoFuncionaWD40Tornillo",
  coverId: "Tech50WD40Cover",
  title: "¿Cómo destraba un tornillo el WD-40?",
  fps: 60,
  totalFrames: 4600, // 76.67s @ 60fps (audio 74.96s + respiro final en BrandOutroCTA)
  defaultCoverFrames: 2,
  voiceover: {
    enabled: true,
    src: "audio/como-funciona-wd40-tornillo-voice.mp3",
    volume: 1,
  },
} as const;

export const WD40_CTA_START_LOCAL = 153; // "Seguime" inicia en 4345f global

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const WD40_SCENES = {
  "scene1HookTornillo": {
    "id": "Scene1HookTornillo",
    "from": 0,
    "durationInFrames": 706
  },
  "scene2OxidoPegamento": {
    "id": "Scene2OxidoPegamento",
    "from": 706,
    "durationInFrames": 688
  },
  "scene3Capilaridad": {
    "id": "Scene3Capilaridad",
    "from": 1394,
    "durationInFrames": 615
  },
  "scene4SolventesRosca": {
    "id": "Scene4SolventesRosca",
    "from": 2009,
    "durationInFrames": 519
  },
  "scene5DesplazaAgua": {
    "id": "Scene5DesplazaAgua",
    "from": 2528,
    "durationInFrames": 518
  },
  "scene6PacienciaMinutos": {
    "id": "Scene6PacienciaMinutos",
    "from": 3046,
    "durationInFrames": 547
  },
  "scene7AflojoLubricante": {
    "id": "Scene7AflojoLubricante",
    "from": 3593,
    "durationInFrames": 599
  },
  "scene8OutroCTA": {
    "id": "Scene8OutroCTA",
    "from": 4192,
    "durationInFrames": 408
  }
} as const;

export const WD40_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 61,
    "words": [
      {
        "w": "¿Te",
        "s": 8,
        "e": 13
      },
      {
        "w": "salvó",
        "s": 18,
        "e": 30
      },
      {
        "w": "alguna",
        "s": 32,
        "e": 46
      },
      {
        "w": "vez",
        "s": 51,
        "e": 56
      }
    ]
  },
  {
    "from": 61,
    "to": 153,
    "words": [
      {
        "w": "un",
        "s": 61,
        "e": 66
      },
      {
        "w": "tornillo",
        "s": 69,
        "e": 85
      },
      {
        "w": "imposible?",
        "s": 90,
        "e": 152,
        "highlight": true
      }
    ]
  }
];

export const WD40_SUBTITLES: Record<
  Exclude<keyof typeof WD40_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  "scene1HookTornillo": [
    {
      "from": 0,
      "to": 101,
      "words": [
        {
          "w": "Cuando",
          "s": 0,
          "e": 12
        },
        {
          "w": "un",
          "s": 14,
          "e": 18
        },
        {
          "w": "tornillo",
          "s": 19,
          "e": 46
        },
        {
          "w": "lleva",
          "s": 48,
          "e": 62
        },
        {
          "w": "años",
          "s": 72,
          "e": 96
        }
      ]
    },
    {
      "from": 101,
      "to": 187,
      "words": [
        {
          "w": "oxidado",
          "s": 101,
          "e": 134,
          "highlight": true
        },
        {
          "w": "y",
          "s": 139,
          "e": 144
        },
        {
          "w": "no",
          "s": 149,
          "e": 154
        },
        {
          "w": "se",
          "s": 158,
          "e": 163
        },
        {
          "w": "mueve",
          "s": 168,
          "e": 182
        }
      ]
    },
    {
      "from": 187,
      "to": 288,
      "words": [
        {
          "w": "ni",
          "s": 187,
          "e": 197
        },
        {
          "w": "un",
          "s": 202,
          "e": 206
        },
        {
          "w": "milímetro,",
          "s": 211,
          "e": 259
        },
        {
          "w": "le",
          "s": 264,
          "e": 269
        },
        {
          "w": "tirás",
          "s": 272,
          "e": 283
        }
      ]
    },
    {
      "from": 288,
      "to": 427,
      "words": [
        {
          "w": "un",
          "s": 288,
          "e": 293
        },
        {
          "w": "chorro",
          "s": 298,
          "e": 312
        },
        {
          "w": "de",
          "s": 317,
          "e": 322
        },
        {
          "w": "WD-40,",
          "s": 326,
          "e": 403,
          "highlight": true
        },
        {
          "w": "esperás",
          "s": 410,
          "e": 422
        }
      ]
    },
    {
      "from": 427,
      "to": 533,
      "words": [
        {
          "w": "un",
          "s": 427,
          "e": 430
        },
        {
          "w": "minuto…",
          "s": 432,
          "e": 480
        },
        {
          "w": "y",
          "s": 482,
          "e": 485
        },
        {
          "w": "de",
          "s": 490,
          "e": 494
        },
        {
          "w": "golpe",
          "s": 499,
          "e": 518
        }
      ]
    },
    {
      "from": 533,
      "to": 658,
      "words": [
        {
          "w": "gira",
          "s": 533,
          "e": 552
        },
        {
          "w": "suave.",
          "s": 562,
          "e": 590,
          "highlight": true
        },
        {
          "w": "¿Qué",
          "s": 619,
          "e": 624
        },
        {
          "w": "pasa",
          "s": 634,
          "e": 648
        },
        {
          "w": "ahí",
          "s": 650,
          "e": 655
        }
      ]
    },
    {
      "from": 658,
      "to": 698,
      "words": [
        {
          "w": "adentro?",
          "s": 658,
          "e": 686
        }
      ]
    }
  ],
  "scene2OxidoPegamento": [
    {
      "from": 0,
      "to": 110,
      "words": [
        {
          "w": "Lo",
          "s": 19,
          "e": 24
        },
        {
          "w": "primero",
          "s": 28,
          "e": 52
        },
        {
          "w": "es",
          "s": 57,
          "e": 62
        },
        {
          "w": "entender",
          "s": 67,
          "e": 86
        },
        {
          "w": "por",
          "s": 96,
          "e": 105
        }
      ]
    },
    {
      "from": 110,
      "to": 225,
      "words": [
        {
          "w": "qué",
          "s": 110,
          "e": 120
        },
        {
          "w": "se",
          "s": 124,
          "e": 129
        },
        {
          "w": "traba:",
          "s": 134,
          "e": 182
        },
        {
          "w": "la",
          "s": 184,
          "e": 187
        },
        {
          "w": "humedad",
          "s": 192,
          "e": 216
        }
      ]
    },
    {
      "from": 225,
      "to": 316,
      "words": [
        {
          "w": "forma",
          "s": 225,
          "e": 240
        },
        {
          "w": "óxido",
          "s": 244,
          "e": 268,
          "highlight": true
        },
        {
          "w": "entre",
          "s": 276,
          "e": 283
        },
        {
          "w": "la",
          "s": 288,
          "e": 292
        },
        {
          "w": "rosca",
          "s": 297,
          "e": 312,
          "highlight": true
        }
      ]
    },
    {
      "from": 316,
      "to": 427,
      "words": [
        {
          "w": "del",
          "s": 316,
          "e": 321
        },
        {
          "w": "tornillo",
          "s": 326,
          "e": 350
        },
        {
          "w": "y",
          "s": 360,
          "e": 362
        },
        {
          "w": "la",
          "s": 364,
          "e": 369
        },
        {
          "w": "tuerca.",
          "s": 374,
          "e": 403,
          "highlight": true
        }
      ]
    },
    {
      "from": 427,
      "to": 537,
      "words": [
        {
          "w": "Ese",
          "s": 427,
          "e": 436
        },
        {
          "w": "óxido",
          "s": 441,
          "e": 465,
          "highlight": true
        },
        {
          "w": "ocupa",
          "s": 470,
          "e": 489
        },
        {
          "w": "más",
          "s": 494,
          "e": 504
        },
        {
          "w": "espacio",
          "s": 511,
          "e": 532
        }
      ]
    },
    {
      "from": 537,
      "to": 631,
      "words": [
        {
          "w": "y",
          "s": 537,
          "e": 542
        },
        {
          "w": "funciona",
          "s": 547,
          "e": 566
        },
        {
          "w": "como",
          "s": 571,
          "e": 580
        },
        {
          "w": "un",
          "s": 583,
          "e": 585
        },
        {
          "w": "pegamento",
          "s": 595,
          "e": 628,
          "highlight": true
        }
      ]
    },
    {
      "from": 631,
      "to": 688,
      "words": [
        {
          "w": "de",
          "s": 631,
          "e": 633
        },
        {
          "w": "piedra.",
          "s": 638,
          "e": 679,
          "highlight": true
        }
      ]
    }
  ],
  "scene3Capilaridad": [
    {
      "from": 0,
      "to": 128,
      "words": [
        {
          "w": "El",
          "s": 8,
          "e": 12
        },
        {
          "w": "WD-40",
          "s": 22,
          "e": 72,
          "highlight": true
        },
        {
          "w": "no",
          "s": 80,
          "e": 84
        },
        {
          "w": "es",
          "s": 89,
          "e": 94
        },
        {
          "w": "magia",
          "s": 99,
          "e": 123
        }
      ]
    },
    {
      "from": 128,
      "to": 221,
      "words": [
        {
          "w": "ni",
          "s": 128,
          "e": 137
        },
        {
          "w": "un",
          "s": 140,
          "e": 142
        },
        {
          "w": "aceite",
          "s": 147,
          "e": 161,
          "highlight": true
        },
        {
          "w": "común:",
          "s": 166,
          "e": 209
        },
        {
          "w": "es",
          "s": 214,
          "e": 219
        }
      ]
    },
    {
      "from": 221,
      "to": 298,
      "words": [
        {
          "w": "un",
          "s": 221,
          "e": 224
        },
        {
          "w": "líquido",
          "s": 228,
          "e": 248
        },
        {
          "w": "con",
          "s": 252,
          "e": 257
        },
        {
          "w": "muy",
          "s": 267,
          "e": 276
        },
        {
          "w": "baja",
          "s": 281,
          "e": 296
        }
      ]
    },
    {
      "from": 298,
      "to": 444,
      "words": [
        {
          "w": "tensión",
          "s": 298,
          "e": 315,
          "highlight": true
        },
        {
          "w": "superficial,",
          "s": 320,
          "e": 372,
          "highlight": true
        },
        {
          "w": "diseñado",
          "s": 375,
          "e": 401
        },
        {
          "w": "para",
          "s": 406,
          "e": 411
        },
        {
          "w": "meterse",
          "s": 416,
          "e": 440
        }
      ]
    },
    {
      "from": 444,
      "to": 615,
      "words": [
        {
          "w": "por",
          "s": 444,
          "e": 449
        },
        {
          "w": "grietas",
          "s": 452,
          "e": 473
        },
        {
          "w": "microscópicas",
          "s": 478,
          "e": 531,
          "highlight": true
        },
        {
          "w": "por",
          "s": 540,
          "e": 545
        },
        {
          "w": "capilaridad.",
          "s": 550,
          "e": 608,
          "highlight": true
        }
      ]
    }
  ],
  "scene4SolventesRosca": [
    {
      "from": 0,
      "to": 127,
      "words": [
        {
          "w": "Apenas",
          "s": 7,
          "e": 31
        },
        {
          "w": "lo",
          "s": 36,
          "e": 41
        },
        {
          "w": "rociás,",
          "s": 45,
          "e": 84
        },
        {
          "w": "sus",
          "s": 89,
          "e": 93
        },
        {
          "w": "solventes",
          "s": 98,
          "e": 122,
          "highlight": true
        }
      ]
    },
    {
      "from": 127,
      "to": 216,
      "words": [
        {
          "w": "se",
          "s": 127,
          "e": 132
        },
        {
          "w": "filtran",
          "s": 137,
          "e": 156
        },
        {
          "w": "hilo",
          "s": 165,
          "e": 185,
          "highlight": true
        },
        {
          "w": "por",
          "s": 189,
          "e": 194
        },
        {
          "w": "hilo",
          "s": 199,
          "e": 209,
          "highlight": true
        }
      ]
    },
    {
      "from": 216,
      "to": 297,
      "words": [
        {
          "w": "entre",
          "s": 216,
          "e": 223
        },
        {
          "w": "los",
          "s": 225,
          "e": 228
        },
        {
          "w": "metales",
          "s": 233,
          "e": 261
        },
        {
          "w": "y",
          "s": 266,
          "e": 271
        },
        {
          "w": "empiezan",
          "s": 276,
          "e": 295
        }
      ]
    },
    {
      "from": 297,
      "to": 386,
      "words": [
        {
          "w": "a",
          "s": 297,
          "e": 300
        },
        {
          "w": "ablandar",
          "s": 305,
          "e": 333
        },
        {
          "w": "y",
          "s": 338,
          "e": 343
        },
        {
          "w": "romper",
          "s": 348,
          "e": 372,
          "highlight": true
        },
        {
          "w": "las",
          "s": 377,
          "e": 381
        }
      ]
    },
    {
      "from": 386,
      "to": 468,
      "words": [
        {
          "w": "capas",
          "s": 386,
          "e": 401
        },
        {
          "w": "de",
          "s": 405,
          "e": 408
        },
        {
          "w": "óxido",
          "s": 410,
          "e": 434,
          "highlight": true
        },
        {
          "w": "y",
          "s": 439,
          "e": 444
        },
        {
          "w": "mugre",
          "s": 449,
          "e": 463
        }
      ]
    },
    {
      "from": 468,
      "to": 519,
      "words": [
        {
          "w": "vieja.",
          "s": 468,
          "e": 516
        }
      ]
    }
  ],
  "scene5DesplazaAgua": [
    {
      "from": 0,
      "to": 136,
      "words": [
        {
          "w": "Además,",
          "s": 2,
          "e": 35
        },
        {
          "w": "desplaza",
          "s": 42,
          "e": 69,
          "highlight": true
        },
        {
          "w": "el",
          "s": 71,
          "e": 74
        },
        {
          "w": "agua",
          "s": 78,
          "e": 88,
          "highlight": true
        },
        {
          "w": "atrapada",
          "s": 90,
          "e": 117
        }
      ]
    },
    {
      "from": 136,
      "to": 213,
      "words": [
        {
          "w": "—por",
          "s": 136,
          "e": 141
        },
        {
          "w": "eso",
          "s": 146,
          "e": 150
        },
        {
          "w": "su",
          "s": 155,
          "e": 160
        },
        {
          "w": "nombre",
          "s": 167,
          "e": 174
        },
        {
          "w": "significa",
          "s": 179,
          "e": 203
        }
      ]
    },
    {
      "from": 213,
      "to": 350,
      "words": [
        {
          "w": "'desplazamiento",
          "s": 213,
          "e": 266,
          "highlight": true
        },
        {
          "w": "de",
          "s": 270,
          "e": 273
        },
        {
          "w": "agua'",
          "s": 275,
          "e": 294,
          "highlight": true
        },
        {
          "w": "en",
          "s": 297,
          "e": 299
        },
        {
          "w": "inglés—",
          "s": 304,
          "e": 347
        }
      ]
    },
    {
      "from": 350,
      "to": 434,
      "words": [
        {
          "w": "y",
          "s": 350,
          "e": 352
        },
        {
          "w": "deja",
          "s": 357,
          "e": 366
        },
        {
          "w": "una",
          "s": 371,
          "e": 376
        },
        {
          "w": "película",
          "s": 381,
          "e": 405,
          "highlight": true
        },
        {
          "w": "fina",
          "s": 410,
          "e": 429
        }
      ]
    },
    {
      "from": 434,
      "to": 513,
      "words": [
        {
          "w": "que",
          "s": 434,
          "e": 438
        },
        {
          "w": "reduce",
          "s": 443,
          "e": 462
        },
        {
          "w": "la",
          "s": 467,
          "e": 470
        },
        {
          "w": "fricción.",
          "s": 472,
          "e": 501,
          "highlight": true
        }
      ]
    }
  ],
  "scene6PacienciaMinutos": [
    {
      "from": 0,
      "to": 108,
      "words": [
        {
          "w": "El",
          "s": 16,
          "e": 21
        },
        {
          "w": "secreto",
          "s": 26,
          "e": 45
        },
        {
          "w": "que",
          "s": 50,
          "e": 55
        },
        {
          "w": "casi",
          "s": 64,
          "e": 84
        },
        {
          "w": "nadie",
          "s": 88,
          "e": 103
        }
      ]
    },
    {
      "from": 108,
      "to": 244,
      "words": [
        {
          "w": "respeta",
          "s": 108,
          "e": 136
        },
        {
          "w": "es",
          "s": 146,
          "e": 156
        },
        {
          "w": "la",
          "s": 158,
          "e": 160
        },
        {
          "w": "paciencia:",
          "s": 165,
          "e": 228,
          "highlight": true
        },
        {
          "w": "si",
          "s": 232,
          "e": 237
        }
      ]
    },
    {
      "from": 244,
      "to": 362,
      "words": [
        {
          "w": "intentás",
          "s": 244,
          "e": 261
        },
        {
          "w": "girar",
          "s": 264,
          "e": 276
        },
        {
          "w": "al",
          "s": 280,
          "e": 285
        },
        {
          "w": "segundo,",
          "s": 292,
          "e": 333
        },
        {
          "w": "todavía",
          "s": 338,
          "e": 357
        }
      ]
    },
    {
      "from": 362,
      "to": 444,
      "words": [
        {
          "w": "no",
          "s": 362,
          "e": 367
        },
        {
          "w": "llegó",
          "s": 369,
          "e": 381
        },
        {
          "w": "al",
          "s": 384,
          "e": 386
        },
        {
          "w": "fondo.",
          "s": 391,
          "e": 422
        },
        {
          "w": "Hay",
          "s": 434,
          "e": 439
        }
      ]
    },
    {
      "from": 444,
      "to": 547,
      "words": [
        {
          "w": "que",
          "s": 444,
          "e": 446
        },
        {
          "w": "dejarlo",
          "s": 448,
          "e": 465
        },
        {
          "w": "actuar",
          "s": 468,
          "e": 482
        },
        {
          "w": "unos",
          "s": 487,
          "e": 492
        },
        {
          "w": "minutos.",
          "s": 496,
          "e": 540,
          "highlight": true
        }
      ]
    }
  ],
  "scene7AflojoLubricante": [
    {
      "from": 0,
      "to": 89,
      "words": [
        {
          "w": "Y",
          "s": 7,
          "e": 12
        },
        {
          "w": "ojo:",
          "s": 17,
          "e": 55
        },
        {
          "w": "una",
          "s": 60,
          "e": 69
        },
        {
          "w": "vez",
          "s": 74,
          "e": 79
        },
        {
          "w": "que",
          "s": 81,
          "e": 84
        }
      ]
    },
    {
      "from": 89,
      "to": 170,
      "words": [
        {
          "w": "se",
          "s": 89,
          "e": 93
        },
        {
          "w": "afloja,",
          "s": 98,
          "e": 137,
          "highlight": true
        },
        {
          "w": "no",
          "s": 141,
          "e": 151
        },
        {
          "w": "es",
          "s": 156,
          "e": 161
        },
        {
          "w": "el",
          "s": 163,
          "e": 165
        }
      ]
    },
    {
      "from": 170,
      "to": 283,
      "words": [
        {
          "w": "mejor",
          "s": 170,
          "e": 185
        },
        {
          "w": "lubricante",
          "s": 187,
          "e": 213,
          "highlight": true
        },
        {
          "w": "a",
          "s": 216,
          "e": 218
        },
        {
          "w": "largo",
          "s": 221,
          "e": 233
        },
        {
          "w": "plazo;",
          "s": 237,
          "e": 281
        }
      ]
    },
    {
      "from": 283,
      "to": 386,
      "words": [
        {
          "w": "sirve",
          "s": 283,
          "e": 300
        },
        {
          "w": "para",
          "s": 305,
          "e": 309
        },
        {
          "w": "destrabar,",
          "s": 312,
          "e": 357,
          "highlight": true
        },
        {
          "w": "pero",
          "s": 362,
          "e": 369
        },
        {
          "w": "para",
          "s": 372,
          "e": 381
        }
      ]
    },
    {
      "from": 386,
      "to": 477,
      "words": [
        {
          "w": "piezas",
          "s": 386,
          "e": 401
        },
        {
          "w": "con",
          "s": 408,
          "e": 415
        },
        {
          "w": "carga",
          "s": 421,
          "e": 434
        },
        {
          "w": "conviene",
          "s": 439,
          "e": 458
        },
        {
          "w": "usar",
          "s": 463,
          "e": 473
        }
      ]
    },
    {
      "from": 477,
      "to": 599,
      "words": [
        {
          "w": "grasa",
          "s": 477,
          "e": 501,
          "highlight": true
        },
        {
          "w": "o",
          "s": 506,
          "e": 511
        },
        {
          "w": "aceite",
          "s": 518,
          "e": 535,
          "highlight": true
        },
        {
          "w": "específico.",
          "s": 537,
          "e": 590
        }
      ]
    }
  ]
};
