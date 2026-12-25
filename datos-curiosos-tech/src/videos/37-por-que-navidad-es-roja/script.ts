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

export const NAVIDAD_ROJA_CONFIG = {
  id: "Tech37PorQueNavidadEsRoja",
  title: "¿Por qué la Navidad es roja?",
  fps: 60,
  totalFrames: 3430, // 57.17s @ 60fps (audio 55.20s + respiro final en BrandOutroCTA)
  cartoonVideoSrc: "cartoon/37-por-que-navidad-es-roja/cartoon-base.mp4",
  voiceover: {
    enabled: true,
    src: "audio/por-que-navidad-es-roja-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const NAVIDAD_ROJA_SCENES = {
  scene1HookBotella: {
    id: "Scene1HookBotella",
    from: 0,
    durationInFrames: 482,
    videoStartSec: 0,
    videoEndSec: 6.2,
  },
  scene2SigloXIXColores: {
    id: "Scene2SigloXIXColores",
    from: 482,
    durationInFrames: 528,
    videoStartSec: 6.2,
    videoEndSec: 12.2,
  },
  scene3Quiosco1880: {
    id: "Scene3Quiosco1880",
    from: 1010,
    durationInFrames: 362,
    videoStartSec: 12.2,
    videoEndSec: 17.7,
  },
  scene4Estudio1931: {
    id: "Scene4Estudio1931",
    from: 1372,
    durationInFrames: 572,
    videoStartSec: 17.7,
    videoEndSec: 24.2,
  },
  scene5CartelesPlaneta: {
    id: "Scene5CartelesPlaneta",
    from: 1944,
    durationInFrames: 622,
    videoStartSec: 24.2,
    videoEndSec: 30.2,
  },
  scene6ColorOficial: {
    id: "Scene6ColorOficial",
    from: 2566,
    durationInFrames: 478,
    videoStartSec: 30.2,
    videoEndSec: 35.7,
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 3044,
    durationInFrames: 386,
  },
} as const;

export const NAVIDAD_ROJA_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 177,
    "words": [
      {
        "w": "¿Vos",
        "s": 9,
        "e": 18
      },
      {
        "w": "también",
        "s": 23,
        "e": 38
      },
      {
        "w": "pensabas",
        "s": 40,
        "e": 62
      },
      {
        "w": "que",
        "s": 66,
        "e": 71
      },
      {
        "w": "lo",
        "s": 74,
        "e": 76
      },
      {
        "w": "había",
        "s": 78,
        "e": 86
      },
      {
        "w": "inventado",
        "s": 88,
        "e": 110
      },
      {
        "w": "Coca-Cola?",
        "s": 114,
        "e": 172,
        "highlight": true
      }
    ]
  }
];

