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

export const POLIGRAFO_CONFIG = {
  id: "Tech52ComoFuncionaDetectorMentiras",
  coverId: "Tech52PoligrafoCover",
  title: "¿Funciona el detector de mentiras?",
  fps: 60,
  totalFrames: 4120, // 68.67s @ 60fps (audio 68.16s + corte limpio final, sin outro CTA)
  defaultCoverFrames: 2,
  voiceover: {
    enabled: true,
    src: "audio/como-funciona-detector-mentiras-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const POLIGRAFO_SCENES = {
  "scene1HookPelicula": {
    "id": "Scene1HookPelicula",
    "from": 0,
    "durationInFrames": 713
  },
  "scene2NoLeeMente": {
    "id": "Scene2NoLeeMente",
    "from": 713,
    "durationInFrames": 494
  },
  "scene3CuatroSensores": {
    "id": "Scene3CuatroSensores",
    "from": 1207,
    "durationInFrames": 571
  },
  "scene4LineaBase": {
    "id": "Scene4LineaBase",
    "from": 1778,
    "durationInFrames": 428
  },
  "scene5PreguntasClave": {
    "id": "Scene5PreguntasClave",
    "from": 2206,
    "durationInFrames": 442
  },
  "scene6FalsoPositivo": {
    "id": "Scene6FalsoPositivo",
    "from": 2648,
    "durationInFrames": 569
  },
  "scene7MentirososFrios": {
    "id": "Scene7MentirososFrios",
    "from": 3217,
    "durationInFrames": 400
  },
  "scene8CierreTribunal": {
    "id": "Scene8CierreTribunal",
    "from": 3617,
    "durationInFrames": 503
  }
} as const;

export const POLIGRAFO_SUBTITLES: Record<
  keyof typeof POLIGRAFO_SCENES,
  SubtitleChunk[]
> = {
  "scene1HookPelicula": [
    {
      "from": 0,
      "to": 91,
      "words": [
        {
          "w": "En",
          "s": 0,
          "e": 4
        },
        {
          "w": "las",
          "s": 5,
          "e": 13
        },
        {
          "w": "películas,",
          "s": 14,
          "e": 62
        },
        {
          "w": "un",
          "s": 65,
          "e": 67
        },
        {
          "w": "hombre",
          "s": 72,
          "e": 86
        }
      ]
    },
    {
      "from": 91,
      "to": 173,
      "words": [
        {
          "w": "se",
          "s": 91,
          "e": 96
        },
        {
          "w": "sienta",
          "s": 98,
          "e": 115
        },
        {
          "w": "en",
          "s": 118,
          "e": 120
        },
        {
          "w": "una",
          "s": 125,
          "e": 130
        },
        {
          "w": "silla,",
          "s": 134,
          "e": 168
        }
      ]
    },
    {
      "from": 173,
      "to": 293,
      "words": [
        {
          "w": "responde",
          "s": 173,
          "e": 197
        },
        {
          "w": "una",
          "s": 202,
          "e": 206
        },
        {
          "w": "pregunta,",
          "s": 211,
          "e": 254
        },
        {
          "w": "la",
          "s": 259,
          "e": 264
        },
        {
          "w": "aguja",
          "s": 271,
          "e": 288,
          "highlight": true
        }
      ]
    },
    {
      "from": 293,
      "to": 364,
      "words": [
        {
          "w": "se",
          "s": 293,
          "e": 298
        },
        {
          "w": "vuelve",
          "s": 300,
          "e": 312
        },
        {
          "w": "loca…",
          "s": 317,
          "e": 360,
          "highlight": true
        }
      ]
    },
    {
      "from": 362,
      "to": 437,
      "words": [
        {
          "w": "y",
          "s": 362,
          "e": 365
        },
        {
          "w": "suena",
          "s": 370,
          "e": 384
        },
        {
          "w": "un",
          "s": 386,
          "e": 389
        },
        {
          "w": "pitido:",
          "s": 394,
          "e": 418,
          "highlight": true
        }
      ]
    },
    {
      "from": 437,
      "to": 586,
      "words": [
        {
          "w": "¡MENTIRA!",
          "s": 437,
          "e": 480,
          "highlight": true
        },
        {
          "w": "Pero,",
          "s": 509,
          "e": 528
        },
        {
          "w": "¿un",
          "s": 542,
          "e": 547
        },
        {
          "w": "detector",
          "s": 552,
          "e": 576,
          "highlight": true
        },
        {
          "w": "de",
          "s": 578,
          "e": 581
        }
      ]
    },
    {
      "from": 586,
      "to": 708,
      "words": [
        {
          "w": "mentiras",
          "s": 586,
          "e": 610,
          "highlight": true
        },
        {
          "w": "funciona",
          "s": 614,
          "e": 643
        },
        {
          "w": "así",
          "s": 648,
          "e": 658
        },
        {
          "w": "de",
          "s": 660,
          "e": 662
        },
        {
          "w": "verdad?",
          "s": 667,
          "e": 696
        }
      ]
    }
  ],
  "scene2NoLeeMente": [
    {
      "from": 0,
      "to": 146,
      "words": [
        {
          "w": "Spoiler:",
          "s": 17,
          "e": 69
        },
        {
          "w": "el",
          "s": 72,
          "e": 74
        },
        {
          "w": "polígrafo",
          "s": 79,
          "e": 113,
          "highlight": true
        },
        {
          "w": "no",
          "s": 122,
          "e": 127
        },
        {
          "w": "lee",
          "s": 132,
          "e": 141
        }
      ]
    },
    {
      "from": 146,
      "to": 247,
      "words": [
        {
          "w": "tu",
          "s": 146,
          "e": 156
        },
        {
          "w": "mente",
          "s": 168,
          "e": 180,
          "highlight": true
        },
        {
          "w": "ni",
          "s": 185,
          "e": 189
        },
        {
          "w": "detecta",
          "s": 201,
          "e": 218
        },
        {
          "w": "mentiras",
          "s": 225,
          "e": 242,
          "highlight": true
        }
      ]
    },
    {
      "from": 247,
      "to": 367,
      "words": [
        {
          "w": "directamente.",
          "s": 247,
          "e": 290
        },
        {
          "w": "Lo",
          "s": 309,
          "e": 314
        },
        {
          "w": "único",
          "s": 319,
          "e": 333
        },
        {
          "w": "que",
          "s": 338,
          "e": 343
        },
        {
          "w": "mide",
          "s": 345,
          "e": 362
        }
      ]
    },
    {
      "from": 367,
      "to": 453,
      "words": [
        {
          "w": "son",
          "s": 367,
          "e": 377
        },
        {
          "w": "señales",
          "s": 381,
          "e": 401,
          "highlight": true
        },
        {
          "w": "físicas",
          "s": 410,
          "e": 434,
          "highlight": true
        },
        {
          "w": "de",
          "s": 437,
          "e": 439
        },
        {
          "w": "tu",
          "s": 444,
          "e": 449
        }
      ]
    },
    {
      "from": 453,
      "to": 499,
      "words": [
        {
          "w": "cuerpo.",
          "s": 453,
          "e": 487,
          "highlight": true
        }
      ]
    }
  ],
  "scene3CuatroSensores": [
    {
      "from": 0,
      "to": 111,
      "words": [
        {
          "w": "Cuando",
          "s": 7,
          "e": 17
        },
        {
          "w": "te",
          "s": 22,
          "e": 24
        },
        {
          "w": "conectan",
          "s": 27,
          "e": 46
        },
        {
          "w": "los",
          "s": 51,
          "e": 55
        },
        {
          "w": "sensores,",
          "s": 60,
          "e": 99,
          "highlight": true
        }
      ]
    },
    {
      "from": 111,
      "to": 242,
      "words": [
        {
          "w": "registran",
          "s": 111,
          "e": 132
        },
        {
          "w": "cuatro",
          "s": 137,
          "e": 151
        },
        {
          "w": "cosas",
          "s": 156,
          "e": 171
        },
        {
          "w": "principales:",
          "s": 175,
          "e": 238
        }
      ]
    },
    {
      "from": 240,
      "to": 348,
      "words": [
        {
          "w": "tu",
          "s": 240,
          "e": 243
        },
        {
          "w": "ritmo",
          "s": 247,
          "e": 262
        },
        {
          "w": "cardíaco,",
          "s": 267,
          "e": 310,
          "highlight": true
        },
        {
          "w": "la",
          "s": 312,
          "e": 315
        },
        {
          "w": "presión",
          "s": 319,
          "e": 339,
          "highlight": true
        }
      ]
    },
    {
      "from": 348,
      "to": 483,
      "words": [
        {
          "w": "arterial,",
          "s": 348,
          "e": 391,
          "highlight": true
        },
        {
          "w": "qué",
          "s": 396,
          "e": 401
        },
        {
          "w": "tan",
          "s": 406,
          "e": 411
        },
        {
          "w": "rápido",
          "s": 415,
          "e": 435
        },
        {
          "w": "respirás",
          "s": 442,
          "e": 473,
          "highlight": true
        }
      ]
    },
    {
      "from": 483,
      "to": 535,
      "words": [
        {
          "w": "y",
          "s": 483,
          "e": 487
        },
        {
          "w": "el",
          "s": 490,
          "e": 492
        },
        {
          "w": "sudor",
          "s": 497,
          "e": 516,
          "highlight": true
        },
        {
          "w": "en",
          "s": 519,
          "e": 521
        },
        {
          "w": "tus",
          "s": 526,
          "e": 531
        }
      ]
    },
    {
      "from": 535,
      "to": 571,
      "words": [
        {
          "w": "dedos.",
          "s": 535,
          "e": 559,
          "highlight": true
        }
      ]
    }
  ],
  "scene4LineaBase": [
    {
      "from": 0,
      "to": 118,
      "words": [
        {
          "w": "Primero",
          "s": 12,
          "e": 32
        },
        {
          "w": "te",
          "s": 34,
          "e": 36
        },
        {
          "w": "hacen",
          "s": 40,
          "e": 46
        },
        {
          "w": "preguntas",
          "s": 51,
          "e": 75
        },
        {
          "w": "básicas",
          "s": 80,
          "e": 108,
          "highlight": true
        }
      ]
    },
    {
      "from": 118,
      "to": 204,
      "words": [
        {
          "w": "—como",
          "s": 118,
          "e": 132
        },
        {
          "w": "tu",
          "s": 137,
          "e": 147
        },
        {
          "w": "nombre",
          "s": 161,
          "e": 176,
          "highlight": true
        },
        {
          "w": "o",
          "s": 180,
          "e": 185
        },
        {
          "w": "qué",
          "s": 195,
          "e": 200
        }
      ]
    },
    {
      "from": 204,
      "to": 296,
      "words": [
        {
          "w": "día",
          "s": 204,
          "e": 214,
          "highlight": true
        },
        {
          "w": "es—",
          "s": 219,
          "e": 248
        },
        {
          "w": "para",
          "s": 250,
          "e": 252
        },
        {
          "w": "armar",
          "s": 260,
          "e": 272
        },
        {
          "w": "tu",
          "s": 276,
          "e": 286
        }
      ]
    },
    {
      "from": 296,
      "to": 387,
      "words": [
        {
          "w": "'línea",
          "s": 296,
          "e": 320,
          "highlight": true
        },
        {
          "w": "base'",
          "s": 324,
          "e": 348,
          "highlight": true
        },
        {
          "w": "de",
          "s": 351,
          "e": 353
        },
        {
          "w": "cuando",
          "s": 358,
          "e": 368
        },
        {
          "w": "estás",
          "s": 372,
          "e": 382
        }
      ]
    },
    {
      "from": 387,
      "to": 428,
      "words": [
        {
          "w": "tranquilo.",
          "s": 387,
          "e": 416,
          "highlight": true
        }
      ]
    }
  ],
  "scene5PreguntasClave": [
    {
      "from": 0,
      "to": 146,
      "words": [
        {
          "w": "Después",
          "s": 12,
          "e": 40
        },
        {
          "w": "meten",
          "s": 45,
          "e": 60
        },
        {
          "w": "las",
          "s": 64,
          "e": 69
        },
        {
          "w": "preguntas",
          "s": 74,
          "e": 98
        },
        {
          "w": "clave.",
          "s": 103,
          "e": 122,
          "highlight": true
        }
      ]
    },
    {
      "from": 146,
      "to": 228,
      "words": [
        {
          "w": "La",
          "s": 146,
          "e": 151
        },
        {
          "w": "teoría",
          "s": 156,
          "e": 170
        },
        {
          "w": "dice",
          "s": 175,
          "e": 189
        },
        {
          "w": "que,",
          "s": 194,
          "e": 208
        },
        {
          "w": "si",
          "s": 213,
          "e": 218
        }
      ]
    },
    {
      "from": 228,
      "to": 333,
      "words": [
        {
          "w": "mentís,",
          "s": 228,
          "e": 261,
          "highlight": true
        },
        {
          "w": "te",
          "s": 264,
          "e": 266
        },
        {
          "w": "ponés",
          "s": 271,
          "e": 280
        },
        {
          "w": "nervioso",
          "s": 285,
          "e": 319,
          "highlight": true
        },
        {
          "w": "y",
          "s": 324,
          "e": 328
        }
      ]
    },
    {
      "from": 333,
      "to": 448,
      "words": [
        {
          "w": "esas",
          "s": 333,
          "e": 343
        },
        {
          "w": "agujas",
          "s": 348,
          "e": 372,
          "highlight": true
        },
        {
          "w": "saltan",
          "s": 376,
          "e": 396,
          "highlight": true
        },
        {
          "w": "de",
          "s": 398,
          "e": 400
        },
        {
          "w": "golpe.",
          "s": 405,
          "e": 436,
          "highlight": true
        }
      ]
    }
  ],
  "scene6FalsoPositivo": [
    {
      "from": 0,
      "to": 102,
      "words": [
        {
          "w": "Pero",
          "s": 6,
          "e": 16
        },
        {
          "w": "ahí",
          "s": 21,
          "e": 30
        },
        {
          "w": "está",
          "s": 35,
          "e": 45
        },
        {
          "w": "la",
          "s": 47,
          "e": 50
        },
        {
          "w": "trampa:",
          "s": 54,
          "e": 98,
          "highlight": true
        }
      ]
    },
    {
      "from": 102,
      "to": 213,
      "words": [
        {
          "w": "una",
          "s": 102,
          "e": 107
        },
        {
          "w": "persona",
          "s": 112,
          "e": 126
        },
        {
          "w": "inocente",
          "s": 131,
          "e": 165,
          "highlight": true
        },
        {
          "w": "también",
          "s": 170,
          "e": 194
        },
        {
          "w": "puede",
          "s": 198,
          "e": 208
        }
      ]
    },
    {
      "from": 213,
      "to": 347,
      "words": [
        {
          "w": "ponerse",
          "s": 213,
          "e": 237
        },
        {
          "w": "recontra",
          "s": 242,
          "e": 275
        },
        {
          "w": "nerviosa",
          "s": 280,
          "e": 314,
          "highlight": true
        },
        {
          "w": "solo",
          "s": 323,
          "e": 333
        },
        {
          "w": "por",
          "s": 338,
          "e": 342
        }
      ]
    },
    {
      "from": 347,
      "to": 419,
      "words": [
        {
          "w": "estar",
          "s": 347,
          "e": 362
        },
        {
          "w": "en",
          "s": 364,
          "e": 366
        },
        {
          "w": "una",
          "s": 371,
          "e": 376
        },
        {
          "w": "sala",
          "s": 381,
          "e": 395
        },
        {
          "w": "llena",
          "s": 400,
          "e": 414
        }
      ]
    },
    {
      "from": 419,
      "to": 471,
      "words": [
        {
          "w": "de",
          "s": 419,
          "e": 424
        },
        {
          "w": "cables…",
          "s": 426,
          "e": 467,
          "highlight": true
        }
      ]
    },
    {
      "from": 470,
      "to": 580,
      "words": [
        {
          "w": "y",
          "s": 470,
          "e": 472
        },
        {
          "w": "dar",
          "s": 477,
          "e": 482
        },
        {
          "w": "un",
          "s": 486,
          "e": 491
        },
        {
          "w": "falso",
          "s": 496,
          "e": 510,
          "highlight": true
        },
        {
          "w": "positivo.",
          "s": 515,
          "e": 568,
          "highlight": true
        }
      ]
    }
  ],
  "scene7MentirososFrios": [
    {
      "from": 0,
      "to": 61,
      "words": [
        {
          "w": "Y",
          "s": 1,
          "e": 4
        },
        {
          "w": "al",
          "s": 6,
          "e": 9
        },
        {
          "w": "revés:",
          "s": 13,
          "e": 57
        }
      ]
    },
    {
      "from": 61,
      "to": 177,
      "words": [
        {
          "w": "alguien",
          "s": 61,
          "e": 73
        },
        {
          "w": "entrenado",
          "s": 76,
          "e": 114,
          "highlight": true
        },
        {
          "w": "o",
          "s": 117,
          "e": 119
        },
        {
          "w": "muy",
          "s": 129,
          "e": 138
        },
        {
          "w": "frío",
          "s": 148,
          "e": 167,
          "highlight": true
        }
      ]
    },
    {
      "from": 177,
      "to": 239,
      "words": [
        {
          "w": "puede",
          "s": 177,
          "e": 186
        },
        {
          "w": "mentir",
          "s": 191,
          "e": 215,
          "highlight": true
        },
        {
          "w": "sin",
          "s": 220,
          "e": 225
        },
        {
          "w": "que",
          "s": 227,
          "e": 229
        },
        {
          "w": "se",
          "s": 232,
          "e": 234
        }
      ]
    },
    {
      "from": 239,
      "to": 315,
      "words": [
        {
          "w": "le",
          "s": 239,
          "e": 244
        },
        {
          "w": "mueva",
          "s": 246,
          "e": 263
        },
        {
          "w": "un",
          "s": 268,
          "e": 282
        },
        {
          "w": "pelo",
          "s": 289,
          "e": 301,
          "highlight": true
        },
        {
          "w": "ni",
          "s": 306,
          "e": 311
        }
      ]
    },
    {
      "from": 313,
      "to": 409,
      "words": [
        {
          "w": "se",
          "s": 313,
          "e": 316
        },
        {
          "w": "le",
          "s": 321,
          "e": 325
        },
        {
          "w": "dispare",
          "s": 330,
          "e": 345
        },
        {
          "w": "el",
          "s": 349,
          "e": 354
        },
        {
          "w": "pulso.",
          "s": 357,
          "e": 397,
          "highlight": true
        }
      ]
    }
  ],
  "scene8CierreTribunal": [
    {
      "from": 0,
      "to": 98,
      "words": [
        {
          "w": "Por",
          "s": 2,
          "e": 7
        },
        {
          "w": "eso,",
          "s": 14,
          "e": 31
        },
        {
          "w": "en",
          "s": 38,
          "e": 45
        },
        {
          "w": "muchos",
          "s": 53,
          "e": 65
        },
        {
          "w": "tribunales",
          "s": 69,
          "e": 93,
          "highlight": true
        }
      ]
    },
    {
      "from": 98,
      "to": 180,
      "words": [
        {
          "w": "del",
          "s": 98,
          "e": 103
        },
        {
          "w": "mundo",
          "s": 105,
          "e": 127
        },
        {
          "w": "ni",
          "s": 132,
          "e": 137
        },
        {
          "w": "siquiera",
          "s": 141,
          "e": 170
        },
        {
          "w": "se",
          "s": 173,
          "e": 175
        }
      ]
    },
    {
      "from": 180,
      "to": 304,
      "words": [
        {
          "w": "acepta",
          "s": 180,
          "e": 199
        },
        {
          "w": "como",
          "s": 204,
          "e": 213
        },
        {
          "w": "prueba",
          "s": 218,
          "e": 233,
          "highlight": true
        },
        {
          "w": "definitiva.",
          "s": 237,
          "e": 300,
          "highlight": true
        }
      ]
    },
    {
      "from": 302,
      "to": 372,
      "words": [
        {
          "w": "¿Vos",
          "s": 302,
          "e": 309
        },
        {
          "w": "creés",
          "s": 314,
          "e": 324
        },
        {
          "w": "que",
          "s": 329,
          "e": 333
        },
        {
          "w": "pasarías",
          "s": 338,
          "e": 357,
          "highlight": true
        },
        {
          "w": "la",
          "s": 362,
          "e": 367
        }
      ]
    },
    {
      "from": 372,
      "to": 485,
      "words": [
        {
          "w": "prueba",
          "s": 372,
          "e": 386,
          "highlight": true
        },
        {
          "w": "sin",
          "s": 391,
          "e": 401
        },
        {
          "w": "ponerte",
          "s": 405,
          "e": 425
        },
        {
          "w": "nervioso?",
          "s": 427,
          "e": 473,
          "highlight": true
        }
      ]
    }
  ]
};
