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

export const SIR_ALFRED_CONFIG = {
  id: "Tech51SirAlfredAeropuerto",
  coverId: "Tech51Cover",
  title: "Mehran Karimi Nasseri: 18 años en el aeropuerto Charles de Gaulle",
  fps: 60,
  totalFrames: 4500, // 75.00s @ 60fps (audio 74.40s = 4464f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/51-sir-alfred-aeropuerto/cartoon-base.mp4",
  coverBgSrc: "cartoon/51-sir-alfred-aeropuerto/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/sir-alfred-aeropuerto-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const SIR_ALFRED_SCENES = {
  "scene1ParadojaAviones": {
    "id": "Scene1ParadojaAviones",
    "from": 0,
    "durationInFrames": 447,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2ContextoCdg1988": {
    "id": "Scene2ContextoCdg1988",
    "from": 447,
    "durationInFrames": 649,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3LimboDocumentos": {
    "id": "Scene3LimboDocumentos",
    "from": 1096,
    "durationInFrames": 547,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4BancoRojoAlfred": {
    "id": "Scene4BancoRojoAlfred",
    "from": 1643,
    "durationInFrames": 626,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5GiroSalida": {
    "id": "Scene5GiroSalida",
    "from": 2269,
    "durationInFrames": 752,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6TheTerminal2006": {
    "id": "Scene6TheTerminal2006",
    "from": 3021,
    "durationInFrames": 693,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7RegresoCierre": {
    "id": "Scene7RegresoCierre",
    "from": 3714,
    "durationInFrames": 786,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const SIR_ALFRED_SUBTITLES: Record<
  keyof typeof SIR_ALFRED_SCENES,
  SubtitleChunk[]
> = {
  "scene1ParadojaAviones": [
    {
      "from": 0,
      "to": 46,
      "words": [
        {
          "w": "Rodeado",
          "s": 0,
          "e": 26
        },
        {
          "w": "de",
          "s": 29,
          "e": 36
        },
        {
          "w": "miles",
          "s": 36,
          "e": 36
        },
        {
          "w": "de",
          "s": 36,
          "e": 43
        }
      ]
    },
    {
      "from": 46,
      "to": 137,
      "words": [
        {
          "w": "aviones",
          "s": 46,
          "e": 80,
          "highlight": true
        },
        {
          "w": "que",
          "s": 83,
          "e": 91
        },
        {
          "w": "despegaban",
          "s": 94,
          "e": 115
        },
        {
          "w": "hacia",
          "s": 119,
          "e": 134
        }
      ]
    },
    {
      "from": 137,
      "to": 185,
      "words": [
        {
          "w": "todo",
          "s": 137,
          "e": 154
        },
        {
          "w": "el",
          "s": 156,
          "e": 161
        },
        {
          "w": "mundo,",
          "s": 163,
          "e": 181
        }
      ]
    },
    {
      "from": 185,
      "to": 298,
      "words": [
        {
          "w": "un",
          "s": 185,
          "e": 192
        },
        {
          "w": "hombre",
          "s": 216,
          "e": 232
        },
        {
          "w": "pasó",
          "s": 234,
          "e": 245
        },
        {
          "w": "dieciocho",
          "s": 248,
          "e": 291,
          "highlight": true
        }
      ]
    },
    {
      "from": 298,
      "to": 362,
      "words": [
        {
          "w": "años",
          "s": 298,
          "e": 312,
          "highlight": true
        },
        {
          "w": "sin",
          "s": 319,
          "e": 326
        },
        {
          "w": "poder",
          "s": 331,
          "e": 346
        },
        {
          "w": "salir",
          "s": 347,
          "e": 358
        }
      ]
    },
    {
      "from": 362,
      "to": 451,
      "words": [
        {
          "w": "de",
          "s": 362,
          "e": 370
        },
        {
          "w": "una",
          "s": 374,
          "e": 389
        },
        {
          "w": "sola",
          "s": 394,
          "e": 413
        },
        {
          "w": "terminal.",
          "s": 418,
          "e": 445,
          "highlight": true
        }
      ]
    }
  ],
  "scene2ContextoCdg1988": [
    {
      "from": 2,
      "to": 142,
      "words": [
        {
          "w": "Era",
          "s": 2,
          "e": 47
        },
        {
          "w": "Mehran",
          "s": 50,
          "e": 79,
          "highlight": true
        },
        {
          "w": "Karimi",
          "s": 81,
          "e": 107,
          "highlight": true
        },
        {
          "w": "Nasseri,",
          "s": 110,
          "e": 139,
          "highlight": true
        }
      ]
    },
    {
      "from": 142,
      "to": 239,
      "words": [
        {
          "w": "un",
          "s": 142,
          "e": 148
        },
        {
          "w": "ciudadano",
          "s": 172,
          "e": 197
        },
        {
          "w": "iraní",
          "s": 201,
          "e": 220,
          "highlight": true
        },
        {
          "w": "que",
          "s": 221,
          "e": 235
        }
      ]
    },
    {
      "from": 239,
      "to": 309,
      "words": [
        {
          "w": "en",
          "s": 239,
          "e": 243
        },
        {
          "w": "mil",
          "s": 244,
          "e": 254
        },
        {
          "w": "novecientos",
          "s": 259,
          "e": 288
        },
        {
          "w": "ochenta",
          "s": 290,
          "e": 307,
          "highlight": true
        }
      ]
    },
    {
      "from": 309,
      "to": 388,
      "words": [
        {
          "w": "y",
          "s": 309,
          "e": 311
        },
        {
          "w": "ocho",
          "s": 314,
          "e": 328,
          "highlight": true
        },
        {
          "w": "quedó",
          "s": 331,
          "e": 362
        },
        {
          "w": "atrapado",
          "s": 364,
          "e": 385
        }
      ]
    },
    {
      "from": 388,
      "to": 458,
      "words": [
        {
          "w": "en",
          "s": 388,
          "e": 395
        },
        {
          "w": "un",
          "s": 398,
          "e": 401
        },
        {
          "w": "limbo",
          "s": 403,
          "e": 422,
          "highlight": true
        },
        {
          "w": "migratorio",
          "s": 424,
          "e": 454,
          "highlight": true
        }
      ]
    },
    {
      "from": 458,
      "to": 509,
      "words": [
        {
          "w": "dentro",
          "s": 458,
          "e": 470
        },
        {
          "w": "de",
          "s": 475,
          "e": 477
        },
        {
          "w": "la",
          "s": 478,
          "e": 482
        },
        {
          "w": "Terminal",
          "s": 484,
          "e": 506,
          "highlight": true
        }
      ]
    },
    {
      "from": 509,
      "to": 601,
      "words": [
        {
          "w": "Uno",
          "s": 509,
          "e": 518,
          "highlight": true
        },
        {
          "w": "del",
          "s": 521,
          "e": 537
        },
        {
          "w": "aeropuerto",
          "s": 540,
          "e": 571
        },
        {
          "w": "Charles",
          "s": 575,
          "e": 599,
          "highlight": true
        }
      ]
    },
    {
      "from": 601,
      "to": 653,
      "words": [
        {
          "w": "de",
          "s": 601,
          "e": 606
        },
        {
          "w": "Gaulle,",
          "s": 608,
          "e": 623,
          "highlight": true
        },
        {
          "w": "en",
          "s": 628,
          "e": 631
        },
        {
          "w": "París.",
          "s": 633,
          "e": 647,
          "highlight": true
        }
      ]
    }
  ],
  "scene3LimboDocumentos": [
    {
      "from": 3,
      "to": 152,
      "words": [
        {
          "w": "Existen",
          "s": 3,
          "e": 66
        },
        {
          "w": "distintas",
          "s": 69,
          "e": 100
        },
        {
          "w": "versiones",
          "s": 102,
          "e": 139,
          "highlight": true
        },
        {
          "w": "sobre",
          "s": 140,
          "e": 150
        }
      ]
    },
    {
      "from": 152,
      "to": 236,
      "words": [
        {
          "w": "cómo",
          "s": 152,
          "e": 164
        },
        {
          "w": "perdió",
          "s": 165,
          "e": 186
        },
        {
          "w": "sus",
          "s": 190,
          "e": 195
        },
        {
          "w": "documentos",
          "s": 198,
          "e": 234,
          "highlight": true
        }
      ]
    },
    {
      "from": 236,
      "to": 291,
      "words": [
        {
          "w": "antes",
          "s": 236,
          "e": 246
        },
        {
          "w": "de",
          "s": 248,
          "e": 260
        },
        {
          "w": "llegar",
          "s": 263,
          "e": 277
        },
        {
          "w": "allí,",
          "s": 279,
          "e": 289
        }
      ]
    },
    {
      "from": 291,
      "to": 387,
      "words": [
        {
          "w": "pero",
          "s": 291,
          "e": 301
        },
        {
          "w": "sin",
          "s": 306,
          "e": 341
        },
        {
          "w": "papeles",
          "s": 342,
          "e": 358,
          "highlight": true
        },
        {
          "w": "válidos",
          "s": 363,
          "e": 382
        }
      ]
    },
    {
      "from": 387,
      "to": 456,
      "words": [
        {
          "w": "no",
          "s": 387,
          "e": 392
        },
        {
          "w": "podía",
          "s": 396,
          "e": 423
        },
        {
          "w": "entrar",
          "s": 426,
          "e": 445
        },
        {
          "w": "a",
          "s": 452,
          "e": 454
        }
      ]
    },
    {
      "from": 456,
      "to": 529,
      "words": [
        {
          "w": "Francia",
          "s": 456,
          "e": 474,
          "highlight": true
        },
        {
          "w": "ni",
          "s": 480,
          "e": 488
        },
        {
          "w": "abordar",
          "s": 490,
          "e": 512
        },
        {
          "w": "otro",
          "s": 514,
          "e": 526
        }
      ]
    },
    {
      "from": 529,
      "to": 552,
      "words": [
        {
          "w": "vuelo.",
          "s": 529,
          "e": 546
        }
      ]
    }
  ],
  "scene4BancoRojoAlfred": [
    {
      "from": 1,
      "to": 75,
      "words": [
        {
          "w": "Con",
          "s": 1,
          "e": 10
        },
        {
          "w": "los",
          "s": 13,
          "e": 56
        },
        {
          "w": "meses,",
          "s": 58,
          "e": 71
        }
      ]
    },
    {
      "from": 75,
      "to": 152,
      "words": [
        {
          "w": "la",
          "s": 75,
          "e": 82
        },
        {
          "w": "terminal",
          "s": 85,
          "e": 121,
          "highlight": true
        },
        {
          "w": "se",
          "s": 123,
          "e": 128
        },
        {
          "w": "volvió",
          "s": 131,
          "e": 147
        }
      ]
    },
    {
      "from": 152,
      "to": 237,
      "words": [
        {
          "w": "su",
          "s": 152,
          "e": 155
        },
        {
          "w": "hogar:",
          "s": 157,
          "e": 176,
          "highlight": true
        },
        {
          "w": "dormía",
          "s": 181,
          "e": 224
        },
        {
          "w": "en",
          "s": 229,
          "e": 235
        }
      ]
    },
    {
      "from": 237,
      "to": 277,
      "words": [
        {
          "w": "un",
          "s": 237,
          "e": 243
        },
        {
          "w": "banco",
          "s": 248,
          "e": 257,
          "highlight": true
        },
        {
          "w": "rojo,",
          "s": 258,
          "e": 272,
          "highlight": true
        }
      ]
    },
    {
      "from": 277,
      "to": 378,
      "words": [
        {
          "w": "ordenaba",
          "s": 277,
          "e": 327
        },
        {
          "w": "sus",
          "s": 329,
          "e": 335
        },
        {
          "w": "pertenencias,",
          "s": 336,
          "e": 373
        }
      ]
    },
    {
      "from": 378,
      "to": 467,
      "words": [
        {
          "w": "recibía",
          "s": 378,
          "e": 428
        },
        {
          "w": "ayuda",
          "s": 431,
          "e": 443
        },
        {
          "w": "de",
          "s": 445,
          "e": 452
        },
        {
          "w": "los",
          "s": 455,
          "e": 464
        }
      ]
    },
    {
      "from": 467,
      "to": 544,
      "words": [
        {
          "w": "empleados",
          "s": 467,
          "e": 492,
          "highlight": true
        },
        {
          "w": "y",
          "s": 494,
          "e": 496
        },
        {
          "w": "todos",
          "s": 498,
          "e": 527
        },
        {
          "w": "lo",
          "s": 531,
          "e": 540
        }
      ]
    },
    {
      "from": 544,
      "to": 629,
      "words": [
        {
          "w": "llamaban",
          "s": 544,
          "e": 569
        },
        {
          "w": "Sir",
          "s": 570,
          "e": 579,
          "highlight": true
        },
        {
          "w": "Alfred.",
          "s": 584,
          "e": 623,
          "highlight": true
        }
      ]
    }
  ],
  "scene5GiroSalida": [
    {
      "from": 4,
      "to": 124,
      "words": [
        {
          "w": "Pero",
          "s": 4,
          "e": 22
        },
        {
          "w": "¿qué",
          "s": 25,
          "e": 70
        },
        {
          "w": "pasó",
          "s": 72,
          "e": 94
        },
        {
          "w": "cuando,",
          "s": 96,
          "e": 121
        }
      ]
    },
    {
      "from": 124,
      "to": 234,
      "words": [
        {
          "w": "años",
          "s": 124,
          "e": 137,
          "highlight": true
        },
        {
          "w": "después,",
          "s": 141,
          "e": 179
        },
        {
          "w": "habría",
          "s": 181,
          "e": 203
        },
        {
          "w": "recibido",
          "s": 208,
          "e": 232
        }
      ]
    },
    {
      "from": 234,
      "to": 344,
      "words": [
        {
          "w": "documentación",
          "s": 234,
          "e": 272,
          "highlight": true
        },
        {
          "w": "que",
          "s": 274,
          "e": 283
        },
        {
          "w": "podía",
          "s": 287,
          "e": 302
        },
        {
          "w": "permitirle",
          "s": 304,
          "e": 342
        }
      ]
    },
    {
      "from": 344,
      "to": 419,
      "words": [
        {
          "w": "regularizar",
          "s": 344,
          "e": 380
        },
        {
          "w": "su",
          "s": 382,
          "e": 385
        },
        {
          "w": "situación?",
          "s": 389,
          "e": 417
        }
      ]
    },
    {
      "from": 419,
      "to": 543,
      "words": [
        {
          "w": "Según",
          "s": 419,
          "e": 438
        },
        {
          "w": "distintos",
          "s": 462,
          "e": 508
        },
        {
          "w": "reportes,",
          "s": 509,
          "e": 541
        }
      ]
    },
    {
      "from": 543,
      "to": 606,
      "words": [
        {
          "w": "le",
          "s": 543,
          "e": 547
        },
        {
          "w": "costó",
          "s": 549,
          "e": 575
        },
        {
          "w": "aceptar",
          "s": 577,
          "e": 598
        },
        {
          "w": "la",
          "s": 599,
          "e": 601
        }
      ]
    },
    {
      "from": 606,
      "to": 661,
      "words": [
        {
          "w": "idea",
          "s": 606,
          "e": 621
        },
        {
          "w": "de",
          "s": 623,
          "e": 633
        },
        {
          "w": "abandonar",
          "s": 634,
          "e": 649,
          "highlight": true
        },
        {
          "w": "el",
          "s": 652,
          "e": 658
        }
      ]
    },
    {
      "from": 661,
      "to": 758,
      "words": [
        {
          "w": "único",
          "s": 661,
          "e": 689
        },
        {
          "w": "lugar",
          "s": 693,
          "e": 713
        },
        {
          "w": "que",
          "s": 717,
          "e": 725
        },
        {
          "w": "conocía.",
          "s": 729,
          "e": 752
        }
      ]
    }
  ],
  "scene6TheTerminal2006": [
    {
      "from": 1,
      "to": 130,
      "words": [
        {
          "w": "Su",
          "s": 1,
          "e": 5
        },
        {
          "w": "caso",
          "s": 8,
          "e": 61
        },
        {
          "w": "inspiró",
          "s": 63,
          "e": 94
        },
        {
          "w": "libremente",
          "s": 96,
          "e": 128
        }
      ]
    },
    {
      "from": 130,
      "to": 209,
      "words": [
        {
          "w": "la",
          "s": 130,
          "e": 136
        },
        {
          "w": "película",
          "s": 140,
          "e": 163
        },
        {
          "w": "The",
          "s": 165,
          "e": 173,
          "highlight": true
        },
        {
          "w": "Terminal,",
          "s": 177,
          "e": 206,
          "highlight": true
        }
      ]
    },
    {
      "from": 209,
      "to": 255,
      "words": [
        {
          "w": "con",
          "s": 209,
          "e": 218
        },
        {
          "w": "Tom",
          "s": 221,
          "e": 233,
          "highlight": true
        },
        {
          "w": "Hanks,",
          "s": 235,
          "e": 253,
          "highlight": true
        }
      ]
    },
    {
      "from": 255,
      "to": 339,
      "words": [
        {
          "w": "aunque",
          "s": 255,
          "e": 291
        },
        {
          "w": "no",
          "s": 293,
          "e": 300
        },
        {
          "w": "es",
          "s": 303,
          "e": 311
        },
        {
          "w": "una",
          "s": 315,
          "e": 334
        }
      ]
    },
    {
      "from": 339,
      "to": 387,
      "words": [
        {
          "w": "recreación",
          "s": 339,
          "e": 366
        },
        {
          "w": "fiel.",
          "s": 369,
          "e": 384,
          "highlight": true
        }
      ]
    },
    {
      "from": 387,
      "to": 513,
      "words": [
        {
          "w": "Su",
          "s": 387,
          "e": 394
        },
        {
          "w": "estadía",
          "s": 397,
          "e": 454
        },
        {
          "w": "continua",
          "s": 456,
          "e": 485
        },
        {
          "w": "terminó",
          "s": 486,
          "e": 512
        }
      ]
    },
    {
      "from": 513,
      "to": 550,
      "words": [
        {
          "w": "en",
          "s": 513,
          "e": 517
        },
        {
          "w": "dos",
          "s": 518,
          "e": 524,
          "highlight": true
        },
        {
          "w": "mil",
          "s": 526,
          "e": 536
        },
        {
          "w": "seis,",
          "s": 537,
          "e": 549,
          "highlight": true
        }
      ]
    },
    {
      "from": 550,
      "to": 632,
      "words": [
        {
          "w": "cuando",
          "s": 550,
          "e": 584
        },
        {
          "w": "dejó",
          "s": 589,
          "e": 596
        },
        {
          "w": "el",
          "s": 597,
          "e": 603
        },
        {
          "w": "aeropuerto",
          "s": 605,
          "e": 627
        }
      ]
    },
    {
      "from": 632,
      "to": 698,
      "words": [
        {
          "w": "por",
          "s": 632,
          "e": 644
        },
        {
          "w": "motivos",
          "s": 646,
          "e": 665
        },
        {
          "w": "de",
          "s": 669,
          "e": 675
        },
        {
          "w": "salud.",
          "s": 677,
          "e": 692,
          "highlight": true
        }
      ]
    }
  ],
  "scene7RegresoCierre": [
    {
      "from": 1,
      "to": 116,
      "words": [
        {
          "w": "Años",
          "s": 1,
          "e": 16,
          "highlight": true
        },
        {
          "w": "más",
          "s": 20,
          "e": 64
        },
        {
          "w": "tarde",
          "s": 67,
          "e": 80
        },
        {
          "w": "regresó",
          "s": 83,
          "e": 114,
          "highlight": true
        }
      ]
    },
    {
      "from": 116,
      "to": 176,
      "words": [
        {
          "w": "a",
          "s": 116,
          "e": 119
        },
        {
          "w": "la",
          "s": 121,
          "e": 128
        },
        {
          "w": "misma",
          "s": 131,
          "e": 148
        },
        {
          "w": "terminal",
          "s": 150,
          "e": 173,
          "highlight": true
        }
      ]
    },
    {
      "from": 176,
      "to": 238,
      "words": [
        {
          "w": "y",
          "s": 176,
          "e": 180
        },
        {
          "w": "murió",
          "s": 184,
          "e": 208,
          "highlight": true
        },
        {
          "w": "allí",
          "s": 212,
          "e": 224
        },
        {
          "w": "el",
          "s": 227,
          "e": 236
        }
      ]
    },
    {
      "from": 238,
      "to": 294,
      "words": [
        {
          "w": "doce",
          "s": 238,
          "e": 260
        },
        {
          "w": "de",
          "s": 263,
          "e": 270
        },
        {
          "w": "noviembre",
          "s": 272,
          "e": 280,
          "highlight": true
        },
        {
          "w": "de",
          "s": 284,
          "e": 289
        }
      ]
    },
    {
      "from": 294,
      "to": 345,
      "words": [
        {
          "w": "dos",
          "s": 294,
          "e": 304,
          "highlight": true
        },
        {
          "w": "mil",
          "s": 306,
          "e": 313
        },
        {
          "w": "veintidós.",
          "s": 316,
          "e": 344,
          "highlight": true
        }
      ]
    },
    {
      "from": 345,
      "to": 443,
      "words": [
        {
          "w": "Cuando",
          "s": 345,
          "e": 371
        },
        {
          "w": "por",
          "s": 378,
          "e": 421
        },
        {
          "w": "fin",
          "s": 422,
          "e": 428
        },
        {
          "w": "pudo",
          "s": 431,
          "e": 441
        }
      ]
    },
    {
      "from": 443,
      "to": 529,
      "words": [
        {
          "w": "irse,",
          "s": 443,
          "e": 467
        },
        {
          "w": "su",
          "s": 474,
          "e": 479
        },
        {
          "w": "hogar",
          "s": 481,
          "e": 500,
          "highlight": true
        },
        {
          "w": "ya",
          "s": 520,
          "e": 527
        }
      ]
    },
    {
      "from": 529,
      "to": 592,
      "words": [
        {
          "w": "estaba",
          "s": 529,
          "e": 548
        },
        {
          "w": "adentro.",
          "s": 563,
          "e": 588,
          "highlight": true
        }
      ]
    },
    {
      "from": 592,
      "to": 756,
      "words": [
        {
          "w": "¿Conocías",
          "s": 592,
          "e": 620,
          "highlight": true
        },
        {
          "w": "su",
          "s": 659,
          "e": 665
        },
        {
          "w": "historia",
          "s": 667,
          "e": 712
        },
        {
          "w": "real?",
          "s": 716,
          "e": 750
        }
      ]
    }
  ]
};
