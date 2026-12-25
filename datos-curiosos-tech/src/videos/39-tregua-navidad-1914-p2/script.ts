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

export const TREGUA_P2_CONFIG = {
  id: "Tech39TreguaNavidadP2",
  title: "La Tregua de Navidad de 1914 (Parte 2)",
  fps: 60,
  totalFrames: 4080, // 68.00s @ 60fps (audio 66.08s + respiro final en BrandOutroCTA)
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/39-tregua-navidad-1914-p2/cartoon-base.mp4",
  voiceover: {
    enabled: true,
    src: "audio/tregua-navidad-1914-p2-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const TREGUA_P2_SCENES = {
  scene1ElEncuentro: {
    id: "Scene1ElEncuentro",
    from: 0,
    durationInFrames: 643,
    previewImageSrc: "cartoon/39-tregua-navidad-1914-p2/s1.png",
    videoStartSec: 0,
    videoEndSec: 7,
  },
  scene2SinBandos: {
    id: "Scene2SinBandos",
    from: 643,
    durationInFrames: 484,
    previewImageSrc: "cartoon/39-tregua-navidad-1914-p2/s2.png",
    videoStartSec: 7,
    videoEndSec: 14,
  },
  scene3IntercambioFotos: {
    id: "Scene3IntercambioFotos",
    from: 1127,
    durationInFrames: 472,
    previewImageSrc: "cartoon/39-tregua-navidad-1914-p2/s3.png",
    videoStartSec: 14,
    videoEndSec: 21,
  },
  scene4PelotaArcos: {
    id: "Scene4PelotaArcos",
    from: 1599,
    durationInFrames: 499,
    previewImageSrc: "cartoon/39-tregua-navidad-1914-p2/s4.png",
    videoStartSec: 21,
    videoEndSec: 28,
  },
  scene5PartidoNieve: {
    id: "Scene5PartidoNieve",
    from: 2098,
    durationInFrames: 504,
    previewImageSrc: "cartoon/39-tregua-navidad-1914-p2/s5.png",
    videoStartSec: 28,
    videoEndSec: 35,
  },
  scene6FinDeLaTregua: {
    id: "Scene6FinDeLaTregua",
    from: 2602,
    durationInFrames: 433,
    previewImageSrc: "cartoon/39-tregua-navidad-1914-p2/s6.png",
    videoStartSec: 35,
    videoEndSec: 42,
  },
  scene7PelotaYVela: {
    id: "Scene7PelotaYVela",
    from: 3035,
    durationInFrames: 635,
    previewImageSrc: "cartoon/39-tregua-navidad-1914-p2/s7.png",
    videoStartSec: 42,
    videoEndSec: 50,
  },
  scene8OutroCTA: {
    id: "Scene8OutroCTA",
    from: 3670,
    durationInFrames: 410,
    previewImageSrc: "cartoon/39-tregua-navidad-1914-p2/s7.png",
    videoStartSec: 45,
    videoEndSec: 50,
  },
} as const;

export const TREGUA_P2_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 146,
    "words": [
      {
        "w": "¿Conocías",
        "s": 26,
        "e": 50
      },
      {
        "w": "esta",
        "s": 55,
        "e": 64
      },
      {
        "w": "historia",
        "s": 72,
        "e": 84,
        "highlight": true
      },
      {
        "w": "real?",
        "s": 88,
        "e": 141,
        "highlight": true
      }
    ]
  }
];

