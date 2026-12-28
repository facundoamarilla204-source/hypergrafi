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

export const GATO_VIDAS_CONFIG = {
  id: "Tech48MitoSieteVidasGato",
  coverId: "Tech48GatoCover",
  title: "¿Por qué dicen que los gatos tienen 7 vidas?",
  fps: 60,
  totalFrames: 3710, // 61.83s @ 60fps (audio 59.68s + respiro final en BrandOutroCTA)
  defaultCoverFrames: 2,
  cartoonVideoSrc: "cartoon/48-mito-siete-vidas-gato/cartoon-base.mp4",
  coverImageSrc: "cartoon/48-mito-siete-vidas-gato/cover-3d.png",
  voiceover: {
    enabled: true,
    src: "audio/mito-siete-vidas-gato-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const GATO_VIDAS_SCENES = {
  scene1HookMito: {
    id: "Scene1HookMito",
    from: 0,
    durationInFrames: 538,
    videoStartSec: 0,
    videoEndSec: 7,
  },
  scene2ReflejoAereo: {
    id: "Scene2ReflejoAereo",
    from: 538,
    durationInFrames: 499,
    videoStartSec: 7,
    videoEndSec: 14,
  },
  scene3SieteVsNueve: {
    id: "Scene3SieteVsNueve",
    from: 1037,
    durationInFrames: 562,
    videoStartSec: 14,
    videoEndSec: 21,
  },
  scene4CalleNoche: {
    id: "Scene4CalleNoche",
    from: 1599,
    durationInFrames: 468,
    videoStartSec: 21,
    videoEndSec: 28,
  },
  scene5RiesgosReales: {
    id: "Scene5RiesgosReales",
    from: 2067,
    durationInFrames: 409,
    videoStartSec: 28,
    videoEndSec: 35,
  },
  scene6BalconAlto: {
    id: "Scene6BalconAlto",
    from: 2476,
    durationInFrames: 354,
    videoStartSec: 35,
    videoEndSec: 42,
  },
  scene7UnaSolaVida: {
    id: "Scene7UnaSolaVida",
    from: 2830,
    durationInFrames: 416,
    videoStartSec: 42,
    videoEndSec: 49,
  },
  scene8OutroCTA: {
    id: "Scene8OutroCTA",
    from: 3246,
    durationInFrames: 464,
    videoStartSec: 0,
    videoEndSec: 5,
  },
} as const;

export const GATO_VIDAS_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 191,
    "words": [
      {
        "w": "¿En",
        "s": 8,
        "e": 13
      },
      {
        "w": "tu",
        "s": 18,
        "e": 23
      },
      {
        "w": "país",
        "s": 28,
        "e": 37
      },
      {
        "w": "dicen",
        "s": 42,
        "e": 61
      },
      {
        "w": "siete",
        "s": 71,
        "e": 90,
        "highlight": true
      },
      {
        "w": "o",
        "s": 104,
        "e": 109
      },
      {
        "w": "nueve",
        "s": 119,
        "e": 133,
        "highlight": true
      },
      {
        "w": "vidas?",
        "s": 138,
        "e": 176,
        "highlight": true
      }
    ]
  }
];

