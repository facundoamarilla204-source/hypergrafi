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

export const ATRACO_AMBERES_CONFIG = {
  id: "Tech54AtracoAmberes2003",
  coverId: "Tech54Cover",
  title: "El atraco de Amberes (2003): el sándwich que arruinó el golpe perfecto",
  fps: 60,
  totalFrames: 5316, // 88.60s @ 60fps (audio 88s = 5280f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/54-atraco-amberes-2003/cartoon-base.mp4",
  coverBgSrc: "cartoon/54-atraco-amberes-2003/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/atraco-amberes-2003-voice.mp3",
    volume: 1,
  },
} as const;

export const ATRACO_AMBERES_SCENES = {
  "scene1GanchoBoveda": {
    "id": "Scene1GanchoBoveda",
    "from": 0,
    "durationInFrames": 526,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2CapasSeguridad": {
    "id": "Scene2CapasSeguridad",
    "from": 526,
    "durationInFrames": 984,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3OficinaFachada": {
    "id": "Scene3OficinaFachada",
    "from": 1510,
    "durationInFrames": 821,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4CajasLacaPelo": {
    "id": "Scene4CajasLacaPelo",
    "from": 2331,
    "durationInFrames": 821,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5BasuraSandwich": {
    "id": "Scene5BasuraSandwich",
    "from": 3152,
    "durationInFrames": 862,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6AdnCondena": {
    "id": "Scene6AdnCondena",
    "from": 4014,
    "durationInFrames": 570,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7DiamantesCierre": {
    "id": "Scene7DiamantesCierre",
    "from": 4584,
    "durationInFrames": 732,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const ATRACO_AMBERES_SUBTITLES: Record<
  keyof typeof ATRACO_AMBERES_SCENES,
  SubtitleChunk[]
> = {
  "scene1GanchoBoveda": [
    {
      "from": 0,
      "to": 65,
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
          "w": "una",
          "s": 34,
          "e": 43
        },
        {
          "w": "banda",
          "s": 50,
          "e": 62
        }
      ]
    },
    {
      "from": 65,
      "to": 144,
      "words": [
        {
          "w": "burlar",
          "s": 65,
          "e": 86
        },
        {
          "w": "la",
          "s": 89,
          "e": 91
        },
        {
          "w": "bóveda",
          "s": 96,
          "e": 125,
          "highlight": true
        },
        {
          "w": "más",
          "s": 130,
          "e": 139
        }
      ]
    },
    {
      "from": 144,
      "to": 242,
      "words": [
        {
          "w": "segura",
          "s": 144,
          "e": 158
        },
        {
          "w": "del",
          "s": 163,
          "e": 173
        },
        {
          "w": "mundo,",
          "s": 175,
          "e": 211
        },
        {
          "w": "robar",
          "s": 216,
          "e": 240
        }
      ]
    },
    {
      "from": 242,
      "to": 358,
      "words": [
        {
          "w": "cien",
          "s": 242,
          "e": 254,
          "highlight": true
        },
        {
          "w": "millones",
          "s": 259,
          "e": 283,
          "highlight": true
        },
        {
          "w": "de",
          "s": 286,
          "e": 288
        },
        {
          "w": "dólares…",
          "s": 293,
          "e": 355,
          "highlight": true
        }
      ]
    },
    {
      "from": 358,
      "to": 406,
      "words": [
        {
          "w": "y",
          "s": 358,
          "e": 360
        },
        {
          "w": "caer",
          "s": 365,
          "e": 384
        },
        {
          "w": "por",
          "s": 386,
          "e": 389
        },
        {
          "w": "un",
          "s": 394,
          "e": 403
        }
      ]
    },
    {
      "from": 406,
      "to": 526,
      "words": [
        {
          "w": "sándwich",
          "s": 406,
          "e": 427,
          "highlight": true
        },
        {
          "w": "a",
          "s": 432,
          "e": 434
        },
        {
          "w": "medio",
          "s": 437,
          "e": 446
        },
        {
          "w": "comer?",
          "s": 451,
          "e": 523,
          "highlight": true
        }
      ]
    }
  ],
  "scene2CapasSeguridad": [
    {
      "from": 2,
      "to": 100,
      "words": [
        {
          "w": "En",
          "s": 2,
          "e": 7
        },
        {
          "w": "febrero",
          "s": 9,
          "e": 31
        },
        {
          "w": "de",
          "s": 33,
          "e": 36
        },
        {
          "w": "2003,",
          "s": 40,
          "e": 98,
          "highlight": true
        }
      ]
    },
    {
      "from": 100,
      "to": 153,
      "words": [
        {
          "w": "en",
          "s": 100,
          "e": 103
        },
        {
          "w": "el",
          "s": 108,
          "e": 112
        },
        {
          "w": "corazón",
          "s": 117,
          "e": 136
        },
        {
          "w": "del",
          "s": 141,
          "e": 146
        }
      ]
    },
    {
      "from": 153,
      "to": 218,
      "words": [
        {
          "w": "distrito",
          "s": 153,
          "e": 175
        },
        {
          "w": "de",
          "s": 177,
          "e": 180
        },
        {
          "w": "diamantes",
          "s": 182,
          "e": 213
        },
        {
          "w": "de",
          "s": 215,
          "e": 216
        }
      ]
    },
    {
      "from": 218,
      "to": 348,
      "words": [
        {
          "w": "Amberes,",
          "s": 218,
          "e": 256,
          "highlight": true
        },
        {
          "w": "Bélgica,",
          "s": 259,
          "e": 314,
          "highlight": true
        },
        {
          "w": "una",
          "s": 319,
          "e": 324
        },
        {
          "w": "bóveda",
          "s": 328,
          "e": 345,
          "highlight": true
        }
      ]
    },
    {
      "from": 348,
      "to": 530,
      "words": [
        {
          "w": "subterránea",
          "s": 348,
          "e": 386
        },
        {
          "w": "parecía",
          "s": 391,
          "e": 420
        },
        {
          "w": "impenetrable.",
          "s": 427,
          "e": 506,
          "highlight": true
        },
        {
          "w": "Estaba",
          "s": 511,
          "e": 525
        }
      ]
    },
    {
      "from": 530,
      "to": 616,
      "words": [
        {
          "w": "protegida",
          "s": 530,
          "e": 559
        },
        {
          "w": "por",
          "s": 566,
          "e": 573
        },
        {
          "w": "diez",
          "s": 578,
          "e": 592,
          "highlight": true
        },
        {
          "w": "capas",
          "s": 597,
          "e": 612,
          "highlight": true
        }
      ]
    },
    {
      "from": 616,
      "to": 712,
      "words": [
        {
          "w": "de",
          "s": 616,
          "e": 621
        },
        {
          "w": "seguridad,",
          "s": 626,
          "e": 669
        },
        {
          "w": "desde",
          "s": 674,
          "e": 684
        },
        {
          "w": "radares",
          "s": 688,
          "e": 708
        }
      ]
    },
    {
      "from": 712,
      "to": 794,
      "words": [
        {
          "w": "Doppler",
          "s": 712,
          "e": 741,
          "highlight": true
        },
        {
          "w": "hasta",
          "s": 744,
          "e": 756
        },
        {
          "w": "sensores",
          "s": 760,
          "e": 784
        },
        {
          "w": "de",
          "s": 789,
          "e": 792
        }
      ]
    },
    {
      "from": 794,
      "to": 883,
      "words": [
        {
          "w": "calor",
          "s": 794,
          "e": 818,
          "highlight": true
        },
        {
          "w": "y",
          "s": 825,
          "e": 832
        },
        {
          "w": "cien",
          "s": 835,
          "e": 847,
          "highlight": true
        },
        {
          "w": "millones",
          "s": 856,
          "e": 880,
          "highlight": true
        }
      ]
    },
    {
      "from": 883,
      "to": 984,
      "words": [
        {
          "w": "de",
          "s": 883,
          "e": 885
        },
        {
          "w": "combinaciones.",
          "s": 890,
          "e": 981,
          "highlight": true
        }
      ]
    }
  ],
  "scene3OficinaFachada": [
    {
      "from": 2,
      "to": 60,
      "words": [
        {
          "w": "Durante",
          "s": 2,
          "e": 21
        },
        {
          "w": "más",
          "s": 24,
          "e": 31
        },
        {
          "w": "de",
          "s": 36,
          "e": 40
        },
        {
          "w": "dos",
          "s": 45,
          "e": 55,
          "highlight": true
        }
      ]
    },
    {
      "from": 60,
      "to": 156,
      "words": [
        {
          "w": "años,",
          "s": 60,
          "e": 93,
          "highlight": true
        },
        {
          "w": "un",
          "s": 96,
          "e": 98
        },
        {
          "w": "italiano",
          "s": 103,
          "e": 127
        },
        {
          "w": "llamado",
          "s": 129,
          "e": 151
        }
      ]
    },
    {
      "from": 156,
      "to": 285,
      "words": [
        {
          "w": "Leonardo",
          "s": 156,
          "e": 184,
          "highlight": true
        },
        {
          "w": "Notarbartolo",
          "s": 189,
          "e": 247,
          "highlight": true
        },
        {
          "w": "alquiló",
          "s": 252,
          "e": 271
        },
        {
          "w": "una",
          "s": 276,
          "e": 280
        }
      ]
    },
    {
      "from": 285,
      "to": 364,
      "words": [
        {
          "w": "oficina",
          "s": 285,
          "e": 314
        },
        {
          "w": "dentro",
          "s": 319,
          "e": 328
        },
        {
          "w": "del",
          "s": 333,
          "e": 343
        },
        {
          "w": "mismo",
          "s": 348,
          "e": 362
        }
      ]
    },
    {
      "from": 364,
      "to": 463,
      "words": [
        {
          "w": "edificio",
          "s": 364,
          "e": 396
        },
        {
          "w": "haciéndose",
          "s": 400,
          "e": 429
        },
        {
          "w": "pasar",
          "s": 434,
          "e": 448
        },
        {
          "w": "por",
          "s": 453,
          "e": 458
        }
      ]
    },
    {
      "from": 463,
      "to": 595,
      "words": [
        {
          "w": "comerciante",
          "s": 463,
          "e": 492
        },
        {
          "w": "de",
          "s": 496,
          "e": 499
        },
        {
          "w": "diamantes.",
          "s": 501,
          "e": 568,
          "highlight": true
        },
        {
          "w": "Nadie",
          "s": 573,
          "e": 592
        }
      ]
    },
    {
      "from": 595,
      "to": 684,
      "words": [
        {
          "w": "sospechó",
          "s": 595,
          "e": 621
        },
        {
          "w": "que",
          "s": 624,
          "e": 626
        },
        {
          "w": "estaba",
          "s": 631,
          "e": 640
        },
        {
          "w": "estudiando",
          "s": 645,
          "e": 679
        }
      ]
    },
    {
      "from": 684,
      "to": 758,
      "words": [
        {
          "w": "cada",
          "s": 684,
          "e": 693
        },
        {
          "w": "cámara",
          "s": 698,
          "e": 722
        },
        {
          "w": "y",
          "s": 729,
          "e": 736
        },
        {
          "w": "cada",
          "s": 741,
          "e": 751
        }
      ]
    },
    {
      "from": 758,
      "to": 821,
      "words": [
        {
          "w": "rutina.",
          "s": 758,
          "e": 818
        }
      ]
    }
  ],
  "scene4CajasLacaPelo": [
    {
      "from": 2,
      "to": 59,
      "words": [
        {
          "w": "Aquel",
          "s": 2,
          "e": 16
        },
        {
          "w": "fin",
          "s": 21,
          "e": 26
        },
        {
          "w": "de",
          "s": 28,
          "e": 31
        },
        {
          "w": "semana",
          "s": 35,
          "e": 55
        }
      ]
    },
    {
      "from": 59,
      "to": 131,
      "words": [
        {
          "w": "vaciaron",
          "s": 59,
          "e": 83
        },
        {
          "w": "más",
          "s": 86,
          "e": 93
        },
        {
          "w": "de",
          "s": 100,
          "e": 107
        },
        {
          "w": "cien",
          "s": 110,
          "e": 122,
          "highlight": true
        }
      ]
    },
    {
      "from": 131,
      "to": 206,
      "words": [
        {
          "w": "cajas",
          "s": 131,
          "e": 146,
          "highlight": true
        },
        {
          "w": "de",
          "s": 151,
          "e": 153
        },
        {
          "w": "seguridad",
          "s": 155,
          "e": 189
        },
        {
          "w": "sin",
          "s": 194,
          "e": 199
        }
      ]
    },
    {
      "from": 206,
      "to": 352,
      "words": [
        {
          "w": "disparar",
          "s": 206,
          "e": 237
        },
        {
          "w": "una",
          "s": 247,
          "e": 256
        },
        {
          "w": "sola",
          "s": 261,
          "e": 275
        },
        {
          "w": "alarma.",
          "s": 285,
          "e": 347,
          "highlight": true
        }
      ]
    },
    {
      "from": 352,
      "to": 434,
      "words": [
        {
          "w": "Pero",
          "s": 352,
          "e": 362
        },
        {
          "w": "si",
          "s": 381,
          "e": 386
        },
        {
          "w": "usaron",
          "s": 391,
          "e": 410
        },
        {
          "w": "laca",
          "s": 415,
          "e": 429,
          "highlight": true
        }
      ]
    },
    {
      "from": 434,
      "to": 482,
      "words": [
        {
          "w": "para",
          "s": 434,
          "e": 439
        },
        {
          "w": "el",
          "s": 441,
          "e": 443
        },
        {
          "w": "pelo",
          "s": 448,
          "e": 463
        },
        {
          "w": "para",
          "s": 467,
          "e": 477
        }
      ]
    },
    {
      "from": 482,
      "to": 578,
      "words": [
        {
          "w": "cegar",
          "s": 482,
          "e": 496
        },
        {
          "w": "los",
          "s": 499,
          "e": 501
        },
        {
          "w": "sensores",
          "s": 506,
          "e": 525
        },
        {
          "w": "térmicos",
          "s": 530,
          "e": 568,
          "highlight": true
        }
      ]
    },
    {
      "from": 578,
      "to": 650,
      "words": [
        {
          "w": "y",
          "s": 578,
          "e": 587
        },
        {
          "w": "no",
          "s": 592,
          "e": 597
        },
        {
          "w": "dejaron",
          "s": 602,
          "e": 621
        },
        {
          "w": "rastros",
          "s": 623,
          "e": 645
        }
      ]
    },
    {
      "from": 650,
      "to": 755,
      "words": [
        {
          "w": "adentro…",
          "s": 650,
          "e": 712
        },
        {
          "w": "¿cómo",
          "s": 714,
          "e": 722
        },
        {
          "w": "los",
          "s": 727,
          "e": 731
        },
        {
          "w": "atrapó",
          "s": 736,
          "e": 753
        }
      ]
    },
    {
      "from": 755,
      "to": 821,
      "words": [
        {
          "w": "la",
          "s": 755,
          "e": 760
        },
        {
          "w": "policía?",
          "s": 763,
          "e": 794,
          "highlight": true
        }
      ]
    }
  ],
  "scene5BasuraSandwich": [
    {
      "from": 26,
      "to": 107,
      "words": [
        {
          "w": "Al",
          "s": 26,
          "e": 30
        },
        {
          "w": "escapar,",
          "s": 35,
          "e": 69
        },
        {
          "w": "cometieron",
          "s": 74,
          "e": 98
        },
        {
          "w": "un",
          "s": 100,
          "e": 102
        }
      ]
    },
    {
      "from": 107,
      "to": 249,
      "words": [
        {
          "w": "error",
          "s": 107,
          "e": 122
        },
        {
          "w": "absurdo:",
          "s": 131,
          "e": 194
        },
        {
          "w": "arrojaron",
          "s": 201,
          "e": 222
        },
        {
          "w": "bolsas",
          "s": 225,
          "e": 246,
          "highlight": true
        }
      ]
    },
    {
      "from": 249,
      "to": 290,
      "words": [
        {
          "w": "de",
          "s": 249,
          "e": 251
        },
        {
          "w": "basura",
          "s": 256,
          "e": 270,
          "highlight": true
        },
        {
          "w": "en",
          "s": 273,
          "e": 275
        },
        {
          "w": "un",
          "s": 280,
          "e": 285
        }
      ]
    },
    {
      "from": 290,
      "to": 347,
      "words": [
        {
          "w": "terreno",
          "s": 290,
          "e": 304
        },
        {
          "w": "al",
          "s": 309,
          "e": 314
        },
        {
          "w": "costado",
          "s": 321,
          "e": 338
        },
        {
          "w": "de",
          "s": 340,
          "e": 342
        }
      ]
    },
    {
      "from": 347,
      "to": 443,
      "words": [
        {
          "w": "una",
          "s": 347,
          "e": 352
        },
        {
          "w": "autopista.",
          "s": 362,
          "e": 419,
          "highlight": true
        },
        {
          "w": "El",
          "s": 422,
          "e": 424
        },
        {
          "w": "dueño",
          "s": 429,
          "e": 438
        }
      ]
    },
    {
      "from": 443,
      "to": 510,
      "words": [
        {
          "w": "del",
          "s": 443,
          "e": 448
        },
        {
          "w": "campo",
          "s": 453,
          "e": 467
        },
        {
          "w": "encontró",
          "s": 472,
          "e": 491
        },
        {
          "w": "los",
          "s": 496,
          "e": 501
        }
      ]
    },
    {
      "from": 510,
      "to": 561,
      "words": [
        {
          "w": "restos",
          "s": 510,
          "e": 530
        },
        {
          "w": "y",
          "s": 532,
          "e": 534
        },
        {
          "w": "avisó",
          "s": 542,
          "e": 554
        },
        {
          "w": "a",
          "s": 556,
          "e": 558
        }
      ]
    },
    {
      "from": 561,
      "to": 671,
      "words": [
        {
          "w": "la",
          "s": 561,
          "e": 563
        },
        {
          "w": "policía.",
          "s": 566,
          "e": 626
        },
        {
          "w": "Entre",
          "s": 633,
          "e": 640
        },
        {
          "w": "recibos",
          "s": 645,
          "e": 669
        }
      ]
    },
    {
      "from": 671,
      "to": 738,
      "words": [
        {
          "w": "del",
          "s": 671,
          "e": 674
        },
        {
          "w": "golpe",
          "s": 678,
          "e": 707
        },
        {
          "w": "había",
          "s": 712,
          "e": 722
        },
        {
          "w": "un",
          "s": 726,
          "e": 736
        }
      ]
    },
    {
      "from": 738,
      "to": 862,
      "words": [
        {
          "w": "sándwich",
          "s": 738,
          "e": 765,
          "highlight": true
        },
        {
          "w": "de",
          "s": 767,
          "e": 770
        },
        {
          "w": "salame",
          "s": 774,
          "e": 798,
          "highlight": true
        },
        {
          "w": "mordido.",
          "s": 801,
          "e": 861,
          "highlight": true
        }
      ]
    }
  ],
  "scene6AdnCondena": [
    {
      "from": 1,
      "to": 104,
      "words": [
        {
          "w": "Los",
          "s": 1,
          "e": 4
        },
        {
          "w": "forenses",
          "s": 8,
          "e": 32
        },
        {
          "w": "extrajeron",
          "s": 40,
          "e": 71
        },
        {
          "w": "ADN",
          "s": 76,
          "e": 100,
          "highlight": true
        }
      ]
    },
    {
      "from": 104,
      "to": 160,
      "words": [
        {
          "w": "de",
          "s": 104,
          "e": 107
        },
        {
          "w": "la",
          "s": 109,
          "e": 114
        },
        {
          "w": "saliva",
          "s": 119,
          "e": 148,
          "highlight": true
        },
        {
          "w": "y",
          "s": 152,
          "e": 157
        }
      ]
    },
    {
      "from": 160,
      "to": 327,
      "words": [
        {
          "w": "coincidió",
          "s": 160,
          "e": 186
        },
        {
          "w": "directamente",
          "s": 191,
          "e": 239
        },
        {
          "w": "con",
          "s": 241,
          "e": 244
        },
        {
          "w": "Notarbartolo.",
          "s": 248,
          "e": 325,
          "highlight": true
        }
      ]
    },
    {
      "from": 327,
      "to": 373,
      "words": [
        {
          "w": "Fue",
          "s": 327,
          "e": 330
        },
        {
          "w": "detenido",
          "s": 335,
          "e": 354
        },
        {
          "w": "a",
          "s": 356,
          "e": 359
        },
        {
          "w": "los",
          "s": 364,
          "e": 368
        }
      ]
    },
    {
      "from": 373,
      "to": 460,
      "words": [
        {
          "w": "pocos",
          "s": 373,
          "e": 388
        },
        {
          "w": "días",
          "s": 390,
          "e": 412
        },
        {
          "w": "y",
          "s": 414,
          "e": 416
        },
        {
          "w": "condenado",
          "s": 421,
          "e": 455
        }
      ]
    },
    {
      "from": 460,
      "to": 512,
      "words": [
        {
          "w": "a",
          "s": 460,
          "e": 464
        },
        {
          "w": "diez",
          "s": 469,
          "e": 486,
          "highlight": true
        },
        {
          "w": "años",
          "s": 488,
          "e": 503
        },
        {
          "w": "de",
          "s": 505,
          "e": 508
        }
      ]
    },
    {
      "from": 512,
      "to": 570,
      "words": [
        {
          "w": "prisión.",
          "s": 512,
          "e": 568,
          "highlight": true
        }
      ]
    }
  ],
  "scene7DiamantesCierre": [
    {
      "from": 2,
      "to": 79,
      "words": [
        {
          "w": "Sin",
          "s": 2,
          "e": 5
        },
        {
          "w": "embargo,",
          "s": 10,
          "e": 55
        },
        {
          "w": "más",
          "s": 58,
          "e": 67
        },
        {
          "w": "de",
          "s": 72,
          "e": 77
        }
      ]
    },
    {
      "from": 79,
      "to": 173,
      "words": [
        {
          "w": "veinte",
          "s": 79,
          "e": 91,
          "highlight": true
        },
        {
          "w": "años",
          "s": 96,
          "e": 110
        },
        {
          "w": "después,",
          "s": 115,
          "e": 154
        },
        {
          "w": "los",
          "s": 158,
          "e": 168
        }
      ]
    },
    {
      "from": 173,
      "to": 242,
      "words": [
        {
          "w": "cien",
          "s": 173,
          "e": 182,
          "highlight": true
        },
        {
          "w": "millones",
          "s": 187,
          "e": 211,
          "highlight": true
        },
        {
          "w": "de",
          "s": 214,
          "e": 216
        },
        {
          "w": "dólares",
          "s": 221,
          "e": 240
        }
      ]
    },
    {
      "from": 242,
      "to": 326,
      "words": [
        {
          "w": "en",
          "s": 242,
          "e": 245
        },
        {
          "w": "diamantes",
          "s": 247,
          "e": 288
        },
        {
          "w": "siguen",
          "s": 295,
          "e": 312
        },
        {
          "w": "sin",
          "s": 317,
          "e": 322
        }
      ]
    },
    {
      "from": 326,
      "to": 427,
      "words": [
        {
          "w": "aparecer.",
          "s": 326,
          "e": 389,
          "highlight": true
        },
        {
          "w": "¿Creés",
          "s": 392,
          "e": 408
        },
        {
          "w": "que",
          "s": 410,
          "e": 413
        },
        {
          "w": "fue",
          "s": 418,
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
          "w": "descuido",
          "s": 432,
          "e": 461
        },
        {
          "w": "tonto,",
          "s": 463,
          "e": 509
        },
        {
          "w": "o",
          "s": 516,
          "e": 523
        }
      ]
    },
    {
      "from": 533,
      "to": 595,
      "words": [
        {
          "w": "que",
          "s": 533,
          "e": 538
        },
        {
          "w": "alguien",
          "s": 542,
          "e": 562
        },
        {
          "w": "quiso",
          "s": 566,
          "e": 576
        },
        {
          "w": "dejar",
          "s": 581,
          "e": 590
        }
      ]
    },
    {
      "from": 595,
      "to": 732,
      "words": [
        {
          "w": "una",
          "s": 595,
          "e": 600
        },
        {
          "w": "pista",
          "s": 610,
          "e": 634,
          "highlight": true
        },
        {
          "w": "a",
          "s": 636,
          "e": 638
        },
        {
          "w": "propósito?",
          "s": 643,
          "e": 696,
          "highlight": true
        }
      ]
    }
  ]
};
