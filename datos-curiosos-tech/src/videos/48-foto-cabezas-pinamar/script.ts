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

export const CABEZAS_CONFIG = {
  id: "Tech48FotoCabezasPinamar",
  coverId: "Tech48Cover",
  title: "La fotografía de José Luis Cabezas en Pinamar (1996–1997)",
  fps: 60,
  totalFrames: 3654, // 60.90s @ 60fps (audio 60.24s = 3614f + fade-out limpio de 0.66s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/48-foto-cabezas-pinamar/cartoon-base.mp4",
  coverBgSrc: "cartoon/48-foto-cabezas-pinamar/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/foto-cabezas-pinamar-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const CABEZAS_SCENES = {
  "scene1PreguntaInicial": {
    "id": "Scene1PreguntaInicial",
    "from": 0,
    "durationInFrames": 472,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2ContextoNoventa": {
    "id": "Scene2ContextoNoventa",
    "from": 472,
    "durationInFrames": 483,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3PrimeraPista": {
    "id": "Scene3PrimeraPista",
    "from": 955,
    "durationInFrames": 453,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4NuevaPregunta": {
    "id": "Scene4NuevaPregunta",
    "from": 1408,
    "durationInFrames": 368,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5RevelacionFoto": {
    "id": "Scene5RevelacionFoto",
    "from": 1776,
    "durationInFrames": 652,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6GiroFinalCrimen": {
    "id": "Scene6GiroFinalCrimen",
    "from": 2428,
    "durationInFrames": 735,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7CierreDebate": {
    "id": "Scene7CierreDebate",
    "from": 3163,
    "durationInFrames": 491,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const CABEZAS_SUBTITLES: Record<
  keyof typeof CABEZAS_SCENES,
  SubtitleChunk[]
> = {
  "scene1PreguntaInicial": [
    {
      "from": 0,
      "to": 82,
      "words": [
        {
          "w": "¿Cómo",
          "s": 0,
          "e": 14
        },
        {
          "w": "pudo",
          "s": 19,
          "e": 38
        },
        {
          "w": "una",
          "s": 46,
          "e": 53
        },
        {
          "w": "sola",
          "s": 62,
          "e": 77
        }
      ]
    },
    {
      "from": 82,
      "to": 163,
      "words": [
        {
          "w": "fotografía",
          "s": 82,
          "e": 120,
          "highlight": true
        },
        {
          "w": "sacada",
          "s": 122,
          "e": 144
        },
        {
          "w": "en",
          "s": 146,
          "e": 149
        },
        {
          "w": "una",
          "s": 154,
          "e": 158
        }
      ]
    },
    {
      "from": 163,
      "to": 266,
      "words": [
        {
          "w": "playa",
          "s": 163,
          "e": 175,
          "highlight": true
        },
        {
          "w": "argentina",
          "s": 178,
          "e": 216
        },
        {
          "w": "desatar",
          "s": 230,
          "e": 254
        },
        {
          "w": "uno",
          "s": 259,
          "e": 264
        }
      ]
    },
    {
      "from": 266,
      "to": 336,
      "words": [
        {
          "w": "de",
          "s": 266,
          "e": 269
        },
        {
          "w": "los",
          "s": 274,
          "e": 278
        },
        {
          "w": "crímenes",
          "s": 283,
          "e": 317,
          "highlight": true
        },
        {
          "w": "más",
          "s": 322,
          "e": 331
        }
      ]
    },
    {
      "from": 336,
      "to": 476,
      "words": [
        {
          "w": "resonantes",
          "s": 336,
          "e": 374
        },
        {
          "w": "de",
          "s": 377,
          "e": 379
        },
        {
          "w": "nuestra",
          "s": 384,
          "e": 398
        },
        {
          "w": "historia?",
          "s": 408,
          "e": 470
        }
      ]
    }
  ],
  "scene2ContextoNoventa": [
    {
      "from": 3,
      "to": 66,
      "words": [
        {
          "w": "En",
          "s": 3,
          "e": 6
        },
        {
          "w": "los",
          "s": 8,
          "e": 13
        },
        {
          "w": "años",
          "s": 18,
          "e": 27
        },
        {
          "w": "noventa",
          "s": 32,
          "e": 56,
          "highlight": true
        }
      ]
    },
    {
      "from": 66,
      "to": 157,
      "words": [
        {
          "w": "existía",
          "s": 66,
          "e": 90
        },
        {
          "w": "un",
          "s": 92,
          "e": 94
        },
        {
          "w": "empresario",
          "s": 99,
          "e": 128,
          "highlight": true
        },
        {
          "w": "tan",
          "s": 138,
          "e": 152
        }
      ]
    },
    {
      "from": 157,
      "to": 238,
      "words": [
        {
          "w": "poderoso",
          "s": 157,
          "e": 186,
          "highlight": true
        },
        {
          "w": "e",
          "s": 190,
          "e": 195
        },
        {
          "w": "influyente",
          "s": 200,
          "e": 229
        },
        {
          "w": "en",
          "s": 234,
          "e": 236
        }
      ]
    },
    {
      "from": 238,
      "to": 334,
      "words": [
        {
          "w": "la",
          "s": 238,
          "e": 250
        },
        {
          "w": "Argentina",
          "s": 261,
          "e": 272
        },
        {
          "w": "que",
          "s": 291,
          "e": 306
        },
        {
          "w": "casi",
          "s": 312,
          "e": 325
        }
      ]
    },
    {
      "from": 334,
      "to": 430,
      "words": [
        {
          "w": "nadie",
          "s": 334,
          "e": 354
        },
        {
          "w": "conocía",
          "s": 358,
          "e": 382
        },
        {
          "w": "su",
          "s": 387,
          "e": 392
        },
        {
          "w": "verdadero",
          "s": 397,
          "e": 421
        }
      ]
    },
    {
      "from": 430,
      "to": 484,
      "words": [
        {
          "w": "rostro.",
          "s": 430,
          "e": 478,
          "highlight": true
        }
      ]
    }
  ],
  "scene3PrimeraPista": [
    {
      "from": 5,
      "to": 87,
      "words": [
        {
          "w": "Controlaba",
          "s": 5,
          "e": 24
        },
        {
          "w": "empresas",
          "s": 29,
          "e": 53
        },
        {
          "w": "clave",
          "s": 63,
          "e": 72
        },
        {
          "w": "de",
          "s": 77,
          "e": 82
        }
      ]
    },
    {
      "from": 87,
      "to": 173,
      "words": [
        {
          "w": "correos",
          "s": 87,
          "e": 111,
          "highlight": true
        },
        {
          "w": "y",
          "s": 112,
          "e": 114
        },
        {
          "w": "logística,",
          "s": 115,
          "e": 168,
          "highlight": true
        }
      ]
    },
    {
      "from": 173,
      "to": 293,
      "words": [
        {
          "w": "tenía",
          "s": 173,
          "e": 192
        },
        {
          "w": "fuertes",
          "s": 195,
          "e": 216
        },
        {
          "w": "vínculos",
          "s": 221,
          "e": 240
        },
        {
          "w": "políticos",
          "s": 245,
          "e": 279,
          "highlight": true
        }
      ]
    },
    {
      "from": 293,
      "to": 370,
      "words": [
        {
          "w": "y",
          "s": 293,
          "e": 298
        },
        {
          "w": "evitaba",
          "s": 300,
          "e": 322
        },
        {
          "w": "aparecer",
          "s": 327,
          "e": 351
        },
        {
          "w": "ante",
          "s": 358,
          "e": 365
        }
      ]
    },
    {
      "from": 370,
      "to": 457,
      "words": [
        {
          "w": "cualquier",
          "s": 370,
          "e": 394
        },
        {
          "w": "cámara.",
          "s": 399,
          "e": 451,
          "highlight": true
        }
      ]
    }
  ],
  "scene4NuevaPregunta": [
    {
      "from": 3,
      "to": 82,
      "words": [
        {
          "w": "Pero",
          "s": 3,
          "e": 13
        },
        {
          "w": "¿qué",
          "s": 32,
          "e": 37
        },
        {
          "w": "ocurrió",
          "s": 42,
          "e": 66
        },
        {
          "w": "el",
          "s": 70,
          "e": 75
        }
      ]
    },
    {
      "from": 82,
      "to": 121,
      "words": [
        {
          "w": "día",
          "s": 82,
          "e": 90
        },
        {
          "w": "en",
          "s": 92,
          "e": 94
        },
        {
          "w": "que",
          "s": 99,
          "e": 104
        },
        {
          "w": "un",
          "s": 109,
          "e": 114
        }
      ]
    },
    {
      "from": 121,
      "to": 267,
      "words": [
        {
          "w": "periodista",
          "s": 121,
          "e": 142,
          "highlight": true
        },
        {
          "w": "logró",
          "s": 147,
          "e": 171
        },
        {
          "w": "finalmente",
          "s": 183,
          "e": 214
        },
        {
          "w": "fotografiarlo",
          "s": 219,
          "e": 262,
          "highlight": true
        }
      ]
    },
    {
      "from": 267,
      "to": 360,
      "words": [
        {
          "w": "caminando",
          "s": 267,
          "e": 291
        },
        {
          "w": "por",
          "s": 294,
          "e": 296
        },
        {
          "w": "la",
          "s": 301,
          "e": 303
        },
        {
          "w": "costa?",
          "s": 306,
          "e": 354
        }
      ]
    }
  ],
  "scene5RevelacionFoto": [
    {
      "from": 14,
      "to": 58,
      "words": [
        {
          "w": "En",
          "s": 14,
          "e": 19
        },
        {
          "w": "el",
          "s": 24,
          "e": 26
        },
        {
          "w": "verano",
          "s": 29,
          "e": 48
        },
        {
          "w": "de",
          "s": 50,
          "e": 53
        }
      ]
    },
    {
      "from": 58,
      "to": 127,
      "words": [
        {
          "w": "mil",
          "s": 58,
          "e": 62
        },
        {
          "w": "novecientos",
          "s": 67,
          "e": 96
        },
        {
          "w": "noventa",
          "s": 101,
          "e": 115,
          "highlight": true
        },
        {
          "w": "y",
          "s": 120,
          "e": 125
        }
      ]
    },
    {
      "from": 127,
      "to": 221,
      "words": [
        {
          "w": "seis,",
          "s": 127,
          "e": 158,
          "highlight": true
        },
        {
          "w": "el",
          "s": 161,
          "e": 163
        },
        {
          "w": "fotógrafo",
          "s": 168,
          "e": 197
        },
        {
          "w": "José",
          "s": 202,
          "e": 216,
          "highlight": true
        }
      ]
    },
    {
      "from": 221,
      "to": 314,
      "words": [
        {
          "w": "Luis",
          "s": 221,
          "e": 230,
          "highlight": true
        },
        {
          "w": "Cabezas",
          "s": 235,
          "e": 269,
          "highlight": true
        },
        {
          "w": "retrató",
          "s": 274,
          "e": 302
        },
        {
          "w": "a",
          "s": 305,
          "e": 307
        }
      ]
    },
    {
      "from": 314,
      "to": 389,
      "words": [
        {
          "w": "Alfredo",
          "s": 314,
          "e": 336,
          "highlight": true
        },
        {
          "w": "Yabrán",
          "s": 338,
          "e": 365,
          "highlight": true
        },
        {
          "w": "en",
          "s": 370,
          "e": 374
        },
        {
          "w": "una",
          "s": 379,
          "e": 384
        }
      ]
    },
    {
      "from": 389,
      "to": 463,
      "words": [
        {
          "w": "playa",
          "s": 389,
          "e": 403,
          "highlight": true
        },
        {
          "w": "de",
          "s": 406,
          "e": 408
        },
        {
          "w": "Pinamar,",
          "s": 413,
          "e": 461,
          "highlight": true
        }
      ]
    },
    {
      "from": 463,
      "to": 517,
      "words": [
        {
          "w": "y",
          "s": 463,
          "e": 466
        },
        {
          "w": "la",
          "s": 470,
          "e": 473
        },
        {
          "w": "imagen",
          "s": 475,
          "e": 499
        },
        {
          "w": "llegó",
          "s": 502,
          "e": 515
        }
      ]
    },
    {
      "from": 517,
      "to": 552,
      "words": [
        {
          "w": "a",
          "s": 517,
          "e": 518
        },
        {
          "w": "la",
          "s": 521,
          "e": 523
        },
        {
          "w": "tapa",
          "s": 528,
          "e": 542,
          "highlight": true
        },
        {
          "w": "de",
          "s": 545,
          "e": 547
        }
      ]
    },
    {
      "from": 552,
      "to": 649,
      "words": [
        {
          "w": "la",
          "s": 552,
          "e": 554
        },
        {
          "w": "revista",
          "s": 557,
          "e": 581
        },
        {
          "w": "Noticias.",
          "s": 586,
          "e": 643,
          "highlight": true
        }
      ]
    }
  ],
  "scene6GiroFinalCrimen": [
    {
      "from": 10,
      "to": 73,
      "words": [
        {
          "w": "Un",
          "s": 10,
          "e": 15
        },
        {
          "w": "año",
          "s": 18,
          "e": 25
        },
        {
          "w": "después,",
          "s": 30,
          "e": 68
        }
      ]
    },
    {
      "from": 73,
      "to": 118,
      "words": [
        {
          "w": "en",
          "s": 73,
          "e": 78
        },
        {
          "w": "enero",
          "s": 85,
          "e": 97
        },
        {
          "w": "de",
          "s": 99,
          "e": 102
        },
        {
          "w": "mil",
          "s": 111,
          "e": 116
        }
      ]
    },
    {
      "from": 118,
      "to": 219,
      "words": [
        {
          "w": "novecientos",
          "s": 118,
          "e": 147
        },
        {
          "w": "noventa",
          "s": 150,
          "e": 169,
          "highlight": true
        },
        {
          "w": "y",
          "s": 171,
          "e": 174
        },
        {
          "w": "siete,",
          "s": 178,
          "e": 217,
          "highlight": true
        }
      ]
    },
    {
      "from": 219,
      "to": 308,
      "words": [
        {
          "w": "Cabezas",
          "s": 219,
          "e": 241,
          "highlight": true
        },
        {
          "w": "fue",
          "s": 246,
          "e": 250
        },
        {
          "w": "secuestrado",
          "s": 255,
          "e": 298,
          "highlight": true
        },
        {
          "w": "y",
          "s": 303,
          "e": 306
        }
      ]
    },
    {
      "from": 308,
      "to": 414,
      "words": [
        {
          "w": "asesinado",
          "s": 308,
          "e": 346,
          "highlight": true
        },
        {
          "w": "en",
          "s": 349,
          "e": 351
        },
        {
          "w": "Pinamar,",
          "s": 356,
          "e": 409,
          "highlight": true
        }
      ]
    },
    {
      "from": 414,
      "to": 481,
      "words": [
        {
          "w": "un",
          "s": 414,
          "e": 418
        },
        {
          "w": "crimen",
          "s": 423,
          "e": 438
        },
        {
          "w": "que",
          "s": 440,
          "e": 442
        },
        {
          "w": "sacudió",
          "s": 447,
          "e": 476
        }
      ]
    },
    {
      "from": 481,
      "to": 553,
      "words": [
        {
          "w": "al",
          "s": 481,
          "e": 486
        },
        {
          "w": "país",
          "s": 488,
          "e": 500
        },
        {
          "w": "entero",
          "s": 505,
          "e": 529
        },
        {
          "w": "y",
          "s": 543,
          "e": 548
        }
      ]
    },
    {
      "from": 553,
      "to": 618,
      "words": [
        {
          "w": "convirtió",
          "s": 553,
          "e": 577
        },
        {
          "w": "su",
          "s": 579,
          "e": 582
        },
        {
          "w": "nombre",
          "s": 586,
          "e": 601
        },
        {
          "w": "en",
          "s": 606,
          "e": 610
        }
      ]
    },
    {
      "from": 618,
      "to": 678,
      "words": [
        {
          "w": "bandera",
          "s": 618,
          "e": 634
        },
        {
          "w": "de",
          "s": 639,
          "e": 644
        },
        {
          "w": "la",
          "s": 646,
          "e": 649
        },
        {
          "w": "libertad",
          "s": 654,
          "e": 673,
          "highlight": true
        }
      ]
    },
    {
      "from": 678,
      "to": 732,
      "words": [
        {
          "w": "de",
          "s": 678,
          "e": 682
        },
        {
          "w": "prensa.",
          "s": 685,
          "e": 726,
          "highlight": true
        }
      ]
    }
  ],
  "scene7CierreDebate": [
    {
      "from": 10,
      "to": 94,
      "words": [
        {
          "w": "Una",
          "s": 10,
          "e": 24
        },
        {
          "w": "sola",
          "s": 34,
          "e": 48
        },
        {
          "w": "foto",
          "s": 53,
          "e": 72,
          "highlight": true
        },
        {
          "w": "que",
          "s": 82,
          "e": 87
        }
      ]
    },
    {
      "from": 94,
      "to": 149,
      "words": [
        {
          "w": "expuso",
          "s": 94,
          "e": 111
        },
        {
          "w": "el",
          "s": 113,
          "e": 115
        },
        {
          "w": "poder",
          "s": 125,
          "e": 139
        },
        {
          "w": "en",
          "s": 142,
          "e": 144
        }
      ]
    },
    {
      "from": 149,
      "to": 228,
      "words": [
        {
          "w": "las",
          "s": 149,
          "e": 154
        },
        {
          "w": "sombras",
          "s": 159,
          "e": 187,
          "highlight": true
        },
        {
          "w": "y",
          "s": 197,
          "e": 199
        },
        {
          "w": "marcó",
          "s": 202,
          "e": 221
        }
      ]
    },
    {
      "from": 228,
      "to": 317,
      "words": [
        {
          "w": "para",
          "s": 228,
          "e": 235
        },
        {
          "w": "siempre",
          "s": 240,
          "e": 264
        },
        {
          "w": "al",
          "s": 269,
          "e": 279
        },
        {
          "w": "periodismo",
          "s": 286,
          "e": 307,
          "highlight": true
        }
      ]
    },
    {
      "from": 317,
      "to": 375,
      "words": [
        {
          "w": "argentino.",
          "s": 317,
          "e": 341
        }
      ]
    },
    {
      "from": 375,
      "to": 457,
      "words": [
        {
          "w": "¿Recordás",
          "s": 375,
          "e": 403,
          "highlight": true
        },
        {
          "w": "este",
          "s": 408,
          "e": 413
        },
        {
          "w": "caso?",
          "s": 418,
          "e": 451
        }
      ]
    }
  ]
};
