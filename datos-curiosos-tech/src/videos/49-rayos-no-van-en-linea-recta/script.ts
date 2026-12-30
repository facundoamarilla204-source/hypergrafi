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

export const RAYOS_CONFIG = {
  id: "Tech49RayosNoVanEnLineaRecta",
  coverId: "Tech49RayosCover",
  title: "¿Por qué los rayos nunca bajan en línea recta?",
  fps: 60,
  totalFrames: 3456, // 57.60s @ 60fps (audio 55.44s + respiro final en BrandOutroCTA)
  defaultCoverFrames: 2,
  voiceover: {
    enabled: true,
    src: "audio/rayos-no-van-en-linea-recta-voice.mp3",
    volume: 1,
  },
} as const;

export const RAYOS_CTA_START_LOCAL = 205; // "Seguime" inicia en 3187f global

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const RAYOS_SCENES = {
  scene1HookTormenta: {
    id: "Scene1HookTormenta",
    from: 0,
    durationInFrames: 556,
  },
  scene2AireAislante: {
    id: "Scene2AireAislante",
    from: 556,
    durationInFrames: 458,
  },
  scene3Trazadores: {
    id: "Scene3Trazadores",
    from: 1014,
    durationInFrames: 486,
  },
  scene4FactoresDesvio: {
    id: "Scene4FactoresDesvio",
    from: 1500,
    durationInFrames: 413,
  },
  scene5ConexionTierra: {
    id: "Scene5ConexionTierra",
    from: 1913,
    durationInFrames: 355,
  },
  scene6FogonazoPrincipal: {
    id: "Scene6FogonazoPrincipal",
    from: 2268,
    durationInFrames: 423,
  },
  scene7CongeladoEditorial: {
    id: "Scene7CongeladoEditorial",
    from: 2691,
    durationInFrames: 291,
  },
  scene8OutroCTA: {
    id: "Scene8OutroCTA",
    from: 2982,
    durationInFrames: 474,
  },
} as const;

export const RAYOS_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 79,
    "words": [
      {
        "w": "¿Te",
        "s": 0,
        "e": 4
      },
      {
        "w": "imaginabas",
        "s": 13,
        "e": 32
      },
      {
        "w": "que",
        "s": 37,
        "e": 40
      },
      {
        "w": "el",
        "s": 42,
        "e": 47
      },
      {
        "w": "rayo",
        "s": 54,
        "e": 71,
        "highlight": true
      }
    ]
  },
  {
    "from": 79,
    "to": 150,
    "words": [
      {
        "w": "tantea",
        "s": 79,
        "e": 100,
        "highlight": true
      },
      {
        "w": "el",
        "s": 104,
        "e": 109
      },
      {
        "w": "camino",
        "s": 114,
        "e": 128
      },
      {
        "w": "antes",
        "s": 136,
        "e": 143
      },
      {
        "w": "de",
        "s": 145,
        "e": 148
      }
    ]
  },
  {
    "from": 150,
    "to": 205,
    "words": [
      {
        "w": "golpear?",
        "s": 150,
        "e": 200,
        "highlight": true
      }
    ]
  }
];

