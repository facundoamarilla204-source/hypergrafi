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

export const HUMANOS_SALTAN_CONFIG = {
  id: "Tech43TodosLosHumanosSaltan",
  title: "¿Qué pasaría si todos los humanos saltaran a la vez?",
  fps: 60,
  totalFrames: 4080, // 68.00s @ 60fps (audio 65.92s = 3955f + respiro final en BrandOutroCTA)
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/43-todos-los-humanos-saltan/cartoon-base.mp4",
  voiceover: {
    enabled: true,
    src: "audio/todos-los-humanos-saltan-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const HUMANOS_SALTAN_SCENES = {
  scene1CuentaRegresiva: {
    id: "Scene1CuentaRegresiva",
    from: 0,
    durationInFrames: 480,
    videoStartSec: 0,
    videoEndSec: 7,
  },
  scene2MitoDesastre: {
    id: "Scene2MitoDesastre",
    from: 480,
    durationInFrames: 529,
    videoStartSec: 7,
    videoEndSec: 14,
  },
  scene3TodosEnUnaCiudad: {
    id: "Scene3TodosEnUnaCiudad",
    from: 1009,
    durationInFrames: 613,
    videoStartSec: 14,
    videoEndSec: 21,
  },
  scene4SaltoYAtomo: {
    id: "Scene4SaltoYAtomo",
    from: 1622,
    durationInFrames: 610,
    videoStartSec: 21,
    videoEndSec: 28,
  },
  scene5BalanzaTierra: {
    id: "Scene5BalanzaTierra",
    from: 2232,
    durationInFrames: 494,
    videoStartSec: 28,
    videoEndSec: 35,
  },
  scene6TierraIntacta: {
    id: "Scene6TierraIntacta",
    from: 2726,
    durationInFrames: 423,
    videoStartSec: 35,
    videoEndSec: 42,
  },
  scene7CaosColectivos: {
    id: "Scene7CaosColectivos",
    from: 3149,
    durationInFrames: 479,
    videoStartSec: 42,
    videoEndSec: 49,
  },
  scene8OutroCTA: {
    id: "Scene8OutroCTA",
    from: 3628,
    durationInFrames: 452,
    videoStartSec: 49,
    videoEndSec: 56,
  },
} as const;

export const HUMANOS_SALTAN_CTA_START_LOCAL = 177;

export const HUMANOS_SALTAN_SUBTITLES: Record<
  Exclude<keyof typeof HUMANOS_SALTAN_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  scene1CuentaRegresiva: [
  {
    "from": 0,
    "to": 50,
    "words": [
      {
        "w": "Somos",
        "s": 0,
        "e": 17
      },
      {
        "w": "más",
        "s": 19,
        "e": 28
      },
      {
        "w": "de",
        "s": 29,
        "e": 35
      },
      {
        "w": "ocho",
        "s": 36,
        "e": 46,
        "highlight": true
      }
    ]
  },
  {
    "from": 48,
    "to": 138,
    "words": [
      {
        "w": "mil",
        "s": 48,
        "e": 69,
        "highlight": true
      },
      {
        "w": "millones",
        "s": 72,
        "e": 101,
        "highlight": true
      },
      {
        "w": "de",
        "s": 103,
        "e": 106
      },
      {
        "w": "personas",
        "s": 110,
        "e": 134
      }
    ]
  },
  {
    "from": 137,
    "to": 202,
    "words": [
      {
        "w": "en",
        "s": 137,
        "e": 139
      },
      {
        "w": "el",
        "s": 144,
        "e": 149
      },
      {
        "w": "mundo.",
        "s": 154,
        "e": 187
      }
    ]
  },
  {
    "from": 202,
    "to": 263,
    "words": [
      {
        "w": "¿Qué",
        "s": 202,
        "e": 206
      },
      {
        "w": "pasaría",
        "s": 211,
        "e": 235,
        "highlight": true
      },
      {
        "w": "si,",
        "s": 240,
        "e": 259
      }
    ]
  },
  {
    "from": 262,
    "to": 299,
    "words": [
      {
        "w": "a",
        "s": 262,
        "e": 264
      },
      {
        "w": "la",
        "s": 269,
        "e": 271
      },
      {
        "w": "cuenta",
        "s": 274,
        "e": 288
      },
      {
        "w": "de",
        "s": 293,
        "e": 295
      }
    ]
  },
  {
    "from": 298,
    "to": 398,
    "words": [
      {
        "w": "tres,",
        "s": 298,
        "e": 336,
        "highlight": true
      },
      {
        "w": "todos",
        "s": 346,
        "e": 355
      },
      {
        "w": "saltáramos",
        "s": 362,
        "e": 384,
        "highlight": true
      },
      {
        "w": "al",
        "s": 389,
        "e": 394
      }
    ]
  },
  {
    "from": 398,
    "to": 480,
    "words": [
      {
        "w": "mismo",
        "s": 398,
        "e": 413
      },
      {
        "w": "tiempo?",
        "s": 418,
        "e": 466,
        "highlight": true
      }
    ]
  }
],
  scene2MitoDesastre: [
  {
    "from": 10,
    "to": 72,
    "words": [
      {
        "w": "Muchos",
        "s": 14,
        "e": 29
      },
      {
        "w": "se",
        "s": 31,
        "e": 34
      },
      {
        "w": "imaginan",
        "s": 38,
        "e": 62
      },
      {
        "w": "que",
        "s": 65,
        "e": 67
      }
    ]
  },
  {
    "from": 72,
    "to": 129,
    "words": [
      {
        "w": "la",
        "s": 72,
        "e": 74
      },
      {
        "w": "Tierra",
        "s": 77,
        "e": 91,
        "highlight": true
      },
      {
        "w": "se",
        "s": 96,
        "e": 101
      },
      {
        "w": "saldría",
        "s": 106,
        "e": 125
      }
    ]
  },
  {
    "from": 127,
    "to": 178,
    "words": [
      {
        "w": "de",
        "s": 127,
        "e": 130
      },
      {
        "w": "órbita,",
        "s": 134,
        "e": 173,
        "highlight": true
      }
    ]
  },
  {
    "from": 178,
    "to": 283,
    "words": [
      {
        "w": "habría",
        "s": 178,
        "e": 192
      },
      {
        "w": "terremotos",
        "s": 197,
        "e": 226,
        "highlight": true
      },
      {
        "w": "gigantes",
        "s": 230,
        "e": 269,
        "highlight": true
      },
      {
        "w": "y",
        "s": 274,
        "e": 278
      }
    ]
  },
  {
    "from": 283,
    "to": 383,
    "words": [
      {
        "w": "se",
        "s": 283,
        "e": 288
      },
      {
        "w": "acabaría",
        "s": 293,
        "e": 312
      },
      {
        "w": "el",
        "s": 314,
        "e": 317
      },
      {
        "w": "planeta.",
        "s": 322,
        "e": 365,
        "highlight": true
      }
    ]
  },
  {
    "from": 384,
    "to": 451,
    "words": [
      {
        "w": "Pero",
        "s": 384,
        "e": 394
      },
      {
        "w": "la",
        "s": 398,
        "e": 403
      },
      {
        "w": "realidad",
        "s": 408,
        "e": 427
      },
      {
        "w": "es",
        "s": 432,
        "e": 442
      }
    ]
  },
  {
    "from": 451,
    "to": 529,
    "words": [
      {
        "w": "mucho",
        "s": 451,
        "e": 466
      },
      {
        "w": "más",
        "s": 470,
        "e": 475
      },
      {
        "w": "humilde.",
        "s": 480,
        "e": 521,
        "highlight": true
      }
    ]
  }
],
  scene3TodosEnUnaCiudad: [
  {
    "from": 5,
    "to": 76,
    "words": [
      {
        "w": "Si",
        "s": 9,
        "e": 13
      },
      {
        "w": "juntáramos",
        "s": 18,
        "e": 47
      },
      {
        "w": "a",
        "s": 49,
        "e": 52
      },
      {
        "w": "toda",
        "s": 61,
        "e": 71
      }
    ]
  },
  {
    "from": 76,
    "to": 133,
    "words": [
      {
        "w": "la",
        "s": 76,
        "e": 81
      },
      {
        "w": "humanidad",
        "s": 88,
        "e": 109,
        "highlight": true
      },
      {
        "w": "en",
        "s": 114,
        "e": 119
      },
      {
        "w": "un",
        "s": 124,
        "e": 129
      }
    ]
  },
  {
    "from": 133,
    "to": 185,
    "words": [
      {
        "w": "solo",
        "s": 133,
        "e": 143
      },
      {
        "w": "lugar,",
        "s": 148,
        "e": 181,
        "highlight": true
      }
    ]
  },
  {
    "from": 184,
    "to": 258,
    "words": [
      {
        "w": "hombro",
        "s": 184,
        "e": 201,
        "highlight": true
      },
      {
        "w": "con",
        "s": 205,
        "e": 215
      },
      {
        "w": "hombro,",
        "s": 218,
        "e": 253,
        "highlight": true
      }
    ]
  },
  {
    "from": 258,
    "to": 341,
    "words": [
      {
        "w": "cabríamos",
        "s": 258,
        "e": 287
      },
      {
        "w": "todos",
        "s": 297,
        "e": 316
      },
      {
        "w": "dentro",
        "s": 321,
        "e": 330
      },
      {
        "w": "de",
        "s": 335,
        "e": 337
      }
    ]
  },
  {
    "from": 340,
    "to": 414,
    "words": [
      {
        "w": "una",
        "s": 340,
        "e": 345
      },
      {
        "w": "ciudad",
        "s": 349,
        "e": 369,
        "highlight": true
      },
      {
        "w": "grande,",
        "s": 373,
        "e": 407
      }
    ]
  },
  {
    "from": 414,
    "to": 488,
    "words": [
      {
        "w": "como",
        "s": 414,
        "e": 421
      },
      {
        "w": "el",
        "s": 426,
        "e": 436
      },
      {
        "w": "área",
        "s": 439,
        "e": 445
      },
      {
        "w": "metropolitana",
        "s": 450,
        "e": 484
      }
    ]
  },
  {
    "from": 486,
    "to": 551,
    "words": [
      {
        "w": "de",
        "s": 486,
        "e": 489
      },
      {
        "w": "Buenos",
        "s": 493,
        "e": 508,
        "highlight": true
      },
      {
        "w": "Aires",
        "s": 510,
        "e": 532,
        "highlight": true
      },
      {
        "w": "o",
        "s": 537,
        "e": 546
      }
    ]
  },
  {
    "from": 551,
    "to": 612,
    "words": [
      {
        "w": "Los",
        "s": 551,
        "e": 561
      },
      {
        "w": "Ángeles.",
        "s": 563,
        "e": 594,
        "highlight": true
      }
    ]
  }
],
  scene4SaltoYAtomo: [
  {
    "from": 16,
    "to": 77,
    "words": [
      {
        "w": "Ahora",
        "s": 20,
        "e": 34
      },
      {
        "w": "bien:",
        "s": 39,
        "e": 63
      }
    ]
  },
  {
    "from": 77,
    "to": 188,
    "words": [
      {
        "w": "si",
        "s": 77,
        "e": 82
      },
      {
        "w": "todos",
        "s": 92,
        "e": 106
      },
      {
        "w": "saltamos",
        "s": 113,
        "e": 135,
        "highlight": true
      },
      {
        "w": "exactamente",
        "s": 149,
        "e": 183
      }
    ]
  },
  {
    "from": 188,
    "to": 293,
    "words": [
      {
        "w": "igual",
        "s": 188,
        "e": 202
      },
      {
        "w": "y",
        "s": 212,
        "e": 214
      },
      {
        "w": "caemos",
        "s": 216,
        "e": 240,
        "highlight": true
      },
      {
        "w": "juntos,",
        "s": 245,
        "e": 288
      }
    ]
  },
  {
    "from": 293,
    "to": 399,
    "words": [
      {
        "w": "el",
        "s": 293,
        "e": 298
      },
      {
        "w": "planeta",
        "s": 303,
        "e": 322,
        "highlight": true
      },
      {
        "w": "se",
        "s": 327,
        "e": 332
      },
      {
        "w": "movería…",
        "s": 336,
        "e": 394
      }
    ]
  },
  {
    "from": 399,
    "to": 471,
    "words": [
      {
        "w": "menos",
        "s": 399,
        "e": 408
      },
      {
        "w": "de",
        "s": 413,
        "e": 416
      },
      {
        "w": "la",
        "s": 418,
        "e": 423
      },
      {
        "w": "centésima",
        "s": 428,
        "e": 466,
        "highlight": true
      }
    ]
  },
  {
    "from": 471,
    "to": 538,
    "words": [
      {
        "w": "parte",
        "s": 471,
        "e": 488
      },
      {
        "w": "del",
        "s": 490,
        "e": 495
      },
      {
        "w": "tamaño",
        "s": 500,
        "e": 519
      },
      {
        "w": "de",
        "s": 524,
        "e": 533
      }
    ]
  },
  {
    "from": 538,
    "to": 610,
    "words": [
      {
        "w": "un",
        "s": 538,
        "e": 543
      },
      {
        "w": "solo",
        "s": 552,
        "e": 567
      },
      {
        "w": "átomo.",
        "s": 572,
        "e": 596,
        "highlight": true
      }
    ]
  }
],
  scene5BalanzaTierra: [
  {
    "from": 10,
    "to": 106,
    "words": [
      {
        "w": "¡Nada!",
        "s": 14,
        "e": 50,
        "highlight": true
      },
      {
        "w": "Ni",
        "s": 62,
        "e": 67
      },
      {
        "w": "siquiera",
        "s": 72,
        "e": 91
      },
      {
        "w": "se",
        "s": 96,
        "e": 101
      }
    ]
  },
  {
    "from": 106,
    "to": 191,
    "words": [
      {
        "w": "sentiría",
        "s": 106,
        "e": 120
      },
      {
        "w": "un",
        "s": 125,
        "e": 130
      },
      {
        "w": "temblor",
        "s": 134,
        "e": 149,
        "highlight": true
      },
      {
        "w": "real.",
        "s": 158,
        "e": 173
      }
    ]
  },
  {
    "from": 211,
    "to": 269,
    "words": [
      {
        "w": "Eso",
        "s": 211,
        "e": 230
      },
      {
        "w": "es",
        "s": 240,
        "e": 245
      },
      {
        "w": "porque",
        "s": 250,
        "e": 259
      },
      {
        "w": "la",
        "s": 262,
        "e": 264
      }
    ]
  },
  {
    "from": 269,
    "to": 355,
    "words": [
      {
        "w": "Tierra",
        "s": 269,
        "e": 278,
        "highlight": true
      },
      {
        "w": "pesa",
        "s": 283,
        "e": 298
      },
      {
        "w": "trillones",
        "s": 307,
        "e": 346,
        "highlight": true
      },
      {
        "w": "de",
        "s": 348,
        "e": 350
      }
    ]
  },
  {
    "from": 355,
    "to": 422,
    "words": [
      {
        "w": "veces",
        "s": 355,
        "e": 370
      },
      {
        "w": "más",
        "s": 379,
        "e": 389
      },
      {
        "w": "que",
        "s": 394,
        "e": 398
      },
      {
        "w": "toda",
        "s": 408,
        "e": 418
      }
    ]
  },
  {
    "from": 422,
    "to": 494,
    "words": [
      {
        "w": "la",
        "s": 422,
        "e": 427
      },
      {
        "w": "humanidad",
        "s": 434,
        "e": 456,
        "highlight": true
      },
      {
        "w": "junta.",
        "s": 461,
        "e": 485,
        "highlight": true
      }
    ]
  }
],
  scene6TierraIntacta: [
  {
    "from": 6,
    "to": 72,
    "words": [
      {
        "w": "Y",
        "s": 10,
        "e": 15
      },
      {
        "w": "en",
        "s": 17,
        "e": 20
      },
      {
        "w": "apenas",
        "s": 24,
        "e": 44
      },
      {
        "w": "un",
        "s": 48,
        "e": 58
      }
    ]
  },
  {
    "from": 72,
    "to": 158,
    "words": [
      {
        "w": "instante,",
        "s": 72,
        "e": 101,
        "highlight": true
      },
      {
        "w": "al",
        "s": 106,
        "e": 111
      },
      {
        "w": "caer,",
        "s": 116,
        "e": 154
      }
    ]
  },
  {
    "from": 156,
    "to": 245,
    "words": [
      {
        "w": "la",
        "s": 156,
        "e": 159
      },
      {
        "w": "propia",
        "s": 168,
        "e": 183
      },
      {
        "w": "gravedad",
        "s": 188,
        "e": 207,
        "highlight": true
      },
      {
        "w": "devuelve",
        "s": 212,
        "e": 236
      }
    ]
  },
  {
    "from": 245,
    "to": 293,
    "words": [
      {
        "w": "todo",
        "s": 245,
        "e": 255
      },
      {
        "w": "a",
        "s": 260,
        "e": 262
      },
      {
        "w": "su",
        "s": 264,
        "e": 269
      },
      {
        "w": "lugar",
        "s": 272,
        "e": 288,
        "highlight": true
      }
    ]
  },
  {
    "from": 293,
    "to": 365,
    "words": [
      {
        "w": "como",
        "s": 293,
        "e": 303
      },
      {
        "w": "si",
        "s": 308,
        "e": 312
      },
      {
        "w": "jamás",
        "s": 317,
        "e": 341
      },
      {
        "w": "hubiera",
        "s": 346,
        "e": 360
      }
    ]
  },
  {
    "from": 365,
    "to": 422,
    "words": [
      {
        "w": "pasado",
        "s": 365,
        "e": 384,
        "highlight": true
      },
      {
        "w": "nada.",
        "s": 387,
        "e": 404,
        "highlight": true
      }
    ]
  }
],
  scene7CaosColectivos: [
  {
    "from": 15,
    "to": 96,
    "words": [
      {
        "w": "El",
        "s": 19,
        "e": 24
      },
      {
        "w": "verdadero",
        "s": 29,
        "e": 53,
        "highlight": true
      },
      {
        "w": "caos",
        "s": 57,
        "e": 77,
        "highlight": true
      },
      {
        "w": "no",
        "s": 86,
        "e": 91
      }
    ]
  },
  {
    "from": 96,
    "to": 167,
    "words": [
      {
        "w": "sería",
        "s": 96,
        "e": 105
      },
      {
        "w": "el",
        "s": 108,
        "e": 110
      },
      {
        "w": "planeta…",
        "s": 115,
        "e": 163,
        "highlight": true
      }
    ]
  },
  {
    "from": 165,
    "to": 259,
    "words": [
      {
        "w": "sino",
        "s": 165,
        "e": 182
      },
      {
        "w": "cómo",
        "s": 197,
        "e": 211
      },
      {
        "w": "hacemos",
        "s": 214,
        "e": 235
      },
      {
        "w": "ocho",
        "s": 240,
        "e": 249,
        "highlight": true
      }
    ]
  },
  {
    "from": 259,
    "to": 331,
    "words": [
      {
        "w": "mil",
        "s": 259,
        "e": 269,
        "highlight": true
      },
      {
        "w": "millones",
        "s": 273,
        "e": 293,
        "highlight": true
      },
      {
        "w": "de",
        "s": 297,
        "e": 302
      },
      {
        "w": "personas",
        "s": 312,
        "e": 326
      }
    ]
  },
  {
    "from": 331,
    "to": 391,
    "words": [
      {
        "w": "para",
        "s": 331,
        "e": 341
      },
      {
        "w": "volver",
        "s": 345,
        "e": 360,
        "highlight": true
      },
      {
        "w": "a",
        "s": 363,
        "e": 366
      },
      {
        "w": "casa",
        "s": 369,
        "e": 384,
        "highlight": true
      }
    ]
  },
  {
    "from": 391,
    "to": 479,
    "words": [
      {
        "w": "después",
        "s": 391,
        "e": 403
      },
      {
        "w": "del",
        "s": 408,
        "e": 413
      },
      {
        "w": "salto.",
        "s": 417,
        "e": 465,
        "highlight": true
      }
    ]
  }
],
};

export const HUMANOS_SALTAN_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 11,
    "to": 92,
    "words": [
      {
        "w": "¿Qué",
        "s": 15,
        "e": 20
      },
      {
        "w": "otro",
        "s": 25,
        "e": 39
      },
      {
        "w": "\"qué",
        "s": 49,
        "e": 54
      },
      {
        "w": "pasaría",
        "s": 58,
        "e": 87,
        "highlight": true
      }
    ]
  },
  {
    "from": 92,
    "to": 177,
    "words": [
      {
        "w": "si\"",
        "s": 92,
        "e": 104
      },
      {
        "w": "querés",
        "s": 106,
        "e": 121
      },
      {
        "w": "que",
        "s": 123,
        "e": 126
      },
      {
        "w": "probemos?",
        "s": 133,
        "e": 171,
        "highlight": true
      }
    ]
  }
];
