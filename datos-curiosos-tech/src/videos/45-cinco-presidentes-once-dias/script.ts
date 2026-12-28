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

export const CINCO_PRESIDENTES_CONFIG = {
  id: "Tech45CincoPresidentesOnceDias",
  coverId: "Tech45Cover",
  title: "5 presidentes en 11 días: la crisis de 2001 en Argentina",
  fps: 60,
  totalFrames: 3850, // 64.17s @ 60fps (audio 63.52s = 3811f + breve respiro final)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/45-cinco-presidentes-once-dias/cartoon-base.mp4",
  coverBgSrc: "cartoon/45-cinco-presidentes-once-dias/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/cinco-presidentes-once-dias-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const CINCO_PRESIDENTES_SCENES = {
  "scene1HookPregunta": {
    "id": "Scene1HookPregunta",
    "from": 0,
    "durationInFrames": 665,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2DeLaRuaHelicoptero": {
    "id": "Scene2DeLaRuaHelicoptero",
    "from": 665,
    "durationInFrames": 623,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3RamonPuerta48h": {
    "id": "Scene3RamonPuerta48h",
    "from": 1288,
    "durationInFrames": 446,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4RodriguezSaa7Dias": {
    "id": "Scene4RodriguezSaa7Dias",
    "from": 1734,
    "durationInFrames": 546,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5Camano2Dias": {
    "id": "Scene5Camano2Dias",
    "from": 2280,
    "durationInFrames": 490,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6DuhaldeQuinto": {
    "id": "Scene6DuhaldeQuinto",
    "from": 2770,
    "durationInFrames": 412,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7LeyAcefalia": {
    "id": "Scene7LeyAcefalia",
    "from": 3182,
    "durationInFrames": 406,
    "videoStartSec": 42,
    "videoEndSec": 49
  },
  "scene8OutroCTA": {
    "id": "Scene8OutroCTA",
    "from": 3588,
    "durationInFrames": 262,
    "videoStartSec": 49,
    "videoEndSec": 56
  }
} as const;

export const CINCO_PRESIDENTES_CTA_START_LOCAL = 230;

