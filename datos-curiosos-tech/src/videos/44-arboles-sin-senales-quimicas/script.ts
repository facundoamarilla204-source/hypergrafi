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

export const ARBOLES_SENALES_CONFIG = {
  id: "Tech44ArbolesSinSenales",
  coverId: "Tech44Cover",
  title: "¿Y si los árboles dejaran de avisarse?",
  fps: 60,
  totalFrames: 3020, // 50.33s @ 60fps (audio 48.32s = 2899f + respiro CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/44-arboles-sin-senales-quimicas/cartoon-base.mp4",
  coverBgSrc: "cartoon/44-arboles-sin-senales-quimicas/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/arboles-sin-senales-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const ARBOLES_SENALES_SCENES = {
  scene1HookArboles: {
    id: "Scene1HookArboles",
    from: 0,
    durationInFrames: 313,
    videoStartSec: 0,
    videoEndSec: 7,
  },
  scene2RedQuimica: {
    id: "Scene2RedQuimica",
    from: 313,
    durationInFrames: 580,
    videoStartSec: 7,
    videoEndSec: 14,
  },
  scene3AvisoCortado: {
    id: "Scene3AvisoCortado",
    from: 893,
    durationInFrames: 472,
    videoStartSec: 14,
    videoEndSec: 21,
  },
  scene4PlagaEnCadena: {
    id: "Scene4PlagaEnCadena",
    from: 1365,
    durationInFrames: 375,
    videoStartSec: 21,
    videoEndSec: 28,
  },
  scene5SequiaYCalor: {
    id: "Scene5SequiaYCalor",
    from: 1740,
    durationInFrames: 469,
    videoStartSec: 28,
    videoEndSec: 35,
  },
  scene6AireSecoMantenimiento: {
    id: "Scene6AireSecoMantenimiento",
    from: 2209,
    durationInFrames: 364,
    videoStartSec: 35,
    videoEndSec: 42,
  },
  scene7OutroCTA: {
    id: "Scene7OutroCTA",
    from: 2573,
    durationInFrames: 447,
    videoStartSec: 42,
    videoEndSec: 49,
  },
} as const;

export const ARBOLES_SENALES_CTA_START_LOCAL = 176;

export const ARBOLES_SENALES_SUBTITLES: Record<
  Exclude<keyof typeof ARBOLES_SENALES_SCENES, "scene7OutroCTA">,
  SubtitleChunk[]