export const GATO_VIDAS_SUBTITLES: Record<
  Exclude<keyof typeof GATO_VIDAS_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  "scene1HookMito": [
    {
      "from": 0,
      "to": 86,
      "words": [
        {
          "w": "¿De",
          "s": 0,
          "e": 7
        },
        {
          "w": "dónde",
          "s": 10,
          "e": 22
        },
        {
          "w": "salió",
          "s": 24,
          "e": 38
        },
        {
          "w": "el",
          "s": 43,
          "e": 46
        },
        {
          "w": "mito",
          "s": 48,
          "e": 67,
          "highlight": true
        },
        {
          "w": "de",
          "s": 70,
          "e": 72
        },
        {
          "w": "que",
          "s": 77,
          "e": 82
        }
      ]
    },
    {
      "from": 86,
      "to": 278,
      "words": [
        {
          "w": "los",
          "s": 86,
          "e": 91
        },
        {
          "w": "gatos",
          "s": 96,
          "e": 115,
          "highlight": true
        },
        {
          "w": "tienen",
          "s": 120,
          "e": 130
        },
        {
          "w": "siete",
          "s": 134,
          "e": 149,
          "highlight": true
        },
        {
          "w": "vidas?",
          "s": 154,
          "e": 192,
          "highlight": true
        },
        {
          "w": "Spoiler:",
          "s": 206,
          "e": 259
        },
        {
          "w": "no",
          "s": 264,
          "e": 274
        }
      ]
    },
    {
      "from": 278,
      "to": 401,
      "words": [
        {
          "w": "es",
          "s": 278,
          "e": 288
        },
        {
          "w": "un",
          "s": 290,
          "e": 293
        },
        {
          "w": "dato",
          "s": 300,
          "e": 307
        },
        {
          "w": "biológico,",
          "s": 310,
          "e": 360
        },
        {
          "w": "es",
          "s": 365,
          "e": 370
        },
        {
          "w": "una",
          "s": 374,
          "e": 379
        },
        {
          "w": "mezcla",
          "s": 384,
          "e": 398
        }
      ]
    },
    {
      "from": 401,
      "to": 538,
      "words": [
        {
          "w": "de",
          "s": 401,
          "e": 403
        },
        {
          "w": "física",
          "s": 408,
          "e": 432,
          "highlight": true
        },
        {
          "w": "real",
          "s": 437,
          "e": 456
        },
        {
          "w": "y",
          "s": 461,
          "e": 463
        },
        {
          "w": "superstición.",
          "s": 466,
          "e": 528,
          "highlight": true
        }
      ]
    }
  ],
  "scene2ReflejoAereo": [
    {
      "from": 0,
      "to": 172,
      "words": [
        {
          "w": "Primero,",
          "s": 9,
          "e": 48
        },
        {
          "w": "su",
          "s": 52,
          "e": 57
        },
        {
          "w": "cuerpo",
          "s": 62,
          "e": 81
        },
        {
          "w": "es",
          "s": 86,
          "e": 91
        },
        {
          "w": "un",
          "s": 93,
          "e": 96
        },
        {
          "w": "resorte:",
          "s": 103,
          "e": 148,
          "highlight": true
        },
        {
          "w": "tienen",
          "s": 151,
          "e": 168
        }
      ]
    },
    {
      "from": 172,
      "to": 307,
      "words": [
        {
          "w": "una",
          "s": 172,
          "e": 177
        },
        {
          "w": "columna",
          "s": 187,
          "e": 201
        },
        {
          "w": "súper",
          "s": 211,
          "e": 230
        },
        {
          "w": "flexible",
          "s": 235,
          "e": 268,
          "highlight": true
        },
        {
          "w": "y",
          "s": 273,
          "e": 278
        },
        {
          "w": "un",
          "s": 283,
          "e": 288
        },
        {
          "w": "oído",
          "s": 290,
          "e": 302,
          "highlight": true
        }
      ]
    },
    {
      "from": 307,
      "to": 396,
      "words": [
        {
          "w": "interno",
          "s": 307,
          "e": 326
        },
        {
          "w": "que",
          "s": 331,
          "e": 336
        },
        {
          "w": "los",
          "s": 340,
          "e": 345
        },
        {
          "w": "ayuda",
          "s": 350,
          "e": 360
        },
        {
          "w": "a",
          "s": 362,
          "e": 364
        },
        {
          "w": "girar",
          "s": 369,
          "e": 384,
          "highlight": true
        },
        {
          "w": "en",
          "s": 388,
          "e": 393
        }
      ]
    },
    {
      "from": 396,
      "to": 499,
      "words": [
        {
          "w": "el",
          "s": 396,
          "e": 398
        },
        {
          "w": "aire",
          "s": 403,
          "e": 417
        },
        {
          "w": "para",
          "s": 422,
          "e": 432
        },
        {
          "w": "caer",
          "s": 436,
          "e": 446
        },
        {
          "w": "de",
          "s": 451,
          "e": 456
        },
        {
          "w": "patas.",
          "s": 460,
          "e": 484,
          "highlight": true
        }
      ]
    }
  ],
  "scene3SieteVsNueve": [
    {
      "from": 0,
      "to": 129,
      "words": [
        {
          "w": "A",
          "s": 14,
          "e": 19
        },
        {
          "w": "eso",
          "s": 29,
          "e": 38
        },
        {
          "w": "sumale",
          "s": 43,
          "e": 62
        },
        {
          "w": "el",
          "s": 67,
          "e": 72
        },
        {
          "w": "peso",
          "s": 77,
          "e": 86
        },
        {
          "w": "cultural",
          "s": 91,
          "e": 115
        },
        {
          "w": "del",
          "s": 120,
          "e": 125
        }
      ]
    },
    {
      "from": 129,
      "to": 283,
      "words": [
        {
          "w": "número",
          "s": 129,
          "e": 144
        },
        {
          "w": "siete:",
          "s": 149,
          "e": 192,
          "highlight": true
        },
        {
          "w": "durante",
          "s": 197,
          "e": 216
        },
        {
          "w": "siglos",
          "s": 221,
          "e": 245
        },
        {
          "w": "se",
          "s": 249,
          "e": 254
        },
        {
          "w": "usó",
          "s": 259,
          "e": 269
        },
        {
          "w": "como",
          "s": 273,
          "e": 278
        }
      ]
    },
    {
      "from": 283,
      "to": 422,
      "words": [
        {
          "w": "símbolo",
          "s": 283,
          "e": 302
        },
        {
          "w": "de",
          "s": 307,
          "e": 312
        },
        {
          "w": "plenitud",
          "s": 317,
          "e": 350,
          "highlight": true
        },
        {
          "w": "o",
          "s": 355,
          "e": 360
        },
        {
          "w": "misterio,",
          "s": 362,
          "e": 408,
          "highlight": true
        },
        {
          "w": "y",
          "s": 413,
          "e": 415
        },
        {
          "w": "en",
          "s": 416,
          "e": 418
        }
      ]
    },
    {
      "from": 422,
      "to": 562,
      "words": [
        {
          "w": "otros",
          "s": 422,
          "e": 437
        },
        {
          "w": "países",
          "s": 441,
          "e": 465
        },
        {
          "w": "directamente",
          "s": 475,
          "e": 504
        },
        {
          "w": "dicen",
          "s": 509,
          "e": 523
        },
        {
          "w": "nueve.",
          "s": 525,
          "e": 547,
          "highlight": true
        }
      ]
    }
  ],
  "scene4CalleNoche": [
    {
      "from": 0,
      "to": 100,
      "words": [
        {
          "w": "En",
          "s": 14,
          "e": 19
        },
        {
          "w": "la",
          "s": 23,
          "e": 26
        },
        {
          "w": "calle,",
          "s": 28,
          "e": 62
        },
        {
          "w": "ver",
          "s": 67,
          "e": 71
        },
        {
          "w": "a",
          "s": 74,
          "e": 76
        },
        {
          "w": "un",
          "s": 79,
          "e": 81
        },
        {
          "w": "gato",
          "s": 83,
          "e": 95
        }
      ]
    },
    {
      "from": 100,
      "to": 232,
      "words": [
        {
          "w": "escabullirse",
          "s": 100,
          "e": 134
        },
        {
          "w": "de",
          "s": 136,
          "e": 139
        },
        {
          "w": "noche,",
          "s": 143,
          "e": 177,
          "highlight": true
        },
        {
          "w": "saltar",
          "s": 184,
          "e": 201,
          "highlight": true
        },
        {
          "w": "de",
          "s": 203,
          "e": 206
        },
        {
          "w": "un",
          "s": 208,
          "e": 211
        },
        {
          "w": "muro",
          "s": 215,
          "e": 230
        }
      ]
    },
    {
      "from": 232,
      "to": 383,
      "words": [
        {
          "w": "y",
          "s": 232,
          "e": 235
        },
        {
          "w": "reaparecer",
          "s": 239,
          "e": 268
        },
        {
          "w": "intacto",
          "s": 275,
          "e": 304,
          "highlight": true
        },
        {
          "w": "alimentó",
          "s": 311,
          "e": 340
        },
        {
          "w": "la",
          "s": 343,
          "e": 345
        },
        {
          "w": "fama",
          "s": 350,
          "e": 364
        },
        {
          "w": "de",
          "s": 369,
          "e": 374
        }
      ]
    },
    {
      "from": 383,
      "to": 468,
      "words": [
        {
          "w": "invencible.",
          "s": 383,
          "e": 465,
          "highlight": true
        }
      ]
    }
  ],
  "scene5RiesgosReales": [
    {
      "from": 0,
      "to": 129,
      "words": [
        {
          "w": "Pero",
          "s": 2,
          "e": 11
        },
        {
          "w": "ojo:",
          "s": 16,
          "e": 50
        },
        {
          "w": "el",
          "s": 55,
          "e": 59
        },
        {
          "w": "mito",
          "s": 64,
          "e": 83,
          "highlight": true
        },
        {
          "w": "también",
          "s": 86,
          "e": 107
        },
        {
          "w": "tiene",
          "s": 112,
          "e": 122
        },
        {
          "w": "un",
          "s": 124,
          "e": 127
        }
      ]
    },
    {
      "from": 129,
      "to": 285,
      "words": [
        {
          "w": "lado",
          "s": 129,
          "e": 136
        },
        {
          "w": "peligroso.",
          "s": 141,
          "e": 187,
          "highlight": true
        },
        {
          "w": "No",
          "s": 199,
          "e": 203
        },
        {
          "w": "son",
          "s": 208,
          "e": 213
        },
        {
          "w": "inmunes",
          "s": 218,
          "e": 237
        },
        {
          "w": "a",
          "s": 239,
          "e": 242
        },
        {
          "w": "autos,",
          "s": 247,
          "e": 280,
          "highlight": true
        }
      ]
    },
    {
      "from": 285,
      "to": 409,
      "words": [
        {
          "w": "enfermedades",
          "s": 285,
          "e": 328,
          "highlight": true
        },
        {
          "w": "ni",
          "s": 333,
          "e": 338
        },
        {
          "w": "caídas",
          "s": 343,
          "e": 362,
          "highlight": true
        },
        {
          "w": "graves.",
          "s": 367,
          "e": 403,
          "highlight": true
        }
      ]
    }
  ],
  "scene6BalconAlto": [
    {
      "from": 0,
      "to": 145,
      "words": [
        {
          "w": "De",
          "s": 6,
          "e": 10
        },
        {
          "w": "hecho,",
          "s": 15,
          "e": 39
        },
        {
          "w": "las",
          "s": 44,
          "e": 49
        },
        {
          "w": "caídas",
          "s": 54,
          "e": 73,
          "highlight": true
        },
        {
          "w": "desde",
          "s": 78,
          "e": 87
        },
        {
          "w": "alturas",
          "s": 92,
          "e": 106,
          "highlight": true
        },
        {
          "w": "extremas",
          "s": 111,
          "e": 140,
          "highlight": true
        }
      ]
    },
    {
      "from": 145,
      "to": 306,
      "words": [
        {
          "w": "lastiman",
          "s": 145,
          "e": 174,
          "highlight": true
        },
        {
          "w": "feo",
          "s": 183,
          "e": 202
        },
        {
          "w": "o",
          "s": 212,
          "e": 217
        },
        {
          "w": "matan,",
          "s": 222,
          "e": 255,
          "highlight": true
        },
        {
          "w": "por",
          "s": 260,
          "e": 265
        },
        {
          "w": "más",
          "s": 270,
          "e": 274
        },
        {
          "w": "reflejos",
          "s": 279,
          "e": 303
        }
      ]
    },
    {
      "from": 306,
      "to": 354,
      "words": [
        {
          "w": "que",
          "s": 306,
          "e": 308
        },
        {
          "w": "tengan.",
          "s": 313,
          "e": 346
        }
      ]
    }
  ],
  "scene7UnaSolaVida": [
    {
      "from": 0,
      "to": 175,
      "words": [
        {
          "w": "Así",
          "s": 7,
          "e": 21
        },
        {
          "w": "que",
          "s": 26,
          "e": 36
        },
        {
          "w": "tienen",
          "s": 50,
          "e": 69
        },
        {
          "w": "una",
          "s": 79,
          "e": 93
        },
        {
          "w": "sola",
          "s": 98,
          "e": 112,
          "highlight": true
        },
        {
          "w": "vida,",
          "s": 117,
          "e": 151,
          "highlight": true
        },
        {
          "w": "igual",
          "s": 156,
          "e": 170
        }
      ]
    },
    {
      "from": 175,
      "to": 309,
      "words": [
        {
          "w": "que",
          "s": 175,
          "e": 180
        },
        {
          "w": "nosotros…",
          "s": 184,
          "e": 232
        },
        {
          "w": "solo",
          "s": 235,
          "e": 247
        },
        {
          "w": "que",
          "s": 252,
          "e": 256
        },
        {
          "w": "con",
          "s": 261,
          "e": 266
        },
        {
          "w": "una",
          "s": 268,
          "e": 271
        },
        {
          "w": "agilidad",
          "s": 276,
          "e": 304,
          "highlight": true
        }
      ]
    },
    {
      "from": 309,
      "to": 416,
      "words": [
        {
          "w": "que",
          "s": 309,
          "e": 314
        },
        {
          "w": "parece",
          "s": 321,
          "e": 333
        },
        {
          "w": "truco",
          "s": 343,
          "e": 362
        },
        {
          "w": "de",
          "s": 364,
          "e": 367
        },
        {
          "w": "magia.",
          "s": 372,
          "e": 408,
          "highlight": true
        }
      ]
    }
  ]
};
