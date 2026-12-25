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

export const TREGUA_P1_CONFIG = {
  id: "Tech38TreguaNavidadP1",
  title: "La Tregua de Navidad de 1914 (Parte 1)",
  fps: 60,
  totalFrames: 3920, // 65.33s @ 60fps (audio 63.44s + respiro final en BrandOutroCTA)
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/38-tregua-navidad-1914-p1/cartoon-base.mp4",
  voiceover: {
    enabled: true,
    src: "audio/tregua-navidad-1914-p1-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const TREGUA_P1_SCENES = {
  scene1Trincheras1914: {
    id: "Scene1Trincheras1914",
    from: 0,
    durationInFrames: 597,
    previewImageSrc: "cartoon/38-tregua-navidad-1914-p1/s1.png",
    videoStartSec: 0,
    videoEndSec: 7,
  },
  scene2SilencioTotal: {
    id: "Scene2SilencioTotal",
    from: 597,
    durationInFrames: 535,
    previewImageSrc: "cartoon/38-tregua-navidad-1914-p1/s2.png",
    videoStartSec: 7,
    videoEndSec: 14,
  },
  scene3ArbolitosVelas: {
    id: "Scene3ArbolitosVelas",
    from: 1132,
    durationInFrames: 435,
    previewImageSrc: "cartoon/38-tregua-navidad-1914-p1/s3.png",
    videoStartSec: 14,
    videoEndSec: 21,
  },
  scene4StilleNacht: {
    id: "Scene4StilleNacht",
    from: 1567,
    durationInFrames: 403,
    previewImageSrc: "cartoon/38-tregua-navidad-1914-p1/s4.png",
    videoStartSec: 21,
    videoEndSec: 28,
  },
  scene5SilentNight: {
    id: "Scene5SilentNight",
    from: 1970,
    durationInFrames: 431,
    previewImageSrc: "cartoon/38-tregua-navidad-1914-p1/s5.png",
    videoStartSec: 28,
    videoEndSec: 35,
  },
  scene6DejaElArma: {
    id: "Scene6DejaElArma",
    from: 2401,
    durationInFrames: 414,
    previewImageSrc: "cartoon/38-tregua-navidad-1914-p1/s6.png",
    videoStartSec: 35,
    videoEndSec: 42,
  },
  scene7SinArmas: {
    id: "Scene7SinArmas",
    from: 2815,
    durationInFrames: 490,
    previewImageSrc: "cartoon/38-tregua-navidad-1914-p1/s7.png",
    videoStartSec: 42,
    videoEndSec: 48,
  },
  scene8CaraACaraCTA: {
    id: "Scene8CaraACaraCTA",
    from: 3305,
    durationInFrames: 615,
    previewImageSrc: "cartoon/38-tregua-navidad-1914-p1/s8.png",
    videoStartSec: 48,
    videoEndSec: 54,
  },
} as const;

export const TREGUA_P1_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 165,
    "words": [
      {
        "w": "Dos",
        "s": 17,
        "e": 26
      },
      {
        "w": "enemigos",
        "s": 31,
        "e": 65,
        "highlight": true
      },
      {
        "w": "cara",
        "s": 74,
        "e": 89,
        "highlight": true
      },
      {
        "w": "a",
        "s": 91,
        "e": 93
      },
      {
        "w": "cara,",
        "s": 98,
        "e": 132,
        "highlight": true
      },
      {
        "w": "en",
        "s": 137,
        "e": 141
      },
      {
        "w": "medio",
        "s": 146,
        "e": 161
      }
    ]
  },
  {
    "from": 165,
    "to": 329,
    "words": [
      {
        "w": "de",
        "s": 165,
        "e": 170
      },
      {
        "w": "la",
        "s": 173,
        "e": 175
      },
      {
        "w": "guerra,",
        "s": 180,
        "e": 213,
        "highlight": true
      },
      {
        "w": "en",
        "s": 218,
        "e": 223
      },
      {
        "w": "plena",
        "s": 233,
        "e": 247
      },
      {
        "w": "Nochebuena.",
        "s": 252,
        "e": 319,
        "highlight": true
      },
      {
        "w": "¿Y",
        "s": 321,
        "e": 324
      }
    ]
  },
  {
    "from": 329,
    "to": 405,
    "words": [
      {
        "w": "qué",
        "s": 329,
        "e": 333
      },
      {
        "w": "pasó",
        "s": 338,
        "e": 348
      },
      {
        "w": "después?",
        "s": 353,
        "e": 401,
        "highlight": true
      }
    ]
  }
];