export const CINCO_PRESIDENTES_SUBTITLES: Record<
  Exclude<keyof typeof CINCO_PRESIDENTES_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  "scene1HookPregunta": [
    {
      "from": 0,
      "to": 70,
      "words": [
        {
          "w": "¿Cómo",
          "s": 0,
          "e": 14
        },
        {
          "w": "puede",
          "s": 19,
          "e": 29
        },
        {
          "w": "un",
          "s": 34,
          "e": 38
        },
        {
          "w": "país",
          "s": 43,
          "e": 58
        }
      ]
    },
    {
      "from": 70,
      "to": 163,
      "words": [
        {
          "w": "tener",
          "s": 70,
          "e": 82
        },
        {
          "w": "cinco",
          "s": 86,
          "e": 101,
          "highlight": true
        },
        {
          "w": "presidentes",
          "s": 106,
          "e": 139,
          "highlight": true
        },
        {
          "w": "en",
          "s": 144,
          "e": 154
        }
      ]
    },
    {
      "from": 163,
      "to": 242,
      "words": [
        {
          "w": "once",
          "s": 163,
          "e": 173,
          "highlight": true
        },
        {
          "w": "días,",
          "s": 178,
          "e": 211,
          "highlight": true
        },
        {
          "w": "sin",
          "s": 218,
          "e": 226
        },
        {
          "w": "un",
          "s": 233,
          "e": 240
        }
      ]
    },
    {
      "from": 242,
      "to": 336,
      "words": [
        {
          "w": "solo",
          "s": 242,
          "e": 254
        },
        {
          "w": "golpe",
          "s": 259,
          "e": 274,
          "highlight": true
        },
        {
          "w": "de",
          "s": 276,
          "e": 278
        },
        {
          "w": "Estado?",
          "s": 283,
          "e": 331,
          "highlight": true
        }
      ]
    },
    {
      "from": 336,
      "to": 413,
      "words": [
        {
          "w": "Ocurrió",
          "s": 336,
          "e": 355
        },
        {
          "w": "en",
          "s": 358,
          "e": 360
        },
        {
          "w": "Argentina,",
          "s": 379,
          "e": 408,
          "highlight": true
        }
      ]
    },
    {
      "from": 413,
      "to": 466,
      "words": [
        {
          "w": "en",
          "s": 413,
          "e": 418
        },
        {
          "w": "diciembre",
          "s": 422,
          "e": 442,
          "highlight": true
        },
        {
          "w": "de",
          "s": 446,
          "e": 451
        },
        {
          "w": "dos",
          "s": 456,
          "e": 461,
          "highlight": true
        }
      ]
    },
    {
      "from": 466,
      "to": 538,
      "words": [
        {
          "w": "mil",
          "s": 466,
          "e": 470
        },
        {
          "w": "uno,",
          "s": 480,
          "e": 499,
          "highlight": true
        },
        {
          "w": "en",
          "s": 506,
          "e": 514
        },
        {
          "w": "plena",
          "s": 518,
          "e": 533
        }
      ]
    },
    {
      "from": 538,
      "to": 668,
      "words": [
        {
          "w": "crisis",
          "s": 538,
          "e": 557,
          "highlight": true
        },
        {
          "w": "económica",
          "s": 562,
          "e": 590
        },
        {
          "w": "y",
          "s": 594,
          "e": 597
        },
        {
          "w": "política.",
          "s": 600,
          "e": 662
        }
      ]
    }
  ],
  "scene2DeLaRuaHelicoptero": [
    {
      "from": 2,
      "to": 74,
      "words": [
        {
          "w": "El",
          "s": 2,
          "e": 7
        },
        {
          "w": "veinte",
          "s": 9,
          "e": 21,
          "highlight": true
        },
        {
          "w": "de",
          "s": 24,
          "e": 26
        },
        {
          "w": "diciembre,",
          "s": 31,
          "e": 69,
          "highlight": true
        }
      ]
    },
    {
      "from": 74,
      "to": 134,
      "words": [
        {
          "w": "Fernando",
          "s": 74,
          "e": 93
        },
        {
          "w": "de",
          "s": 98,
          "e": 101
        },
        {
          "w": "la",
          "s": 103,
          "e": 108
        },
        {
          "w": "Rúa",
          "s": 113,
          "e": 127,
          "highlight": true
        }
      ]
    },
    {
      "from": 134,
      "to": 204,
      "words": [
        {
          "w": "renunció",
          "s": 134,
          "e": 170,
          "highlight": true
        },
        {
          "w": "y",
          "s": 173,
          "e": 175
        },
        {
          "w": "dejó",
          "s": 180,
          "e": 189
        },
        {
          "w": "la",
          "s": 194,
          "e": 199
        }
      ]
    },
    {
      "from": 204,
      "to": 329,
      "words": [
        {
          "w": "Casa",
          "s": 204,
          "e": 213
        },
        {
          "w": "Rosada",
          "s": 218,
          "e": 242,
          "highlight": true
        },
        {
          "w": "en",
          "s": 245,
          "e": 247
        },
        {
          "w": "helicóptero.",
          "s": 249,
          "e": 324,
          "highlight": true
        }
      ]
    },
    {
      "from": 329,
      "to": 401,
      "words": [
        {
          "w": "Como",
          "s": 329,
          "e": 333
        },
        {
          "w": "su",
          "s": 336,
          "e": 338
        },
        {
          "w": "vicepresidente",
          "s": 343,
          "e": 386,
          "highlight": true
        },
        {
          "w": "ya",
          "s": 391,
          "e": 396
        }
      ]
    },
    {
      "from": 401,
      "to": 480,
      "words": [
        {
          "w": "había",
          "s": 401,
          "e": 410
        },
        {
          "w": "renunciado",
          "s": 415,
          "e": 444
        },
        {
          "w": "un",
          "s": 449,
          "e": 453
        },
        {
          "w": "año",
          "s": 456,
          "e": 468
        }
      ]
    },
    {
      "from": 480,
      "to": 564,
      "words": [
        {
          "w": "antes,",
          "s": 480,
          "e": 501
        },
        {
          "w": "no",
          "s": 506,
          "e": 516
        },
        {
          "w": "había",
          "s": 521,
          "e": 535
        },
        {
          "w": "sucesor",
          "s": 540,
          "e": 559
        }
      ]
    },
    {
      "from": 564,
      "to": 627,
      "words": [
        {
          "w": "directo.",
          "s": 564,
          "e": 621
        }
      ]
    }
  ],
  "scene3RamonPuerta48h": [
    {
      "from": 1,
      "to": 78,
      "words": [
        {
          "w": "Al",
          "s": 1,
          "e": 3
        },
        {
          "w": "día",
          "s": 8,
          "e": 13
        },
        {
          "w": "siguiente",
          "s": 18,
          "e": 46
        },
        {
          "w": "asumió",
          "s": 51,
          "e": 70
        }
      ]
    },
    {
      "from": 78,
      "to": 166,
      "words": [
        {
          "w": "Ramón",
          "s": 78,
          "e": 90
        },
        {
          "w": "Puerta,",
          "s": 94,
          "e": 128,
          "highlight": true
        },
        {
          "w": "presidente",
          "s": 133,
          "e": 157
        },
        {
          "w": "del",
          "s": 159,
          "e": 162
        }
      ]
    },
    {
      "from": 166,
      "to": 262,
      "words": [
        {
          "w": "Senado,",
          "s": 166,
          "e": 205,
          "highlight": true
        },
        {
          "w": "solo",
          "s": 207,
          "e": 224
        },
        {
          "w": "para",
          "s": 229,
          "e": 234
        },
        {
          "w": "convocar",
          "s": 238,
          "e": 258
        }
      ]
    },
    {
      "from": 262,
      "to": 330,
      "words": [
        {
          "w": "al",
          "s": 262,
          "e": 267
        },
        {
          "w": "Congreso.",
          "s": 272,
          "e": 325,
          "highlight": true
        }
      ]
    },
    {
      "from": 330,
      "to": 397,
      "words": [
        {
          "w": "Duró",
          "s": 330,
          "e": 344
        },
        {
          "w": "cuarenta",
          "s": 346,
          "e": 370,
          "highlight": true
        },
        {
          "w": "y",
          "s": 373,
          "e": 378
        },
        {
          "w": "ocho",
          "s": 382,
          "e": 392,
          "highlight": true
        }
      ]
    },
    {
      "from": 397,
      "to": 444,
      "words": [
        {
          "w": "horas.",
          "s": 397,
          "e": 438,
          "highlight": true
        }
      ]
    }
  ],
  "scene4RodriguezSaa7Dias": [
    {
      "from": 8,
      "to": 88,
      "words": [
        {
          "w": "El",
          "s": 8,
          "e": 13
        },
        {
          "w": "veintitrés",
          "s": 16,
          "e": 40,
          "highlight": true
        },
        {
          "w": "de",
          "s": 42,
          "e": 47
        },
        {
          "w": "diciembre,",
          "s": 49,
          "e": 85,
          "highlight": true
        }
      ]
    },
    {
      "from": 88,
      "to": 162,
      "words": [
        {
          "w": "la",
          "s": 88,
          "e": 90
        },
        {
          "w": "Asamblea",
          "s": 95,
          "e": 121
        },
        {
          "w": "eligió",
          "s": 124,
          "e": 152
        },
        {
          "w": "a",
          "s": 155,
          "e": 157
        }
      ]
    },
    {
      "from": 162,
      "to": 263,
      "words": [
        {
          "w": "Adolfo",
          "s": 162,
          "e": 186
        },
        {
          "w": "Rodríguez",
          "s": 191,
          "e": 215
        },
        {
          "w": "Saá.",
          "s": 220,
          "e": 248,
          "highlight": true
        }
      ]
    },
    {
      "from": 263,
      "to": 328,
      "words": [
        {
          "w": "Declaró",
          "s": 263,
          "e": 284
        },
        {
          "w": "el",
          "s": 285,
          "e": 287
        },
        {
          "w": "default,",
          "s": 292,
          "e": 325,
          "highlight": true
        }
      ]
    },
    {
      "from": 328,
      "to": 412,
      "words": [
        {
          "w": "pero",
          "s": 328,
          "e": 335
        },
        {
          "w": "perdió",
          "s": 340,
          "e": 354
        },
        {
          "w": "apoyo",
          "s": 359,
          "e": 373
        },
        {
          "w": "político",
          "s": 378,
          "e": 407
        }
      ]
    },
    {
      "from": 412,
      "to": 493,
      "words": [
        {
          "w": "y",
          "s": 412,
          "e": 416
        },
        {
          "w": "renunció",
          "s": 421,
          "e": 450,
          "highlight": true
        },
        {
          "w": "siete",
          "s": 452,
          "e": 469,
          "highlight": true
        },
        {
          "w": "días",
          "s": 474,
          "e": 488,
          "highlight": true
        }
      ]
    },
    {
      "from": 493,
      "to": 542,
      "words": [
        {
          "w": "después.",
          "s": 493,
          "e": 536
        }
      ]
    }
  ],
  "scene5Camano2Dias": [
    {
      "from": 10,
      "to": 53,
      "words": [
        {
          "w": "Sin",
          "s": 10,
          "e": 19
        },
        {
          "w": "Puerta",
          "s": 24,
          "e": 38,
          "highlight": true
        },
        {
          "w": "en",
          "s": 41,
          "e": 43
        },
        {
          "w": "el",
          "s": 46,
          "e": 48
        }
      ]
    },
    {
      "from": 53,
      "to": 125,
      "words": [
        {
          "w": "Senado,",
          "s": 53,
          "e": 86,
          "highlight": true
        },
        {
          "w": "el",
          "s": 89,
          "e": 91
        },
        {
          "w": "treinta",
          "s": 101,
          "e": 115,
          "highlight": true
        },
        {
          "w": "de",
          "s": 120,
          "e": 122
        }
      ]
    },
    {
      "from": 125,
      "to": 214,
      "words": [
        {
          "w": "diciembre",
          "s": 125,
          "e": 154,
          "highlight": true
        },
        {
          "w": "asumió",
          "s": 158,
          "e": 178
        },
        {
          "w": "de",
          "s": 180,
          "e": 182
        },
        {
          "w": "urgencia",
          "s": 187,
          "e": 211
        }
      ]
    },
    {
      "from": 214,
      "to": 295,
      "words": [
        {
          "w": "el",
          "s": 214,
          "e": 216
        },
        {
          "w": "titular",
          "s": 221,
          "e": 240
        },
        {
          "w": "de",
          "s": 245,
          "e": 247
        },
        {
          "w": "Diputados,",
          "s": 250,
          "e": 293,
          "highlight": true
        }
      ]
    },
    {
      "from": 295,
      "to": 401,
      "words": [
        {
          "w": "Eduardo",
          "s": 295,
          "e": 317
        },
        {
          "w": "Camaño,",
          "s": 319,
          "e": 360,
          "highlight": true
        },
        {
          "w": "que",
          "s": 362,
          "e": 365
        },
        {
          "w": "gobernó",
          "s": 370,
          "e": 398
        }
      ]
    },
    {
      "from": 401,
      "to": 486,
      "words": [
        {
          "w": "solo",
          "s": 401,
          "e": 413
        },
        {
          "w": "dos",
          "s": 422,
          "e": 432,
          "highlight": true
        },
        {
          "w": "días.",
          "s": 437,
          "e": 480,
          "highlight": true
        }
      ]
    }
  ],
  "scene6DuhaldeQuinto": [
    {
      "from": 9,
      "to": 76,
      "words": [
        {
          "w": "Recién",
          "s": 9,
          "e": 33
        },
        {
          "w": "el",
          "s": 38,
          "e": 43
        },
        {
          "w": "primero",
          "s": 50,
          "e": 67,
          "highlight": true
        },
        {
          "w": "de",
          "s": 72,
          "e": 74
        }
      ]
    },
    {
      "from": 76,
      "to": 165,
      "words": [
        {
          "w": "enero",
          "s": 76,
          "e": 96,
          "highlight": true
        },
        {
          "w": "el",
          "s": 105,
          "e": 110
        },
        {
          "w": "Congreso",
          "s": 115,
          "e": 134,
          "highlight": true
        },
        {
          "w": "eligió",
          "s": 139,
          "e": 163
        }
      ]
    },
    {
      "from": 165,
      "to": 235,
      "words": [
        {
          "w": "a",
          "s": 165,
          "e": 168
        },
        {
          "w": "Eduardo",
          "s": 170,
          "e": 192
        },
        {
          "w": "Duhalde,",
          "s": 196,
          "e": 230,
          "highlight": true
        }
      ]
    },
    {
      "from": 235,
      "to": 336,
      "words": [
        {
          "w": "el",
          "s": 235,
          "e": 240
        },
        {
          "w": "quinto",
          "s": 249,
          "e": 268,
          "highlight": true
        },
        {
          "w": "mandatario",
          "s": 273,
          "e": 312
        },
        {
          "w": "en",
          "s": 316,
          "e": 331
        }
      ]
    },
    {
      "from": 336,
      "to": 409,
      "words": [
        {
          "w": "once",
          "s": 336,
          "e": 355,
          "highlight": true
        },
        {
          "w": "días.",
          "s": 360,
          "e": 403,
          "highlight": true
        }
      ]
    }
  ],
  "scene7LeyAcefalia": [
    {
      "from": 10,
      "to": 68,
      "words": [
        {
          "w": "Todo",
          "s": 10,
          "e": 20
        },
        {
          "w": "ocurrió",
          "s": 24,
          "e": 48
        },
        {
          "w": "por",
          "s": 53,
          "e": 58
        },
        {
          "w": "la",
          "s": 60,
          "e": 63
        }
      ]
    },
    {
      "from": 68,
      "to": 132,
      "words": [
        {
          "w": "Ley",
          "s": 68,
          "e": 72,
          "highlight": true
        },
        {
          "w": "de",
          "s": 77,
          "e": 80
        },
        {
          "w": "Acefalía,",
          "s": 82,
          "e": 130,
          "highlight": true
        }
      ]
    },
    {
      "from": 132,
      "to": 178,
      "words": [
        {
          "w": "que",
          "s": 132,
          "e": 135
        },
        {
          "w": "hace",
          "s": 138,
          "e": 144
        },
        {
          "w": "saltar",
          "s": 149,
          "e": 168
        },
        {
          "w": "el",
          "s": 171,
          "e": 173
        }
      ]
    },
    {
      "from": 178,
      "to": 240,
      "words": [
        {
          "w": "mando",
          "s": 178,
          "e": 192
        },
        {
          "w": "por",
          "s": 195,
          "e": 197
        },
        {
          "w": "el",
          "s": 202,
          "e": 204
        },
        {
          "w": "Congreso",
          "s": 207,
          "e": 236,
          "highlight": true
        }
      ]
    },
    {
      "from": 240,
      "to": 322,
      "words": [
        {
          "w": "cuando",
          "s": 240,
          "e": 250
        },
        {
          "w": "faltan",
          "s": 255,
          "e": 274
        },
        {
          "w": "presidente",
          "s": 281,
          "e": 308
        },
        {
          "w": "y",
          "s": 317,
          "e": 320
        }
      ]
    },
    {
      "from": 322,
      "to": 410,
      "words": [
        {
          "w": "vicepresidente.",
          "s": 322,
          "e": 404,
          "highlight": true
        }
      ]
    }
  ]
};

export const CINCO_PRESIDENTES_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 2,
    "to": 84,
    "words": [
      {
        "w": "Once",
        "s": 2,
        "e": 22,
        "highlight": true
      },
      {
        "w": "días",
        "s": 26,
        "e": 46,
        "highlight": true
      },
      {
        "w": "que",
        "s": 50,
        "e": 55
      },
      {
        "w": "pusieron",
        "s": 60,
        "e": 79
      }
    ]
  },
  {
    "from": 84,
    "to": 166,
    "words": [
      {
        "w": "al",
        "s": 84,
        "e": 89
      },
      {
        "w": "límite",
        "s": 94,
        "e": 113
      },
      {
        "w": "las",
        "s": 118,
        "e": 122
      },
      {
        "w": "instituciones",
        "s": 127,
        "e": 161,
        "highlight": true
      }
    ]
  },
  {
    "from": 166,
    "to": 228,
    "words": [
      {
        "w": "argentinas.",
        "s": 166,
        "e": 223,
        "highlight": true
      }
    ]
  }
];
