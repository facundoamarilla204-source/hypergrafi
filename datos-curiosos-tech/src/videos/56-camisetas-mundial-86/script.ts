export interface TimedWord {
  w: string;
  s: number;
  e: number;
  highlight?: boolean;
}

export interface SubtitleChunk {
  from: number;
  to: number;
  words: TimedWord[];
}

export const CAMISETAS_MUNDIAL_CONFIG = {
  id: "Tech56CamisetasMundial86",
  coverId: "Tech56Cover",
  title: "Las camisetas de urgencia del Mundial 86 (Argentina vs Inglaterra)",
  fps: 60,
  totalFrames: 5321, // 88.68s @ 60fps (audio 88.08s = 5285f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/56-camisetas-mundial-86/cartoon-base.mp4",
  coverBgSrc: "cartoon/56-camisetas-mundial-86/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/camisetas-mundial-86-voice.mp3",
    volume: 1,
  },
} as const;

export const CAMISETAS_MUNDIAL_SCENES = {
  "scene1GanchoAzteca": {
    "id": "Scene1GanchoAzteca",
    "from": 0,
    "durationInFrames": 604,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2OrdenFifa": {
    "id": "Scene2OrdenFifa",
    "from": 604,
    "durationInFrames": 800,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3AlgodonBilardo": {
    "id": "Scene3AlgodonBilardo",
    "from": 1404,
    "durationInFrames": 863,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4Crisis48Horas": {
    "id": "Scene4Crisis48Horas",
    "from": 2267,
    "durationInFrames": 604,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5TiendaBrillosa": {
    "id": "Scene5TiendaBrillosa",
    "from": 2871,
    "durationInFrames": 881,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6TallerMadrugada": {
    "id": "Scene6TallerMadrugada",
    "from": 3752,
    "durationInFrames": 755,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7ReliquiaCierre": {
    "id": "Scene7ReliquiaCierre",
    "from": 4507,
    "durationInFrames": 814,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const CAMISETAS_MUNDIAL_SUBTITLES: Record<
  keyof typeof CAMISETAS_MUNDIAL_SCENES,
  SubtitleChunk[]
> = {
  "scene1GanchoAzteca": [
    {
      "from": 0,
      "to": 72,
      "words": [
        {
          "w": "¿Sabías",
          "s": 0,
          "e": 21
        },
        {
          "w": "que",
          "s": 24,
          "e": 32
        },
        {
          "w": "la",
          "s": 34,
          "e": 37
        },
        {
          "w": "camiseta",
          "s": 38,
          "e": 67,
          "highlight": true
        }
      ]
    },
    {
      "from": 72,
      "to": 166,
      "words": [
        {
          "w": "más",
          "s": 72,
          "e": 91
        },
        {
          "w": "famosa",
          "s": 96,
          "e": 125,
          "highlight": true
        },
        {
          "w": "y",
          "s": 134,
          "e": 139
        },
        {
          "w": "cara",
          "s": 144,
          "e": 163,
          "highlight": true
        }
      ]
    },
    {
      "from": 166,
      "to": 211,
      "words": [
        {
          "w": "de",
          "s": 166,
          "e": 168
        },
        {
          "w": "la",
          "s": 173,
          "e": 179
        },
        {
          "w": "historia",
          "s": 186,
          "e": 197
        },
        {
          "w": "del",
          "s": 199,
          "e": 202
        }
      ]
    },
    {
      "from": 211,
      "to": 290,
      "words": [
        {
          "w": "fútbol",
          "s": 211,
          "e": 235,
          "highlight": true
        },
        {
          "w": "se",
          "s": 250,
          "e": 254
        },
        {
          "w": "compró",
          "s": 259,
          "e": 276
        },
        {
          "w": "de",
          "s": 278,
          "e": 283
        }
      ]
    },
    {
      "from": 290,
      "to": 343,
      "words": [
        {
          "w": "apuro",
          "s": 290,
          "e": 307
        },
        {
          "w": "en",
          "s": 312,
          "e": 317
        },
        {
          "w": "un",
          "s": 319,
          "e": 322
        },
        {
          "w": "local",
          "s": 331,
          "e": 341
        }
      ]
    },
    {
      "from": 343,
      "to": 422,
      "words": [
        {
          "w": "de",
          "s": 343,
          "e": 346
        },
        {
          "w": "México…",
          "s": 350,
          "e": 403,
          "highlight": true
        },
        {
          "w": "y",
          "s": 406,
          "e": 408
        },
        {
          "w": "se",
          "s": 413,
          "e": 418
        }
      ]
    },
    {
      "from": 422,
      "to": 485,
      "words": [
        {
          "w": "cosió",
          "s": 422,
          "e": 442,
          "highlight": true
        },
        {
          "w": "a",
          "s": 446,
          "e": 451
        },
        {
          "w": "mano",
          "s": 458,
          "e": 468,
          "highlight": true
        },
        {
          "w": "la",
          "s": 470,
          "e": 480
        }
      ]
    },
    {
      "from": 485,
      "to": 604,
      "words": [
        {
          "w": "noche",
          "s": 485,
          "e": 499
        },
        {
          "w": "anterior",
          "s": 504,
          "e": 523
        },
        {
          "w": "al",
          "s": 526,
          "e": 528
        },
        {
          "w": "partido?",
          "s": 533,
          "e": 588
        }
      ]
    }
  ],
  "scene2OrdenFifa": [
    {
      "from": 15,
      "to": 198,
      "words": [
        {
          "w": "Junio",
          "s": 15,
          "e": 34
        },
        {
          "w": "de",
          "s": 39,
          "e": 44
        },
        {
          "w": "1986.",
          "s": 49,
          "e": 188,
          "highlight": true
        },
        {
          "w": "A",
          "s": 190,
          "e": 193
        }
      ]
    },
    {
      "from": 198,
      "to": 243,
      "words": [
        {
          "w": "horas",
          "s": 198,
          "e": 207,
          "highlight": true
        },
        {
          "w": "de",
          "s": 212,
          "e": 214
        },
        {
          "w": "los",
          "s": 217,
          "e": 222
        },
        {
          "w": "cuartos",
          "s": 226,
          "e": 241
        }
      ]
    },
    {
      "from": 243,
      "to": 315,
      "words": [
        {
          "w": "de",
          "s": 243,
          "e": 246
        },
        {
          "w": "final",
          "s": 250,
          "e": 265
        },
        {
          "w": "contra",
          "s": 270,
          "e": 279
        },
        {
          "w": "Inglaterra",
          "s": 284,
          "e": 313,
          "highlight": true
        }
      ]
    },
    {
      "from": 315,
      "to": 397,
      "words": [
        {
          "w": "en",
          "s": 315,
          "e": 318
        },
        {
          "w": "el",
          "s": 322,
          "e": 325
        },
        {
          "w": "Estadio",
          "s": 327,
          "e": 342,
          "highlight": true
        },
        {
          "w": "Azteca,",
          "s": 346,
          "e": 394,
          "highlight": true
        }
      ]
    },
    {
      "from": 397,
      "to": 450,
      "words": [
        {
          "w": "la",
          "s": 397,
          "e": 399
        },
        {
          "w": "FIFA",
          "s": 409,
          "e": 423,
          "highlight": true
        },
        {
          "w": "le",
          "s": 426,
          "e": 428
        },
        {
          "w": "ordenó",
          "s": 433,
          "e": 449
        }
      ]
    },
    {
      "from": 450,
      "to": 514,
      "words": [
        {
          "w": "a",
          "s": 450,
          "e": 452
        },
        {
          "w": "Argentina",
          "s": 466,
          "e": 481,
          "highlight": true
        },
        {
          "w": "jugar",
          "s": 486,
          "e": 500
        },
        {
          "w": "con",
          "s": 505,
          "e": 510
        }
      ]
    },
    {
      "from": 514,
      "to": 634,
      "words": [
        {
          "w": "su",
          "s": 514,
          "e": 519
        },
        {
          "w": "camiseta",
          "s": 524,
          "e": 543,
          "highlight": true
        },
        {
          "w": "alternativa",
          "s": 548,
          "e": 582
        },
        {
          "w": "azul,",
          "s": 586,
          "e": 630,
          "highlight": true
        }
      ]
    },
    {
      "from": 634,
      "to": 721,
      "words": [
        {
          "w": "bajo",
          "s": 634,
          "e": 644
        },
        {
          "w": "el",
          "s": 649,
          "e": 654
        },
        {
          "w": "calor",
          "s": 658,
          "e": 668
        },
        {
          "w": "sofocante",
          "s": 678,
          "e": 716
        }
      ]
    },
    {
      "from": 721,
      "to": 800,
      "words": [
        {
          "w": "del",
          "s": 721,
          "e": 726
        },
        {
          "w": "mediodía.",
          "s": 730,
          "e": 798
        }
      ]
    }
  ],
  "scene3AlgodonBilardo": [
    {
      "from": 2,
      "to": 106,
      "words": [
        {
          "w": "El",
          "s": 2,
          "e": 7
        },
        {
          "w": "problema",
          "s": 12,
          "e": 41
        },
        {
          "w": "era",
          "s": 48,
          "e": 55
        },
        {
          "w": "grave:",
          "s": 65,
          "e": 103
        }
      ]
    },
    {
      "from": 106,
      "to": 175,
      "words": [
        {
          "w": "la",
          "s": 106,
          "e": 108
        },
        {
          "w": "marca",
          "s": 113,
          "e": 122
        },
        {
          "w": "oficial",
          "s": 127,
          "e": 156
        },
        {
          "w": "había",
          "s": 161,
          "e": 170
        }
      ]
    },
    {
      "from": 175,
      "to": 230,
      "words": [
        {
          "w": "hecho",
          "s": 175,
          "e": 185
        },
        {
          "w": "la",
          "s": 187,
          "e": 190
        },
        {
          "w": "titular",
          "s": 194,
          "e": 218
        },
        {
          "w": "con",
          "s": 223,
          "e": 228
        }
      ]
    },
    {
      "from": 230,
      "to": 329,
      "words": [
        {
          "w": "tela",
          "s": 230,
          "e": 242
        },
        {
          "w": "liviana",
          "s": 250,
          "e": 271
        },
        {
          "w": "y",
          "s": 274,
          "e": 276
        },
        {
          "w": "calada,",
          "s": 281,
          "e": 324
        }
      ]
    },
    {
      "from": 329,
      "to": 401,
      "words": [
        {
          "w": "pero",
          "s": 329,
          "e": 335
        },
        {
          "w": "la",
          "s": 337,
          "e": 338
        },
        {
          "w": "suplente",
          "s": 343,
          "e": 367
        },
        {
          "w": "azul",
          "s": 374,
          "e": 396
        }
      ]
    },
    {
      "from": 401,
      "to": 473,
      "words": [
        {
          "w": "era",
          "s": 401,
          "e": 406
        },
        {
          "w": "de",
          "s": 408,
          "e": 410
        },
        {
          "w": "algodón",
          "s": 415,
          "e": 434,
          "highlight": true
        },
        {
          "w": "grueso",
          "s": 439,
          "e": 468,
          "highlight": true
        }
      ]
    },
    {
      "from": 473,
      "to": 583,
      "words": [
        {
          "w": "y",
          "s": 473,
          "e": 478
        },
        {
          "w": "pesado.",
          "s": 487,
          "e": 545,
          "highlight": true
        },
        {
          "w": "Tras",
          "s": 550,
          "e": 559
        },
        {
          "w": "usarla",
          "s": 562,
          "e": 578
        }
      ]
    },
    {
      "from": 583,
      "to": 684,
      "words": [
        {
          "w": "contra",
          "s": 583,
          "e": 593
        },
        {
          "w": "Uruguay,",
          "s": 598,
          "e": 636
        },
        {
          "w": "Carlos",
          "s": 646,
          "e": 655,
          "highlight": true
        },
        {
          "w": "Bilardo",
          "s": 658,
          "e": 679,
          "highlight": true
        }
      ]
    },
    {
      "from": 684,
      "to": 780,
      "words": [
        {
          "w": "se",
          "s": 684,
          "e": 689
        },
        {
          "w": "plantó:",
          "s": 698,
          "e": 742
        },
        {
          "w": "no",
          "s": 746,
          "e": 756
        },
        {
          "w": "salían",
          "s": 761,
          "e": 775
        }
      ]
    },
    {
      "from": 780,
      "to": 821,
      "words": [
        {
          "w": "a",
          "s": 780,
          "e": 783
        },
        {
          "w": "la",
          "s": 786,
          "e": 790
        },
        {
          "w": "cancha",
          "s": 793,
          "e": 804
        },
        {
          "w": "con",
          "s": 809,
          "e": 814
        }
      ]
    },
    {
      "from": 821,
      "to": 863,
      "words": [
        {
          "w": "eso.",
          "s": 821,
          "e": 862
        }
      ]
    }
  ],
  "scene4Crisis48Horas": [
    {
      "from": 1,
      "to": 75,
      "words": [
        {
          "w": "Quedaban",
          "s": 1,
          "e": 23
        },
        {
          "w": "menos",
          "s": 27,
          "e": 42
        },
        {
          "w": "de",
          "s": 47,
          "e": 51
        },
        {
          "w": "cuarenta",
          "s": 54,
          "e": 73,
          "highlight": true
        }
      ]
    },
    {
      "from": 75,
      "to": 123,
      "words": [
        {
          "w": "y",
          "s": 75,
          "e": 80
        },
        {
          "w": "ocho",
          "s": 85,
          "e": 95,
          "highlight": true
        },
        {
          "w": "horas",
          "s": 99,
          "e": 109,
          "highlight": true
        },
        {
          "w": "para",
          "s": 114,
          "e": 119
        }
      ]
    },
    {
      "from": 123,
      "to": 195,
      "words": [
        {
          "w": "enfrentar",
          "s": 123,
          "e": 144
        },
        {
          "w": "a",
          "s": 146,
          "e": 147
        },
        {
          "w": "Inglaterra",
          "s": 152,
          "e": 181,
          "highlight": true
        },
        {
          "w": "y",
          "s": 191,
          "e": 193
        }
      ]
    },
    {
      "from": 195,
      "to": 354,
      "words": [
        {
          "w": "Argentina",
          "s": 195,
          "e": 229,
          "highlight": true
        },
        {
          "w": "no",
          "s": 239,
          "e": 248
        },
        {
          "w": "tenía",
          "s": 253,
          "e": 272
        },
        {
          "w": "camisetas.",
          "s": 277,
          "e": 332
        }
      ]
    },
    {
      "from": 354,
      "to": 432,
      "words": [
        {
          "w": "¿Cómo",
          "s": 354,
          "e": 363
        },
        {
          "w": "resolvieron",
          "s": 368,
          "e": 397
        },
        {
          "w": "el",
          "s": 399,
          "e": 402
        },
        {
          "w": "problema",
          "s": 407,
          "e": 431
        }
      ]
    },
    {
      "from": 432,
      "to": 522,
      "words": [
        {
          "w": "a",
          "s": 432,
          "e": 434
        },
        {
          "w": "contrarreloj",
          "s": 435,
          "e": 483
        },
        {
          "w": "en",
          "s": 491,
          "e": 498
        },
        {
          "w": "plena",
          "s": 503,
          "e": 517
        }
      ]
    },
    {
      "from": 522,
      "to": 604,
      "words": [
        {
          "w": "Ciudad",
          "s": 522,
          "e": 541
        },
        {
          "w": "de",
          "s": 543,
          "e": 546
        },
        {
          "w": "México?",
          "s": 551,
          "e": 575
        }
      ]
    }
  ],
  "scene5TiendaBrillosa": [
    {
      "from": 28,
      "to": 119,
      "words": [
        {
          "w": "El",
          "s": 28,
          "e": 33
        },
        {
          "w": "dirigente",
          "s": 38,
          "e": 62
        },
        {
          "w": "Rubén",
          "s": 67,
          "e": 81,
          "highlight": true
        },
        {
          "w": "Moschella",
          "s": 88,
          "e": 115,
          "highlight": true
        }
      ]
    },
    {
      "from": 119,
      "to": 184,
      "words": [
        {
          "w": "y",
          "s": 119,
          "e": 122
        },
        {
          "w": "el",
          "s": 124,
          "e": 129
        },
        {
          "w": "utilero",
          "s": 136,
          "e": 153
        },
        {
          "w": "Tito",
          "s": 163,
          "e": 177,
          "highlight": true
        }
      ]
    },
    {
      "from": 184,
      "to": 287,
      "words": [
        {
          "w": "Benrós",
          "s": 184,
          "e": 206,
          "highlight": true
        },
        {
          "w": "salieron",
          "s": 220,
          "e": 244
        },
        {
          "w": "a",
          "s": 247,
          "e": 249
        },
        {
          "w": "recorrer",
          "s": 254,
          "e": 278
        }
      ]
    },
    {
      "from": 287,
      "to": 381,
      "words": [
        {
          "w": "decenas",
          "s": 287,
          "e": 311
        },
        {
          "w": "de",
          "s": 314,
          "e": 316
        },
        {
          "w": "tiendas",
          "s": 321,
          "e": 335
        },
        {
          "w": "deportivas",
          "s": 340,
          "e": 379
        }
      ]
    },
    {
      "from": 381,
      "to": 470,
      "words": [
        {
          "w": "hasta",
          "s": 381,
          "e": 393
        },
        {
          "w": "encontrar",
          "s": 398,
          "e": 427
        },
        {
          "w": "dos",
          "s": 434,
          "e": 441
        },
        {
          "w": "modelos",
          "s": 446,
          "e": 465
        }
      ]
    },
    {
      "from": 470,
      "to": 578,
      "words": [
        {
          "w": "azules",
          "s": 470,
          "e": 494
        },
        {
          "w": "lisos.",
          "s": 501,
          "e": 539
        },
        {
          "w": "Cuando",
          "s": 556,
          "e": 566
        },
        {
          "w": "los",
          "s": 571,
          "e": 575
        }
      ]
    },
    {
      "from": 578,
      "to": 657,
      "words": [
        {
          "w": "llevaron",
          "s": 578,
          "e": 595
        },
        {
          "w": "al",
          "s": 597,
          "e": 599
        },
        {
          "w": "hotel,",
          "s": 604,
          "e": 638
        },
        {
          "w": "Diego",
          "s": 643,
          "e": 652,
          "highlight": true
        }
      ]
    },
    {
      "from": 657,
      "to": 734,
      "words": [
        {
          "w": "Maradona",
          "s": 657,
          "e": 681,
          "highlight": true
        },
        {
          "w": "señaló",
          "s": 686,
          "e": 705
        },
        {
          "w": "uno",
          "s": 712,
          "e": 719
        },
        {
          "w": "y",
          "s": 729,
          "e": 731
        }
      ]
    },
    {
      "from": 734,
      "to": 827,
      "words": [
        {
          "w": "dijo:",
          "s": 734,
          "e": 767
        },
        {
          "w": "«Qué",
          "s": 782,
          "e": 791
        },
        {
          "w": "linda",
          "s": 796,
          "e": 811
        },
        {
          "w": "esa",
          "s": 818,
          "e": 825
        }
      ]
    },
    {
      "from": 827,
      "to": 881,
      "words": [
        {
          "w": "brillosa».",
          "s": 827,
          "e": 859,
          "highlight": true
        }
      ]
    }
  ],
  "scene6TallerMadrugada": [
    {
      "from": 21,
      "to": 90,
      "words": [
        {
          "w": "No",
          "s": 21,
          "e": 26
        },
        {
          "w": "tenían",
          "s": 30,
          "e": 45
        },
        {
          "w": "escudos",
          "s": 52,
          "e": 78
        },
        {
          "w": "ni",
          "s": 83,
          "e": 88
        }
      ]
    },
    {
      "from": 90,
      "to": 194,
      "words": [
        {
          "w": "dorsales.",
          "s": 90,
          "e": 141
        },
        {
          "w": "Con",
          "s": 155,
          "e": 165
        },
        {
          "w": "ayuda",
          "s": 167,
          "e": 179
        },
        {
          "w": "del",
          "s": 184,
          "e": 189
        }
      ]
    },
    {
      "from": 194,
      "to": 294,
      "words": [
        {
          "w": "Club",
          "s": 194,
          "e": 203,
          "highlight": true
        },
        {
          "w": "América",
          "s": 208,
          "e": 232,
          "highlight": true
        },
        {
          "w": "consiguieron",
          "s": 237,
          "e": 266
        },
        {
          "w": "números",
          "s": 270,
          "e": 290,
          "highlight": true
        }
      ]
    },
    {
      "from": 294,
      "to": 390,
      "words": [
        {
          "w": "plateados",
          "s": 294,
          "e": 323,
          "highlight": true
        },
        {
          "w": "de",
          "s": 326,
          "e": 328
        },
        {
          "w": "fútbol",
          "s": 333,
          "e": 347,
          "highlight": true
        },
        {
          "w": "americano",
          "s": 352,
          "e": 381,
          "highlight": true
        }
      ]
    },
    {
      "from": 390,
      "to": 453,
      "words": [
        {
          "w": "y",
          "s": 390,
          "e": 395
        },
        {
          "w": "un",
          "s": 398,
          "e": 400
        },
        {
          "w": "escudo",
          "s": 405,
          "e": 424
        },
        {
          "w": "viejo",
          "s": 429,
          "e": 448
        }
      ]
    },
    {
      "from": 453,
      "to": 554,
      "words": [
        {
          "w": "de",
          "s": 453,
          "e": 458
        },
        {
          "w": "la",
          "s": 460,
          "e": 462
        },
        {
          "w": "AFA.",
          "s": 467,
          "e": 486,
          "highlight": true
        },
        {
          "w": "Costureras",
          "s": 520,
          "e": 549
        }
      ]
    },
    {
      "from": 554,
      "to": 618,
      "words": [
        {
          "w": "del",
          "s": 554,
          "e": 558
        },
        {
          "w": "club",
          "s": 563,
          "e": 578
        },
        {
          "w": "los",
          "s": 582,
          "e": 592
        },
        {
          "w": "cosieron",
          "s": 597,
          "e": 616
        }
      ]
    },
    {
      "from": 618,
      "to": 695,
      "words": [
        {
          "w": "a",
          "s": 618,
          "e": 621
        },
        {
          "w": "mano",
          "s": 626,
          "e": 640,
          "highlight": true
        },
        {
          "w": "durante",
          "s": 645,
          "e": 664
        },
        {
          "w": "toda",
          "s": 678,
          "e": 693
        }
      ]
    },
    {
      "from": 695,
      "to": 755,
      "words": [
        {
          "w": "la",
          "s": 695,
          "e": 698
        },
        {
          "w": "madrugada.",
          "s": 702,
          "e": 736,
          "highlight": true
        }
      ]
    }
  ],
  "scene7ReliquiaCierre": [
    {
      "from": 19,
      "to": 111,
      "words": [
        {
          "w": "Con",
          "s": 19,
          "e": 24
        },
        {
          "w": "esa",
          "s": 29,
          "e": 34
        },
        {
          "w": "camiseta",
          "s": 39,
          "e": 63,
          "highlight": true
        },
        {
          "w": "improvisada",
          "s": 65,
          "e": 101
        }
      ]
    },
    {
      "from": 111,
      "to": 192,
      "words": [
        {
          "w": "Maradona",
          "s": 111,
          "e": 135,
          "highlight": true
        },
        {
          "w": "marcó",
          "s": 139,
          "e": 159
        },
        {
          "w": "la",
          "s": 163,
          "e": 168
        },
        {
          "w": "Mano",
          "s": 173,
          "e": 187,
          "highlight": true
        }
      ]
    },
    {
      "from": 192,
      "to": 245,
      "words": [
        {
          "w": "de",
          "s": 192,
          "e": 195
        },
        {
          "w": "Dios",
          "s": 197,
          "e": 216,
          "highlight": true
        },
        {
          "w": "y",
          "s": 226,
          "e": 231
        },
        {
          "w": "el",
          "s": 235,
          "e": 240
        }
      ]
    },
    {
      "from": 245,
      "to": 322,
      "words": [
        {
          "w": "Gol",
          "s": 245,
          "e": 255,
          "highlight": true
        },
        {
          "w": "del",
          "s": 259,
          "e": 264
        },
        {
          "w": "Siglo,",
          "s": 269,
          "e": 312,
          "highlight": true
        },
        {
          "w": "y",
          "s": 315,
          "e": 317
        }
      ]
    },
    {
      "from": 322,
      "to": 418,
      "words": [
        {
          "w": "décadas",
          "s": 322,
          "e": 341
        },
        {
          "w": "después",
          "s": 346,
          "e": 370
        },
        {
          "w": "se",
          "s": 379,
          "e": 384
        },
        {
          "w": "subastó",
          "s": 389,
          "e": 413
        }
      ]
    },
    {
      "from": 418,
      "to": 475,
      "words": [
        {
          "w": "por",
          "s": 418,
          "e": 423
        },
        {
          "w": "más",
          "s": 427,
          "e": 437
        },
        {
          "w": "de",
          "s": 442,
          "e": 447
        },
        {
          "w": "nueve",
          "s": 451,
          "e": 471,
          "highlight": true
        }
      ]
    },
    {
      "from": 475,
      "to": 598,
      "words": [
        {
          "w": "millones",
          "s": 475,
          "e": 499,
          "highlight": true
        },
        {
          "w": "de",
          "s": 504,
          "e": 509
        },
        {
          "w": "dólares.",
          "s": 511,
          "e": 555,
          "highlight": true
        },
        {
          "w": "¿Sabías",
          "s": 571,
          "e": 595
        }
      ]
    },
    {
      "from": 598,
      "to": 675,
      "words": [
        {
          "w": "que",
          "s": 598,
          "e": 600
        },
        {
          "w": "esa",
          "s": 605,
          "e": 615
        },
        {
          "w": "reliquia",
          "s": 619,
          "e": 648
        },
        {
          "w": "nació",
          "s": 653,
          "e": 672
        }
      ]
    },
    {
      "from": 675,
      "to": 814,
      "words": [
        {
          "w": "de",
          "s": 675,
          "e": 677
        },
        {
          "w": "una",
          "s": 682,
          "e": 687
        },
        {
          "w": "emergencia",
          "s": 691,
          "e": 720,
          "highlight": true
        },
        {
          "w": "nocturna?",
          "s": 725,
          "e": 778,
          "highlight": true
        }
      ]
    }
  ]
};