> = {
  scene1HookArboles: [
  {
    "from": 0,
    "to": 67,
    "words": [
      {
        "w": "¿Qué",
        "s": 0,
        "e": 5
      },
      {
        "w": "pasaría",
        "s": 10,
        "e": 38
      },
      {
        "w": "si",
        "s": 43,
        "e": 48
      },
      {
        "w": "los",
        "s": 55,
        "e": 62
      }
    ]
  },
  {
    "from": 67,
    "to": 139,
    "words": [
      {
        "w": "árboles",
        "s": 67,
        "e": 86,
        "highlight": true
      },
      {
        "w": "de",
        "s": 89,
        "e": 91
      },
      {
        "w": "una",
        "s": 96,
        "e": 101
      },
      {
        "w": "ciudad",
        "s": 106,
        "e": 134,
        "highlight": true
      }
    ]
  },
  {
    "from": 139,
    "to": 221,
    "words": [
      {
        "w": "dejaran",
        "s": 139,
        "e": 163
      },
      {
        "w": "de",
        "s": 168,
        "e": 174
      },
      {
        "w": "emitir",
        "s": 181,
        "e": 192
      },
      {
        "w": "señales",
        "s": 197,
        "e": 216,
        "highlight": true
      }
    ]
  },
  {
    "from": 221,
    "to": 313,
    "words": [
      {
        "w": "químicas",
        "s": 221,
        "e": 245,
        "highlight": true
      },
      {
        "w": "entre",
        "s": 252,
        "e": 259
      },
      {
        "w": "sí?",
        "s": 264,
        "e": 300
      }
    ]
  }
],
  scene2RedQuimica: [
  {
    "from": 9,
    "to": 61,
    "words": [
      {
        "w": "Muchos",
        "s": 13,
        "e": 28
      },
      {
        "w": "creen",
        "s": 33,
        "e": 42
      },
      {
        "w": "que",
        "s": 45,
        "e": 47
      },
      {
        "w": "los",
        "s": 52,
        "e": 57
      }
    ]
  },
  {
    "from": 61,
    "to": 148,
    "words": [
      {
        "w": "árboles",
        "s": 61,
        "e": 81,
        "highlight": true
      },
      {
        "w": "están",
        "s": 85,
        "e": 100
      },
      {
        "w": "mudos,",
        "s": 102,
        "e": 143,
        "highlight": true
      }
    ]
  },
  {
    "from": 148,
    "to": 210,
    "words": [
      {
        "w": "pero",
        "s": 148,
        "e": 157
      },
      {
        "w": "cuando",
        "s": 160,
        "e": 172
      },
      {
        "w": "una",
        "s": 177,
        "e": 186
      },
      {
        "w": "plaga",
        "s": 191,
        "e": 205,
        "highlight": true
      }
    ]
  },
  {
    "from": 210,
    "to": 321,
    "words": [
      {
        "w": "ataca",
        "s": 210,
        "e": 239
      },
      {
        "w": "o",
        "s": 249,
        "e": 253
      },
      {
        "w": "falta",
        "s": 258,
        "e": 273
      },
      {
        "w": "agua,",
        "s": 277,
        "e": 316,
        "highlight": true
      }
    ]
  },
  {
    "from": 321,
    "to": 412,
    "words": [
      {
        "w": "liberan",
        "s": 321,
        "e": 335
      },
      {
        "w": "compuestos",
        "s": 342,
        "e": 364
      },
      {
        "w": "químicos",
        "s": 369,
        "e": 393,
        "highlight": true
      },
      {
        "w": "al",
        "s": 397,
        "e": 402
      }
    ]
  },
  {
    "from": 412,
    "to": 455,
    "words": [
      {
        "w": "aire",
        "s": 412,
        "e": 421,
        "highlight": true
      },
      {
        "w": "y",
        "s": 426,
        "e": 429
      },
      {
        "w": "por",
        "s": 431,
        "e": 441
      },
      {
        "w": "las",
        "s": 445,
        "e": 450
      }
    ]
  },
  {
    "from": 455,
    "to": 522,
    "words": [
      {
        "w": "raíces",
        "s": 455,
        "e": 479,
        "highlight": true
      },
      {
        "w": "para",
        "s": 484,
        "e": 493
      },
      {
        "w": "avisar",
        "s": 501,
        "e": 513
      },
      {
        "w": "a",
        "s": 515,
        "e": 517
      }
    ]
  },
  {
    "from": 522,
    "to": 579,
    "words": [
      {
        "w": "los",
        "s": 522,
        "e": 527
      },
      {
        "w": "vecinos.",
        "s": 532,
        "e": 561,
        "highlight": true
      }
    ]
  }
],
  scene3AvisoCortado: [
  {
    "from": 15,
    "to": 67,
    "words": [
      {
        "w": "Si",
        "s": 19,
        "e": 24
      },
      {
        "w": "ese",
        "s": 29,
        "e": 33
      },
      {
        "w": "aviso",
        "s": 38,
        "e": 53,
        "highlight": true
      },
      {
        "w": "se",
        "s": 57,
        "e": 62
      }
    ]
  },
  {
    "from": 67,
    "to": 125,
    "words": [
      {
        "w": "cortara",
        "s": 67,
        "e": 86,
        "highlight": true
      },
      {
        "w": "hoy,",
        "s": 91,
        "e": 120
      }
    ]
  },
  {
    "from": 125,
    "to": 201,
    "words": [
      {
        "w": "el",
        "s": 125,
        "e": 129
      },
      {
        "w": "primer",
        "s": 134,
        "e": 149
      },
      {
        "w": "árbol",
        "s": 153,
        "e": 168
      },
      {
        "w": "atacado",
        "s": 175,
        "e": 197
      }
    ]
  },
  {
    "from": 201,
    "to": 288,
    "words": [
      {
        "w": "resistiría",
        "s": 201,
        "e": 235,
        "highlight": true
      },
      {
        "w": "solo…",
        "s": 240,
        "e": 283,
        "highlight": true
      }
    ]
  },
  {
    "from": 288,
    "to": 313,
    "words": [
      {
        "w": "y",
        "s": 288,
        "e": 290
      },
      {
        "w": "los",
        "s": 293,
        "e": 297
      },
      {
        "w": "de",
        "s": 302,
        "e": 305
      },
      {
        "w": "al",
        "s": 307,
        "e": 309
      }
    ]
  },
  {
    "from": 312,
    "to": 412,
    "words": [
      {
        "w": "lado",
        "s": 312,
        "e": 326
      },
      {
        "w": "no",
        "s": 341,
        "e": 350
      },
      {
        "w": "levantarían",
        "s": 360,
        "e": 384
      },
      {
        "w": "defensas",
        "s": 389,
        "e": 408,
        "highlight": true
      }
    ]
  },
  {
    "from": 410,
    "to": 474,
    "words": [
      {
        "w": "a",
        "s": 410,
        "e": 413
      },
      {
        "w": "tiempo.",
        "s": 417,
        "e": 470,
        "highlight": true
      }
    ]
  }
],
  scene4PlagaEnCadena: [
  {
    "from": 0,
    "to": 63,
    "words": [
      {
        "w": "En",
        "s": 3,
        "e": 8
      },
      {
        "w": "semanas,",
        "s": 13,
        "e": 56,
        "highlight": true
      }
    ]
  },
  {
    "from": 63,
    "to": 146,
    "words": [
      {
        "w": "una",
        "s": 63,
        "e": 70
      },
      {
        "w": "sola",
        "s": 75,
        "e": 85
      },
      {
        "w": "plaga",
        "s": 94,
        "e": 109,
        "highlight": true
      },
      {
        "w": "avanzaría",
        "s": 113,
        "e": 142
      }
    ]
  },
  {
    "from": 145,
    "to": 219,
    "words": [
      {
        "w": "en",
        "s": 145,
        "e": 147
      },
      {
        "w": "cadena",
        "s": 152,
        "e": 171,
        "highlight": true
      },
      {
        "w": "por",
        "s": 176,
        "e": 181
      },
      {
        "w": "plazas",
        "s": 190,
        "e": 214,
        "highlight": true
      }
    ]
  },
  {
    "from": 219,
    "to": 281,
    "words": [
      {
        "w": "y",
        "s": 219,
        "e": 221
      },
      {
        "w": "veredas",
        "s": 224,
        "e": 253,
        "highlight": true
      },
      {
        "w": "antes",
        "s": 262,
        "e": 272
      },
      {
        "w": "de",
        "s": 274,
        "e": 277
      }
    ]
  },
  {
    "from": 281,
    "to": 377,
    "words": [
      {
        "w": "que",
        "s": 281,
        "e": 286
      },
      {
        "w": "nadie",
        "s": 296,
        "e": 310
      },
      {
        "w": "lo",
        "s": 315,
        "e": 320
      },
      {
        "w": "note.",
        "s": 325,
        "e": 373
      }
    ]
  }
],
  scene5SequiaYCalor: [
  {
    "from": 0,
    "to": 83,
    "words": [
      {
        "w": "Además,",
        "s": 2,
        "e": 41
      },
      {
        "w": "sin",
        "s": 48,
        "e": 55
      },
      {
        "w": "esa",
        "s": 60,
        "e": 65
      },
      {
        "w": "red",
        "s": 70,
        "e": 79,
        "highlight": true
      }
    ]
  },
  {
    "from": 82,
    "to": 132,
    "words": [
      {
        "w": "de",
        "s": 82,
        "e": 84
      },
      {
        "w": "alerta,",
        "s": 94,
        "e": 127,
        "highlight": true
      }
    ]
  },
  {
    "from": 132,
    "to": 198,
    "words": [
      {
        "w": "el",
        "s": 132,
        "e": 137
      },
      {
        "w": "estrés",
        "s": 144,
        "e": 161
      },
      {
        "w": "por",
        "s": 163,
        "e": 166
      },
      {
        "w": "sequía",
        "s": 170,
        "e": 194,
        "highlight": true
      }
    ]
  },
  {
    "from": 197,
    "to": 266,
    "words": [
      {
        "w": "y",
        "s": 197,
        "e": 199
      },
      {
        "w": "calor",
        "s": 204,
        "e": 218,
        "highlight": true
      },
      {
        "w": "pegaría",
        "s": 223,
        "e": 247
      },
      {
        "w": "más",
        "s": 252,
        "e": 262
      }
    ]
  },
  {
    "from": 266,
    "to": 334,
    "words": [
      {
        "w": "duro",
        "s": 266,
        "e": 286
      },
      {
        "w": "y",
        "s": 290,
        "e": 295
      },
      {
        "w": "se",
        "s": 300,
        "e": 305
      },
      {
        "w": "perdería",
        "s": 310,
        "e": 329
      }
    ]
  },
  {
    "from": 334,
    "to": 391,
    "words": [
      {
        "w": "sombra",
        "s": 334,
        "e": 350,
        "highlight": true
      },
      {
        "w": "en",
        "s": 353,
        "e": 358
      },
      {
        "w": "los",
        "s": 360,
        "e": 362
      },
      {
        "w": "veranos",
        "s": 367,
        "e": 386,
        "highlight": true
      }
    ]
  },
  {
    "from": 391,
    "to": 472,
    "words": [
      {
        "w": "más",
        "s": 391,
        "e": 401
      },
      {
        "w": "pesados.",
        "s": 406,
        "e": 468
      }
    ]
  }
],
  scene6AireSecoMantenimiento: [
  {
    "from": 0,
    "to": 52,
    "words": [
      {
        "w": "La",
        "s": 1,
        "e": 4
      },
      {
        "w": "ciudad",
        "s": 9,
        "e": 28,
        "highlight": true
      },
      {
        "w": "no",
        "s": 33,
        "e": 37
      },
      {
        "w": "se",
        "s": 42,
        "e": 47
      }
    ]
  },
  {
    "from": 52,
    "to": 85,
    "words": [
      {
        "w": "cae",
        "s": 52,
        "e": 57
      },
      {
        "w": "de",
        "s": 59,
        "e": 61
      },
      {
        "w": "un",
        "s": 66,
        "e": 69
      },
      {
        "w": "día",
        "s": 71,
        "e": 81
      }
    ]
  },
  {
    "from": 85,
    "to": 133,
    "words": [
      {
        "w": "para",
        "s": 85,
        "e": 90
      },
      {
        "w": "el",
        "s": 93,
        "e": 95
      },
      {
        "w": "otro,",
        "s": 100,
        "e": 129
      }
    ]
  },
  {
    "from": 133,
    "to": 176,
    "words": [
      {
        "w": "pero",
        "s": 133,
        "e": 141
      },
      {
        "w": "el",
        "s": 143,
        "e": 148
      },
      {
        "w": "aire",
        "s": 155,
        "e": 162,
        "highlight": true
      },
      {
        "w": "se",
        "s": 167,
        "e": 172
      }
    ]
  },
  {
    "from": 174,
    "to": 243,
    "words": [
      {
        "w": "vuelve",
        "s": 174,
        "e": 191
      },
      {
        "w": "más",
        "s": 196,
        "e": 205
      },
      {
        "w": "seco",
        "s": 213,
        "e": 234,
        "highlight": true
      },
      {
        "w": "y",
        "s": 237,
        "e": 239
      }
    ]
  },
  {
    "from": 241,
    "to": 368,
    "words": [
      {
        "w": "el",
        "s": 241,
        "e": 244
      },
      {
        "w": "mantenimiento",
        "s": 249,
        "e": 287,
        "highlight": true
      },
      {
        "w": "se",
        "s": 292,
        "e": 297
      },
      {
        "w": "dispara.",
        "s": 304,
        "e": 364,
        "highlight": true
      }
    ]
  }
],
};

export const ARBOLES_SENALES_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 57,
    "words": [
      {
        "w": "¿Te",
        "s": 1,
        "e": 5
      },
      {
        "w": "imaginabas",
        "s": 17,
        "e": 38,
        "highlight": true
      },
      {
        "w": "que",
        "s": 41,
        "e": 43
      },
      {
        "w": "los",
        "s": 48,
        "e": 53
      }
    ]
  },
  {
    "from": 57,
    "to": 180,
    "words": [
      {
        "w": "árboles",
        "s": 57,
        "e": 72,
        "highlight": true
      },
      {
        "w": "se",
        "s": 74,
        "e": 77
      },
      {
        "w": "avisaban",
        "s": 81,
        "e": 105,
        "highlight": true
      },
      {
        "w": "entre",
        "s": 113,
        "e": 120
      },
      {
        "w": "ellos?",
        "s": 125,
        "e": 177
      }
    ]
  }
];