export const NAVIDAD_ROJA_SUBTITLES: Record<
  Exclude<keyof typeof NAVIDAD_ROJA_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  "scene1HookBotella": [
    {
      "from": 0,
      "to": 110,
      "words": [
        {
          "w": "Casi",
          "s": 0,
          "e": 14
        },
        {
          "w": "todo",
          "s": 19,
          "e": 31
        },
        {
          "w": "el",
          "s": 34,
          "e": 43
        },
        {
          "w": "mundo",
          "s": 46,
          "e": 58
        },
        {
          "w": "jura",
          "s": 62,
          "e": 82
        },
        {
          "w": "que",
          "s": 86,
          "e": 91
        },
        {
          "w": "Papá",
          "s": 96,
          "e": 108,
          "highlight": true
        }
      ]
    },
    {
      "from": 110,
      "to": 206,
      "words": [
        {
          "w": "Noel",
          "s": 110,
          "e": 125,
          "highlight": true
        },
        {
          "w": "se",
          "s": 130,
          "e": 134
        },
        {
          "w": "viste",
          "s": 139,
          "e": 149
        },
        {
          "w": "de",
          "s": 154,
          "e": 158
        },
        {
          "w": "rojo",
          "s": 163,
          "e": 178,
          "highlight": true
        },
        {
          "w": "porque",
          "s": 182,
          "e": 197
        },
        {
          "w": "lo",
          "s": 199,
          "e": 202
        }
      ]
    },
    {
      "from": 206,
      "to": 403,
      "words": [
        {
          "w": "inventó",
          "s": 206,
          "e": 226,
          "highlight": true
        },
        {
          "w": "Coca-Cola.",
          "s": 230,
          "e": 293,
          "highlight": true
        },
        {
          "w": "Pero",
          "s": 295,
          "e": 317
        },
        {
          "w": "esa",
          "s": 326,
          "e": 341
        },
        {
          "w": "historia",
          "s": 350,
          "e": 374
        },
        {
          "w": "no",
          "s": 382,
          "e": 389
        },
        {
          "w": "es",
          "s": 394,
          "e": 398
        }
      ]
    },
    {
      "from": 403,
      "to": 482,
      "words": [
        {
          "w": "del",
          "s": 403,
          "e": 408
        },
        {
          "w": "todo",
          "s": 413,
          "e": 422
        },
        {
          "w": "cierta.",
          "s": 427,
          "e": 470,
          "highlight": true
        }
      ]
    }
  ],
  "scene2SigloXIXColores": [
    {
      "from": 0,
      "to": 137,
      "words": [
        {
          "w": "En",
          "s": 8,
          "e": 12
        },
        {
          "w": "el",
          "s": 15,
          "e": 17
        },
        {
          "w": "siglo",
          "s": 22,
          "e": 32
        },
        {
          "w": "diecinueve,",
          "s": 36,
          "e": 80,
          "highlight": true
        },
        {
          "w": "las",
          "s": 84,
          "e": 89
        },
        {
          "w": "ilustraciones",
          "s": 94,
          "e": 128
        },
        {
          "w": "de",
          "s": 130,
          "e": 132
        }
      ]
    },
    {
      "from": 137,
      "to": 303,
      "words": [
        {
          "w": "Papá",
          "s": 137,
          "e": 149,
          "highlight": true
        },
        {
          "w": "Noel",
          "s": 152,
          "e": 176,
          "highlight": true
        },
        {
          "w": "eran",
          "s": 180,
          "e": 195
        },
        {
          "w": "un",
          "s": 202,
          "e": 209
        },
        {
          "w": "caos:",
          "s": 214,
          "e": 262,
          "highlight": true
        },
        {
          "w": "lo",
          "s": 264,
          "e": 267
        },
        {
          "w": "dibujaban",
          "s": 272,
          "e": 300
        }
      ]
    },
    {
      "from": 303,
      "to": 478,
      "words": [
        {
          "w": "con",
          "s": 303,
          "e": 305
        },
        {
          "w": "traje",
          "s": 310,
          "e": 329
        },
        {
          "w": "verde,",
          "s": 334,
          "e": 372,
          "highlight": true
        },
        {
          "w": "azul,",
          "s": 380,
          "e": 416,
          "highlight": true
        },
        {
          "w": "marrón",
          "s": 418,
          "e": 444,
          "highlight": true
        },
        {
          "w": "y",
          "s": 454,
          "e": 459
        },
        {
          "w": "hasta",
          "s": 461,
          "e": 473
        }
      ]
    },
    {
      "from": 478,
      "to": 528,
      "words": [
        {
          "w": "violeta.",
          "s": 478,
          "e": 512,
          "highlight": true
        }
      ]
    }
  ],
  "scene3Quiosco1880": [
    {
      "from": 0,
      "to": 171,
      "words": [
        {
          "w": "Incluso",
          "s": 12,
          "e": 36
        },
        {
          "w": "mucho",
          "s": 46,
          "e": 65
        },
        {
          "w": "antes",
          "s": 70,
          "e": 84,
          "highlight": true
        },
        {
          "w": "de",
          "s": 87,
          "e": 89
        },
        {
          "w": "la",
          "s": 92,
          "e": 94
        },
        {
          "w": "famosa",
          "s": 99,
          "e": 116,
          "highlight": true
        },
        {
          "w": "publicidad,",
          "s": 118,
          "e": 166
        }
      ]
    },
    {
      "from": 171,
      "to": 298,
      "words": [
        {
          "w": "ya",
          "s": 171,
          "e": 176
        },
        {
          "w": "había",
          "s": 180,
          "e": 190
        },
        {
          "w": "portadas",
          "s": 195,
          "e": 219,
          "highlight": true
        },
        {
          "w": "de",
          "s": 224,
          "e": 226
        },
        {
          "w": "revistas",
          "s": 228,
          "e": 257,
          "highlight": true
        },
        {
          "w": "donde",
          "s": 262,
          "e": 272
        },
        {
          "w": "salía",
          "s": 276,
          "e": 291
        }
      ]
    },
    {
      "from": 298,
      "to": 362,
      "words": [
        {
          "w": "vestido",
          "s": 298,
          "e": 315
        },
        {
          "w": "de",
          "s": 317,
          "e": 320
        },
        {
          "w": "rojo.",
          "s": 324,
          "e": 344,
          "highlight": true
        }
      ]
    }
  ],
  "scene4Estudio1931": [
    {
      "from": 0,
      "to": 169,
      "words": [
        {
          "w": "¿Entonces",
          "s": 15,
          "e": 49
        },
        {
          "w": "qué",
          "s": 63,
          "e": 73
        },
        {
          "w": "hizo",
          "s": 75,
          "e": 87
        },
        {
          "w": "Coca-Cola",
          "s": 92,
          "e": 121,
          "highlight": true
        },
        {
          "w": "en",
          "s": 123,
          "e": 126
        },
        {
          "w": "mil",
          "s": 130,
          "e": 135
        },
        {
          "w": "novecientos",
          "s": 138,
          "e": 164
        }
      ]
    },
    {
      "from": 169,
      "to": 322,
      "words": [
        {
          "w": "treinta",
          "s": 169,
          "e": 183,
          "highlight": true
        },
        {
          "w": "y",
          "s": 188,
          "e": 190
        },
        {
          "w": "uno?",
          "s": 193,
          "e": 241,
          "highlight": true
        },
        {
          "w": "No",
          "s": 246,
          "e": 250
        },
        {
          "w": "inventó",
          "s": 255,
          "e": 272,
          "highlight": true
        },
        {
          "w": "el",
          "s": 274,
          "e": 279
        },
        {
          "w": "color,",
          "s": 289,
          "e": 318
        }
      ]
    },
    {
      "from": 322,
      "to": 440,
      "words": [
        {
          "w": "pero",
          "s": 322,
          "e": 330
        },
        {
          "w": "contrató",
          "s": 332,
          "e": 361
        },
        {
          "w": "a",
          "s": 363,
          "e": 366
        },
        {
          "w": "un",
          "s": 368,
          "e": 370
        },
        {
          "w": "ilustrador",
          "s": 375,
          "e": 409,
          "highlight": true
        },
        {
          "w": "para",
          "s": 414,
          "e": 423
        },
        {
          "w": "hacer",
          "s": 428,
          "e": 438
        }
      ]
    },
    {
      "from": 440,
      "to": 572,
      "words": [
        {
          "w": "la",
          "s": 440,
          "e": 442
        },
        {
          "w": "versión",
          "s": 447,
          "e": 466
        },
        {
          "w": "más",
          "s": 481,
          "e": 495
        },
        {
          "w": "famosa",
          "s": 500,
          "e": 524,
          "highlight": true
        },
        {
          "w": "del",
          "s": 529,
          "e": 534
        },
        {
          "w": "mundo.",
          "s": 538,
          "e": 558,
          "highlight": true
        }
      ]
    }
  ],
  "scene5CartelesPlaneta": [
    {
      "from": 0,
      "to": 168,
      "words": [
        {
          "w": "Crearon",
          "s": 10,
          "e": 34
        },
        {
          "w": "a",
          "s": 38,
          "e": 41
        },
        {
          "w": "un",
          "s": 43,
          "e": 48
        },
        {
          "w": "abuelo",
          "s": 53,
          "e": 67
        },
        {
          "w": "alegre,",
          "s": 77,
          "e": 110,
          "highlight": true
        },
        {
          "w": "barbudo,",
          "s": 118,
          "e": 154
        },
        {
          "w": "con",
          "s": 158,
          "e": 163
        }
      ]
    },
    {
      "from": 168,
      "to": 324,
      "words": [
        {
          "w": "traje",
          "s": 168,
          "e": 182
        },
        {
          "w": "rojo",
          "s": 192,
          "e": 206,
          "highlight": true
        },
        {
          "w": "brillante",
          "s": 211,
          "e": 240,
          "highlight": true
        },
        {
          "w": "y",
          "s": 245,
          "e": 247
        },
        {
          "w": "cinturón",
          "s": 250,
          "e": 278
        },
        {
          "w": "negro,",
          "s": 286,
          "e": 317,
          "highlight": true
        },
        {
          "w": "y",
          "s": 319,
          "e": 322
        }
      ]
    },
    {
      "from": 324,
      "to": 492,
      "words": [
        {
          "w": "lo",
          "s": 324,
          "e": 326
        },
        {
          "w": "pusieron",
          "s": 331,
          "e": 350
        },
        {
          "w": "en",
          "s": 355,
          "e": 365
        },
        {
          "w": "millones",
          "s": 374,
          "e": 398,
          "highlight": true
        },
        {
          "w": "de",
          "s": 403,
          "e": 408
        },
        {
          "w": "carteles,",
          "s": 418,
          "e": 461,
          "highlight": true
        },
        {
          "w": "diarios",
          "s": 466,
          "e": 490
        }
      ]
    },
    {
      "from": 492,
      "to": 622,
      "words": [
        {
          "w": "y",
          "s": 492,
          "e": 494
        },
        {
          "w": "revistas",
          "s": 499,
          "e": 523,
          "highlight": true
        },
        {
          "w": "por",
          "s": 533,
          "e": 542
        },
        {
          "w": "todo",
          "s": 552,
          "e": 566
        },
        {
          "w": "el",
          "s": 569,
          "e": 571
        },
        {
          "w": "planeta.",
          "s": 576,
          "e": 614,
          "highlight": true
        }
      ]
    }
  ],
  "scene6ColorOficial": [
    {
      "from": 0,
      "to": 146,
      "words": [
        {
          "w": "Fue",
          "s": 7,
          "e": 16
        },
        {
          "w": "tan",
          "s": 26,
          "e": 36
        },
        {
          "w": "exitoso",
          "s": 45,
          "e": 74,
          "highlight": true
        },
        {
          "w": "que",
          "s": 84,
          "e": 88
        },
        {
          "w": "todas",
          "s": 103,
          "e": 117
        },
        {
          "w": "las",
          "s": 122,
          "e": 127
        },
        {
          "w": "demás",
          "s": 132,
          "e": 141
        }
      ]
    },
    {
      "from": 146,
      "to": 276,
      "words": [
        {
          "w": "versiones",
          "s": 146,
          "e": 170
        },
        {
          "w": "se",
          "s": 172,
          "e": 175
        },
        {
          "w": "olvidaron",
          "s": 177,
          "e": 208,
          "highlight": true
        },
        {
          "w": "y",
          "s": 223,
          "e": 225
        },
        {
          "w": "el",
          "s": 228,
          "e": 232
        },
        {
          "w": "rojo",
          "s": 237,
          "e": 256,
          "highlight": true
        },
        {
          "w": "quedó",
          "s": 261,
          "e": 273
        }
      ]
    },
    {
      "from": 276,
      "to": 408,
      "words": [
        {
          "w": "grabado",
          "s": 276,
          "e": 295
        },
        {
          "w": "para",
          "s": 300,
          "e": 309
        },
        {
          "w": "siempre",
          "s": 319,
          "e": 343
        },
        {
          "w": "como",
          "s": 348,
          "e": 352
        },
        {
          "w": "el",
          "s": 355,
          "e": 357
        },
        {
          "w": "color",
          "s": 362,
          "e": 376
        },
        {
          "w": "oficial",
          "s": 381,
          "e": 405,
          "highlight": true
        }
      ]
    },
    {
      "from": 408,
      "to": 478,
      "words": [
        {
          "w": "de",
          "s": 408,
          "e": 410
        },
        {
          "w": "la",
          "s": 415,
          "e": 417
        },
        {
          "w": "Navidad.",
          "s": 420,
          "e": 468,
          "highlight": true
        }
      ]
    }
  ]
};
