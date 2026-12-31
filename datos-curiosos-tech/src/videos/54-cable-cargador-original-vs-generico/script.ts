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

export const CABLE_CONFIG = {
  id: "Tech54CableCargadorOriginalVsGenerico",
  coverId: "Tech54CableCover",
  title: "¿Por qué carga más lento un cable genérico?",
  fps: 60,
  totalFrames: 3904, // 65.07s @ 60fps (audio 64.56s + corte seco final, sin outro CTA)
  defaultCoverFrames: 2,
  voiceover: {
    enabled: true,
    src: "audio/cable-cargador-original-vs-generico-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const CABLE_SCENES = {
  "scene1Comparativa": {
    "id": "Scene1Comparativa",
    "from": 0,
    "durationInFrames": 775
  },
  "scene2CalibreCobre": {
    "id": "Scene2CalibreCobre",
    "from": 775,
    "durationInFrames": 538
  },
  "scene3CableBaratoCCA": {
    "id": "Scene3CableBaratoCCA",
    "from": 1313,
    "durationInFrames": 504
  },
  "scene4PerdidaCalor": {
    "id": "Scene4PerdidaCalor",
    "from": 1817,
    "durationInFrames": 413
  },
  "scene5ChipNegociacion": {
    "id": "Scene5ChipNegociacion",
    "from": 2230,
    "durationInFrames": 610
  },
  "scene6ModoSeguroLento": {
    "id": "Scene6ModoSeguroLento",
    "from": 2840,
    "durationInFrames": 417
  },
  "scene7BlindajeInterno": {
    "id": "Scene7BlindajeInterno",
    "from": 3257,
    "durationInFrames": 379
  },
  "scene8CierreFisica": {
    "id": "Scene8CierreFisica",
    "from": 3636,
    "durationInFrames": 268
  }
} as const;

export const CABLE_SUBTITLES: Record<
  keyof typeof CABLE_SCENES,
  SubtitleChunk[]
> = {
  "scene1Comparativa": [
    {
      "from": 0,
      "to": 106,
      "words": [
        {
          "w": "Por",
          "s": 0,
          "e": 8
        },
        {
          "w": "afuera",
          "s": 10,
          "e": 27
        },
        {
          "w": "son",
          "s": 29,
          "e": 37
        },
        {
          "w": "idénticos:",
          "s": 38,
          "e": 86,
          "highlight": true
        }
      ]
    },
    {
      "from": 106,
      "to": 254,
      "words": [
        {
          "w": "mismo",
          "s": 106,
          "e": 119
        },
        {
          "w": "conector,",
          "s": 120,
          "e": 168
        },
        {
          "w": "mismo",
          "s": 170,
          "e": 187
        },
        {
          "w": "largo,",
          "s": 192,
          "e": 230
        },
        {
          "w": "misma",
          "s": 235,
          "e": 250
        }
      ]
    },
    {
      "from": 254,
      "to": 326,
      "words": [
        {
          "w": "funda",
          "s": 254,
          "e": 269
        },
        {
          "w": "blanca.",
          "s": 271,
          "e": 310
        }
      ]
    },
    {
      "from": 326,
      "to": 422,
      "words": [
        {
          "w": "Pero",
          "s": 326,
          "e": 336
        },
        {
          "w": "enchufás",
          "s": 341,
          "e": 360
        },
        {
          "w": "el",
          "s": 362,
          "e": 365
        },
        {
          "w": "cable",
          "s": 370,
          "e": 379
        },
        {
          "w": "original",
          "s": 396,
          "e": 413,
          "highlight": true
        }
      ]
    },
    {
      "from": 422,
      "to": 547,
      "words": [
        {
          "w": "y",
          "s": 422,
          "e": 427
        },
        {
          "w": "carga",
          "s": 432,
          "e": 451
        },
        {
          "w": "a",
          "s": 456,
          "e": 461
        },
        {
          "w": "toda",
          "s": 470,
          "e": 485
        },
        {
          "w": "velocidad;",
          "s": 490,
          "e": 542,
          "highlight": true
        }
      ]
    },
    {
      "from": 547,
      "to": 638,
      "words": [
        {
          "w": "ponés",
          "s": 547,
          "e": 557
        },
        {
          "w": "el",
          "s": 562,
          "e": 564
        },
        {
          "w": "genérico",
          "s": 566,
          "e": 595,
          "highlight": true
        },
        {
          "w": "y",
          "s": 610,
          "e": 614
        },
        {
          "w": "tarda",
          "s": 619,
          "e": 634
        }
      ]
    },
    {
      "from": 636,
      "to": 696,
      "words": [
        {
          "w": "el",
          "s": 636,
          "e": 638
        },
        {
          "w": "doble.",
          "s": 641,
          "e": 679,
          "highlight": true
        }
      ]
    },
    {
      "from": 696,
      "to": 770,
      "words": [
        {
          "w": "¿Qué",
          "s": 696,
          "e": 701
        },
        {
          "w": "cambia",
          "s": 706,
          "e": 720
        },
        {
          "w": "por",
          "s": 725,
          "e": 730
        },
        {
          "w": "dentro?",
          "s": 734,
          "e": 758,
          "highlight": true
        }
      ]
    }
  ],
  "scene2CalibreCobre": [
    {
      "from": 0,
      "to": 99,
      "words": [
        {
          "w": "La",
          "s": 17,
          "e": 22
        },
        {
          "w": "primera",
          "s": 27,
          "e": 36
        },
        {
          "w": "diferencia",
          "s": 41,
          "e": 75
        },
        {
          "w": "es",
          "s": 79,
          "e": 84
        },
        {
          "w": "el",
          "s": 89,
          "e": 94
        }
      ]
    },
    {
      "from": 99,
      "to": 185,
      "words": [
        {
          "w": "calibre",
          "s": 99,
          "e": 123,
          "highlight": true
        },
        {
          "w": "del",
          "s": 127,
          "e": 132
        },
        {
          "w": "cobre:",
          "s": 137,
          "e": 180,
          "highlight": true
        }
      ]
    },
    {
      "from": 185,
      "to": 262,
      "words": [
        {
          "w": "los",
          "s": 185,
          "e": 190
        },
        {
          "w": "cables",
          "s": 195,
          "e": 204
        },
        {
          "w": "de",
          "s": 209,
          "e": 211
        },
        {
          "w": "carga",
          "s": 214,
          "e": 228
        },
        {
          "w": "rápida",
          "s": 233,
          "e": 257
        }
      ]
    },
    {
      "from": 262,
      "to": 353,
      "words": [
        {
          "w": "usan",
          "s": 262,
          "e": 276
        },
        {
          "w": "hilos",
          "s": 281,
          "e": 291
        },
        {
          "w": "más",
          "s": 300,
          "e": 310
        },
        {
          "w": "gruesos",
          "s": 315,
          "e": 334,
          "highlight": true
        },
        {
          "w": "para",
          "s": 339,
          "e": 348
        }
      ]
    },
    {
      "from": 353,
      "to": 435,
      "words": [
        {
          "w": "las",
          "s": 353,
          "e": 358
        },
        {
          "w": "líneas",
          "s": 363,
          "e": 372
        },
        {
          "w": "de",
          "s": 377,
          "e": 379
        },
        {
          "w": "energía,",
          "s": 382,
          "e": 420
        },
        {
          "w": "con",
          "s": 425,
          "e": 430
        }
      ]
    },
    {
      "from": 435,
      "to": 533,
      "words": [
        {
          "w": "menor",
          "s": 435,
          "e": 454,
          "highlight": true
        },
        {
          "w": "resistencia",
          "s": 459,
          "e": 487,
          "highlight": true
        },
        {
          "w": "eléctrica.",
          "s": 490,
          "e": 521,
          "highlight": true
        }
      ]
    }
  ],
  "scene3CableBaratoCCA": [
    {
      "from": 0,
      "to": 108,
      "words": [
        {
          "w": "En",
          "s": 17,
          "e": 26
        },
        {
          "w": "muchos",
          "s": 31,
          "e": 41
        },
        {
          "w": "cables",
          "s": 45,
          "e": 55
        },
        {
          "w": "baratos,",
          "s": 60,
          "e": 98,
          "highlight": true
        },
        {
          "w": "el",
          "s": 101,
          "e": 103
        }
      ]
    },
    {
      "from": 108,
      "to": 185,
      "words": [
        {
          "w": "cobre",
          "s": 108,
          "e": 122
        },
        {
          "w": "es",
          "s": 127,
          "e": 132
        },
        {
          "w": "más",
          "s": 137,
          "e": 146
        },
        {
          "w": "fino",
          "s": 151,
          "e": 170,
          "highlight": true
        },
        {
          "w": "o",
          "s": 175,
          "e": 180
        }
      ]
    },
    {
      "from": 185,
      "to": 295,
      "words": [
        {
          "w": "directamente",
          "s": 185,
          "e": 213
        },
        {
          "w": "está",
          "s": 218,
          "e": 225
        },
        {
          "w": "mezclado",
          "s": 228,
          "e": 252
        },
        {
          "w": "con",
          "s": 257,
          "e": 261
        },
        {
          "w": "aluminio",
          "s": 266,
          "e": 290,
          "highlight": true
        }
      ]
    },
    {
      "from": 295,
      "to": 407,
      "words": [
        {
          "w": "recubierto,",
          "s": 295,
          "e": 338,
          "highlight": true
        },
        {
          "w": "que",
          "s": 341,
          "e": 343
        },
        {
          "w": "conduce",
          "s": 348,
          "e": 367
        },
        {
          "w": "peor",
          "s": 372,
          "e": 391
        },
        {
          "w": "y",
          "s": 401,
          "e": 403
        }
      ]
    },
    {
      "from": 405,
      "to": 499,
      "words": [
        {
          "w": "opone",
          "s": 405,
          "e": 425
        },
        {
          "w": "más",
          "s": 429,
          "e": 439
        },
        {
          "w": "resistencia.",
          "s": 444,
          "e": 487,
          "highlight": true
        }
      ]
    }
  ],
  "scene4PerdidaCalor": [
    {
      "from": 0,
      "to": 107,
      "words": [
        {
          "w": "Cuando",
          "s": 17,
          "e": 26
        },
        {
          "w": "pasa",
          "s": 31,
          "e": 50
        },
        {
          "w": "mucha",
          "s": 55,
          "e": 65
        },
        {
          "w": "corriente",
          "s": 69,
          "e": 93,
          "highlight": true
        },
        {
          "w": "por",
          "s": 98,
          "e": 103
        }
      ]
    },
    {
      "from": 105,
      "to": 204,
      "words": [
        {
          "w": "un",
          "s": 105,
          "e": 108
        },
        {
          "w": "conductor",
          "s": 113,
          "e": 132
        },
        {
          "w": "fino,",
          "s": 141,
          "e": 175,
          "highlight": true
        },
        {
          "w": "parte",
          "s": 182,
          "e": 192
        },
        {
          "w": "de",
          "s": 194,
          "e": 199
        }
      ]
    },
    {
      "from": 204,
      "to": 283,
      "words": [
        {
          "w": "esa",
          "s": 204,
          "e": 209
        },
        {
          "w": "energía",
          "s": 213,
          "e": 237,
          "highlight": true
        },
        {
          "w": "se",
          "s": 242,
          "e": 247
        },
        {
          "w": "convierte",
          "s": 252,
          "e": 266
        },
        {
          "w": "en",
          "s": 271,
          "e": 276
        }
      ]
    },
    {
      "from": 283,
      "to": 353,
      "words": [
        {
          "w": "calor",
          "s": 283,
          "e": 305,
          "highlight": true
        },
        {
          "w": "antes",
          "s": 314,
          "e": 324
        },
        {
          "w": "de",
          "s": 326,
          "e": 329
        },
        {
          "w": "llegar",
          "s": 332,
          "e": 343
        },
        {
          "w": "al",
          "s": 345,
          "e": 348
        }
      ]
    },
    {
      "from": 353,
      "to": 422,
      "words": [
        {
          "w": "teléfono.",
          "s": 353,
          "e": 410,
          "highlight": true
        }
      ]
    }
  ],
  "scene5ChipNegociacion": [
    {
      "from": 0,
      "to": 74,
      "words": [
        {
          "w": "La",
          "s": 2,
          "e": 7
        },
        {
          "w": "segunda",
          "s": 12,
          "e": 26
        },
        {
          "w": "clave",
          "s": 31,
          "e": 50
        },
        {
          "w": "es",
          "s": 55,
          "e": 60
        },
        {
          "w": "el",
          "s": 62,
          "e": 64
        }
      ]
    },
    {
      "from": 74,
      "to": 218,
      "words": [
        {
          "w": "chip",
          "s": 74,
          "e": 84,
          "highlight": true
        },
        {
          "w": "de",
          "s": 86,
          "e": 88
        },
        {
          "w": "negociación",
          "s": 93,
          "e": 132,
          "highlight": true
        },
        {
          "w": "—como",
          "s": 146,
          "e": 165
        },
        {
          "w": "E-Marker",
          "s": 175,
          "e": 213,
          "highlight": true
        }
      ]
    },
    {
      "from": 218,
      "to": 371,
      "words": [
        {
          "w": "o",
          "s": 218,
          "e": 223
        },
        {
          "w": "los",
          "s": 228,
          "e": 232
        },
        {
          "w": "protocolos",
          "s": 237,
          "e": 271
        },
        {
          "w": "USB-PD—",
          "s": 280,
          "e": 367,
          "highlight": true
        }
      ]
    },
    {
      "from": 369,
      "to": 439,
      "words": [
        {
          "w": "que",
          "s": 369,
          "e": 372
        },
        {
          "w": "le",
          "s": 376,
          "e": 379
        },
        {
          "w": "avisa",
          "s": 381,
          "e": 396
        },
        {
          "w": "al",
          "s": 398,
          "e": 400
        },
        {
          "w": "cargador",
          "s": 403,
          "e": 429
        }
      ]
    },
    {
      "from": 439,
      "to": 548,
      "words": [
        {
          "w": "qué",
          "s": 439,
          "e": 448
        },
        {
          "w": "voltaje",
          "s": 456,
          "e": 482,
          "highlight": true
        },
        {
          "w": "y",
          "s": 484,
          "e": 487
        },
        {
          "w": "amperaje",
          "s": 492,
          "e": 516,
          "highlight": true
        },
        {
          "w": "soporta",
          "s": 520,
          "e": 544
        }
      ]
    },
    {
      "from": 547,
      "to": 619,
      "words": [
        {
          "w": "el",
          "s": 547,
          "e": 549
        },
        {
          "w": "equipo.",
          "s": 554,
          "e": 607
        }
      ]
    }
  ],
  "scene6ModoSeguroLento": [
    {
      "from": 0,
      "to": 73,
      "words": [
        {
          "w": "Sin",
          "s": 2,
          "e": 6
        },
        {
          "w": "ese",
          "s": 11,
          "e": 21
        },
        {
          "w": "chip",
          "s": 26,
          "e": 45,
          "highlight": true
        },
        {
          "w": "o",
          "s": 50,
          "e": 54
        },
        {
          "w": "con",
          "s": 59,
          "e": 69
        }
      ]
    },
    {
      "from": 71,
      "to": 164,
      "words": [
        {
          "w": "un",
          "s": 71,
          "e": 74
        },
        {
          "w": "cable",
          "s": 76,
          "e": 88
        },
        {
          "w": "mal",
          "s": 98,
          "e": 102
        },
        {
          "w": "cableado,",
          "s": 107,
          "e": 150
        },
        {
          "w": "el",
          "s": 155,
          "e": 160
        }
      ]
    },
    {
      "from": 163,
      "to": 242,
      "words": [
        {
          "w": "cargador",
          "s": 163,
          "e": 184
        },
        {
          "w": "baja",
          "s": 189,
          "e": 203
        },
        {
          "w": "el",
          "s": 206,
          "e": 208
        },
        {
          "w": "ritmo",
          "s": 213,
          "e": 227
        },
        {
          "w": "por",
          "s": 232,
          "e": 237
        }
      ]
    },
    {
      "from": 242,
      "to": 318,
      "words": [
        {
          "w": "seguridad",
          "s": 242,
          "e": 275,
          "highlight": true
        },
        {
          "w": "y",
          "s": 280,
          "e": 285
        },
        {
          "w": "cae",
          "s": 292,
          "e": 299
        },
        {
          "w": "a",
          "s": 302,
          "e": 304
        },
        {
          "w": "una",
          "s": 309,
          "e": 314
        }
      ]
    },
    {
      "from": 318,
      "to": 426,
      "words": [
        {
          "w": "carga",
          "s": 318,
          "e": 333
        },
        {
          "w": "básica",
          "s": 335,
          "e": 357,
          "highlight": true
        },
        {
          "w": "lenta.",
          "s": 362,
          "e": 414,
          "highlight": true
        }
      ]
    }
  ],
  "scene7BlindajeInterno": [
    {
      "from": 0,
      "to": 125,
      "words": [
        {
          "w": "Además,",
          "s": 2,
          "e": 36
        },
        {
          "w": "el",
          "s": 38,
          "e": 41
        },
        {
          "w": "blindaje",
          "s": 45,
          "e": 65,
          "highlight": true
        },
        {
          "w": "interno",
          "s": 69,
          "e": 98
        },
        {
          "w": "evita",
          "s": 103,
          "e": 117
        }
      ]
    },
    {
      "from": 125,
      "to": 233,
      "words": [
        {
          "w": "interferencias",
          "s": 125,
          "e": 165,
          "highlight": true
        },
        {
          "w": "y",
          "s": 168,
          "e": 170
        },
        {
          "w": "caídas",
          "s": 175,
          "e": 194,
          "highlight": true
        },
        {
          "w": "de",
          "s": 197,
          "e": 199
        },
        {
          "w": "tensión",
          "s": 204,
          "e": 228,
          "highlight": true
        }
      ]
    },
    {
      "from": 233,
      "to": 300,
      "words": [
        {
          "w": "cuando",
          "s": 233,
          "e": 242
        },
        {
          "w": "el",
          "s": 245,
          "e": 247
        },
        {
          "w": "cable",
          "s": 252,
          "e": 261
        },
        {
          "w": "es",
          "s": 266,
          "e": 271
        },
        {
          "w": "largo",
          "s": 273,
          "e": 295
        }
      ]
    },
    {
      "from": 300,
      "to": 389,
      "words": [
        {
          "w": "o",
          "s": 300,
          "e": 305
        },
        {
          "w": "está",
          "s": 309,
          "e": 317
        },
        {
          "w": "exigido.",
          "s": 319,
          "e": 377
        }
      ]
    }
  ],
  "scene8CierreFisica": [
    {
      "from": 0,
      "to": 77,
      "words": [
        {
          "w": "Así",
          "s": 2,
          "e": 10
        },
        {
          "w": "que",
          "s": 12,
          "e": 22
        },
        {
          "w": "no",
          "s": 36,
          "e": 41
        },
        {
          "w": "es",
          "s": 46,
          "e": 50
        },
        {
          "w": "solo",
          "s": 55,
          "e": 65
        }
      ]
    },
    {
      "from": 77,
      "to": 199,
      "words": [
        {
          "w": "marca:",
          "s": 77,
          "e": 108,
          "highlight": true
        },
        {
          "w": "por",
          "s": 113,
          "e": 118
        },
        {
          "w": "dentro,",
          "s": 122,
          "e": 156
        },
        {
          "w": "la",
          "s": 158,
          "e": 161
        },
        {
          "w": "física",
          "s": 170,
          "e": 194,
          "highlight": true
        }
      ]
    },
    {
      "from": 199,
      "to": 250,
      "words": [
        {
          "w": "manda.",
          "s": 199,
          "e": 238,
          "highlight": true
        }
      ]
    }
  ]
};
