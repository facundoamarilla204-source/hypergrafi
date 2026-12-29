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

export const FUGA_ALTIPLANO_CONFIG = {
  id: "Tech55FugaAltiplano2015",
  coverId: "Tech55Cover",
  title: "La fuga de Joaquín El Chapo Guzmán del penal del Altiplano (2015)",
  fps: 60,
  totalFrames: 5465, // 91.08s @ 60fps (audio 90.48s = 5429f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/55-fuga-el-chapo-2015/cartoon-base.mp4",
  coverBgSrc: "cartoon/55-fuga-el-chapo-2015/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/fuga-el-chapo-2015-voice.mp3",
    volume: 1,
  },
} as const;

export const FUGA_ALTIPLANO_SCENES = {
  "scene1GanchoTunel": {
    "id": "Scene1GanchoTunel",
    "from": 0,
    "durationInFrames": 575,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2CeldaAltiplano": {
    "id": "Scene2CeldaAltiplano",
    "from": 575,
    "durationInFrames": 709,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3DuchaHueco": {
    "id": "Scene3DuchaHueco",
    "from": 1284,
    "durationInFrames": 865,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4MotoRieles": {
    "id": "Scene4MotoRieles",
    "from": 2149,
    "durationInFrames": 899,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5CasaPlanos": {
    "id": "Scene5CasaPlanos",
    "from": 3048,
    "durationInFrames": 910,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6AlertaComplicidad": {
    "id": "Scene6AlertaComplicidad",
    "from": 3958,
    "durationInFrames": 684,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7RecapturaCierre": {
    "id": "Scene7RecapturaCierre",
    "from": 4642,
    "durationInFrames": 823,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const FUGA_ALTIPLANO_SUBTITLES: Record<
  keyof typeof FUGA_ALTIPLANO_SCENES,
  SubtitleChunk[]
> = {
  "scene1GanchoTunel": [
    {
      "from": 0,
      "to": 62,
      "words": [
        {
          "w": "¿Cómo",
          "s": 0,
          "e": 12
        },
        {
          "w": "logró",
          "s": 14,
          "e": 31
        },
        {
          "w": "un",
          "s": 34,
          "e": 43
        },
        {
          "w": "preso",
          "s": 50,
          "e": 60
        }
      ]
    },
    {
      "from": 62,
      "to": 182,
      "words": [
        {
          "w": "vigilado",
          "s": 62,
          "e": 91
        },
        {
          "w": "las",
          "s": 96,
          "e": 101
        },
        {
          "w": "veinticuatro",
          "s": 106,
          "e": 144,
          "highlight": true
        },
        {
          "w": "horas",
          "s": 154,
          "e": 173
        }
      ]
    },
    {
      "from": 182,
      "to": 252,
      "words": [
        {
          "w": "desaparecer",
          "s": 182,
          "e": 216,
          "highlight": true
        },
        {
          "w": "de",
          "s": 218,
          "e": 221
        },
        {
          "w": "la",
          "s": 223,
          "e": 226
        },
        {
          "w": "cárcel",
          "s": 230,
          "e": 250
        }
      ]
    },
    {
      "from": 252,
      "to": 346,
      "words": [
        {
          "w": "de",
          "s": 252,
          "e": 254
        },
        {
          "w": "máxima",
          "s": 264,
          "e": 288,
          "highlight": true
        },
        {
          "w": "seguridad",
          "s": 293,
          "e": 322,
          "highlight": true
        },
        {
          "w": "más",
          "s": 331,
          "e": 341
        }
      ]
    },
    {
      "from": 346,
      "to": 461,
      "words": [
        {
          "w": "custodiada",
          "s": 346,
          "e": 379
        },
        {
          "w": "de",
          "s": 382,
          "e": 384
        },
        {
          "w": "México…",
          "s": 389,
          "e": 446,
          "highlight": true
        },
        {
          "w": "en",
          "s": 451,
          "e": 456
        }
      ]
    },
    {
      "from": 461,
      "to": 575,
      "words": [
        {
          "w": "cuestión",
          "s": 461,
          "e": 480
        },
        {
          "w": "de",
          "s": 482,
          "e": 485
        },
        {
          "w": "segundos?",
          "s": 490,
          "e": 559,
          "highlight": true
        }
      ]
    }
  ],
  "scene2CeldaAltiplano": [
    {
      "from": 15,
      "to": 73,
      "words": [
        {
          "w": "La",
          "s": 15,
          "e": 20
        },
        {
          "w": "noche",
          "s": 25,
          "e": 39
        },
        {
          "w": "del",
          "s": 44,
          "e": 49
        },
        {
          "w": "11",
          "s": 54,
          "e": 68,
          "highlight": true
        }
      ]
    },
    {
      "from": 73,
      "to": 171,
      "words": [
        {
          "w": "de",
          "s": 73,
          "e": 78
        },
        {
          "w": "julio",
          "s": 83,
          "e": 97,
          "highlight": true
        },
        {
          "w": "de",
          "s": 102,
          "e": 104
        },
        {
          "w": "2015,",
          "s": 107,
          "e": 169,
          "highlight": true
        }
      ]
    },
    {
      "from": 171,
      "to": 212,
      "words": [
        {
          "w": "a",
          "s": 171,
          "e": 174
        },
        {
          "w": "las",
          "s": 181,
          "e": 188
        },
        {
          "w": "ocho",
          "s": 193,
          "e": 203,
          "highlight": true
        },
        {
          "w": "y",
          "s": 205,
          "e": 207
        }
      ]
    },
    {
      "from": 212,
      "to": 313,
      "words": [
        {
          "w": "cincuenta",
          "s": 212,
          "e": 231,
          "highlight": true
        },
        {
          "w": "y",
          "s": 236,
          "e": 239
        },
        {
          "w": "dos,",
          "s": 241,
          "e": 279
        },
        {
          "w": "Joaquín",
          "s": 282,
          "e": 308,
          "highlight": true
        }
      ]
    },
    {
      "from": 313,
      "to": 414,
      "words": [
        {
          "w": "«El",
          "s": 313,
          "e": 318,
          "highlight": true
        },
        {
          "w": "Chapo»",
          "s": 327,
          "e": 343,
          "highlight": true
        },
        {
          "w": "Guzmán",
          "s": 345,
          "e": 371,
          "highlight": true
        },
        {
          "w": "caminaba",
          "s": 380,
          "e": 404
        }
      ]
    },
    {
      "from": 414,
      "to": 481,
      "words": [
        {
          "w": "tranquilo",
          "s": 414,
          "e": 438
        },
        {
          "w": "por",
          "s": 443,
          "e": 447
        },
        {
          "w": "su",
          "s": 452,
          "e": 457
        },
        {
          "w": "celda",
          "s": 462,
          "e": 476
        }
      ]
    },
    {
      "from": 481,
      "to": 539,
      "words": [
        {
          "w": "en",
          "s": 481,
          "e": 486
        },
        {
          "w": "el",
          "s": 488,
          "e": 491
        },
        {
          "w": "penal",
          "s": 495,
          "e": 510
        },
        {
          "w": "federal",
          "s": 515,
          "e": 534
        }
      ]
    },
    {
      "from": 539,
      "to": 620,
      "words": [
        {
          "w": "del",
          "s": 539,
          "e": 543
        },
        {
          "w": "Altiplano,",
          "s": 548,
          "e": 596,
          "highlight": true
        },
        {
          "w": "frente",
          "s": 599,
          "e": 611
        },
        {
          "w": "a",
          "s": 613,
          "e": 615
        }
      ]
    },
    {
      "from": 620,
      "to": 709,
      "words": [
        {
          "w": "las",
          "s": 620,
          "e": 625
        },
        {
          "w": "cámaras",
          "s": 627,
          "e": 644
        },
        {
          "w": "de",
          "s": 649,
          "e": 651
        },
        {
          "w": "seguridad.",
          "s": 654,
          "e": 687
        }
      ]
    }
  ],
  "scene3DuchaHueco": [
    {
      "from": 22,
      "to": 79,
      "words": [
        {
          "w": "Dio",
          "s": 22,
          "e": 31
        },
        {
          "w": "un",
          "s": 36,
          "e": 41
        },
        {
          "w": "paso",
          "s": 46,
          "e": 55
        },
        {
          "w": "detrás",
          "s": 58,
          "e": 74
        }
      ]
    },
    {
      "from": 79,
      "to": 137,
      "words": [
        {
          "w": "del",
          "s": 79,
          "e": 84
        },
        {
          "w": "pequeño",
          "s": 89,
          "e": 113
        },
        {
          "w": "muro",
          "s": 118,
          "e": 127
        },
        {
          "w": "de",
          "s": 132,
          "e": 134
        }
      ]
    },
    {
      "from": 137,
      "to": 218,
      "words": [
        {
          "w": "la",
          "s": 137,
          "e": 142
        },
        {
          "w": "ducha",
          "s": 146,
          "e": 161,
          "highlight": true
        },
        {
          "w": "—el",
          "s": 185,
          "e": 194
        },
        {
          "w": "único",
          "s": 199,
          "e": 214
        }
      ]
    },
    {
      "from": 218,
      "to": 281,
      "words": [
        {
          "w": "punto",
          "s": 218,
          "e": 233,
          "highlight": true
        },
        {
          "w": "ciego",
          "s": 238,
          "e": 252,
          "highlight": true
        },
        {
          "w": "de",
          "s": 254,
          "e": 257
        },
        {
          "w": "toda",
          "s": 266,
          "e": 276
        }
      ]
    },
    {
      "from": 281,
      "to": 372,
      "words": [
        {
          "w": "la",
          "s": 281,
          "e": 286
        },
        {
          "w": "habitación—",
          "s": 290,
          "e": 348
        },
        {
          "w": "y",
          "s": 353,
          "e": 358
        },
        {
          "w": "no",
          "s": 362,
          "e": 367
        }
      ]
    },
    {
      "from": 372,
      "to": 487,
      "words": [
        {
          "w": "volvió",
          "s": 372,
          "e": 388
        },
        {
          "w": "a",
          "s": 390,
          "e": 391
        },
        {
          "w": "salir.",
          "s": 396,
          "e": 420
        },
        {
          "w": "Cuando",
          "s": 473,
          "e": 482
        }
      ]
    },
    {
      "from": 487,
      "to": 550,
      "words": [
        {
          "w": "los",
          "s": 487,
          "e": 492
        },
        {
          "w": "guardias",
          "s": 497,
          "e": 511
        },
        {
          "w": "revisaron",
          "s": 516,
          "e": 540
        },
        {
          "w": "el",
          "s": 542,
          "e": 545
        }
      ]
    },
    {
      "from": 550,
      "to": 655,
      "words": [
        {
          "w": "lugar,",
          "s": 550,
          "e": 583
        },
        {
          "w": "encontraron",
          "s": 588,
          "e": 617
        },
        {
          "w": "un",
          "s": 619,
          "e": 622
        },
        {
          "w": "hueco",
          "s": 626,
          "e": 641,
          "highlight": true
        }
      ]
    },
    {
      "from": 655,
      "to": 734,
      "words": [
        {
          "w": "exacto",
          "s": 655,
          "e": 674
        },
        {
          "w": "de",
          "s": 679,
          "e": 684
        },
        {
          "w": "cincuenta",
          "s": 686,
          "e": 718,
          "highlight": true
        },
        {
          "w": "por",
          "s": 722,
          "e": 732
        }
      ]
    },
    {
      "from": 734,
      "to": 814,
      "words": [
        {
          "w": "cincuenta",
          "s": 734,
          "e": 756,
          "highlight": true
        },
        {
          "w": "centímetros",
          "s": 761,
          "e": 799,
          "highlight": true
        },
        {
          "w": "en",
          "s": 802,
          "e": 804
        },
        {
          "w": "el",
          "s": 806,
          "e": 809
        }
      ]
    },
    {
      "from": 814,
      "to": 865,
      "words": [
        {
          "w": "piso.",
          "s": 814,
          "e": 854
        }
      ]
    }
  ],
  "scene4MotoRieles": [
    {
      "from": 11,
      "to": 88,
      "words": [
        {
          "w": "Ese",
          "s": 11,
          "e": 21
        },
        {
          "w": "agujero",
          "s": 23,
          "e": 49
        },
        {
          "w": "bajaba",
          "s": 52,
          "e": 73
        },
        {
          "w": "más",
          "s": 76,
          "e": 83
        }
      ]
    },
    {
      "from": 88,
      "to": 162,
      "words": [
        {
          "w": "de",
          "s": 88,
          "e": 93
        },
        {
          "w": "diez",
          "s": 97,
          "e": 112,
          "highlight": true
        },
        {
          "w": "metros",
          "s": 117,
          "e": 141,
          "highlight": true
        },
        {
          "w": "hacia",
          "s": 145,
          "e": 160
        }
      ]
    },
    {
      "from": 162,
      "to": 213,
      "words": [
        {
          "w": "un",
          "s": 162,
          "e": 165
        },
        {
          "w": "túnel",
          "s": 169,
          "e": 184,
          "highlight": true
        },
        {
          "w": "de",
          "s": 189,
          "e": 198
        },
        {
          "w": "un",
          "s": 203,
          "e": 208
        }
      ]
    },
    {
      "from": 213,
      "to": 270,
      "words": [
        {
          "w": "kilómetro",
          "s": 213,
          "e": 241,
          "highlight": true
        },
        {
          "w": "y",
          "s": 244,
          "e": 246
        },
        {
          "w": "medio",
          "s": 251,
          "e": 261,
          "highlight": true
        },
        {
          "w": "de",
          "s": 263,
          "e": 265
        }
      ]
    },
    {
      "from": 270,
      "to": 383,
      "words": [
        {
          "w": "largo,",
          "s": 270,
          "e": 309
        },
        {
          "w": "con",
          "s": 313,
          "e": 318
        },
        {
          "w": "luz",
          "s": 321,
          "e": 328
        },
        {
          "w": "eléctrica,",
          "s": 333,
          "e": 376
        }
      ]
    },
    {
      "from": 383,
      "to": 477,
      "words": [
        {
          "w": "ventilación",
          "s": 383,
          "e": 419
        },
        {
          "w": "y",
          "s": 438,
          "e": 443
        },
        {
          "w": "hasta",
          "s": 448,
          "e": 457
        },
        {
          "w": "una",
          "s": 462,
          "e": 467
        }
      ]
    },
    {
      "from": 477,
      "to": 606,
      "words": [
        {
          "w": "moto",
          "s": 477,
          "e": 491,
          "highlight": true
        },
        {
          "w": "adaptada",
          "s": 501,
          "e": 520
        },
        {
          "w": "sobre",
          "s": 522,
          "e": 534
        },
        {
          "w": "rieles.",
          "s": 539,
          "e": 568,
          "highlight": true
        }
      ]
    },
    {
      "from": 606,
      "to": 707,
      "words": [
        {
          "w": "Pero",
          "s": 606,
          "e": 621
        },
        {
          "w": "¿cómo",
          "s": 645,
          "e": 659
        },
        {
          "w": "pudieron",
          "s": 664,
          "e": 683
        },
        {
          "w": "cavar",
          "s": 685,
          "e": 702
        }
      ]
    },
    {
      "from": 707,
      "to": 798,
      "words": [
        {
          "w": "con",
          "s": 707,
          "e": 712
        },
        {
          "w": "semejante",
          "s": 717,
          "e": 750
        },
        {
          "w": "precisión",
          "s": 755,
          "e": 784
        },
        {
          "w": "sin",
          "s": 789,
          "e": 793
        }
      ]
    },
    {
      "from": 798,
      "to": 899,
      "words": [
        {
          "w": "que",
          "s": 798,
          "e": 803
        },
        {
          "w": "nadie",
          "s": 808,
          "e": 822
        },
        {
          "w": "lo",
          "s": 825,
          "e": 827
        },
        {
          "w": "notara?",
          "s": 832,
          "e": 885
        }
      ]
    }
  ],
  "scene5CasaPlanos": [
    {
      "from": 14,
      "to": 89,
      "words": [
        {
          "w": "El",
          "s": 14,
          "e": 19
        },
        {
          "w": "pasaje",
          "s": 24,
          "e": 43
        },
        {
          "w": "salía",
          "s": 50,
          "e": 67
        },
        {
          "w": "dentro",
          "s": 74,
          "e": 86
        }
      ]
    },
    {
      "from": 89,
      "to": 134,
      "words": [
        {
          "w": "de",
          "s": 89,
          "e": 91
        },
        {
          "w": "una",
          "s": 96,
          "e": 106
        },
        {
          "w": "casa",
          "s": 110,
          "e": 125,
          "highlight": true
        },
        {
          "w": "a",
          "s": 127,
          "e": 130
        }
      ]
    },
    {
      "from": 134,
      "to": 235,
      "words": [
        {
          "w": "medio",
          "s": 134,
          "e": 144,
          "highlight": true
        },
        {
          "w": "construir",
          "s": 149,
          "e": 182
        },
        {
          "w": "comprada",
          "s": 187,
          "e": 211
        },
        {
          "w": "fuera",
          "s": 221,
          "e": 230
        }
      ]
    },
    {
      "from": 235,
      "to": 346,
      "words": [
        {
          "w": "del",
          "s": 235,
          "e": 240
        },
        {
          "w": "perímetro.",
          "s": 245,
          "e": 278
        },
        {
          "w": "Para",
          "s": 312,
          "e": 322
        },
        {
          "w": "llegar",
          "s": 325,
          "e": 341
        }
      ]
    },
    {
      "from": 346,
      "to": 403,
      "words": [
        {
          "w": "justo",
          "s": 346,
          "e": 365
        },
        {
          "w": "debajo",
          "s": 370,
          "e": 384
        },
        {
          "w": "de",
          "s": 386,
          "e": 389
        },
        {
          "w": "su",
          "s": 394,
          "e": 398
        }
      ]
    },
    {
      "from": 403,
      "to": 528,
      "words": [
        {
          "w": "ducha,",
          "s": 403,
          "e": 442
        },
        {
          "w": "los",
          "s": 446,
          "e": 451
        },
        {
          "w": "excavadores",
          "s": 458,
          "e": 490
        },
        {
          "w": "necesitaron",
          "s": 493,
          "e": 523
        }
      ]
    },
    {
      "from": 528,
      "to": 610,
      "words": [
        {
          "w": "los",
          "s": 528,
          "e": 533
        },
        {
          "w": "planos",
          "s": 538,
          "e": 557,
          "highlight": true
        },
        {
          "w": "exactos",
          "s": 562,
          "e": 595
        },
        {
          "w": "del",
          "s": 600,
          "e": 605
        }
      ]
    },
    {
      "from": 610,
      "to": 698,
      "words": [
        {
          "w": "penal",
          "s": 610,
          "e": 629
        },
        {
          "w": "y",
          "s": 648,
          "e": 653
        },
        {
          "w": "meses",
          "s": 662,
          "e": 682,
          "highlight": true
        },
        {
          "w": "de",
          "s": 686,
          "e": 691
        }
      ]
    },
    {
      "from": 698,
      "to": 778,
      "words": [
        {
          "w": "obra",
          "s": 698,
          "e": 706
        },
        {
          "w": "subterránea",
          "s": 713,
          "e": 744
        },
        {
          "w": "bajo",
          "s": 749,
          "e": 758
        },
        {
          "w": "una",
          "s": 763,
          "e": 773
        }
      ]
    },
    {
      "from": 778,
      "to": 910,
      "words": [
        {
          "w": "prisión",
          "s": 778,
          "e": 797
        },
        {
          "w": "con",
          "s": 802,
          "e": 806
        },
        {
          "w": "sensores",
          "s": 811,
          "e": 835,
          "highlight": true
        },
        {
          "w": "sísmicos.",
          "s": 838,
          "e": 907,
          "highlight": true
        }
      ]
    }
  ],
  "scene6AlertaComplicidad": [
    {
      "from": 2,
      "to": 95,
      "words": [
        {
          "w": "Además,",
          "s": 2,
          "e": 45
        },
        {
          "w": "pese",
          "s": 48,
          "e": 55
        },
        {
          "w": "al",
          "s": 60,
          "e": 64
        },
        {
          "w": "protocolo",
          "s": 76,
          "e": 93
        }
      ]
    },
    {
      "from": 95,
      "to": 199,
      "words": [
        {
          "w": "de",
          "s": 95,
          "e": 96
        },
        {
          "w": "emergencia,",
          "s": 98,
          "e": 146
        },
        {
          "w": "tardaron",
          "s": 151,
          "e": 175
        },
        {
          "w": "casi",
          "s": 181,
          "e": 194
        }
      ]
    },
    {
      "from": 199,
      "to": 256,
      "words": [
        {
          "w": "media",
          "s": 199,
          "e": 218,
          "highlight": true
        },
        {
          "w": "hora",
          "s": 223,
          "e": 232,
          "highlight": true
        },
        {
          "w": "en",
          "s": 237,
          "e": 242
        },
        {
          "w": "dar",
          "s": 247,
          "e": 252
        }
      ]
    },
    {
      "from": 256,
      "to": 367,
      "words": [
        {
          "w": "la",
          "s": 256,
          "e": 259
        },
        {
          "w": "alerta",
          "s": 261,
          "e": 280,
          "highlight": true
        },
        {
          "w": "roja.",
          "s": 285,
          "e": 304,
          "highlight": true
        },
        {
          "w": "La",
          "s": 357,
          "e": 362
        }
      ]
    },
    {
      "from": 367,
      "to": 434,
      "words": [
        {
          "w": "fuga",
          "s": 367,
          "e": 381
        },
        {
          "w": "expuso",
          "s": 388,
          "e": 405
        },
        {
          "w": "una",
          "s": 410,
          "e": 420
        },
        {
          "w": "red",
          "s": 424,
          "e": 429
        }
      ]
    },
    {
      "from": 434,
      "to": 516,
      "words": [
        {
          "w": "de",
          "s": 434,
          "e": 439
        },
        {
          "w": "complicidad",
          "s": 446,
          "e": 472,
          "highlight": true
        },
        {
          "w": "interna",
          "s": 477,
          "e": 506,
          "highlight": true
        },
        {
          "w": "que",
          "s": 508,
          "e": 511
        }
      ]
    },
    {
      "from": 516,
      "to": 624,
      "words": [
        {
          "w": "sacudió",
          "s": 516,
          "e": 544
        },
        {
          "w": "al",
          "s": 549,
          "e": 554
        },
        {
          "w": "sistema",
          "s": 562,
          "e": 578
        },
        {
          "w": "penitenciario",
          "s": 583,
          "e": 621
        }
      ]
    },
    {
      "from": 624,
      "to": 684,
      "words": [
        {
          "w": "mexicano.",
          "s": 624,
          "e": 674
        }
      ]
    }
  ],
  "scene7RecapturaCierre": [
    {
      "from": 9,
      "to": 105,
      "words": [
        {
          "w": "Guzmán",
          "s": 9,
          "e": 33,
          "highlight": true
        },
        {
          "w": "estuvo",
          "s": 38,
          "e": 52
        },
        {
          "w": "prófugo",
          "s": 55,
          "e": 76
        },
        {
          "w": "casi",
          "s": 81,
          "e": 100
        }
      ]
    },
    {
      "from": 105,
      "to": 177,
      "words": [
        {
          "w": "seis",
          "s": 105,
          "e": 120,
          "highlight": true
        },
        {
          "w": "meses",
          "s": 124,
          "e": 148,
          "highlight": true
        },
        {
          "w": "hasta",
          "s": 153,
          "e": 163
        },
        {
          "w": "su",
          "s": 168,
          "e": 172
        }
      ]
    },
    {
      "from": 177,
      "to": 244,
      "words": [
        {
          "w": "recaptura",
          "s": 177,
          "e": 206,
          "highlight": true
        },
        {
          "w": "en",
          "s": 208,
          "e": 211
        },
        {
          "w": "enero",
          "s": 216,
          "e": 232
        },
        {
          "w": "de",
          "s": 235,
          "e": 240
        }
      ]
    },
    {
      "from": 244,
      "to": 385,
      "words": [
        {
          "w": "2016",
          "s": 244,
          "e": 300,
          "highlight": true
        },
        {
          "w": "y",
          "s": 312,
          "e": 316
        },
        {
          "w": "posterior",
          "s": 321,
          "e": 345
        },
        {
          "w": "extradición",
          "s": 352,
          "e": 384,
          "highlight": true
        }
      ]
    },
    {
      "from": 385,
      "to": 511,
      "words": [
        {
          "w": "a",
          "s": 385,
          "e": 387
        },
        {
          "w": "Estados",
          "s": 388,
          "e": 408
        },
        {
          "w": "Unidos.",
          "s": 412,
          "e": 463
        },
        {
          "w": "¿Creés",
          "s": 489,
          "e": 508
        }
      ]
    },
    {
      "from": 511,
      "to": 559,
      "words": [
        {
          "w": "que",
          "s": 511,
          "e": 513
        },
        {
          "w": "fue",
          "s": 518,
          "e": 523
        },
        {
          "w": "una",
          "s": 528,
          "e": 532
        },
        {
          "w": "hazaña",
          "s": 535,
          "e": 556
        }
      ]
    },
    {
      "from": 559,
      "to": 643,
      "words": [
        {
          "w": "de",
          "s": 559,
          "e": 561
        },
        {
          "w": "ingeniería,",
          "s": 568,
          "e": 619,
          "highlight": true
        },
        {
          "w": "o",
          "s": 621,
          "e": 624
        },
        {
          "w": "una",
          "s": 628,
          "e": 638
        }
      ]
    },
    {
      "from": 643,
      "to": 734,
      "words": [
        {
          "w": "fuga",
          "s": 643,
          "e": 652
        },
        {
          "w": "imposible",
          "s": 657,
          "e": 696
        },
        {
          "w": "sin",
          "s": 700,
          "e": 710
        },
        {
          "w": "ayuda",
          "s": 715,
          "e": 729
        }
      ]
    },
    {
      "from": 734,
      "to": 823,
      "words": [
        {
          "w": "desde",
          "s": 734,
          "e": 744
        },
        {
          "w": "adentro?",
          "s": 748,
          "e": 787,
          "highlight": true
        }
      ]
    }
  ]
};
