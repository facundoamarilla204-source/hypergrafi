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

export const SUBMARINOS_CONFIG = {
  id: "Tech47SubmarinosMarDelPlata",
  coverId: "Tech47Cover",
  title: "Los submarinos alemanes que aparecieron en Mar del Plata (1945)",
  fps: 60,
  totalFrames: 3775, // 62.92s @ 60fps (audio 62.32s = 3739f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/47-submarinos-mar-del-plata/cartoon-base.mp4",
  coverBgSrc: "cartoon/47-submarinos-mar-del-plata/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/submarinos-mar-del-plata-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const SUBMARINOS_SCENES = {
  "scene1HookSubmarinos": {
    "id": "Scene1HookSubmarinos",
    "from": 0,
    "durationInFrames": 516,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2U530Julio": {
    "id": "Scene2U530Julio",
    "from": 516,
    "durationInFrames": 511,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3SinBitacora": {
    "id": "Scene3SinBitacora",
    "from": 1027,
    "durationInFrames": 560,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4U977Agosto": {
    "id": "Scene4U977Agosto",
    "from": 1587,
    "durationInFrames": 818,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5EntregaEEUU": {
    "id": "Scene5EntregaEEUU",
    "from": 2405,
    "durationInFrames": 341,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6TeoriasPatagonia": {
    "id": "Scene6TeoriasPatagonia",
    "from": 2746,
    "durationInFrames": 616,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7CierreMisterio": {
    "id": "Scene7CierreMisterio",
    "from": 3362,
    "durationInFrames": 413,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const SUBMARINOS_SUBTITLES: Record<
  keyof typeof SUBMARINOS_SCENES,
  SubtitleChunk[]
> = {
  "scene1HookSubmarinos": [
    {
      "from": 0,
      "to": 72,
      "words": [
        {
          "w": "La",
          "s": 0,
          "e": 7
        },
        {
          "w": "Segunda",
          "s": 10,
          "e": 26,
          "highlight": true
        },
        {
          "w": "Guerra",
          "s": 29,
          "e": 43,
          "highlight": true
        },
        {
          "w": "Mundial",
          "s": 48,
          "e": 67,
          "highlight": true
        }
      ]
    },
    {
      "from": 72,
      "to": 156,
      "words": [
        {
          "w": "en",
          "s": 72,
          "e": 77
        },
        {
          "w": "Europa",
          "s": 82,
          "e": 110
        },
        {
          "w": "había",
          "s": 115,
          "e": 130
        },
        {
          "w": "terminado",
          "s": 139,
          "e": 154
        }
      ]
    },
    {
      "from": 156,
      "to": 266,
      "words": [
        {
          "w": "hacía",
          "s": 156,
          "e": 173
        },
        {
          "w": "meses,",
          "s": 178,
          "e": 226
        },
        {
          "w": "pero",
          "s": 230,
          "e": 250
        },
        {
          "w": "dos",
          "s": 254,
          "e": 259
        }
      ]
    },
    {
      "from": 266,
      "to": 379,
      "words": [
        {
          "w": "submarinos",
          "s": 266,
          "e": 293,
          "highlight": true
        },
        {
          "w": "alemanes",
          "s": 300,
          "e": 326,
          "highlight": true
        },
        {
          "w": "aparecieron",
          "s": 331,
          "e": 360
        },
        {
          "w": "de",
          "s": 367,
          "e": 374
        }
      ]
    },
    {
      "from": 379,
      "to": 444,
      "words": [
        {
          "w": "pronto",
          "s": 379,
          "e": 394
        },
        {
          "w": "en",
          "s": 396,
          "e": 398
        },
        {
          "w": "las",
          "s": 403,
          "e": 408
        },
        {
          "w": "costas",
          "s": 413,
          "e": 432
        }
      ]
    },
    {
      "from": 444,
      "to": 520,
      "words": [
        {
          "w": "argentinas.",
          "s": 444,
          "e": 514,
          "highlight": true
        }
      ]
    }
  ],
  "scene2U530Julio": [
    {
      "from": 2,
      "to": 50,
      "words": [
        {
          "w": "El",
          "s": 2,
          "e": 7
        },
        {
          "w": "diez",
          "s": 12,
          "e": 19
        },
        {
          "w": "de",
          "s": 22,
          "e": 26
        },
        {
          "w": "julio",
          "s": 31,
          "e": 46,
          "highlight": true
        }
      ]
    },
    {
      "from": 50,
      "to": 121,
      "words": [
        {
          "w": "de",
          "s": 50,
          "e": 55
        },
        {
          "w": "mil",
          "s": 60,
          "e": 65
        },
        {
          "w": "novecientos",
          "s": 67,
          "e": 98,
          "highlight": true
        },
        {
          "w": "cuarenta",
          "s": 103,
          "e": 119,
          "highlight": true
        }
      ]
    },
    {
      "from": 121,
      "to": 199,
      "words": [
        {
          "w": "y",
          "s": 121,
          "e": 122
        },
        {
          "w": "cinco,",
          "s": 127,
          "e": 166,
          "highlight": true
        },
        {
          "w": "el",
          "s": 170,
          "e": 180
        },
        {
          "w": "U",
          "s": 190,
          "e": 194
        }
      ]
    },
    {
      "from": 199,
      "to": 302,
      "words": [
        {
          "w": "quinientos",
          "s": 199,
          "e": 223,
          "highlight": true
        },
        {
          "w": "treinta",
          "s": 233,
          "e": 252,
          "highlight": true
        },
        {
          "w": "emergió",
          "s": 262,
          "e": 286
        },
        {
          "w": "frente",
          "s": 290,
          "e": 300
        }
      ]
    },
    {
      "from": 302,
      "to": 343,
      "words": [
        {
          "w": "a",
          "s": 302,
          "e": 303
        },
        {
          "w": "la",
          "s": 305,
          "e": 310
        },
        {
          "w": "base",
          "s": 317,
          "e": 324
        },
        {
          "w": "naval",
          "s": 329,
          "e": 338
        }
      ]
    },
    {
      "from": 343,
      "to": 401,
      "words": [
        {
          "w": "de",
          "s": 343,
          "e": 346
        },
        {
          "w": "Mar",
          "s": 348,
          "e": 358,
          "highlight": true
        },
        {
          "w": "del",
          "s": 360,
          "e": 362
        },
        {
          "w": "Plata",
          "s": 372,
          "e": 391,
          "highlight": true
        }
      ]
    },
    {
      "from": 401,
      "to": 456,
      "words": [
        {
          "w": "y",
          "s": 401,
          "e": 403
        },
        {
          "w": "se",
          "s": 406,
          "e": 410
        },
        {
          "w": "rindió",
          "s": 415,
          "e": 439
        },
        {
          "w": "ante",
          "s": 446,
          "e": 454
        }
      ]
    },
    {
      "from": 456,
      "to": 508,
      "words": [
        {
          "w": "la",
          "s": 456,
          "e": 458
        },
        {
          "w": "Armada.",
          "s": 463,
          "e": 502,
          "highlight": true
        }
      ]
    }
  ],
  "scene3SinBitacora": [
    {
      "from": 10,
      "to": 84,
      "words": [
        {
          "w": "Lo",
          "s": 10,
          "e": 15
        },
        {
          "w": "extraño",
          "s": 24,
          "e": 53
        },
        {
          "w": "no",
          "s": 58,
          "e": 67
        },
        {
          "w": "era",
          "s": 72,
          "e": 82
        }
      ]
    },
    {
      "from": 84,
      "to": 157,
      "words": [
        {
          "w": "solo",
          "s": 84,
          "e": 96
        },
        {
          "w": "la",
          "s": 101,
          "e": 106
        },
        {
          "w": "fecha:",
          "s": 115,
          "e": 154
        }
      ]
    },
    {
      "from": 157,
      "to": 240,
      "words": [
        {
          "w": "llegaba",
          "s": 157,
          "e": 173
        },
        {
          "w": "sin",
          "s": 178,
          "e": 183
        },
        {
          "w": "torpedos,",
          "s": 187,
          "e": 235,
          "highlight": true
        }
      ]
    },
    {
      "from": 240,
      "to": 274,
      "words": [
        {
          "w": "sin",
          "s": 240,
          "e": 245
        },
        {
          "w": "el",
          "s": 250,
          "e": 252
        },
        {
          "w": "libro",
          "s": 255,
          "e": 264
        },
        {
          "w": "de",
          "s": 269,
          "e": 271
        }
      ]
    },
    {
      "from": 274,
      "to": 358,
      "words": [
        {
          "w": "bitácora",
          "s": 274,
          "e": 307,
          "highlight": true
        },
        {
          "w": "y",
          "s": 327,
          "e": 331
        },
        {
          "w": "con",
          "s": 336,
          "e": 341
        },
        {
          "w": "una",
          "s": 346,
          "e": 351
        }
      ]
    },
    {
      "from": 358,
      "to": 451,
      "words": [
        {
          "w": "tripulación",
          "s": 358,
          "e": 384
        },
        {
          "w": "que",
          "s": 389,
          "e": 394
        },
        {
          "w": "daba",
          "s": 397,
          "e": 403
        },
        {
          "w": "respuestas",
          "s": 408,
          "e": 442
        }
      ]
    },
    {
      "from": 451,
      "to": 556,
      "words": [
        {
          "w": "vagas",
          "s": 451,
          "e": 471
        },
        {
          "w": "sobre",
          "s": 473,
          "e": 485
        },
        {
          "w": "su",
          "s": 490,
          "e": 495
        },
        {
          "w": "recorrido.",
          "s": 499,
          "e": 550
        }
      ]
    }
  ],
  "scene4U977Agosto": [
    {
      "from": 11,
      "to": 119,
      "words": [
        {
          "w": "Apenas",
          "s": 11,
          "e": 35
        },
        {
          "w": "cinco",
          "s": 40,
          "e": 55,
          "highlight": true
        },
        {
          "w": "semanas",
          "s": 59,
          "e": 79
        },
        {
          "w": "después,",
          "s": 86,
          "e": 117
        }
      ]
    },
    {
      "from": 119,
      "to": 203,
      "words": [
        {
          "w": "el",
          "s": 119,
          "e": 122
        },
        {
          "w": "diecisiete",
          "s": 127,
          "e": 155,
          "highlight": true
        },
        {
          "w": "de",
          "s": 158,
          "e": 160
        },
        {
          "w": "agosto,",
          "s": 165,
          "e": 199,
          "highlight": true
        }
      ]
    },
    {
      "from": 203,
      "to": 309,
      "words": [
        {
          "w": "ocurrió",
          "s": 203,
          "e": 237
        },
        {
          "w": "otra",
          "s": 244,
          "e": 256
        },
        {
          "w": "vez:",
          "s": 261,
          "e": 304
        }
      ]
    },
    {
      "from": 309,
      "to": 422,
      "words": [
        {
          "w": "un",
          "s": 309,
          "e": 314
        },
        {
          "w": "segundo",
          "s": 319,
          "e": 347,
          "highlight": true
        },
        {
          "w": "submarino",
          "s": 355,
          "e": 376
        },
        {
          "w": "alemán,",
          "s": 383,
          "e": 415
        }
      ]
    },
    {
      "from": 422,
      "to": 494,
      "words": [
        {
          "w": "el",
          "s": 422,
          "e": 429
        },
        {
          "w": "U",
          "s": 434,
          "e": 439
        },
        {
          "w": "novecientos",
          "s": 441,
          "e": 472,
          "highlight": true
        },
        {
          "w": "setenta",
          "s": 477,
          "e": 491,
          "highlight": true
        }
      ]
    },
    {
      "from": 494,
      "to": 571,
      "words": [
        {
          "w": "y",
          "s": 494,
          "e": 496
        },
        {
          "w": "siete,",
          "s": 501,
          "e": 539,
          "highlight": true
        },
        {
          "w": "se",
          "s": 542,
          "e": 544
        },
        {
          "w": "entregó",
          "s": 549,
          "e": 568
        }
      ]
    },
    {
      "from": 571,
      "to": 635,
      "words": [
        {
          "w": "en",
          "s": 571,
          "e": 573
        },
        {
          "w": "el",
          "s": 578,
          "e": 583
        },
        {
          "w": "mismo",
          "s": 587,
          "e": 607
        },
        {
          "w": "puerto",
          "s": 611,
          "e": 631
        }
      ]
    },
    {
      "from": 635,
      "to": 698,
      "words": [
        {
          "w": "tras",
          "s": 635,
          "e": 650
        },
        {
          "w": "más",
          "s": 652,
          "e": 659
        },
        {
          "w": "de",
          "s": 664,
          "e": 669
        },
        {
          "w": "dos",
          "s": 679,
          "e": 693
        }
      ]
    },
    {
      "from": 698,
      "to": 770,
      "words": [
        {
          "w": "meses",
          "s": 698,
          "e": 712
        },
        {
          "w": "de",
          "s": 717,
          "e": 722
        },
        {
          "w": "travesía",
          "s": 727,
          "e": 755
        },
        {
          "w": "desde",
          "s": 760,
          "e": 767
        }
      ]
    },
    {
      "from": 770,
      "to": 805,
      "words": [
        {
          "w": "Noruega.",
          "s": 770,
          "e": 799,
          "highlight": true
        }
      ]
    }
  ],
  "scene5EntregaEEUU": [
    {
      "from": 19,
      "to": 102,
      "words": [
        {
          "w": "Ambos",
          "s": 19,
          "e": 33
        },
        {
          "w": "buques",
          "s": 38,
          "e": 53
        },
        {
          "w": "fueron",
          "s": 57,
          "e": 67
        },
        {
          "w": "entregados",
          "s": 72,
          "e": 101
        }
      ]
    },
    {
      "from": 102,
      "to": 163,
      "words": [
        {
          "w": "a",
          "s": 102,
          "e": 104
        },
        {
          "w": "Estados",
          "s": 105,
          "e": 125,
          "highlight": true
        },
        {
          "w": "Unidos",
          "s": 129,
          "e": 153,
          "highlight": true
        },
        {
          "w": "y",
          "s": 158,
          "e": 161
        }
      ]
    },
    {
      "from": 163,
      "to": 278,
      "words": [
        {
          "w": "sus",
          "s": 163,
          "e": 173
        },
        {
          "w": "tripulantes",
          "s": 177,
          "e": 206
        },
        {
          "w": "interrogados",
          "s": 216,
          "e": 249,
          "highlight": true
        },
        {
          "w": "durante",
          "s": 254,
          "e": 269
        }
      ]
    },
    {
      "from": 278,
      "to": 339,
      "words": [
        {
          "w": "semanas.",
          "s": 278,
          "e": 333
        }
      ]
    }
  ],
  "scene6TeoriasPatagonia": [
    {
      "from": 9,
      "to": 76,
      "words": [
        {
          "w": "Aunque",
          "s": 9,
          "e": 28
        },
        {
          "w": "nunca",
          "s": 33,
          "e": 48
        },
        {
          "w": "se",
          "s": 52,
          "e": 57
        },
        {
          "w": "probó",
          "s": 64,
          "e": 74
        }
      ]
    },
    {
      "from": 76,
      "to": 196,
      "words": [
        {
          "w": "que",
          "s": 76,
          "e": 81
        },
        {
          "w": "transportaran",
          "s": 93,
          "e": 120
        },
        {
          "w": "jerarcas",
          "s": 124,
          "e": 144,
          "highlight": true
        },
        {
          "w": "nazis,",
          "s": 148,
          "e": 192,
          "highlight": true
        }
      ]
    },
    {
      "from": 196,
      "to": 268,
      "words": [
        {
          "w": "la",
          "s": 196,
          "e": 201
        },
        {
          "w": "falta",
          "s": 206,
          "e": 220
        },
        {
          "w": "de",
          "s": 225,
          "e": 228
        },
        {
          "w": "registros",
          "s": 230,
          "e": 264
        }
      ]
    },
    {
      "from": 268,
      "to": 362,
      "words": [
        {
          "w": "y",
          "s": 268,
          "e": 270
        },
        {
          "w": "el",
          "s": 272,
          "e": 273
        },
        {
          "w": "hermetismo",
          "s": 278,
          "e": 316,
          "highlight": true
        },
        {
          "w": "alimentaron",
          "s": 321,
          "e": 360
        }
      ]
    },
    {
      "from": 362,
      "to": 460,
      "words": [
        {
          "w": "durante",
          "s": 362,
          "e": 384
        },
        {
          "w": "décadas",
          "s": 388,
          "e": 417
        },
        {
          "w": "las",
          "s": 422,
          "e": 427
        },
        {
          "w": "teorías",
          "s": 432,
          "e": 456
        }
      ]
    },
    {
      "from": 460,
      "to": 540,
      "words": [
        {
          "w": "sobre",
          "s": 460,
          "e": 470
        },
        {
          "w": "fugas",
          "s": 475,
          "e": 494
        },
        {
          "w": "secretas",
          "s": 506,
          "e": 523
        },
        {
          "w": "hacia",
          "s": 528,
          "e": 537
        }
      ]
    },
    {
      "from": 540,
      "to": 620,
      "words": [
        {
          "w": "la",
          "s": 540,
          "e": 542
        },
        {
          "w": "Patagonia.",
          "s": 547,
          "e": 614,
          "highlight": true
        }
      ]
    }
  ],
  "scene7CierreMisterio": [
    {
      "from": 3,
      "to": 99,
      "words": [
        {
          "w": "Dos",
          "s": 3,
          "e": 12
        },
        {
          "w": "apariciones",
          "s": 17,
          "e": 46
        },
        {
          "w": "reales",
          "s": 51,
          "e": 80
        },
        {
          "w": "que",
          "s": 84,
          "e": 94
        }
      ]
    },
    {
      "from": 99,
      "to": 152,
      "words": [
        {
          "w": "convirtieron",
          "s": 99,
          "e": 123
        },
        {
          "w": "a",
          "s": 125,
          "e": 128
        },
        {
          "w": "Mar",
          "s": 132,
          "e": 137,
          "highlight": true
        },
        {
          "w": "del",
          "s": 142,
          "e": 147
        }
      ]
    },
    {
      "from": 152,
      "to": 219,
      "words": [
        {
          "w": "Plata",
          "s": 152,
          "e": 171,
          "highlight": true
        },
        {
          "w": "en",
          "s": 176,
          "e": 180
        },
        {
          "w": "el",
          "s": 185,
          "e": 190
        },
        {
          "w": "centro",
          "s": 195,
          "e": 214
        }
      ]
    },
    {
      "from": 219,
      "to": 257,
      "words": [
        {
          "w": "de",
          "s": 219,
          "e": 224
        },
        {
          "w": "uno",
          "s": 228,
          "e": 233
        },
        {
          "w": "de",
          "s": 238,
          "e": 240
        },
        {
          "w": "los",
          "s": 243,
          "e": 252
        }
      ]
    },
    {
      "from": 257,
      "to": 334,
      "words": [
        {
          "w": "mayores",
          "s": 257,
          "e": 286
        },
        {
          "w": "misterios",
          "s": 291,
          "e": 320,
          "highlight": true
        },
        {
          "w": "de",
          "s": 322,
          "e": 324
        },
        {
          "w": "la",
          "s": 327,
          "e": 329
        }
      ]
    },
    {
      "from": 334,
      "to": 383,
      "words": [
        {
          "w": "posguerra.",
          "s": 334,
          "e": 377,
          "highlight": true
        }
      ]
    }
  ]
};
