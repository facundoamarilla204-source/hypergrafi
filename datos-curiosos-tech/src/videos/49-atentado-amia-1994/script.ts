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

export const AMIA_CONFIG = {
  id: "Tech49AtentadoAmia1994",
  coverId: "Tech49Cover",
  title: "El atentado a la AMIA: ¿qué pasó realmente? (1994)",
  fps: 60,
  totalFrames: 5316, // 88.60s @ 60fps (audio 88.00s = 5280f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/49-atentado-amia-1994/cartoon-base.mp4",
  coverBgSrc: "cartoon/49-atentado-amia-1994/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/atentado-amia-1994-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const AMIA_SCENES = {
  "scene1PreguntaInicial": {
    "id": "Scene1PreguntaInicial",
    "from": 0,
    "durationInFrames": 705,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2ContextoOnce": {
    "id": "Scene2ContextoOnce",
    "from": 705,
    "durationInFrames": 917,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3Irregularidades": {
    "id": "Scene3Irregularidades",
    "from": 1622,
    "durationInFrames": 605,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4NuevaPregunta": {
    "id": "Scene4NuevaPregunta",
    "from": 2227,
    "durationInFrames": 504,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5RevelacionJuicio": {
    "id": "Scene5RevelacionJuicio",
    "from": 2731,
    "durationInFrames": 792,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6GiroFinalCorte": {
    "id": "Scene6GiroFinalCorte",
    "from": 3523,
    "durationInFrames": 977,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7CierreJusticia": {
    "id": "Scene7CierreJusticia",
    "from": 4500,
    "durationInFrames": 816,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const AMIA_SUBTITLES: Record<
  keyof typeof AMIA_SCENES,
  SubtitleChunk[]
> = {
  "scene1PreguntaInicial": [
    {
      "from": 0,
      "to": 89,
      "words": [
        {
          "w": "El",
          "s": 0,
          "e": 7
        },
        {
          "w": "atentado",
          "s": 10,
          "e": 30,
          "highlight": true
        },
        {
          "w": "más",
          "s": 34,
          "e": 55
        },
        {
          "w": "brutal",
          "s": 58,
          "e": 86,
          "highlight": true
        }
      ]
    },
    {
      "from": 89,
      "to": 163,
      "words": [
        {
          "w": "de",
          "s": 89,
          "e": 91
        },
        {
          "w": "la",
          "s": 94,
          "e": 96
        },
        {
          "w": "historia",
          "s": 103,
          "e": 115
        },
        {
          "w": "argentina",
          "s": 120,
          "e": 154
        }
      ]
    },
    {
      "from": 163,
      "to": 322,
      "words": [
        {
          "w": "dejó",
          "s": 163,
          "e": 187
        },
        {
          "w": "85",
          "s": 194,
          "e": 216,
          "highlight": true
        },
        {
          "w": "muertos.",
          "s": 223,
          "e": 305,
          "highlight": true
        }
      ]
    },
    {
      "from": 322,
      "to": 398,
      "words": [
        {
          "w": "Pero",
          "s": 322,
          "e": 331
        },
        {
          "w": "lo",
          "s": 334,
          "e": 336
        },
        {
          "w": "más",
          "s": 341,
          "e": 346
        },
        {
          "w": "inquietante",
          "s": 350,
          "e": 389,
          "highlight": true
        }
      ]
    },
    {
      "from": 398,
      "to": 449,
      "words": [
        {
          "w": "no",
          "s": 398,
          "e": 408
        },
        {
          "w": "fue",
          "s": 413,
          "e": 422
        },
        {
          "w": "solo",
          "s": 427,
          "e": 442
        },
        {
          "w": "lo",
          "s": 444,
          "e": 446
        }
      ]
    },
    {
      "from": 449,
      "to": 550,
      "words": [
        {
          "w": "que",
          "s": 449,
          "e": 451
        },
        {
          "w": "ocurrió",
          "s": 456,
          "e": 475
        },
        {
          "w": "aquella",
          "s": 480,
          "e": 494
        },
        {
          "w": "mañana,",
          "s": 499,
          "e": 547
        }
      ]
    },
    {
      "from": 550,
      "to": 617,
      "words": [
        {
          "w": "sino",
          "s": 550,
          "e": 566
        },
        {
          "w": "todo",
          "s": 576,
          "e": 595
        },
        {
          "w": "lo",
          "s": 598,
          "e": 600
        },
        {
          "w": "que",
          "s": 605,
          "e": 610
        }
      ]
    },
    {
      "from": 617,
      "to": 697,
      "words": [
        {
          "w": "pasó",
          "s": 617,
          "e": 629
        },
        {
          "w": "después.",
          "s": 636,
          "e": 691
        }
      ]
    }
  ],
  "scene2ContextoOnce": [
    {
      "from": 15,
      "to": 82,
      "words": [
        {
          "w": "El",
          "s": 15,
          "e": 25
        },
        {
          "w": "18",
          "s": 29,
          "e": 49,
          "highlight": true
        },
        {
          "w": "de",
          "s": 53,
          "e": 58
        },
        {
          "w": "julio",
          "s": 63,
          "e": 77,
          "highlight": true
        }
      ]
    },
    {
      "from": 82,
      "to": 241,
      "words": [
        {
          "w": "de",
          "s": 82,
          "e": 87
        },
        {
          "w": "1994,",
          "s": 92,
          "e": 197,
          "highlight": true
        },
        {
          "w": "una",
          "s": 200,
          "e": 202
        },
        {
          "w": "explosión",
          "s": 207,
          "e": 236
        }
      ]
    },
    {
      "from": 241,
      "to": 301,
      "words": [
        {
          "w": "destruyó",
          "s": 241,
          "e": 262
        },
        {
          "w": "la",
          "s": 265,
          "e": 269
        },
        {
          "w": "sede",
          "s": 274,
          "e": 289
        },
        {
          "w": "de",
          "s": 293,
          "e": 298
        }
      ]
    },
    {
      "from": 301,
      "to": 361,
      "words": [
        {
          "w": "la",
          "s": 301,
          "e": 303
        },
        {
          "w": "AMIA,",
          "s": 313,
          "e": 346,
          "highlight": true
        },
        {
          "w": "en",
          "s": 349,
          "e": 351
        },
        {
          "w": "el",
          "s": 356,
          "e": 358
        }
      ]
    },
    {
      "from": 361,
      "to": 411,
      "words": [
        {
          "w": "barrio",
          "s": 361,
          "e": 375
        },
        {
          "w": "de",
          "s": 377,
          "e": 380
        },
        {
          "w": "Once,",
          "s": 385,
          "e": 409,
          "highlight": true
        }
      ]
    },
    {
      "from": 411,
      "to": 490,
      "words": [
        {
          "w": "en",
          "s": 411,
          "e": 413
        },
        {
          "w": "Buenos",
          "s": 418,
          "e": 433
        },
        {
          "w": "Aires.",
          "s": 435,
          "e": 473
        }
      ]
    },
    {
      "from": 490,
      "to": 632,
      "words": [
        {
          "w": "Murieron",
          "s": 490,
          "e": 519
        },
        {
          "w": "85",
          "s": 526,
          "e": 543,
          "highlight": true
        },
        {
          "w": "personas,",
          "s": 548,
          "e": 629
        }
      ]
    },
    {
      "from": 632,
      "to": 721,
      "words": [
        {
          "w": "más",
          "s": 632,
          "e": 639
        },
        {
          "w": "de",
          "s": 644,
          "e": 649
        },
        {
          "w": "300",
          "s": 656,
          "e": 682,
          "highlight": true
        },
        {
          "w": "resultaron",
          "s": 687,
          "e": 716
        }
      ]
    },
    {
      "from": 721,
      "to": 795,
      "words": [
        {
          "w": "heridas",
          "s": 721,
          "e": 745,
          "highlight": true
        },
        {
          "w": "y",
          "s": 754,
          "e": 759
        },
        {
          "w": "comenzó",
          "s": 764,
          "e": 781
        },
        {
          "w": "una",
          "s": 783,
          "e": 788
        }
      ]
    },
    {
      "from": 795,
      "to": 904,
      "words": [
        {
          "w": "investigación",
          "s": 795,
          "e": 826
        },
        {
          "w": "judicial",
          "s": 831,
          "e": 860
        },
        {
          "w": "clave.",
          "s": 874,
          "e": 898
        }
      ]
    }
  ],
  "scene3Irregularidades": [
    {
      "from": 20,
      "to": 58,
      "words": [
        {
          "w": "Con",
          "s": 20,
          "e": 24
        },
        {
          "w": "el",
          "s": 27,
          "e": 29
        },
        {
          "w": "paso",
          "s": 34,
          "e": 44
        },
        {
          "w": "del",
          "s": 48,
          "e": 53
        }
      ]
    },
    {
      "from": 58,
      "to": 138,
      "words": [
        {
          "w": "tiempo,",
          "s": 58,
          "e": 92
        },
        {
          "w": "la",
          "s": 94,
          "e": 96
        },
        {
          "w": "causa",
          "s": 106,
          "e": 120
        },
        {
          "w": "empezó",
          "s": 123,
          "e": 136
        }
      ]
    },
    {
      "from": 138,
      "to": 252,
      "words": [
        {
          "w": "a",
          "s": 138,
          "e": 140
        },
        {
          "w": "acumular",
          "s": 142,
          "e": 168
        },
        {
          "w": "irregularidades:",
          "s": 171,
          "e": 245,
          "highlight": true
        }
      ]
    },
    {
      "from": 252,
      "to": 418,
      "words": [
        {
          "w": "testimonios",
          "s": 252,
          "e": 279
        },
        {
          "w": "cuestionados,",
          "s": 281,
          "e": 336
        },
        {
          "w": "pruebas",
          "s": 339,
          "e": 356
        },
        {
          "w": "manipuladas",
          "s": 360,
          "e": 399,
          "highlight": true
        }
      ]
    },
    {
      "from": 418,
      "to": 485,
      "words": [
        {
          "w": "y",
          "s": 418,
          "e": 420
        },
        {
          "w": "decisiones",
          "s": 423,
          "e": 449
        },
        {
          "w": "que",
          "s": 452,
          "e": 456
        },
        {
          "w": "pusieron",
          "s": 461,
          "e": 480
        }
      ]
    },
    {
      "from": 485,
      "to": 548,
      "words": [
        {
          "w": "en",
          "s": 485,
          "e": 490
        },
        {
          "w": "duda",
          "s": 492,
          "e": 504
        },
        {
          "w": "toda",
          "s": 519,
          "e": 533
        },
        {
          "w": "la",
          "s": 536,
          "e": 538
        }
      ]
    },
    {
      "from": 548,
      "to": 592,
      "words": [
        {
          "w": "investigación.",
          "s": 548,
          "e": 586
        }
      ]
    }
  ],
  "scene4NuevaPregunta": [
    {
      "from": 19,
      "to": 106,
      "words": [
        {
          "w": "Y",
          "s": 19,
          "e": 24
        },
        {
          "w": "entonces",
          "s": 31,
          "e": 63
        },
        {
          "w": "apareció",
          "s": 67,
          "e": 91
        },
        {
          "w": "una",
          "s": 96,
          "e": 101
        }
      ]
    },
    {
      "from": 106,
      "to": 257,
      "words": [
        {
          "w": "pregunta",
          "s": 106,
          "e": 130
        },
        {
          "w": "aún",
          "s": 139,
          "e": 163
        },
        {
          "w": "más",
          "s": 168,
          "e": 178
        },
        {
          "w": "inquietante:",
          "s": 183,
          "e": 255,
          "highlight": true
        }
      ]
    },
    {
      "from": 257,
      "to": 346,
      "words": [
        {
          "w": "¿alguien",
          "s": 257,
          "e": 274
        },
        {
          "w": "intentó",
          "s": 279,
          "e": 303
        },
        {
          "w": "desviar",
          "s": 310,
          "e": 331,
          "highlight": true
        },
        {
          "w": "la",
          "s": 334,
          "e": 336
        }
      ]
    },
    {
      "from": 346,
      "to": 423,
      "words": [
        {
          "w": "causa",
          "s": 346,
          "e": 365
        },
        {
          "w": "desde",
          "s": 372,
          "e": 382
        },
        {
          "w": "adentro",
          "s": 384,
          "e": 408
        },
        {
          "w": "del",
          "s": 413,
          "e": 418
        }
      ]
    },
    {
      "from": 423,
      "to": 496,
      "words": [
        {
          "w": "propio",
          "s": 423,
          "e": 437
        },
        {
          "w": "Estado?",
          "s": 449,
          "e": 490,
          "highlight": true
        }
      ]
    }
  ],
  "scene5RevelacionJuicio": [
    {
      "from": 15,
      "to": 111,
      "words": [
        {
          "w": "En",
          "s": 15,
          "e": 19
        },
        {
          "w": "2004,",
          "s": 24,
          "e": 77,
          "highlight": true
        },
        {
          "w": "el",
          "s": 82,
          "e": 87
        },
        {
          "w": "primer",
          "s": 96,
          "e": 106
        }
      ]
    },
    {
      "from": 111,
      "to": 226,
      "words": [
        {
          "w": "juicio",
          "s": 111,
          "e": 130
        },
        {
          "w": "terminó",
          "s": 135,
          "e": 154
        },
        {
          "w": "en",
          "s": 156,
          "e": 159
        },
        {
          "w": "escándalo:",
          "s": 163,
          "e": 221,
          "highlight": true
        }
      ]
    },
    {
      "from": 226,
      "to": 307,
      "words": [
        {
          "w": "la",
          "s": 226,
          "e": 231
        },
        {
          "w": "Justicia",
          "s": 238,
          "e": 255,
          "highlight": true
        },
        {
          "w": "comprobó",
          "s": 259,
          "e": 283
        },
        {
          "w": "pruebas",
          "s": 288,
          "e": 303
        }
      ]
    },
    {
      "from": 307,
      "to": 394,
      "words": [
        {
          "w": "fabricadas",
          "s": 307,
          "e": 346,
          "highlight": true
        },
        {
          "w": "y",
          "s": 351,
          "e": 355
        },
        {
          "w": "pagos",
          "s": 365,
          "e": 379
        },
        {
          "w": "a",
          "s": 384,
          "e": 389
        }
      ]
    },
    {
      "from": 394,
      "to": 495,
      "words": [
        {
          "w": "Carlos",
          "s": 394,
          "e": 408,
          "highlight": true
        },
        {
          "w": "Telleldín",
          "s": 413,
          "e": 447,
          "highlight": true
        },
        {
          "w": "para",
          "s": 451,
          "e": 456
        },
        {
          "w": "incriminar",
          "s": 461,
          "e": 485
        }
      ]
    },
    {
      "from": 495,
      "to": 643,
      "words": [
        {
          "w": "falsamente",
          "s": 495,
          "e": 533
        },
        {
          "w": "a",
          "s": 535,
          "e": 538
        },
        {
          "w": "policías",
          "s": 544,
          "e": 562
        },
        {
          "w": "bonaerenses.",
          "s": 567,
          "e": 627,
          "highlight": true
        }
      ]
    },
    {
      "from": 643,
      "to": 730,
      "words": [
        {
          "w": "Todos",
          "s": 643,
          "e": 658
        },
        {
          "w": "los",
          "s": 663,
          "e": 667
        },
        {
          "w": "acusados",
          "s": 672,
          "e": 701,
          "highlight": true
        },
        {
          "w": "fueron",
          "s": 711,
          "e": 725
        }
      ]
    },
    {
      "from": 730,
      "to": 774,
      "words": [
        {
          "w": "absueltos.",
          "s": 730,
          "e": 768,
          "highlight": true
        }
      ]
    }
  ],
  "scene6GiroFinalCorte": [
    {
      "from": 24,
      "to": 125,
      "words": [
        {
          "w": "Años",
          "s": 24,
          "e": 39
        },
        {
          "w": "después,",
          "s": 46,
          "e": 82
        },
        {
          "w": "otro",
          "s": 87,
          "e": 96
        },
        {
          "w": "juicio",
          "s": 101,
          "e": 120
        }
      ]
    },
    {
      "from": 125,
      "to": 219,
      "words": [
        {
          "w": "condenó",
          "s": 125,
          "e": 144
        },
        {
          "w": "por",
          "s": 149,
          "e": 154
        },
        {
          "w": "encubrimiento",
          "s": 159,
          "e": 197,
          "highlight": true
        },
        {
          "w": "al",
          "s": 207,
          "e": 211
        }
      ]
    },
    {
      "from": 219,
      "to": 312,
      "words": [
        {
          "w": "exjuez",
          "s": 219,
          "e": 240
        },
        {
          "w": "Juan",
          "s": 245,
          "e": 255,
          "highlight": true
        },
        {
          "w": "José",
          "s": 259,
          "e": 274,
          "highlight": true
        },
        {
          "w": "Galeano",
          "s": 279,
          "e": 303,
          "highlight": true
        }
      ]
    },
    {
      "from": 312,
      "to": 418,
      "words": [
        {
          "w": "y",
          "s": 312,
          "e": 315
        },
        {
          "w": "otros",
          "s": 317,
          "e": 331
        },
        {
          "w": "responsables.",
          "s": 336,
          "e": 399
        }
      ]
    },
    {
      "from": 418,
      "to": 514,
      "words": [
        {
          "w": "En",
          "s": 418,
          "e": 420
        },
        {
          "w": "2024,",
          "s": 423,
          "e": 485,
          "highlight": true
        },
        {
          "w": "la",
          "s": 487,
          "e": 490
        },
        {
          "w": "Corte",
          "s": 499,
          "e": 509,
          "highlight": true
        }
      ]
    },
    {
      "from": 514,
      "to": 646,
      "words": [
        {
          "w": "Interamericana",
          "s": 514,
          "e": 557,
          "highlight": true
        },
        {
          "w": "responsabilizó",
          "s": 569,
          "e": 605
        },
        {
          "w": "al",
          "s": 610,
          "e": 615
        },
        {
          "w": "Estado",
          "s": 624,
          "e": 634,
          "highlight": true
        }
      ]
    },
    {
      "from": 646,
      "to": 720,
      "words": [
        {
          "w": "argentino,",
          "s": 646,
          "e": 691
        },
        {
          "w": "y",
          "s": 694,
          "e": 696
        },
        {
          "w": "en",
          "s": 699,
          "e": 701
        },
        {
          "w": "2025",
          "s": 706,
          "e": 718,
          "highlight": true
        }
      ]
    },
    {
      "from": 720,
      "to": 823,
      "words": [
        {
          "w": "se",
          "s": 720,
          "e": 773
        },
        {
          "w": "habilitó",
          "s": 775,
          "e": 797
        },
        {
          "w": "el",
          "s": 799,
          "e": 802
        },
        {
          "w": "juicio",
          "s": 807,
          "e": 821
        }
      ]
    },
    {
      "from": 823,
      "to": 903,
      "words": [
        {
          "w": "en",
          "s": 823,
          "e": 826
        },
        {
          "w": "ausencia",
          "s": 833,
          "e": 859,
          "highlight": true
        },
        {
          "w": "contra",
          "s": 864,
          "e": 879
        },
        {
          "w": "diez",
          "s": 883,
          "e": 898,
          "highlight": true
        }
      ]
    },
    {
      "from": 903,
      "to": 971,
      "words": [
        {
          "w": "acusados.",
          "s": 903,
          "e": 965,
          "highlight": true
        }
      ]
    }
  ],
  "scene7CierreJusticia": [
    {
      "from": 12,
      "to": 86,
      "words": [
        {
          "w": "Más",
          "s": 12,
          "e": 22
        },
        {
          "w": "de",
          "s": 24,
          "e": 26
        },
        {
          "w": "tres",
          "s": 36,
          "e": 50
        },
        {
          "w": "décadas",
          "s": 55,
          "e": 79
        }
      ]
    },
    {
      "from": 86,
      "to": 254,
      "words": [
        {
          "w": "después,",
          "s": 86,
          "e": 127
        },
        {
          "w": "85",
          "s": 132,
          "e": 180,
          "highlight": true
        },
        {
          "w": "víctimas",
          "s": 190,
          "e": 218,
          "highlight": true
        },
        {
          "w": "siguen",
          "s": 228,
          "e": 247
        }
      ]
    },
    {
      "from": 254,
      "to": 348,
      "words": [
        {
          "w": "esperando",
          "s": 254,
          "e": 271
        },
        {
          "w": "justicia.",
          "s": 276,
          "e": 310,
          "highlight": true
        }
      ]
    },
    {
      "from": 348,
      "to": 420,
      "words": [
        {
          "w": "Porque",
          "s": 348,
          "e": 362
        },
        {
          "w": "no",
          "s": 377,
          "e": 382
        },
        {
          "w": "solo",
          "s": 386,
          "e": 396
        },
        {
          "w": "faltan",
          "s": 401,
          "e": 415
        }
      ]
    },
    {
      "from": 420,
      "to": 516,
      "words": [
        {
          "w": "respuestas",
          "s": 420,
          "e": 449
        },
        {
          "w": "sobre",
          "s": 454,
          "e": 468
        },
        {
          "w": "quién",
          "s": 478,
          "e": 492
        },
        {
          "w": "cometió",
          "s": 497,
          "e": 514
        }
      ]
    },
    {
      "from": 516,
      "to": 617,
      "words": [
        {
          "w": "el",
          "s": 516,
          "e": 518
        },
        {
          "w": "atentado,",
          "s": 521,
          "e": 574,
          "highlight": true
        },
        {
          "w": "sino",
          "s": 578,
          "e": 588
        },
        {
          "w": "sobre",
          "s": 593,
          "e": 607
        }
      ]
    },
    {
      "from": 617,
      "to": 737,
      "words": [
        {
          "w": "quiénes",
          "s": 617,
          "e": 641
        },
        {
          "w": "impidieron",
          "s": 648,
          "e": 674
        },
        {
          "w": "conocer",
          "s": 679,
          "e": 703
        },
        {
          "w": "toda",
          "s": 718,
          "e": 732
        }
      ]
    },
    {
      "from": 737,
      "to": 786,
      "words": [
        {
          "w": "la",
          "s": 737,
          "e": 739
        },
        {
          "w": "verdad.",
          "s": 742,
          "e": 780,
          "highlight": true
        }
      ]
    }
  ]
};
