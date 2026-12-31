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

export const PAPEL_CONFIG = {
  id: "Tech53NoPodesDoblarPapel7Veces",
  coverId: "Tech53PapelCover",
  title: "¿Por qué no podés doblar un papel 7 veces?",
  fps: 60,
  totalFrames: 3700, // 61.67s @ 60fps (audio 61.12s + corte limpio final, sin outro CTA)
  defaultCoverFrames: 2,
  voiceover: {
    enabled: true,
    src: "audio/no-podes-doblar-papel-7-veces-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const PAPEL_SCENES = {
  "scene1HookHojaA4": {
    "id": "Scene1HookHojaA4",
    "from": 0,
    "durationInFrames": 615
  },
  "scene2ExponencialX2": {
    "id": "Scene2ExponencialX2",
    "from": 615,
    "durationInFrames": 415
  },
  "scene3Contador128": {
    "id": "Scene3Contador128",
    "from": 1030,
    "durationInFrames": 512
  },
  "scene4CurvaturaBorde": {
    "id": "Scene4CurvaturaBorde",
    "from": 1542,
    "durationInFrames": 457
  },
  "scene5FuerzaAlLimite": {
    "id": "Scene5FuerzaAlLimite",
    "from": 1999,
    "durationInFrames": 392
  },
  "scene6LimiteFisico": {
    "id": "Scene6LimiteFisico",
    "from": 2391,
    "durationInFrames": 481
  },
  "scene7RolloGigante": {
    "id": "Scene7RolloGigante",
    "from": 2872,
    "durationInFrames": 428
  },
  "scene8CierreGeometria": {
    "id": "Scene8CierreGeometria",
    "from": 3300,
    "durationInFrames": 400
  }
} as const;

export const PAPEL_SUBTITLES: Record<
  keyof typeof PAPEL_SCENES,
  SubtitleChunk[]
> = {
  "scene1HookHojaA4": [
    {
      "from": 0,
      "to": 125,
      "words": [
        {
          "w": "Agarrá",
          "s": 0,
          "e": 14
        },
        {
          "w": "una",
          "s": 19,
          "e": 27
        },
        {
          "w": "hoja",
          "s": 29,
          "e": 48
        },
        {
          "w": "A4",
          "s": 50,
          "e": 72,
          "highlight": true
        },
        {
          "w": "común,",
          "s": 77,
          "e": 120
        }
      ]
    },
    {
      "from": 125,
      "to": 218,
      "words": [
        {
          "w": "doblala",
          "s": 125,
          "e": 144
        },
        {
          "w": "a",
          "s": 146,
          "e": 149
        },
        {
          "w": "la",
          "s": 151,
          "e": 154
        },
        {
          "w": "mitad…",
          "s": 161,
          "e": 211
        }
      ]
    },
    {
      "from": 218,
      "to": 307,
      "words": [
        {
          "w": "y",
          "s": 218,
          "e": 226
        },
        {
          "w": "probá",
          "s": 235,
          "e": 250
        },
        {
          "w": "llegar",
          "s": 253,
          "e": 264
        },
        {
          "w": "a",
          "s": 269,
          "e": 274
        },
        {
          "w": "siete",
          "s": 276,
          "e": 298,
          "highlight": true
        }
      ]
    },
    {
      "from": 307,
      "to": 398,
      "words": [
        {
          "w": "u",
          "s": 307,
          "e": 312
        },
        {
          "w": "ocho",
          "s": 317,
          "e": 326,
          "highlight": true
        },
        {
          "w": "dobleces.",
          "s": 331,
          "e": 370,
          "highlight": true
        }
      ]
    },
    {
      "from": 398,
      "to": 502,
      "words": [
        {
          "w": "Casi",
          "s": 398,
          "e": 413
        },
        {
          "w": "seguro",
          "s": 418,
          "e": 442
        },
        {
          "w": "te",
          "s": 446,
          "e": 451
        },
        {
          "w": "quedás",
          "s": 456,
          "e": 466
        },
        {
          "w": "trabado",
          "s": 470,
          "e": 490,
          "highlight": true
        }
      ]
    },
    {
      "from": 502,
      "to": 612,
      "words": [
        {
          "w": "antes.",
          "s": 502,
          "e": 518
        },
        {
          "w": "¿Por",
          "s": 547,
          "e": 557
        },
        {
          "w": "qué",
          "s": 559,
          "e": 562
        },
        {
          "w": "pasa",
          "s": 566,
          "e": 581
        },
        {
          "w": "eso?",
          "s": 588,
          "e": 600
        }
      ]
    }
  ],
  "scene2ExponencialX2": [
    {
      "from": 0,
      "to": 105,
      "words": [
        {
          "w": "El",
          "s": 14,
          "e": 19
        },
        {
          "w": "culpable",
          "s": 23,
          "e": 52
        },
        {
          "w": "es",
          "s": 57,
          "e": 62
        },
        {
          "w": "el",
          "s": 64,
          "e": 67
        },
        {
          "w": "crecimiento",
          "s": 71,
          "e": 100,
          "highlight": true
        }
      ]
    },
    {
      "from": 105,
      "to": 263,
      "words": [
        {
          "w": "exponencial:",
          "s": 105,
          "e": 172,
          "highlight": true
        },
        {
          "w": "cada",
          "s": 177,
          "e": 187
        },
        {
          "w": "doblez",
          "s": 191,
          "e": 220,
          "highlight": true
        },
        {
          "w": "no",
          "s": 230,
          "e": 235
        },
        {
          "w": "suma",
          "s": 244,
          "e": 259
        }
      ]
    },
    {
      "from": 263,
      "to": 424,
      "words": [
        {
          "w": "hojas,",
          "s": 263,
          "e": 297
        },
        {
          "w": "las",
          "s": 302,
          "e": 307
        },
        {
          "w": "multiplica",
          "s": 311,
          "e": 345,
          "highlight": true
        },
        {
          "w": "por",
          "s": 350,
          "e": 359
        },
        {
          "w": "dos.",
          "s": 364,
          "e": 412,
          "highlight": true
        }
      ]
    }
  ],
  "scene3Contador128": [
    {
      "from": 0,
      "to": 217,
      "words": [
        {
          "w": "Uno,",
          "s": 2,
          "e": 36,
          "highlight": true
        },
        {
          "w": "dos,",
          "s": 50,
          "e": 79,
          "highlight": true
        },
        {
          "w": "cuatro,",
          "s": 81,
          "e": 122,
          "highlight": true
        },
        {
          "w": "ocho,",
          "s": 127,
          "e": 160,
          "highlight": true
        },
        {
          "w": "dieciséis,",
          "s": 165,
          "e": 213,
          "highlight": true
        }
      ]
    },
    {
      "from": 216,
      "to": 289,
      "words": [
        {
          "w": "treinta",
          "s": 216,
          "e": 228,
          "highlight": true
        },
        {
          "w": "y",
          "s": 232,
          "e": 237
        },
        {
          "w": "dos…",
          "s": 247,
          "e": 285,
          "highlight": true
        }
      ]
    },
    {
      "from": 287,
      "to": 348,
      "words": [
        {
          "w": "y",
          "s": 287,
          "e": 288
        },
        {
          "w": "en",
          "s": 290,
          "e": 295
        },
        {
          "w": "el",
          "s": 297,
          "e": 300
        },
        {
          "w": "séptimo",
          "s": 304,
          "e": 328,
          "highlight": true
        },
        {
          "w": "ya",
          "s": 338,
          "e": 343
        }
      ]
    },
    {
      "from": 348,
      "to": 516,
      "words": [
        {
          "w": "tenés",
          "s": 348,
          "e": 367
        },
        {
          "w": "ciento",
          "s": 372,
          "e": 391,
          "highlight": true
        },
        {
          "w": "veintiocho",
          "s": 396,
          "e": 424,
          "highlight": true
        },
        {
          "w": "capas",
          "s": 434,
          "e": 448,
          "highlight": true
        },
        {
          "w": "apiladas.",
          "s": 453,
          "e": 504
        }
      ]
    }
  ],
  "scene4CurvaturaBorde": [
    {
      "from": 0,
      "to": 58,
      "words": [
        {
          "w": "A",
          "s": 8,
          "e": 11
        },
        {
          "w": "medida",
          "s": 13,
          "e": 28
        },
        {
          "w": "que",
          "s": 32,
          "e": 37
        },
        {
          "w": "sube",
          "s": 42,
          "e": 49
        },
        {
          "w": "el",
          "s": 52,
          "e": 54
        }
      ]
    },
    {
      "from": 56,
      "to": 166,
      "words": [
        {
          "w": "grosor,",
          "s": 56,
          "e": 95,
          "highlight": true
        },
        {
          "w": "el",
          "s": 100,
          "e": 104
        },
        {
          "w": "radio",
          "s": 109,
          "e": 124,
          "highlight": true
        },
        {
          "w": "de",
          "s": 126,
          "e": 128
        },
        {
          "w": "curvatura",
          "s": 133,
          "e": 162,
          "highlight": true
        }
      ]
    },
    {
      "from": 164,
      "to": 244,
      "words": [
        {
          "w": "que",
          "s": 164,
          "e": 167
        },
        {
          "w": "necesitás",
          "s": 172,
          "e": 205
        },
        {
          "w": "en",
          "s": 208,
          "e": 210
        },
        {
          "w": "el",
          "s": 212,
          "e": 215
        },
        {
          "w": "borde",
          "s": 220,
          "e": 239
        }
      ]
    },
    {
      "from": 244,
      "to": 354,
      "words": [
        {
          "w": "crece",
          "s": 244,
          "e": 263
        },
        {
          "w": "muchísimo",
          "s": 268,
          "e": 306
        },
        {
          "w": "más",
          "s": 308,
          "e": 316
        },
        {
          "w": "rápido",
          "s": 320,
          "e": 340
        },
        {
          "w": "que",
          "s": 344,
          "e": 349
        }
      ]
    },
    {
      "from": 354,
      "to": 407,
      "words": [
        {
          "w": "el",
          "s": 354,
          "e": 359
        },
        {
          "w": "ancho",
          "s": 364,
          "e": 373,
          "highlight": true
        },
        {
          "w": "que",
          "s": 378,
          "e": 383
        },
        {
          "w": "te",
          "s": 385,
          "e": 388
        },
        {
          "w": "queda",
          "s": 392,
          "e": 402
        }
      ]
    },
    {
      "from": 407,
      "to": 452,
      "words": [
        {
          "w": "para",
          "s": 407,
          "e": 412
        },
        {
          "w": "doblar.",
          "s": 416,
          "e": 440,
          "highlight": true
        }
      ]
    }
  ],
  "scene5FuerzaAlLimite": [
    {
      "from": 0,
      "to": 89,
      "words": [
        {
          "w": "En",
          "s": 17,
          "e": 22
        },
        {
          "w": "un",
          "s": 24,
          "e": 27
        },
        {
          "w": "papel",
          "s": 29,
          "e": 41
        },
        {
          "w": "normal,",
          "s": 53,
          "e": 75
        },
        {
          "w": "la",
          "s": 79,
          "e": 84
        }
      ]
    },
    {
      "from": 89,
      "to": 151,
      "words": [
        {
          "w": "fuerza",
          "s": 89,
          "e": 103,
          "highlight": true
        },
        {
          "w": "que",
          "s": 106,
          "e": 108
        },
        {
          "w": "tenés",
          "s": 113,
          "e": 123
        },
        {
          "w": "que",
          "s": 127,
          "e": 129
        },
        {
          "w": "hacer",
          "s": 131,
          "e": 147
        }
      ]
    },
    {
      "from": 151,
      "to": 239,
      "words": [
        {
          "w": "se",
          "s": 151,
          "e": 156
        },
        {
          "w": "dispara",
          "s": 163,
          "e": 185
        },
        {
          "w": "al",
          "s": 190,
          "e": 195
        },
        {
          "w": "límite",
          "s": 199,
          "e": 223,
          "highlight": true
        },
        {
          "w": "y",
          "s": 233,
          "e": 235
        }
      ]
    },
    {
      "from": 238,
      "to": 309,
      "words": [
        {
          "w": "el",
          "s": 238,
          "e": 243
        },
        {
          "w": "borde",
          "s": 247,
          "e": 262
        },
        {
          "w": "se",
          "s": 264,
          "e": 267
        },
        {
          "w": "vuelve",
          "s": 271,
          "e": 286
        },
        {
          "w": "casi",
          "s": 291,
          "e": 305
        }
      ]
    },
    {
      "from": 307,
      "to": 394,
      "words": [
        {
          "w": "un",
          "s": 307,
          "e": 310
        },
        {
          "w": "bloque",
          "s": 315,
          "e": 329,
          "highlight": true
        },
        {
          "w": "rígido.",
          "s": 339,
          "e": 382,
          "highlight": true
        }
      ]
    }
  ],
  "scene6LimiteFisico": [
    {
      "from": 0,
      "to": 95,
      "words": [
        {
          "w": "En",
          "s": 9,
          "e": 14
        },
        {
          "w": "la",
          "s": 16,
          "e": 19
        },
        {
          "w": "práctica,",
          "s": 23,
          "e": 62
        },
        {
          "w": "la",
          "s": 67,
          "e": 71
        },
        {
          "w": "'regla",
          "s": 76,
          "e": 91
        }
      ]
    },
    {
      "from": 95,
      "to": 187,
      "words": [
        {
          "w": "de",
          "s": 95,
          "e": 98
        },
        {
          "w": "los",
          "s": 100,
          "e": 105
        },
        {
          "w": "siete",
          "s": 110,
          "e": 124,
          "highlight": true
        },
        {
          "w": "dobleces'",
          "s": 129,
          "e": 167
        },
        {
          "w": "no",
          "s": 177,
          "e": 182
        }
      ]
    },
    {
      "from": 187,
      "to": 311,
      "words": [
        {
          "w": "es",
          "s": 187,
          "e": 196
        },
        {
          "w": "una",
          "s": 201,
          "e": 206
        },
        {
          "w": "ley",
          "s": 211,
          "e": 215,
          "highlight": true
        },
        {
          "w": "matemática",
          "s": 220,
          "e": 249
        },
        {
          "w": "absoluta:",
          "s": 254,
          "e": 307
        }
      ]
    },
    {
      "from": 311,
      "to": 383,
      "words": [
        {
          "w": "es",
          "s": 311,
          "e": 316
        },
        {
          "w": "un",
          "s": 319,
          "e": 321
        },
        {
          "w": "límite",
          "s": 323,
          "e": 340,
          "highlight": true
        },
        {
          "w": "físico",
          "s": 350,
          "e": 374,
          "highlight": true
        },
        {
          "w": "de",
          "s": 376,
          "e": 379
        }
      ]
    },
    {
      "from": 383,
      "to": 484,
      "words": [
        {
          "w": "tamaño",
          "s": 383,
          "e": 412
        },
        {
          "w": "y",
          "s": 417,
          "e": 422
        },
        {
          "w": "fricción.",
          "s": 427,
          "e": 472,
          "highlight": true
        }
      ]
    }
  ],
  "scene7RolloGigante": [
    {
      "from": 0,
      "to": 98,
      "words": [
        {
          "w": "Si",
          "s": 8,
          "e": 13
        },
        {
          "w": "usás",
          "s": 15,
          "e": 27
        },
        {
          "w": "un",
          "s": 30,
          "e": 32
        },
        {
          "w": "papel",
          "s": 37,
          "e": 46
        },
        {
          "w": "gigantesco",
          "s": 51,
          "e": 94,
          "highlight": true
        }
      ]
    },
    {
      "from": 97,
      "to": 190,
      "words": [
        {
          "w": "y",
          "s": 97,
          "e": 99
        },
        {
          "w": "finísimo",
          "s": 104,
          "e": 138,
          "highlight": true
        },
        {
          "w": "—como",
          "s": 152,
          "e": 162
        },
        {
          "w": "un",
          "s": 164,
          "e": 166
        },
        {
          "w": "rollo",
          "s": 171,
          "e": 186
        }
      ]
    },
    {
      "from": 190,
      "to": 330,
      "words": [
        {
          "w": "kilométrico—",
          "s": 190,
          "e": 248,
          "highlight": true
        },
        {
          "w": "y",
          "s": 250,
          "e": 253
        },
        {
          "w": "tenés",
          "s": 258,
          "e": 272
        },
        {
          "w": "máquinas,",
          "s": 274,
          "e": 315,
          "highlight": true
        },
        {
          "w": "sí",
          "s": 320,
          "e": 325
        }
      ]
    },
    {
      "from": 330,
      "to": 438,
      "words": [
        {
          "w": "se",
          "s": 330,
          "e": 334
        },
        {
          "w": "puede",
          "s": 339,
          "e": 349
        },
        {
          "w": "pasar",
          "s": 354,
          "e": 366
        },
        {
          "w": "ese",
          "s": 368,
          "e": 378
        },
        {
          "w": "número.",
          "s": 380,
          "e": 426
        }
      ]
    }
  ],
  "scene8CierreGeometria": [
    {
      "from": 0,
      "to": 48,
      "words": [
        {
          "w": "Pero",
          "s": 1,
          "e": 7
        },
        {
          "w": "con",
          "s": 12,
          "e": 17
        },
        {
          "w": "una",
          "s": 22,
          "e": 26
        },
        {
          "w": "hoja",
          "s": 29,
          "e": 41
        },
        {
          "w": "de",
          "s": 42,
          "e": 44
        }
      ]
    },
    {
      "from": 46,
      "to": 142,
      "words": [
        {
          "w": "escritorio",
          "s": 46,
          "e": 79
        },
        {
          "w": "y",
          "s": 82,
          "e": 84
        },
        {
          "w": "tus",
          "s": 89,
          "e": 94
        },
        {
          "w": "manos,",
          "s": 98,
          "e": 132
        },
        {
          "w": "la",
          "s": 134,
          "e": 137
        }
      ]
    },
    {
      "from": 142,
      "to": 271,
      "words": [
        {
          "w": "geometría",
          "s": 142,
          "e": 170,
          "highlight": true
        },
        {
          "w": "te",
          "s": 175,
          "e": 180
        },
        {
          "w": "gana",
          "s": 182,
          "e": 194
        },
        {
          "w": "siempre.",
          "s": 204,
          "e": 233,
          "highlight": true
        }
      ]
    },
    {
      "from": 271,
      "to": 379,
      "words": [
        {
          "w": "¿Hasta",
          "s": 271,
          "e": 281
        },
        {
          "w": "qué",
          "s": 286,
          "e": 290
        },
        {
          "w": "doblez",
          "s": 295,
          "e": 310,
          "highlight": true
        },
        {
          "w": "llegaste",
          "s": 313,
          "e": 329
        },
        {
          "w": "vos?",
          "s": 334,
          "e": 367
        }
      ]
    }
  ]
};