export const TREGUA_P1_SUBTITLES: Record<
  Exclude<keyof typeof TREGUA_P1_SCENES, "scene8CaraACaraCTA">,
  SubtitleChunk[]
> = {
  "scene1Trincheras1914": [
    {
      "from": 0,
      "to": 199,
      "words": [
        {
          "w": "Diciembre",
          "s": 0,
          "e": 31
        },
        {
          "w": "de",
          "s": 34,
          "e": 37
        },
        {
          "w": "mil",
          "s": 38,
          "e": 54
        },
        {
          "w": "novecientos",
          "s": 58,
          "e": 94
        },
        {
          "w": "catorce.",
          "s": 96,
          "e": 125,
          "highlight": true
        },
        {
          "w": "Primera",
          "s": 154,
          "e": 178,
          "highlight": true
        },
        {
          "w": "Guerra",
          "s": 182,
          "e": 197,
          "highlight": true
        }
      ]
    },
    {
      "from": 199,
      "to": 394,
      "words": [
        {
          "w": "Mundial.",
          "s": 199,
          "e": 264,
          "highlight": true
        },
        {
          "w": "Dos",
          "s": 269,
          "e": 274
        },
        {
          "w": "ejércitos",
          "s": 278,
          "e": 307
        },
        {
          "w": "enemigos",
          "s": 312,
          "e": 341,
          "highlight": true
        },
        {
          "w": "se",
          "s": 343,
          "e": 346
        },
        {
          "w": "disparan",
          "s": 350,
          "e": 374
        },
        {
          "w": "desde",
          "s": 379,
          "e": 389
        }
      ]
    },
    {
      "from": 394,
      "to": 597,
      "words": [
        {
          "w": "trincheras",
          "s": 394,
          "e": 422,
          "highlight": true
        },
        {
          "w": "congeladas",
          "s": 430,
          "e": 466,
          "highlight": true
        },
        {
          "w": "a",
          "s": 473,
          "e": 480
        },
        {
          "w": "pocos",
          "s": 486,
          "e": 499
        },
        {
          "w": "metros",
          "s": 504,
          "e": 518
        },
        {
          "w": "de",
          "s": 523,
          "e": 526
        },
        {
          "w": "distancia.",
          "s": 528,
          "e": 595
        }
      ]
    }
  ],
  "scene2SilencioTotal": [
    {
      "from": 0,
      "to": 154,
      "words": [
        {
          "w": "Pero",
          "s": 1,
          "e": 8
        },
        {
          "w": "esa",
          "s": 15,
          "e": 22
        },
        {
          "w": "noche",
          "s": 27,
          "e": 37
        },
        {
          "w": "del",
          "s": 41,
          "e": 46
        },
        {
          "w": "veinticuatro",
          "s": 51,
          "e": 80,
          "highlight": true
        },
        {
          "w": "de",
          "s": 85,
          "e": 89
        },
        {
          "w": "diciembre,",
          "s": 92,
          "e": 147,
          "highlight": true
        }
      ]
    },
    {
      "from": 154,
      "to": 327,
      "words": [
        {
          "w": "algo",
          "s": 154,
          "e": 161
        },
        {
          "w": "imposible",
          "s": 166,
          "e": 205,
          "highlight": true
        },
        {
          "w": "empezó",
          "s": 209,
          "e": 225
        },
        {
          "w": "a",
          "s": 227,
          "e": 229
        },
        {
          "w": "pasar.",
          "s": 233,
          "e": 274
        },
        {
          "w": "Primero",
          "s": 296,
          "e": 315
        },
        {
          "w": "se",
          "s": 320,
          "e": 325
        }
      ]
    },
    {
      "from": 327,
      "to": 473,
      "words": [
        {
          "w": "apagaron",
          "s": 327,
          "e": 349
        },
        {
          "w": "los",
          "s": 351,
          "e": 353
        },
        {
          "w": "disparos",
          "s": 361,
          "e": 392
        },
        {
          "w": "y",
          "s": 406,
          "e": 411
        },
        {
          "w": "llegó",
          "s": 413,
          "e": 429
        },
        {
          "w": "un",
          "s": 432,
          "e": 435
        },
        {
          "w": "silencio",
          "s": 442,
          "e": 469,
          "highlight": true
        }
      ]
    },
    {
      "from": 473,
      "to": 535,
      "words": [
        {
          "w": "total.",
          "s": 473,
          "e": 524,
          "highlight": true
        }
      ]
    }
  ],
  "scene3ArbolitosVelas": [
    {
      "from": 0,
      "to": 170,
      "words": [
        {
          "w": "De",
          "s": 10,
          "e": 15
        },
        {
          "w": "repente,",
          "s": 20,
          "e": 63
        },
        {
          "w": "desde",
          "s": 68,
          "e": 75
        },
        {
          "w": "la",
          "s": 78,
          "e": 82
        },
        {
          "w": "trinchera",
          "s": 85,
          "e": 106
        },
        {
          "w": "alemana,",
          "s": 111,
          "e": 140,
          "highlight": true
        },
        {
          "w": "empezaron",
          "s": 145,
          "e": 169
        }
      ]
    },
    {
      "from": 170,
      "to": 380,
      "words": [
        {
          "w": "a",
          "s": 170,
          "e": 172
        },
        {
          "w": "aparecer",
          "s": 174,
          "e": 198
        },
        {
          "w": "pequeñas",
          "s": 202,
          "e": 236
        },
        {
          "w": "luces:",
          "s": 241,
          "e": 294,
          "highlight": true
        },
        {
          "w": "eran",
          "s": 296,
          "e": 308
        },
        {
          "w": "arbolitos",
          "s": 310,
          "e": 337,
          "highlight": true
        },
        {
          "w": "improvisados",
          "s": 342,
          "e": 375
        }
      ]
    },
    {
      "from": 380,
      "to": 435,
      "words": [
        {
          "w": "con",
          "s": 380,
          "e": 385
        },
        {
          "w": "velas.",
          "s": 390,
          "e": 428,
          "highlight": true
        }
      ]
    }
  ],
  "scene4StilleNacht": [
    {
      "from": 0,
      "to": 147,
      "words": [
        {
          "w": "Y",
          "s": 7,
          "e": 12
        },
        {
          "w": "entonces",
          "s": 19,
          "e": 51
        },
        {
          "w": "se",
          "s": 60,
          "e": 65
        },
        {
          "w": "escuchó",
          "s": 70,
          "e": 89
        },
        {
          "w": "algo",
          "s": 96,
          "e": 103
        },
        {
          "w": "que",
          "s": 108,
          "e": 118
        },
        {
          "w": "nadie",
          "s": 123,
          "e": 142,
          "highlight": true
        }
      ]
    },
    {
      "from": 147,
      "to": 358,
      "words": [
        {
          "w": "esperaba:",
          "s": 147,
          "e": 204,
          "highlight": true
        },
        {
          "w": "soldados",
          "s": 209,
          "e": 243
        },
        {
          "w": "cantando",
          "s": 247,
          "e": 276,
          "highlight": true
        },
        {
          "w": "'Noche",
          "s": 291,
          "e": 310,
          "highlight": true
        },
        {
          "w": "de",
          "s": 315,
          "e": 319
        },
        {
          "w": "Paz'",
          "s": 324,
          "e": 343,
          "highlight": true
        },
        {
          "w": "en",
          "s": 348,
          "e": 353
        }
      ]
    },
    {
      "from": 358,
      "to": 403,
      "words": [
        {
          "w": "alemán.",
          "s": 358,
          "e": 387,
          "highlight": true
        }
      ]
    }
  ],
  "scene5SilentNight": [
    {
      "from": 0,
      "to": 132,
      "words": [
        {
          "w": "En",
          "s": 17,
          "e": 22
        },
        {
          "w": "lugar",
          "s": 24,
          "e": 36
        },
        {
          "w": "de",
          "s": 39,
          "e": 41
        },
        {
          "w": "disparar,",
          "s": 48,
          "e": 89,
          "highlight": true
        },
        {
          "w": "del",
          "s": 94,
          "e": 99
        },
        {
          "w": "otro",
          "s": 104,
          "e": 113
        },
        {
          "w": "lado",
          "s": 116,
          "e": 128
        }
      ]
    },
    {
      "from": 132,
      "to": 276,
      "words": [
        {
          "w": "los",
          "s": 132,
          "e": 137
        },
        {
          "w": "soldados",
          "s": 142,
          "e": 161
        },
        {
          "w": "británicos",
          "s": 168,
          "e": 195,
          "highlight": true
        },
        {
          "w": "se",
          "s": 200,
          "e": 204
        },
        {
          "w": "pusieron",
          "s": 209,
          "e": 224
        },
        {
          "w": "a",
          "s": 228,
          "e": 231
        },
        {
          "w": "responderles",
          "s": 233,
          "e": 272
        }
      ]
    },
    {
      "from": 276,
      "to": 431,
      "words": [
        {
          "w": "cantando",
          "s": 276,
          "e": 305,
          "highlight": true
        },
        {
          "w": "la",
          "s": 310,
          "e": 315
        },
        {
          "w": "misma",
          "s": 324,
          "e": 339
        },
        {
          "w": "canción",
          "s": 344,
          "e": 368
        },
        {
          "w": "en",
          "s": 372,
          "e": 377
        },
        {
          "w": "inglés.",
          "s": 382,
          "e": 423,
          "highlight": true
        }
      ]
    }
  ],
  "scene6DejaElArma": [
    {
      "from": 0,
      "to": 100,
      "words": [
        {
          "w": "Uno",
          "s": 9,
          "e": 18
        },
        {
          "w": "de",
          "s": 21,
          "e": 23
        },
        {
          "w": "ellos",
          "s": 28,
          "e": 47
        },
        {
          "w": "tuvo",
          "s": 49,
          "e": 57
        },
        {
          "w": "el",
          "s": 61,
          "e": 66
        },
        {
          "w": "coraje",
          "s": 71,
          "e": 85,
          "highlight": true
        },
        {
          "w": "de",
          "s": 90,
          "e": 95
        }
      ]
    },
    {
      "from": 100,
      "to": 215,
      "words": [
        {
          "w": "dejar",
          "s": 100,
          "e": 114
        },
        {
          "w": "su",
          "s": 119,
          "e": 124
        },
        {
          "w": "arma",
          "s": 129,
          "e": 138,
          "highlight": true
        },
        {
          "w": "en",
          "s": 141,
          "e": 143
        },
        {
          "w": "el",
          "s": 145,
          "e": 148
        },
        {
          "w": "piso,",
          "s": 153,
          "e": 186
        },
        {
          "w": "asomar",
          "s": 191,
          "e": 210
        }
      ]
    },
    {
      "from": 215,
      "to": 342,
      "words": [
        {
          "w": "la",
          "s": 215,
          "e": 220
        },
        {
          "w": "cabeza",
          "s": 222,
          "e": 249
        },
        {
          "w": "y",
          "s": 258,
          "e": 261
        },
        {
          "w": "empezar",
          "s": 263,
          "e": 282
        },
        {
          "w": "a",
          "s": 287,
          "e": 289
        },
        {
          "w": "caminar",
          "s": 292,
          "e": 311,
          "highlight": true
        },
        {
          "w": "solo",
          "s": 325,
          "e": 340,
          "highlight": true
        }
      ]
    },
    {
      "from": 342,
      "to": 414,
      "words": [
        {
          "w": "hacia",
          "s": 342,
          "e": 354
        },
        {
          "w": "el",
          "s": 357,
          "e": 359
        },
        {
          "w": "medio.",
          "s": 364,
          "e": 412,
          "highlight": true
        }
      ]
    }
  ],
  "scene7SinArmas": [
    {
      "from": 0,
      "to": 151,
      "words": [
        {
          "w": "Del",
          "s": 3,
          "e": 7
        },
        {
          "w": "otro",
          "s": 10,
          "e": 22
        },
        {
          "w": "lado",
          "s": 24,
          "e": 36
        },
        {
          "w": "lo",
          "s": 39,
          "e": 41
        },
        {
          "w": "apuntaban",
          "s": 46,
          "e": 70
        },
        {
          "w": "en",
          "s": 75,
          "e": 79
        },
        {
          "w": "silencio...",
          "s": 84,
          "e": 147,
          "highlight": true
        }
      ]
    },
    {
      "from": 151,
      "to": 329,
      "words": [
        {
          "w": "pero",
          "s": 151,
          "e": 161
        },
        {
          "w": "nadie",
          "s": 166,
          "e": 185,
          "highlight": true
        },
        {
          "w": "apretó",
          "s": 190,
          "e": 207
        },
        {
          "w": "el",
          "s": 209,
          "e": 211
        },
        {
          "w": "gatillo.",
          "s": 214,
          "e": 243,
          "highlight": true
        },
        {
          "w": "Al",
          "s": 271,
          "e": 276
        },
        {
          "w": "contrario,",
          "s": 281,
          "e": 324
        }
      ]
    },
    {
      "from": 329,
      "to": 490,
      "words": [
        {
          "w": "un",
          "s": 329,
          "e": 334
        },
        {
          "w": "soldado",
          "s": 339,
          "e": 358
        },
        {
          "w": "enemigo",
          "s": 360,
          "e": 382
        },
        {
          "w": "también",
          "s": 391,
          "e": 415
        },
        {
          "w": "salió",
          "s": 420,
          "e": 435
        },
        {
          "w": "desarmado.",
          "s": 439,
          "e": 473,
          "highlight": true
        }
      ]
    }
  ]
};
