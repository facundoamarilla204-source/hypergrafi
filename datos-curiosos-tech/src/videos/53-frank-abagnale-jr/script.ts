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

export const FRANK_ABAGNALE_CONFIG = {
  id: "Tech53FrankAbagnaleJr",
  coverId: "Tech53Cover",
  title: "Frank Abagnale Jr.: la verdadera estafa detrás de Atrápame si puedes",
  fps: 60,
  totalFrames: 4572, // 76.20s @ 60fps (audio 75.6s = 4536f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/53-frank-abagnale-jr/cartoon-base.mp4",
  coverBgSrc: "cartoon/53-frank-abagnale-jr/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/frank-abagnale-jr-voice.mp3",
    volume: 1,
  },
} as const;

export const FRANK_ABAGNALE_SCENES = {
  "scene1GanchoMito": {
    "id": "Scene1GanchoMito",
    "from": 0,
    "durationInFrames": 387,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2Memorias1980": {
    "id": "Scene2Memorias1980",
    "from": 387,
    "durationInFrames": 660,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3DisfracesHollywood": {
    "id": "Scene3DisfracesHollywood",
    "from": 1047,
    "durationInFrames": 691,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4ArchivosFechas": {
    "id": "Scene4ArchivosFechas",
    "from": 1738,
    "durationInFrames": 633,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5VerdadAlanLogan": {
    "id": "Scene5VerdadAlanLogan",
    "from": 2371,
    "durationInFrames": 939,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6MitoFbiEstafa": {
    "id": "Scene6MitoFbiEstafa",
    "from": 3310,
    "durationInFrames": 686,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7ConsultorCierre": {
    "id": "Scene7ConsultorCierre",
    "from": 3996,
    "durationInFrames": 576,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const FRANK_ABAGNALE_SUBTITLES: Record<
  keyof typeof FRANK_ABAGNALE_SCENES,
  SubtitleChunk[]
> = {
  "scene1GanchoMito": [
    {
      "from": 0,
      "to": 48,
      "words": [
        {
          "w": "¿Y",
          "s": 0,
          "e": 3
        },
        {
          "w": "si",
          "s": 5,
          "e": 8
        },
        {
          "w": "el",
          "s": 10,
          "e": 13
        },
        {
          "w": "estafador",
          "s": 14,
          "e": 44,
          "highlight": true
        }
      ]
    },
    {
      "from": 48,
      "to": 139,
      "words": [
        {
          "w": "más",
          "s": 48,
          "e": 65
        },
        {
          "w": "famoso",
          "s": 67,
          "e": 96
        },
        {
          "w": "de",
          "s": 98,
          "e": 101
        },
        {
          "w": "Hollywood",
          "s": 106,
          "e": 134,
          "highlight": true
        }
      ]
    },
    {
      "from": 139,
      "to": 226,
      "words": [
        {
          "w": "hubiera",
          "s": 139,
          "e": 158
        },
        {
          "w": "cometido",
          "s": 163,
          "e": 187
        },
        {
          "w": "su",
          "s": 192,
          "e": 197
        },
        {
          "w": "mayor",
          "s": 202,
          "e": 221
        }
      ]
    },
    {
      "from": 226,
      "to": 334,
      "words": [
        {
          "w": "engaño…",
          "s": 226,
          "e": 278,
          "highlight": true
        },
        {
          "w": "después",
          "s": 288,
          "e": 307
        },
        {
          "w": "de",
          "s": 310,
          "e": 312
        },
        {
          "w": "salir",
          "s": 317,
          "e": 331
        }
      ]
    },
    {
      "from": 334,
      "to": 387,
      "words": [
        {
          "w": "de",
          "s": 334,
          "e": 336
        },
        {
          "w": "prisión?",
          "s": 341,
          "e": 365,
          "highlight": true
        }
      ]
    }
  ],
  "scene2Memorias1980": [
    {
      "from": 21,
      "to": 160,
      "words": [
        {
          "w": "En",
          "s": 21,
          "e": 26
        },
        {
          "w": "1980,",
          "s": 31,
          "e": 107,
          "highlight": true
        },
        {
          "w": "Frank",
          "s": 112,
          "e": 127,
          "highlight": true
        },
        {
          "w": "Abagnale",
          "s": 131,
          "e": 155,
          "highlight": true
        }
      ]
    },
    {
      "from": 160,
      "to": 256,
      "words": [
        {
          "w": "Junior",
          "s": 160,
          "e": 179,
          "highlight": true
        },
        {
          "w": "publicó",
          "s": 184,
          "e": 208
        },
        {
          "w": "sus",
          "s": 213,
          "e": 218
        },
        {
          "w": "memorias",
          "s": 225,
          "e": 251
        }
      ]
    },
    {
      "from": 256,
      "to": 316,
      "words": [
        {
          "w": "y",
          "s": 256,
          "e": 261
        },
        {
          "w": "convenció",
          "s": 268,
          "e": 290
        },
        {
          "w": "al",
          "s": 292,
          "e": 295
        },
        {
          "w": "mundo",
          "s": 299,
          "e": 314
        }
      ]
    },
    {
      "from": 316,
      "to": 376,
      "words": [
        {
          "w": "de",
          "s": 316,
          "e": 319
        },
        {
          "w": "que,",
          "s": 323,
          "e": 347
        },
        {
          "w": "antes",
          "s": 357,
          "e": 367
        },
        {
          "w": "de",
          "s": 371,
          "e": 374
        }
      ]
    },
    {
      "from": 376,
      "to": 463,
      "words": [
        {
          "w": "los",
          "s": 376,
          "e": 381
        },
        {
          "w": "veintiún",
          "s": 386,
          "e": 405,
          "highlight": true
        },
        {
          "w": "años,",
          "s": 410,
          "e": 443
        },
        {
          "w": "había",
          "s": 448,
          "e": 458
        }
      ]
    },
    {
      "from": 463,
      "to": 539,
      "words": [
        {
          "w": "cobrado",
          "s": 463,
          "e": 487
        },
        {
          "w": "dos",
          "s": 491,
          "e": 501
        },
        {
          "w": "millones",
          "s": 506,
          "e": 530,
          "highlight": true
        },
        {
          "w": "y",
          "s": 535,
          "e": 537
        }
      ]
    },
    {
      "from": 539,
      "to": 597,
      "words": [
        {
          "w": "medio",
          "s": 539,
          "e": 551
        },
        {
          "w": "de",
          "s": 554,
          "e": 559
        },
        {
          "w": "dólares",
          "s": 563,
          "e": 583
        },
        {
          "w": "en",
          "s": 587,
          "e": 592
        }
      ]
    },
    {
      "from": 597,
      "to": 660,
      "words": [
        {
          "w": "cheques",
          "s": 597,
          "e": 611,
          "highlight": true
        },
        {
          "w": "falsos.",
          "s": 616,
          "e": 645,
          "highlight": true
        }
      ]
    }
  ],
  "scene3DisfracesHollywood": [
    {
      "from": 14,
      "to": 57,
      "words": [
        {
          "w": "Contó",
          "s": 14,
          "e": 28
        },
        {
          "w": "que",
          "s": 31,
          "e": 33
        },
        {
          "w": "se",
          "s": 35,
          "e": 38
        },
        {
          "w": "hizo",
          "s": 43,
          "e": 52
        }
      ]
    },
    {
      "from": 57,
      "to": 115,
      "words": [
        {
          "w": "pasar",
          "s": 57,
          "e": 71
        },
        {
          "w": "por",
          "s": 76,
          "e": 81
        },
        {
          "w": "piloto",
          "s": 86,
          "e": 105,
          "highlight": true
        },
        {
          "w": "de",
          "s": 107,
          "e": 110
        }
      ]
    },
    {
      "from": 115,
      "to": 239,
      "words": [
        {
          "w": "Pan",
          "s": 115,
          "e": 124,
          "highlight": true
        },
        {
          "w": "Am,",
          "s": 131,
          "e": 153,
          "highlight": true
        },
        {
          "w": "médico,",
          "s": 158,
          "e": 196,
          "highlight": true
        },
        {
          "w": "abogado",
          "s": 201,
          "e": 235,
          "highlight": true
        }
      ]
    },
    {
      "from": 239,
      "to": 343,
      "words": [
        {
          "w": "y",
          "s": 239,
          "e": 244
        },
        {
          "w": "profesor",
          "s": 249,
          "e": 268
        },
        {
          "w": "universitario,",
          "s": 273,
          "e": 335
        },
        {
          "w": "y",
          "s": 338,
          "e": 340
        }
      ]
    },
    {
      "from": 343,
      "to": 393,
      "words": [
        {
          "w": "que",
          "s": 343,
          "e": 345
        },
        {
          "w": "al",
          "s": 347,
          "e": 350
        },
        {
          "w": "final",
          "s": 355,
          "e": 374
        },
        {
          "w": "el",
          "s": 383,
          "e": 388
        }
      ]
    },
    {
      "from": 393,
      "to": 475,
      "words": [
        {
          "w": "FBI",
          "s": 393,
          "e": 417,
          "highlight": true
        },
        {
          "w": "lo",
          "s": 419,
          "e": 422
        },
        {
          "w": "contrató",
          "s": 427,
          "e": 451
        },
        {
          "w": "como",
          "s": 455,
          "e": 465
        }
      ]
    },
    {
      "from": 475,
      "to": 607,
      "words": [
        {
          "w": "asesor",
          "s": 475,
          "e": 489
        },
        {
          "w": "estrella.",
          "s": 494,
          "e": 532
        },
        {
          "w": "Hasta",
          "s": 547,
          "e": 566
        },
        {
          "w": "Spielberg",
          "s": 571,
          "e": 604,
          "highlight": true
        }
      ]
    },
    {
      "from": 607,
      "to": 647,
      "words": [
        {
          "w": "llevó",
          "s": 607,
          "e": 619
        },
        {
          "w": "su",
          "s": 621,
          "e": 623
        },
        {
          "w": "vida",
          "s": 628,
          "e": 638
        },
        {
          "w": "al",
          "s": 640,
          "e": 643
        }
      ]
    },
    {
      "from": 647,
      "to": 691,
      "words": [
        {
          "w": "cine.",
          "s": 647,
          "e": 681,
          "highlight": true
        }
      ]
    }
  ],
  "scene4ArchivosFechas": [
    {
      "from": 9,
      "to": 64,
      "words": [
        {
          "w": "Pero",
          "s": 9,
          "e": 19
        },
        {
          "w": "cuando",
          "s": 21,
          "e": 28
        },
        {
          "w": "empezaron",
          "s": 33,
          "e": 57
        },
        {
          "w": "a",
          "s": 60,
          "e": 62
        }
      ]
    },
    {
      "from": 64,
      "to": 139,
      "words": [
        {
          "w": "cruzar",
          "s": 64,
          "e": 81
        },
        {
          "w": "fechas",
          "s": 86,
          "e": 105
        },
        {
          "w": "en",
          "s": 108,
          "e": 110
        },
        {
          "w": "archivos",
          "s": 115,
          "e": 134,
          "highlight": true
        }
      ]
    },
    {
      "from": 139,
      "to": 268,
      "words": [
        {
          "w": "judiciales",
          "s": 139,
          "e": 177,
          "highlight": true
        },
        {
          "w": "y",
          "s": 180,
          "e": 182
        },
        {
          "w": "registros",
          "s": 194,
          "e": 211
        },
        {
          "w": "carcelarios,",
          "s": 216,
          "e": 264,
          "highlight": true
        }
      ]
    },
    {
      "from": 268,
      "to": 398,
      "words": [
        {
          "w": "apareció",
          "s": 268,
          "e": 292
        },
        {
          "w": "una",
          "s": 297,
          "e": 302
        },
        {
          "w": "pregunta",
          "s": 307,
          "e": 326
        },
        {
          "w": "incómoda:",
          "s": 331,
          "e": 379
        }
      ]
    },
    {
      "from": 398,
      "to": 475,
      "words": [
        {
          "w": "¿cómo",
          "s": 398,
          "e": 412
        },
        {
          "w": "podía",
          "s": 417,
          "e": 432
        },
        {
          "w": "estar",
          "s": 436,
          "e": 446
        },
        {
          "w": "volando",
          "s": 451,
          "e": 470
        }
      ]
    },
    {
      "from": 475,
      "to": 523,
      "words": [
        {
          "w": "por",
          "s": 475,
          "e": 480
        },
        {
          "w": "el",
          "s": 482,
          "e": 484
        },
        {
          "w": "mundo",
          "s": 489,
          "e": 508
        },
        {
          "w": "si",
          "s": 513,
          "e": 518
        }
      ]
    },
    {
      "from": 523,
      "to": 590,
      "words": [
        {
          "w": "las",
          "s": 523,
          "e": 528
        },
        {
          "w": "planillas",
          "s": 532,
          "e": 552
        },
        {
          "w": "decían",
          "s": 556,
          "e": 576
        },
        {
          "w": "otra",
          "s": 578,
          "e": 585
        }
      ]
    },
    {
      "from": 590,
      "to": 633,
      "words": [
        {
          "w": "cosa?",
          "s": 590,
          "e": 609
        }
      ]
    }
  ],
  "scene5VerdadAlanLogan": [
    {
      "from": 24,
      "to": 130,
      "words": [
        {
          "w": "En",
          "s": 24,
          "e": 29
        },
        {
          "w": "2020,",
          "s": 34,
          "e": 82,
          "highlight": true
        },
        {
          "w": "el",
          "s": 84,
          "e": 87
        },
        {
          "w": "investigador",
          "s": 91,
          "e": 125
        }
      ]
    },
    {
      "from": 130,
      "to": 231,
      "words": [
        {
          "w": "Alan",
          "s": 130,
          "e": 144,
          "highlight": true
        },
        {
          "w": "Logan",
          "s": 149,
          "e": 173,
          "highlight": true
        },
        {
          "w": "revisó",
          "s": 178,
          "e": 197
        },
        {
          "w": "documentos",
          "s": 209,
          "e": 226
        }
      ]
    },
    {
      "from": 231,
      "to": 312,
      "words": [
        {
          "w": "oficiales",
          "s": 231,
          "e": 264
        },
        {
          "w": "y",
          "s": 269,
          "e": 274
        },
        {
          "w": "descubrió",
          "s": 281,
          "e": 303
        },
        {
          "w": "la",
          "s": 305,
          "e": 307
        }
      ]
    },
    {
      "from": 312,
      "to": 423,
      "words": [
        {
          "w": "verdad:",
          "s": 312,
          "e": 360,
          "highlight": true
        },
        {
          "w": "durante",
          "s": 363,
          "e": 379
        },
        {
          "w": "gran",
          "s": 384,
          "e": 399
        },
        {
          "w": "parte",
          "s": 403,
          "e": 418
        }
      ]
    },
    {
      "from": 423,
      "to": 495,
      "words": [
        {
          "w": "de",
          "s": 423,
          "e": 425
        },
        {
          "w": "esa",
          "s": 427,
          "e": 437
        },
        {
          "w": "supuesta",
          "s": 442,
          "e": 471
        },
        {
          "w": "gira",
          "s": 475,
          "e": 490
        }
      ]
    },
    {
      "from": 495,
      "to": 624,
      "words": [
        {
          "w": "millonaria,",
          "s": 495,
          "e": 543
        },
        {
          "w": "Abagnale",
          "s": 547,
          "e": 576,
          "highlight": true
        },
        {
          "w": "estaba",
          "s": 581,
          "e": 595
        },
        {
          "w": "preso",
          "s": 605,
          "e": 622,
          "highlight": true
        }
      ]
    },
    {
      "from": 624,
      "to": 735,
      "words": [
        {
          "w": "por",
          "s": 624,
          "e": 634
        },
        {
          "w": "estafas",
          "s": 639,
          "e": 658
        },
        {
          "w": "menores.",
          "s": 663,
          "e": 691
        },
        {
          "w": "Sus",
          "s": 720,
          "e": 730
        }
      ]
    },
    {
      "from": 735,
      "to": 787,
      "words": [
        {
          "w": "cheques",
          "s": 735,
          "e": 744,
          "highlight": true
        },
        {
          "w": "reales",
          "s": 749,
          "e": 768
        },
        {
          "w": "de",
          "s": 771,
          "e": 773
        },
        {
          "w": "Pan",
          "s": 778,
          "e": 783,
          "highlight": true
        }
      ]
    },
    {
      "from": 787,
      "to": 855,
      "words": [
        {
          "w": "Am",
          "s": 787,
          "e": 797
        },
        {
          "w": "sumaron",
          "s": 802,
          "e": 826
        },
        {
          "w": "menos",
          "s": 831,
          "e": 840
        },
        {
          "w": "de",
          "s": 845,
          "e": 850
        }
      ]
    },
    {
      "from": 855,
      "to": 939,
      "words": [
        {
          "w": "mil",
          "s": 855,
          "e": 859,
          "highlight": true
        },
        {
          "w": "quinientos",
          "s": 869,
          "e": 893,
          "highlight": true
        },
        {
          "w": "dólares.",
          "s": 898,
          "e": 927,
          "highlight": true
        }
      ]
    }
  ],
  "scene6MitoFbiEstafa": [
    {
      "from": 12,
      "to": 96,
      "words": [
        {
          "w": "Tampoco",
          "s": 12,
          "e": 31
        },
        {
          "w": "trabajó",
          "s": 36,
          "e": 55
        },
        {
          "w": "jamás",
          "s": 60,
          "e": 84
        },
        {
          "w": "para",
          "s": 88,
          "e": 93
        }
      ]
    },
    {
      "from": 96,
      "to": 168,
      "words": [
        {
          "w": "el",
          "s": 96,
          "e": 98
        },
        {
          "w": "FBI,",
          "s": 103,
          "e": 146
        },
        {
          "w": "que",
          "s": 148,
          "e": 151
        },
        {
          "w": "solo",
          "s": 156,
          "e": 165
        }
      ]
    },
    {
      "from": 168,
      "to": 208,
      "words": [
        {
          "w": "lo",
          "s": 168,
          "e": 170
        },
        {
          "w": "invitó",
          "s": 175,
          "e": 191
        },
        {
          "w": "a",
          "s": 192,
          "e": 194
        },
        {
          "w": "dar",
          "s": 199,
          "e": 204
        }
      ]
    },
    {
      "from": 208,
      "to": 309,
      "words": [
        {
          "w": "charlas",
          "s": 208,
          "e": 228,
          "highlight": true
        },
        {
          "w": "sin",
          "s": 232,
          "e": 237
        },
        {
          "w": "sueldo.",
          "s": 242,
          "e": 295,
          "highlight": true
        },
        {
          "w": "Su",
          "s": 300,
          "e": 304
        }
      ]
    },
    {
      "from": 309,
      "to": 398,
      "words": [
        {
          "w": "verdadera",
          "s": 309,
          "e": 333
        },
        {
          "w": "gran",
          "s": 338,
          "e": 352
        },
        {
          "w": "estafa",
          "s": 360,
          "e": 386
        },
        {
          "w": "no",
          "s": 391,
          "e": 396
        }
      ]
    },
    {
      "from": 398,
      "to": 468,
      "words": [
        {
          "w": "fueron",
          "s": 398,
          "e": 410
        },
        {
          "w": "los",
          "s": 415,
          "e": 420
        },
        {
          "w": "disfraces",
          "s": 427,
          "e": 458
        },
        {
          "w": "ni",
          "s": 460,
          "e": 463
        }
      ]
    },
    {
      "from": 468,
      "to": 566,
      "words": [
        {
          "w": "los",
          "s": 468,
          "e": 472
        },
        {
          "w": "cheques:",
          "s": 477,
          "e": 525
        },
        {
          "w": "fue",
          "s": 528,
          "e": 535
        },
        {
          "w": "vender",
          "s": 537,
          "e": 559
        }
      ]
    },
    {
      "from": 566,
      "to": 686,
      "words": [
        {
          "w": "su",
          "s": 566,
          "e": 573
        },
        {
          "w": "propia",
          "s": 578,
          "e": 597
        },
        {
          "w": "historia",
          "s": 607,
          "e": 619,
          "highlight": true
        },
        {
          "w": "inventada.",
          "s": 621,
          "e": 684,
          "highlight": true
        }
      ]
    }
  ],
  "scene7ConsultorCierre": [
    {
      "from": 2,
      "to": 50,
      "words": [
        {
          "w": "Con",
          "s": 2,
          "e": 7
        },
        {
          "w": "ese",
          "s": 12,
          "e": 17
        },
        {
          "w": "mito",
          "s": 22,
          "e": 41
        },
        {
          "w": "se",
          "s": 43,
          "e": 46
        }
      ]
    },
    {
      "from": 50,
      "to": 142,
      "words": [
        {
          "w": "volvió",
          "s": 50,
          "e": 65
        },
        {
          "w": "consultor",
          "s": 79,
          "e": 98,
          "highlight": true
        },
        {
          "w": "millonario",
          "s": 103,
          "e": 127,
          "highlight": true
        },
        {
          "w": "en",
          "s": 132,
          "e": 137
        }
      ]
    },
    {
      "from": 142,
      "to": 265,
      "words": [
        {
          "w": "seguridad.",
          "s": 142,
          "e": 218
        },
        {
          "w": "¿Creías",
          "s": 222,
          "e": 242
        },
        {
          "w": "que",
          "s": 245,
          "e": 247
        },
        {
          "w": "la",
          "s": 252,
          "e": 258
        }
      ]
    },
    {
      "from": 265,
      "to": 327,
      "words": [
        {
          "w": "historia",
          "s": 265,
          "e": 276,
          "highlight": true
        },
        {
          "w": "de",
          "s": 278,
          "e": 281
        },
        {
          "w": "Atrápame",
          "s": 286,
          "e": 314,
          "highlight": true
        },
        {
          "w": "si",
          "s": 319,
          "e": 324
        }
      ]
    },
    {
      "from": 327,
      "to": 415,
      "words": [
        {
          "w": "puedes",
          "s": 327,
          "e": 348
        },
        {
          "w": "era",
          "s": 355,
          "e": 362
        },
        {
          "w": "real,",
          "s": 374,
          "e": 396,
          "highlight": true
        },
        {
          "w": "o",
          "s": 401,
          "e": 406
        }
      ]
    },
    {
      "from": 415,
      "to": 492,
      "words": [
        {
          "w": "ya",
          "s": 415,
          "e": 420
        },
        {
          "w": "sospechabas",
          "s": 425,
          "e": 463
        },
        {
          "w": "que",
          "s": 466,
          "e": 468
        },
        {
          "w": "algo",
          "s": 475,
          "e": 482
        }
      ]
    },
    {
      "from": 492,
      "to": 576,
      "words": [
        {
          "w": "no",
          "s": 492,
          "e": 497
        },
        {
          "w": "cerraba?",
          "s": 502,
          "e": 540
        }
      ]
    }
  ]
};