export const TREGUA_P2_SUBTITLES: Record<
  Exclude<keyof typeof TREGUA_P2_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  "scene1ElEncuentro": [
    {
      "from": 0,
      "to": 211,
      "words": [
        {
          "w": "Nochebuena",
          "s": 0,
          "e": 30
        },
        {
          "w": "de",
          "s": 34,
          "e": 41
        },
        {
          "w": "mil",
          "s": 43,
          "e": 54
        },
        {
          "w": "novecientos",
          "s": 58,
          "e": 96
        },
        {
          "w": "catorce.",
          "s": 101,
          "e": 173,
          "highlight": true
        },
        {
          "w": "Dos",
          "s": 178,
          "e": 182
        },
        {
          "w": "soldados",
          "s": 190,
          "e": 206
        }
      ]
    },
    {
      "from": 211,
      "to": 408,
      "words": [
        {
          "w": "enemigos",
          "s": 211,
          "e": 245,
          "highlight": true
        },
        {
          "w": "están",
          "s": 250,
          "e": 264
        },
        {
          "w": "frente",
          "s": 269,
          "e": 288,
          "highlight": true
        },
        {
          "w": "a",
          "s": 290,
          "e": 292
        },
        {
          "w": "frente,",
          "s": 293,
          "e": 336,
          "highlight": true
        },
        {
          "w": "desarmados,",
          "s": 341,
          "e": 394
        },
        {
          "w": "en",
          "s": 398,
          "e": 403
        }
      ]
    },
    {
      "from": 408,
      "to": 516,
      "words": [
        {
          "w": "medio",
          "s": 408,
          "e": 418
        },
        {
          "w": "de",
          "s": 420,
          "e": 422
        },
        {
          "w": "la",
          "s": 427,
          "e": 430
        },
        {
          "w": "nieve...",
          "s": 432,
          "e": 490
        },
        {
          "w": "y",
          "s": 494,
          "e": 497
        },
        {
          "w": "en",
          "s": 499,
          "e": 504
        },
        {
          "w": "vez",
          "s": 509,
          "e": 514
        }
      ]
    },
    {
      "from": 516,
      "to": 643,
      "words": [
        {
          "w": "de",
          "s": 516,
          "e": 518
        },
        {
          "w": "pelear,",
          "s": 523,
          "e": 571
        },
        {
          "w": "se",
          "s": 576,
          "e": 581
        },
        {
          "w": "dan",
          "s": 586,
          "e": 590
        },
        {
          "w": "la",
          "s": 595,
          "e": 600
        },
        {
          "w": "mano.",
          "s": 605,
          "e": 619,
          "highlight": true
        }
      ]
    }
  ],
  "scene2SinBandos": [
    {
      "from": 0,
      "to": 156,
      "words": [
        {
          "w": "Al",
          "s": 24,
          "e": 29
        },
        {
          "w": "ver",
          "s": 34,
          "e": 39
        },
        {
          "w": "eso,",
          "s": 46,
          "e": 67
        },
        {
          "w": "cientos",
          "s": 72,
          "e": 96,
          "highlight": true
        },
        {
          "w": "de",
          "s": 101,
          "e": 103
        },
        {
          "w": "soldados",
          "s": 106,
          "e": 130
        },
        {
          "w": "salieron",
          "s": 135,
          "e": 154
        }
      ]
    },
    {
      "from": 156,
      "to": 312,
      "words": [
        {
          "w": "de",
          "s": 156,
          "e": 159
        },
        {
          "w": "ambas",
          "s": 163,
          "e": 178
        },
        {
          "w": "trincheras.",
          "s": 183,
          "e": 221
        },
        {
          "w": "Por",
          "s": 250,
          "e": 259
        },
        {
          "w": "primera",
          "s": 264,
          "e": 288,
          "highlight": true
        },
        {
          "w": "vez",
          "s": 293,
          "e": 298
        },
        {
          "w": "en",
          "s": 303,
          "e": 307
        }
      ]
    },
    {
      "from": 312,
      "to": 484,
      "words": [
        {
          "w": "meses,",
          "s": 312,
          "e": 346
        },
        {
          "w": "no",
          "s": 348,
          "e": 351
        },
        {
          "w": "había",
          "s": 355,
          "e": 365
        },
        {
          "w": "bandos",
          "s": 370,
          "e": 399,
          "highlight": true
        },
        {
          "w": "ni",
          "s": 408,
          "e": 413
        },
        {
          "w": "disparos.",
          "s": 420,
          "e": 473,
          "highlight": true
        }
      ]
    }
  ],
  "scene3IntercambioFotos": [
    {
      "from": 0,
      "to": 157,
      "words": [
        {
          "w": "Empezaron",
          "s": 11,
          "e": 35
        },
        {
          "w": "a",
          "s": 37,
          "e": 39
        },
        {
          "w": "intercambiar",
          "s": 47,
          "e": 73,
          "highlight": true
        },
        {
          "w": "lo",
          "s": 78,
          "e": 83
        },
        {
          "w": "poco",
          "s": 87,
          "e": 102
        },
        {
          "w": "que",
          "s": 104,
          "e": 107
        },
        {
          "w": "tenían:",
          "s": 111,
          "e": 155
        }
      ]
    },
    {
      "from": 157,
      "to": 385,
      "words": [
        {
          "w": "chocolate,",
          "s": 157,
          "e": 207,
          "highlight": true
        },
        {
          "w": "cigarrillos,",
          "s": 210,
          "e": 260
        },
        {
          "w": "bufandas...",
          "s": 267,
          "e": 332
        },
        {
          "w": "y",
          "s": 335,
          "e": 337
        },
        {
          "w": "hasta",
          "s": 340,
          "e": 347
        },
        {
          "w": "se",
          "s": 351,
          "e": 356
        },
        {
          "w": "mostraban",
          "s": 359,
          "e": 380
        }
      ]
    },
    {
      "from": 385,
      "to": 472,
      "words": [
        {
          "w": "fotos",
          "s": 385,
          "e": 399,
          "highlight": true
        },
        {
          "w": "de",
          "s": 402,
          "e": 404
        },
        {
          "w": "sus",
          "s": 409,
          "e": 414
        },
        {
          "w": "familias.",
          "s": 419,
          "e": 452,
          "highlight": true
        }
      ]
    }
  ],
  "scene4PelotaArcos": [
    {
      "from": 0,
      "to": 129,
      "words": [
        {
          "w": "Y",
          "s": 19,
          "e": 23
        },
        {
          "w": "entonces,",
          "s": 31,
          "e": 71
        },
        {
          "w": "a",
          "s": 74,
          "e": 76
        },
        {
          "w": "alguien",
          "s": 81,
          "e": 95
        },
        {
          "w": "se",
          "s": 98,
          "e": 100
        },
        {
          "w": "le",
          "s": 105,
          "e": 107
        },
        {
          "w": "ocurrió",
          "s": 110,
          "e": 124
        }
      ]
    },
    {
      "from": 129,
      "to": 297,
      "words": [
        {
          "w": "sacar",
          "s": 129,
          "e": 143
        },
        {
          "w": "una",
          "s": 148,
          "e": 153
        },
        {
          "w": "pelota",
          "s": 158,
          "e": 177,
          "highlight": true
        },
        {
          "w": "de",
          "s": 179,
          "e": 182
        },
        {
          "w": "cuero.",
          "s": 187,
          "e": 206,
          "highlight": true
        },
        {
          "w": "En",
          "s": 239,
          "e": 249
        },
        {
          "w": "segundos,",
          "s": 254,
          "e": 292
        }
      ]
    },
    {
      "from": 297,
      "to": 427,
      "words": [
        {
          "w": "armaron",
          "s": 297,
          "e": 321
        },
        {
          "w": "arcos",
          "s": 328,
          "e": 340,
          "highlight": true
        },
        {
          "w": "con",
          "s": 345,
          "e": 355
        },
        {
          "w": "cascos",
          "s": 359,
          "e": 383
        },
        {
          "w": "y",
          "s": 388,
          "e": 393
        },
        {
          "w": "se",
          "s": 398,
          "e": 403
        },
        {
          "w": "pusieron",
          "s": 407,
          "e": 422
        }
      ]
    },
    {
      "from": 427,
      "to": 499,
      "words": [
        {
          "w": "a",
          "s": 427,
          "e": 429
        },
        {
          "w": "jugar",
          "s": 431,
          "e": 446
        },
        {
          "w": "al",
          "s": 448,
          "e": 451
        },
        {
          "w": "fútbol.",
          "s": 455,
          "e": 484,
          "highlight": true
        }
      ]
    }
  ],
  "scene5PartidoNieve": [
    {
      "from": 0,
      "to": 139,
      "words": [
        {
          "w": "En",
          "s": 14,
          "e": 28
        },
        {
          "w": "pleno",
          "s": 33,
          "e": 48
        },
        {
          "w": "campo",
          "s": 52,
          "e": 67
        },
        {
          "w": "de",
          "s": 69,
          "e": 72
        },
        {
          "w": "batalla,",
          "s": 76,
          "e": 110
        },
        {
          "w": "los",
          "s": 115,
          "e": 120
        },
        {
          "w": "goles",
          "s": 124,
          "e": 134,
          "highlight": true
        }
      ]
    },
    {
      "from": 139,
      "to": 249,
      "words": [
        {
          "w": "se",
          "s": 139,
          "e": 144
        },
        {
          "w": "gritaban",
          "s": 146,
          "e": 168
        },
        {
          "w": "juntos",
          "s": 172,
          "e": 201,
          "highlight": true
        },
        {
          "w": "y",
          "s": 206,
          "e": 211
        },
        {
          "w": "las",
          "s": 216,
          "e": 220
        },
        {
          "w": "risas",
          "s": 225,
          "e": 240,
          "highlight": true
        },
        {
          "w": "se",
          "s": 242,
          "e": 244
        }
      ]
    },
    {
      "from": 249,
      "to": 446,
      "words": [
        {
          "w": "escuchaban",
          "s": 249,
          "e": 273
        },
        {
          "w": "a",
          "s": 276,
          "e": 278
        },
        {
          "w": "kilómetros.",
          "s": 283,
          "e": 331
        },
        {
          "w": "La",
          "s": 364,
          "e": 369
        },
        {
          "w": "guerra",
          "s": 374,
          "e": 403
        },
        {
          "w": "había",
          "s": 408,
          "e": 422
        },
        {
          "w": "quedado",
          "s": 427,
          "e": 441
        }
      ]
    },
    {
      "from": 446,
      "to": 504,
      "words": [
        {
          "w": "en",
          "s": 446,
          "e": 451
        },
        {
          "w": "pausa.",
          "s": 456,
          "e": 480,
          "highlight": true
        }
      ]
    }
  ],
  "scene6FinDeLaTregua": [
    {
      "from": 0,
      "to": 144,
      "words": [
        {
          "w": "Al",
          "s": 24,
          "e": 28
        },
        {
          "w": "día",
          "s": 33,
          "e": 38
        },
        {
          "w": "siguiente,",
          "s": 43,
          "e": 76
        },
        {
          "w": "cuando",
          "s": 79,
          "e": 86
        },
        {
          "w": "llegaron",
          "s": 91,
          "e": 110
        },
        {
          "w": "las",
          "s": 115,
          "e": 120
        },
        {
          "w": "órdenes",
          "s": 124,
          "e": 141,
          "highlight": true
        }
      ]
    },
    {
      "from": 144,
      "to": 273,
      "words": [
        {
          "w": "de",
          "s": 144,
          "e": 146
        },
        {
          "w": "los",
          "s": 148,
          "e": 153
        },
        {
          "w": "superiores,",
          "s": 160,
          "e": 211
        },
        {
          "w": "los",
          "s": 216,
          "e": 220
        },
        {
          "w": "soldados",
          "s": 225,
          "e": 244
        },
        {
          "w": "tuvieron",
          "s": 246,
          "e": 264
        },
        {
          "w": "que",
          "s": 266,
          "e": 268
        }
      ]
    },
    {
      "from": 273,
      "to": 374,
      "words": [
        {
          "w": "volver",
          "s": 273,
          "e": 288,
          "highlight": true
        },
        {
          "w": "a",
          "s": 289,
          "e": 291
        },
        {
          "w": "sus",
          "s": 292,
          "e": 302
        },
        {
          "w": "trincheras",
          "s": 304,
          "e": 331
        },
        {
          "w": "con",
          "s": 336,
          "e": 340
        },
        {
          "w": "el",
          "s": 343,
          "e": 345
        },
        {
          "w": "corazón",
          "s": 350,
          "e": 369,
          "highlight": true
        }
      ]
    },
    {
      "from": 374,
      "to": 433,
      "words": [
        {
          "w": "partido.",
          "s": 374,
          "e": 424,
          "highlight": true
        }
      ]
    }
  ],
  "scene7PelotaYVela": [
    {
      "from": 0,
      "to": 115,
      "words": [
        {
          "w": "Algunos",
          "s": 8,
          "e": 27
        },
        {
          "w": "incluso",
          "s": 32,
          "e": 49
        },
        {
          "w": "se",
          "s": 51,
          "e": 56
        },
        {
          "w": "negaron",
          "s": 61,
          "e": 85,
          "highlight": true
        },
        {
          "w": "a",
          "s": 87,
          "e": 90
        },
        {
          "w": "volver",
          "s": 92,
          "e": 104,
          "highlight": true
        },
        {
          "w": "a",
          "s": 109,
          "e": 112
        }
      ]
    },
    {
      "from": 115,
      "to": 275,
      "words": [
        {
          "w": "disparar",
          "s": 115,
          "e": 133
        },
        {
          "w": "contra",
          "s": 138,
          "e": 147
        },
        {
          "w": "el",
          "s": 152,
          "e": 157
        },
        {
          "w": "mismo",
          "s": 162,
          "e": 171
        },
        {
          "w": "sector.",
          "s": 183,
          "e": 200
        },
        {
          "w": "La",
          "s": 248,
          "e": 253
        },
        {
          "w": "Tregua",
          "s": 258,
          "e": 272,
          "highlight": true
        }
      ]
    },
    {
      "from": 275,
      "to": 421,
      "words": [
        {
          "w": "de",
          "s": 275,
          "e": 277
        },
        {
          "w": "Navidad",
          "s": 282,
          "e": 311,
          "highlight": true
        },
        {
          "w": "demostró",
          "s": 318,
          "e": 339
        },
        {
          "w": "que,",
          "s": 344,
          "e": 368
        },
        {
          "w": "incluso",
          "s": 375,
          "e": 399
        },
        {
          "w": "en",
          "s": 402,
          "e": 407
        },
        {
          "w": "el",
          "s": 411,
          "e": 416
        }
      ]
    },
    {
      "from": 421,
      "to": 635,
      "words": [
        {
          "w": "peor",
          "s": 421,
          "e": 435
        },
        {
          "w": "momento,",
          "s": 440,
          "e": 488
        },
        {
          "w": "la",
          "s": 491,
          "e": 493
        },
        {
          "w": "humanidad",
          "s": 498,
          "e": 531,
          "highlight": true
        },
        {
          "w": "siempre",
          "s": 541,
          "e": 565
        },
        {
          "w": "puede",
          "s": 570,
          "e": 579
        },
        {
          "w": "ganar.",
          "s": 584,
          "e": 608,
          "highlight": true
        }
      ]
    }
  ]
};
