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

export const EMBAJADA_CONFIG = {
  id: "Tech50EmbajadaIsrael1992",
  coverId: "Tech50Cover",
  title: "El atentado a la Embajada de Israel en Buenos Aires (1992)",
  fps: 60,
  totalFrames: 4423, // 73.72s @ 60fps (audio 73.12s = 4387f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/50-embajada-israel-1992/cartoon-base.mp4",
  coverBgSrc: "cartoon/50-embajada-israel-1992/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/embajada-israel-1992-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const EMBAJADA_SCENES = {
  "scene1PreguntaInicial": {
    "id": "Scene1PreguntaInicial",
    "from": 0,
    "durationInFrames": 539,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2ContextoRetiro": {
    "id": "Scene2ContextoRetiro",
    "from": 539,
    "durationInFrames": 575,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3PrimeraPistaCorte": {
    "id": "Scene3PrimeraPistaCorte",
    "from": 1114,
    "durationInFrames": 697,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4NuevaPregunta": {
    "id": "Scene4NuevaPregunta",
    "from": 1811,
    "durationInFrames": 457,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5RevelacionPistas": {
    "id": "Scene5RevelacionPistas",
    "from": 2268,
    "durationInFrames": 705,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6GiroFinal1999": {
    "id": "Scene6GiroFinal1999",
    "from": 2973,
    "durationInFrames": 665,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7CierreDeuda": {
    "id": "Scene7CierreDeuda",
    "from": 3638,
    "durationInFrames": 785,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const EMBAJADA_SUBTITLES: Record<
  keyof typeof EMBAJADA_SCENES,
  SubtitleChunk[]
> = {
  "scene1PreguntaInicial": [
    {
      "from": 0,
      "to": 67,
      "words": [
        {
          "w": "Buenos",
          "s": 0,
          "e": 14
        },
        {
          "w": "Aires",
          "s": 19,
          "e": 35
        },
        {
          "w": "sufrió",
          "s": 38,
          "e": 58
        },
        {
          "w": "un",
          "s": 60,
          "e": 62
        }
      ]
    },
    {
      "from": 67,
      "to": 139,
      "words": [
        {
          "w": "atentado",
          "s": 67,
          "e": 96,
          "highlight": true
        },
        {
          "w": "que",
          "s": 101,
          "e": 106
        },
        {
          "w": "borró",
          "s": 110,
          "e": 125
        },
        {
          "w": "una",
          "s": 130,
          "e": 134
        }
      ]
    },
    {
      "from": 139,
      "to": 254,
      "words": [
        {
          "w": "embajada",
          "s": 139,
          "e": 163,
          "highlight": true
        },
        {
          "w": "entera",
          "s": 175,
          "e": 192
        },
        {
          "w": "del",
          "s": 197,
          "e": 202
        },
        {
          "w": "mapa,",
          "s": 206,
          "e": 250
        }
      ]
    },
    {
      "from": 254,
      "to": 307,
      "words": [
        {
          "w": "pero",
          "s": 254,
          "e": 264
        },
        {
          "w": "más",
          "s": 267,
          "e": 274
        },
        {
          "w": "de",
          "s": 278,
          "e": 283
        },
        {
          "w": "treinta",
          "s": 288,
          "e": 302,
          "highlight": true
        }
      ]
    },
    {
      "from": 307,
      "to": 398,
      "words": [
        {
          "w": "años",
          "s": 307,
          "e": 322
        },
        {
          "w": "después,",
          "s": 329,
          "e": 365
        },
        {
          "w": "la",
          "s": 367,
          "e": 370
        },
        {
          "w": "causa",
          "s": 374,
          "e": 394
        }
      ]
    },
    {
      "from": 398,
      "to": 473,
      "words": [
        {
          "w": "sigue",
          "s": 398,
          "e": 413
        },
        {
          "w": "sin",
          "s": 418,
          "e": 432
        },
        {
          "w": "un",
          "s": 437,
          "e": 446
        },
        {
          "w": "solo",
          "s": 451,
          "e": 466
        }
      ]
    },
    {
      "from": 473,
      "to": 532,
      "words": [
        {
          "w": "condenado.",
          "s": 473,
          "e": 526,
          "highlight": true
        }
      ]
    }
  ],
  "scene2ContextoRetiro": [
    {
      "from": 13,
      "to": 80,
      "words": [
        {
          "w": "El",
          "s": 13,
          "e": 18
        },
        {
          "w": "diecisiete",
          "s": 23,
          "e": 47,
          "highlight": true
        },
        {
          "w": "de",
          "s": 51,
          "e": 56
        },
        {
          "w": "marzo",
          "s": 61,
          "e": 75,
          "highlight": true
        }
      ]
    },
    {
      "from": 80,
      "to": 152,
      "words": [
        {
          "w": "de",
          "s": 80,
          "e": 85
        },
        {
          "w": "mil",
          "s": 90,
          "e": 95
        },
        {
          "w": "novecientos",
          "s": 97,
          "e": 128
        },
        {
          "w": "noventa",
          "s": 133,
          "e": 147,
          "highlight": true
        }
      ]
    },
    {
      "from": 152,
      "to": 229,
      "words": [
        {
          "w": "y",
          "s": 152,
          "e": 155
        },
        {
          "w": "dos,",
          "s": 157,
          "e": 191,
          "highlight": true
        },
        {
          "w": "una",
          "s": 195,
          "e": 200
        },
        {
          "w": "camioneta",
          "s": 205,
          "e": 224
        }
      ]
    },
    {
      "from": 229,
      "to": 337,
      "words": [
        {
          "w": "cargada",
          "s": 229,
          "e": 248
        },
        {
          "w": "con",
          "s": 253,
          "e": 258
        },
        {
          "w": "explosivos",
          "s": 265,
          "e": 301,
          "highlight": true
        },
        {
          "w": "impactó",
          "s": 306,
          "e": 335
        }
      ]
    },
    {
      "from": 337,
      "to": 385,
      "words": [
        {
          "w": "frente",
          "s": 337,
          "e": 349
        },
        {
          "w": "a",
          "s": 351,
          "e": 354
        },
        {
          "w": "la",
          "s": 355,
          "e": 357
        },
        {
          "w": "Embajada",
          "s": 359,
          "e": 383,
          "highlight": true
        }
      ]
    },
    {
      "from": 385,
      "to": 445,
      "words": [
        {
          "w": "de",
          "s": 385,
          "e": 387
        },
        {
          "w": "Israel,",
          "s": 392,
          "e": 431,
          "highlight": true
        },
        {
          "w": "en",
          "s": 433,
          "e": 435
        },
        {
          "w": "la",
          "s": 438,
          "e": 440
        }
      ]
    },
    {
      "from": 445,
      "to": 507,
      "words": [
        {
          "w": "esquina",
          "s": 445,
          "e": 459
        },
        {
          "w": "de",
          "s": 464,
          "e": 467
        },
        {
          "w": "Arroyo",
          "s": 469,
          "e": 493,
          "highlight": true
        },
        {
          "w": "y",
          "s": 498,
          "e": 503
        }
      ]
    },
    {
      "from": 507,
      "to": 581,
      "words": [
        {
          "w": "Suipacha.",
          "s": 507,
          "e": 575,
          "highlight": true
        }
      ]
    }
  ],
  "scene3PrimeraPistaCorte": [
    {
      "from": 1,
      "to": 67,
      "words": [
        {
          "w": "La",
          "s": 1,
          "e": 3
        },
        {
          "w": "explosión",
          "s": 4,
          "e": 28
        },
        {
          "w": "derrumbó",
          "s": 31,
          "e": 57
        },
        {
          "w": "el",
          "s": 60,
          "e": 62
        }
      ]
    },
    {
      "from": 67,
      "to": 196,
      "words": [
        {
          "w": "edificio,",
          "s": 67,
          "e": 110
        },
        {
          "w": "dejó",
          "s": 115,
          "e": 124
        },
        {
          "w": "veintidós",
          "s": 129,
          "e": 158,
          "highlight": true
        },
        {
          "w": "muertos",
          "s": 163,
          "e": 192,
          "highlight": true
        }
      ]
    },
    {
      "from": 196,
      "to": 259,
      "words": [
        {
          "w": "y",
          "s": 196,
          "e": 201
        },
        {
          "w": "más",
          "s": 204,
          "e": 211
        },
        {
          "w": "de",
          "s": 213,
          "e": 216
        },
        {
          "w": "doscientos",
          "s": 220,
          "e": 254,
          "highlight": true
        }
      ]
    },
    {
      "from": 259,
      "to": 360,
      "words": [
        {
          "w": "cuarenta",
          "s": 259,
          "e": 280,
          "highlight": true
        },
        {
          "w": "heridos.",
          "s": 283,
          "e": 355,
          "highlight": true
        }
      ]
    },
    {
      "from": 360,
      "to": 405,
      "words": [
        {
          "w": "Al",
          "s": 360,
          "e": 364
        },
        {
          "w": "tratarse",
          "s": 367,
          "e": 388
        },
        {
          "w": "de",
          "s": 391,
          "e": 393
        },
        {
          "w": "una",
          "s": 398,
          "e": 403
        }
      ]
    },
    {
      "from": 405,
      "to": 516,
      "words": [
        {
          "w": "sede",
          "s": 405,
          "e": 417
        },
        {
          "w": "diplomática,",
          "s": 422,
          "e": 470
        },
        {
          "w": "la",
          "s": 472,
          "e": 475
        },
        {
          "w": "investigación",
          "s": 480,
          "e": 513
        }
      ]
    },
    {
      "from": 516,
      "to": 602,
      "words": [
        {
          "w": "quedó",
          "s": 516,
          "e": 528
        },
        {
          "w": "directamente",
          "s": 532,
          "e": 576
        },
        {
          "w": "en",
          "s": 578,
          "e": 580
        },
        {
          "w": "manos",
          "s": 585,
          "e": 600
        }
      ]
    },
    {
      "from": 602,
      "to": 702,
      "words": [
        {
          "w": "de",
          "s": 602,
          "e": 604
        },
        {
          "w": "la",
          "s": 607,
          "e": 609
        },
        {
          "w": "Corte",
          "s": 614,
          "e": 628,
          "highlight": true
        },
        {
          "w": "Suprema.",
          "s": 636,
          "e": 696,
          "highlight": true
        }
      ]
    }
  ],
  "scene4NuevaPregunta": [
    {
      "from": 2,
      "to": 80,
      "words": [
        {
          "w": "Pero",
          "s": 2,
          "e": 8
        },
        {
          "w": "¿cómo",
          "s": 32,
          "e": 42
        },
        {
          "w": "es",
          "s": 47,
          "e": 51
        },
        {
          "w": "posible",
          "s": 56,
          "e": 75
        }
      ]
    },
    {
      "from": 80,
      "to": 140,
      "words": [
        {
          "w": "que",
          "s": 80,
          "e": 85
        },
        {
          "w": "una",
          "s": 87,
          "e": 90
        },
        {
          "w": "investigación",
          "s": 95,
          "e": 128
        },
        {
          "w": "en",
          "s": 133,
          "e": 138
        }
      ]
    },
    {
      "from": 140,
      "to": 234,
      "words": [
        {
          "w": "la",
          "s": 140,
          "e": 143
        },
        {
          "w": "máxima",
          "s": 152,
          "e": 171
        },
        {
          "w": "instancia",
          "s": 176,
          "e": 200
        },
        {
          "w": "judicial",
          "s": 205,
          "e": 229
        }
      ]
    },
    {
      "from": 234,
      "to": 315,
      "words": [
        {
          "w": "del",
          "s": 234,
          "e": 239
        },
        {
          "w": "país",
          "s": 243,
          "e": 272
        },
        {
          "w": "jamás",
          "s": 282,
          "e": 301
        },
        {
          "w": "haya",
          "s": 304,
          "e": 311
        }
      ]
    },
    {
      "from": 315,
      "to": 395,
      "words": [
        {
          "w": "llegado",
          "s": 315,
          "e": 335
        },
        {
          "w": "siquiera",
          "s": 337,
          "e": 363
        },
        {
          "w": "a",
          "s": 366,
          "e": 368
        },
        {
          "w": "juicio",
          "s": 373,
          "e": 387,
          "highlight": true
        }
      ]
    },
    {
      "from": 395,
      "to": 461,
      "words": [
        {
          "w": "oral?",
          "s": 395,
          "e": 455,
          "highlight": true
        }
      ]
    }
  ],
  "scene5RevelacionPistas": [
    {
      "from": 2,
      "to": 89,
      "words": [
        {
          "w": "Durante",
          "s": 2,
          "e": 22
        },
        {
          "w": "años,",
          "s": 26,
          "e": 52
        },
        {
          "w": "el",
          "s": 54,
          "e": 55
        },
        {
          "w": "expediente",
          "s": 60,
          "e": 84
        }
      ]
    },
    {
      "from": 89,
      "to": 209,
      "words": [
        {
          "w": "acumuló",
          "s": 89,
          "e": 118
        },
        {
          "w": "hipótesis",
          "s": 122,
          "e": 151,
          "highlight": true
        },
        {
          "w": "enfrentadas,",
          "s": 156,
          "e": 204
        }
      ]
    },
    {
      "from": 209,
      "to": 331,
      "words": [
        {
          "w": "peritajes",
          "s": 209,
          "e": 233,
          "highlight": true
        },
        {
          "w": "discutidos",
          "s": 238,
          "e": 281
        },
        {
          "w": "y",
          "s": 300,
          "e": 305
        },
        {
          "w": "pistas",
          "s": 310,
          "e": 329
        }
      ]
    },
    {
      "from": 331,
      "to": 382,
      "words": [
        {
          "w": "que",
          "s": 331,
          "e": 334
        },
        {
          "w": "apuntaban",
          "s": 338,
          "e": 362
        },
        {
          "w": "a",
          "s": 365,
          "e": 367
        },
        {
          "w": "la",
          "s": 370,
          "e": 372
        }
      ]
    },
    {
      "from": 382,
      "to": 449,
      "words": [
        {
          "w": "Triple",
          "s": 382,
          "e": 396,
          "highlight": true
        },
        {
          "w": "Frontera",
          "s": 401,
          "e": 434,
          "highlight": true
        },
        {
          "w": "y",
          "s": 437,
          "e": 439
        },
        {
          "w": "a",
          "s": 442,
          "e": 444
        }
      ]
    },
    {
      "from": 449,
      "to": 526,
      "words": [
        {
          "w": "una",
          "s": 449,
          "e": 454
        },
        {
          "w": "red",
          "s": 458,
          "e": 468
        },
        {
          "w": "internacional",
          "s": 478,
          "e": 511,
          "highlight": true
        },
        {
          "w": "con",
          "s": 516,
          "e": 521
        }
      ]
    },
    {
      "from": 526,
      "to": 598,
      "words": [
        {
          "w": "pedidos",
          "s": 526,
          "e": 545
        },
        {
          "w": "de",
          "s": 547,
          "e": 550
        },
        {
          "w": "captura",
          "s": 554,
          "e": 578,
          "highlight": true
        },
        {
          "w": "que",
          "s": 583,
          "e": 588
        }
      ]
    },
    {
      "from": 598,
      "to": 709,
      "words": [
        {
          "w": "nunca",
          "s": 598,
          "e": 612
        },
        {
          "w": "se",
          "s": 617,
          "e": 622
        },
        {
          "w": "concretaron.",
          "s": 626,
          "e": 703
        }
      ]
    }
  ],
  "scene6GiroFinal1999": [
    {
      "from": 3,
      "to": 65,
      "words": [
        {
          "w": "En",
          "s": 3,
          "e": 8
        },
        {
          "w": "mil",
          "s": 10,
          "e": 13
        },
        {
          "w": "novecientos",
          "s": 15,
          "e": 41
        },
        {
          "w": "noventa",
          "s": 46,
          "e": 61,
          "highlight": true
        }
      ]
    },
    {
      "from": 65,
      "to": 125,
      "words": [
        {
          "w": "y",
          "s": 65,
          "e": 68
        },
        {
          "w": "nueve",
          "s": 70,
          "e": 80,
          "highlight": true
        },
        {
          "w": "la",
          "s": 94,
          "e": 99
        },
        {
          "w": "Corte",
          "s": 104,
          "e": 118,
          "highlight": true
        }
      ]
    },
    {
      "from": 125,
      "to": 176,
      "words": [
        {
          "w": "dio",
          "s": 125,
          "e": 133
        },
        {
          "w": "por",
          "s": 135,
          "e": 137
        },
        {
          "w": "probado",
          "s": 142,
          "e": 166
        },
        {
          "w": "el",
          "s": 169,
          "e": 171
        }
      ]
    },
    {
      "from": 176,
      "to": 267,
      "words": [
        {
          "w": "ataque",
          "s": 176,
          "e": 190
        },
        {
          "w": "externo,",
          "s": 205,
          "e": 243,
          "highlight": true
        },
        {
          "w": "pero",
          "s": 248,
          "e": 255
        },
        {
          "w": "la",
          "s": 257,
          "e": 262
        }
      ]
    },
    {
      "from": 267,
      "to": 382,
      "words": [
        {
          "w": "falta",
          "s": 267,
          "e": 281
        },
        {
          "w": "de",
          "s": 284,
          "e": 286
        },
        {
          "w": "cooperación",
          "s": 289,
          "e": 315
        },
        {
          "w": "internacional,",
          "s": 320,
          "e": 377,
          "highlight": true
        }
      ]
    },
    {
      "from": 382,
      "to": 454,
      "words": [
        {
          "w": "el",
          "s": 382,
          "e": 387
        },
        {
          "w": "paso",
          "s": 392,
          "e": 401
        },
        {
          "w": "del",
          "s": 404,
          "e": 406
        },
        {
          "w": "tiempo",
          "s": 416,
          "e": 435
        }
      ]
    },
    {
      "from": 454,
      "to": 545,
      "words": [
        {
          "w": "y",
          "s": 454,
          "e": 459
        },
        {
          "w": "las",
          "s": 464,
          "e": 469
        },
        {
          "w": "demoras",
          "s": 473,
          "e": 497
        },
        {
          "w": "paralizaron",
          "s": 507,
          "e": 541,
          "highlight": true
        }
      ]
    },
    {
      "from": 545,
      "to": 593,
      "words": [
        {
          "w": "el",
          "s": 545,
          "e": 550
        },
        {
          "w": "avance",
          "s": 553,
          "e": 569
        },
        {
          "w": "hacia",
          "s": 572,
          "e": 584
        },
        {
          "w": "los",
          "s": 586,
          "e": 589
        }
      ]
    },
    {
      "from": 593,
      "to": 647,
      "words": [
        {
          "w": "responsables.",
          "s": 593,
          "e": 641
        }
      ]
    }
  ],
  "scene7CierreDeuda": [
    {
      "from": 24,
      "to": 84,
      "words": [
        {
          "w": "Fue",
          "s": 24,
          "e": 29
        },
        {
          "w": "el",
          "s": 34,
          "e": 39
        },
        {
          "w": "primer",
          "s": 51,
          "e": 63
        },
        {
          "w": "gran",
          "s": 68,
          "e": 82
        }
      ]
    },
    {
      "from": 84,
      "to": 165,
      "words": [
        {
          "w": "golpe",
          "s": 84,
          "e": 96
        },
        {
          "w": "terrorista",
          "s": 101,
          "e": 130,
          "highlight": true
        },
        {
          "w": "en",
          "s": 132,
          "e": 135
        },
        {
          "w": "suelo",
          "s": 140,
          "e": 157
        }
      ]
    },
    {
      "from": 165,
      "to": 262,
      "words": [
        {
          "w": "argentino,",
          "s": 165,
          "e": 207
        },
        {
          "w": "dos",
          "s": 214,
          "e": 221,
          "highlight": true
        },
        {
          "w": "años",
          "s": 226,
          "e": 240
        },
        {
          "w": "antes",
          "s": 245,
          "e": 260
        }
      ]
    },
    {
      "from": 262,
      "to": 340,
      "words": [
        {
          "w": "de",
          "s": 262,
          "e": 264
        },
        {
          "w": "la",
          "s": 267,
          "e": 269
        },
        {
          "w": "AMIA.",
          "s": 274,
          "e": 336,
          "highlight": true
        }
      ]
    },
    {
      "from": 340,
      "to": 420,
      "words": [
        {
          "w": "Tres",
          "s": 340,
          "e": 346
        },
        {
          "w": "décadas",
          "s": 351,
          "e": 370
        },
        {
          "w": "después,",
          "s": 377,
          "e": 418
        }
      ]
    },
    {
      "from": 420,
      "to": 464,
      "words": [
        {
          "w": "la",
          "s": 420,
          "e": 423
        },
        {
          "w": "deuda",
          "s": 428,
          "e": 442
        },
        {
          "w": "con",
          "s": 447,
          "e": 452
        },
        {
          "w": "las",
          "s": 456,
          "e": 461
        }
      ]
    },
    {
      "from": 464,
      "to": 596,
      "words": [
        {
          "w": "víctimas",
          "s": 464,
          "e": 495,
          "highlight": true
        },
        {
          "w": "sigue",
          "s": 504,
          "e": 519
        },
        {
          "w": "abierta.",
          "s": 524,
          "e": 552
        }
      ]
    },
    {
      "from": 596,
      "to": 677,
      "words": [
        {
          "w": "¿Recordabas",
          "s": 596,
          "e": 629,
          "highlight": true
        },
        {
          "w": "que",
          "s": 634,
          "e": 639
        },
        {
          "w": "la",
          "s": 641,
          "e": 644
        },
        {
          "w": "causa",
          "s": 648,
          "e": 668
        }
      ]
    },
    {
      "from": 677,
      "to": 755,
      "words": [
        {
          "w": "nunca",
          "s": 677,
          "e": 692
        },
        {
          "w": "llegó",
          "s": 696,
          "e": 706
        },
        {
          "w": "a",
          "s": 708,
          "e": 711
        },
        {
          "w": "juicio?",
          "s": 713,
          "e": 749,
          "highlight": true
        }
      ]
    }
  ]
};