export const RAYOS_SUBTITLES: Record<
  Exclude<keyof typeof RAYOS_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  "scene1HookTormenta": [
    {
      "from": 0,
      "to": 77,
      "words": [
        {
          "w": "¿Por",
          "s": 0,
          "e": 10
        },
        {
          "w": "qué",
          "s": 12,
          "e": 14
        },
        {
          "w": "los",
          "s": 19,
          "e": 24
        },
        {
          "w": "rayos",
          "s": 29,
          "e": 48,
          "highlight": true
        },
        {
          "w": "nunca",
          "s": 58,
          "e": 72
        }
      ]
    },
    {
      "from": 77,
      "to": 163,
      "words": [
        {
          "w": "bajan",
          "s": 77,
          "e": 91
        },
        {
          "w": "en",
          "s": 94,
          "e": 96
        },
        {
          "w": "línea",
          "s": 101,
          "e": 115,
          "highlight": true
        },
        {
          "w": "recta",
          "s": 120,
          "e": 139,
          "highlight": true
        },
        {
          "w": "y",
          "s": 149,
          "e": 154
        }
      ]
    },
    {
      "from": 163,
      "to": 307,
      "words": [
        {
          "w": "siempre",
          "s": 163,
          "e": 182
        },
        {
          "w": "hacen",
          "s": 185,
          "e": 197
        },
        {
          "w": "ese",
          "s": 204,
          "e": 211
        },
        {
          "w": "zigzag",
          "s": 221,
          "e": 250,
          "highlight": true
        },
        {
          "w": "roto?",
          "s": 254,
          "e": 290,
          "highlight": true
        }
      ]
    },
    {
      "from": 307,
      "to": 422,
      "words": [
        {
          "w": "Spoiler:",
          "s": 307,
          "e": 360
        },
        {
          "w": "el",
          "s": 365,
          "e": 370
        },
        {
          "w": "aire",
          "s": 374,
          "e": 389
        },
        {
          "w": "es",
          "s": 394,
          "e": 403
        },
        {
          "w": "un",
          "s": 408,
          "e": 413
        }
      ]
    },
    {
      "from": 422,
      "to": 556,
      "words": [
        {
          "w": "desastre",
          "s": 422,
          "e": 451,
          "highlight": true
        },
        {
          "w": "para",
          "s": 456,
          "e": 466
        },
        {
          "w": "conducir",
          "s": 470,
          "e": 490
        },
        {
          "w": "electricidad.",
          "s": 502,
          "e": 547,
          "highlight": true
        }
      ]
    }
  ],
  "scene2AireAislante": [
    {
      "from": 0,
      "to": 68,
      "words": [
        {
          "w": "El",
          "s": 6,
          "e": 10
        },
        {
          "w": "aire",
          "s": 15,
          "e": 20
        },
        {
          "w": "normal",
          "s": 25,
          "e": 49
        },
        {
          "w": "es",
          "s": 54,
          "e": 58
        },
        {
          "w": "un",
          "s": 61,
          "e": 63
        }
      ]
    },
    {
      "from": 68,
      "to": 174,
      "words": [
        {
          "w": "aislante,",
          "s": 68,
          "e": 116,
          "highlight": true
        },
        {
          "w": "así",
          "s": 121,
          "e": 128
        },
        {
          "w": "que",
          "s": 130,
          "e": 135
        },
        {
          "w": "para",
          "s": 140,
          "e": 145
        },
        {
          "w": "cruzar",
          "s": 150,
          "e": 169
        }
      ]
    },
    {
      "from": 174,
      "to": 241,
      "words": [
        {
          "w": "desde",
          "s": 174,
          "e": 183
        },
        {
          "w": "la",
          "s": 188,
          "e": 193
        },
        {
          "w": "nube",
          "s": 198,
          "e": 212,
          "highlight": true
        },
        {
          "w": "hasta",
          "s": 217,
          "e": 231
        },
        {
          "w": "el",
          "s": 234,
          "e": 236
        }
      ]
    },
    {
      "from": 241,
      "to": 332,
      "words": [
        {
          "w": "suelo,",
          "s": 241,
          "e": 274,
          "highlight": true
        },
        {
          "w": "la",
          "s": 277,
          "e": 279
        },
        {
          "w": "descarga",
          "s": 284,
          "e": 308
        },
        {
          "w": "tiene",
          "s": 310,
          "e": 318
        },
        {
          "w": "que",
          "s": 322,
          "e": 327
        }
      ]
    },
    {
      "from": 332,
      "to": 409,
      "words": [
        {
          "w": "ir",
          "s": 332,
          "e": 337
        },
        {
          "w": "rompiendo",
          "s": 344,
          "e": 370,
          "highlight": true
        },
        {
          "w": "camino",
          "s": 375,
          "e": 394
        },
        {
          "w": "a",
          "s": 396,
          "e": 398
        },
        {
          "w": "los",
          "s": 399,
          "e": 404
        }
      ]
    },
    {
      "from": 409,
      "to": 458,
      "words": [
        {
          "w": "tumbos.",
          "s": 409,
          "e": 438,
          "highlight": true
        }
      ]
    }
  ],
  "scene3Trazadores": [
    {
      "from": 0,
      "to": 119,
      "words": [
        {
          "w": "Primero,",
          "s": 8,
          "e": 37
        },
        {
          "w": "la",
          "s": 42,
          "e": 47
        },
        {
          "w": "nube",
          "s": 52,
          "e": 61,
          "highlight": true
        },
        {
          "w": "manda",
          "s": 68,
          "e": 76
        },
        {
          "w": "pequeños",
          "s": 85,
          "e": 114
        }
      ]
    },
    {
      "from": 119,
      "to": 258,
      "words": [
        {
          "w": "trazadores",
          "s": 119,
          "e": 148,
          "highlight": true
        },
        {
          "w": "invisibles",
          "s": 152,
          "e": 186
        },
        {
          "w": "o",
          "s": 191,
          "e": 200
        },
        {
          "w": "muy",
          "s": 205,
          "e": 215
        },
        {
          "w": "tenues",
          "s": 220,
          "e": 244
        }
      ]
    },
    {
      "from": 258,
      "to": 378,
      "words": [
        {
          "w": "que",
          "s": 258,
          "e": 263
        },
        {
          "w": "avanzan",
          "s": 265,
          "e": 287
        },
        {
          "w": "por",
          "s": 292,
          "e": 296
        },
        {
          "w": "pasos,",
          "s": 301,
          "e": 340,
          "highlight": true
        },
        {
          "w": "tanteando",
          "s": 342,
          "e": 373,
          "highlight": true
        }
      ]
    },
    {
      "from": 378,
      "to": 486,
      "words": [
        {
          "w": "dónde",
          "s": 378,
          "e": 397
        },
        {
          "w": "hay",
          "s": 402,
          "e": 407
        },
        {
          "w": "menos",
          "s": 412,
          "e": 421
        },
        {
          "w": "resistencia.",
          "s": 426,
          "e": 479,
          "highlight": true
        }
      ]
    }
  ],
  "scene4FactoresDesvio": [
    {
      "from": 0,
      "to": 101,
      "words": [
        {
          "w": "Esos",
          "s": 7,
          "e": 22
        },
        {
          "w": "ramales",
          "s": 29,
          "e": 50
        },
        {
          "w": "van",
          "s": 55,
          "e": 60
        },
        {
          "w": "doblando",
          "s": 65,
          "e": 84
        },
        {
          "w": "según",
          "s": 89,
          "e": 98
        }
      ]
    },
    {
      "from": 101,
      "to": 218,
      "words": [
        {
          "w": "la",
          "s": 101,
          "e": 103
        },
        {
          "w": "humedad,",
          "s": 108,
          "e": 146,
          "highlight": true
        },
        {
          "w": "la",
          "s": 149,
          "e": 151
        },
        {
          "w": "temperatura,",
          "s": 156,
          "e": 204,
          "highlight": true
        },
        {
          "w": "el",
          "s": 209,
          "e": 214
        }
      ]
    },
    {
      "from": 218,
      "to": 317,
      "words": [
        {
          "w": "polvo",
          "s": 218,
          "e": 242,
          "highlight": true
        },
        {
          "w": "y",
          "s": 247,
          "e": 252
        },
        {
          "w": "las",
          "s": 257,
          "e": 262
        },
        {
          "w": "cargas",
          "s": 266,
          "e": 281,
          "highlight": true
        },
        {
          "w": "eléctricas",
          "s": 286,
          "e": 314,
          "highlight": true
        }
      ]
    },
    {
      "from": 317,
      "to": 413,
      "words": [
        {
          "w": "que",
          "s": 317,
          "e": 319
        },
        {
          "w": "encuentran",
          "s": 324,
          "e": 348
        },
        {
          "w": "en",
          "s": 353,
          "e": 358
        },
        {
          "w": "cada",
          "s": 361,
          "e": 367
        },
        {
          "w": "metro.",
          "s": 372,
          "e": 406
        }
      ]
    }
  ],
  "scene5ConexionTierra": [
    {
      "from": 0,
      "to": 84,
      "words": [
        {
          "w": "Cuando",
          "s": 7,
          "e": 21
        },
        {
          "w": "uno",
          "s": 26,
          "e": 36
        },
        {
          "w": "de",
          "s": 38,
          "e": 41
        },
        {
          "w": "esos",
          "s": 43,
          "e": 55
        },
        {
          "w": "caminos",
          "s": 57,
          "e": 79
        }
      ]
    },
    {
      "from": 84,
      "to": 180,
      "words": [
        {
          "w": "logra",
          "s": 84,
          "e": 98
        },
        {
          "w": "conectar",
          "s": 103,
          "e": 122,
          "highlight": true
        },
        {
          "w": "con",
          "s": 127,
          "e": 137
        },
        {
          "w": "una",
          "s": 141,
          "e": 146
        },
        {
          "w": "descarga",
          "s": 153,
          "e": 175
        }
      ]
    },
    {
      "from": 180,
      "to": 276,
      "words": [
        {
          "w": "que",
          "s": 180,
          "e": 185
        },
        {
          "w": "sube",
          "s": 189,
          "e": 201,
          "highlight": true
        },
        {
          "w": "desde",
          "s": 204,
          "e": 218
        },
        {
          "w": "tierra,",
          "s": 223,
          "e": 257,
          "highlight": true
        },
        {
          "w": "se",
          "s": 261,
          "e": 271
        }
      ]
    },
    {
      "from": 276,
      "to": 355,
      "words": [
        {
          "w": "abre",
          "s": 276,
          "e": 285
        },
        {
          "w": "la",
          "s": 290,
          "e": 293
        },
        {
          "w": "autopista.",
          "s": 295,
          "e": 353,
          "highlight": true
        }
      ]
    }
  ],
  "scene6FogonazoPrincipal": [
    {
      "from": 0,
      "to": 108,
      "words": [
        {
          "w": "Ahí",
          "s": 2,
          "e": 12
        },
        {
          "w": "baja",
          "s": 22,
          "e": 36
        },
        {
          "w": "el",
          "s": 38,
          "e": 41
        },
        {
          "w": "fogonazo",
          "s": 46,
          "e": 74,
          "highlight": true
        },
        {
          "w": "principal",
          "s": 89,
          "e": 103
        }
      ]
    },
    {
      "from": 108,
      "to": 283,
      "words": [
        {
          "w": "a",
          "s": 108,
          "e": 113
        },
        {
          "w": "toda",
          "s": 127,
          "e": 137
        },
        {
          "w": "velocidad,",
          "s": 142,
          "e": 190,
          "highlight": true
        },
        {
          "w": "copiando",
          "s": 197,
          "e": 218
        },
        {
          "w": "exactamente",
          "s": 223,
          "e": 276
        }
      ]
    },
    {
      "from": 283,
      "to": 372,
      "words": [
        {
          "w": "ese",
          "s": 283,
          "e": 290
        },
        {
          "w": "recorrido",
          "s": 295,
          "e": 319
        },
        {
          "w": "irregular",
          "s": 322,
          "e": 348,
          "highlight": true
        },
        {
          "w": "que",
          "s": 353,
          "e": 358
        },
        {
          "w": "quedó",
          "s": 361,
          "e": 370
        }
      ]
    },
    {
      "from": 372,
      "to": 423,
      "words": [
        {
          "w": "armado.",
          "s": 372,
          "e": 420,
          "highlight": true
        }
      ]
    }
  ],
  "scene7CongeladoEditorial": [
    {
      "from": 0,
      "to": 103,
      "words": [
        {
          "w": "Por",
          "s": 2,
          "e": 7
        },
        {
          "w": "eso",
          "s": 14,
          "e": 21
        },
        {
          "w": "ves",
          "s": 26,
          "e": 35
        },
        {
          "w": "ramas,",
          "s": 40,
          "e": 74,
          "highlight": true
        },
        {
          "w": "quiebres",
          "s": 79,
          "e": 98,
          "highlight": true
        }
      ]
    },
    {
      "from": 103,
      "to": 184,
      "words": [
        {
          "w": "bruscos",
          "s": 103,
          "e": 131,
          "highlight": true
        },
        {
          "w": "y",
          "s": 141,
          "e": 143
        },
        {
          "w": "un",
          "s": 146,
          "e": 151
        },
        {
          "w": "trazo",
          "s": 155,
          "e": 170
        },
        {
          "w": "que",
          "s": 175,
          "e": 179
        }
      ]
    },
    {
      "from": 184,
      "to": 291,
      "words": [
        {
          "w": "parece",
          "s": 184,
          "e": 194
        },
        {
          "w": "dibujado",
          "s": 199,
          "e": 223
        },
        {
          "w": "a",
          "s": 225,
          "e": 227
        },
        {
          "w": "mano",
          "s": 232,
          "e": 240,
          "highlight": true
        },
        {
          "w": "alzada.",
          "s": 243,
          "e": 290,
          "highlight": true
        }
      ]
    }
  ]
};
