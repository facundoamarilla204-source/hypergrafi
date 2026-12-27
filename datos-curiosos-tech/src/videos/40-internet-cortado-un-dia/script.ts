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

export const INTERNET_CORTADO_CONFIG = {
  id: "Tech40InternetCortadoUnDia",
  title: "¿Qué pasaría si se corta internet 24 horas?",
  fps: 60,
  totalFrames: 4000, // 66.67s @ 60fps (audio 64.64s = 3878f + respiro final en BrandOutroCTA)
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/40-internet-cortado-un-dia/cartoon-base.mp4",
  voiceover: {
    enabled: true,
    src: "audio/internet-cortado-un-dia-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const INTERNET_CORTADO_SCENES = {
  scene1SinWifi: {
    id: "Scene1SinWifi",
    from: 0,
    durationInFrames: 558,
    videoStartSec: 0,
    videoEndSec: 7,
  },
  scene2AppsMuertas: {
    id: "Scene2AppsMuertas",
    from: 558,
    durationInFrames: 467,
    videoStartSec: 7,
    videoEndSec: 14,
  },
  scene3SuperError: {
    id: "Scene3SuperError",
    from: 1025,
    durationInFrames: 536,
    videoStartSec: 14,
    videoEndSec: 21,
  },
  scene4AeropuertoCaos: {
    id: "Scene4AeropuertoCaos",
    from: 1561,
    durationInFrames: 544,
    videoStartSec: 21,
    videoEndSec: 28,
  },
  scene5BolsaCrash: {
    id: "Scene5BolsaCrash",
    from: 2105,
    durationInFrames: 492,
    videoStartSec: 28,
    videoEndSec: 35,
  },
  scene6NocheVereda: {
    id: "Scene6NocheVereda",
    from: 2597,
    durationInFrames: 486,
    videoStartSec: 35,
    videoEndSec: 42,
  },
  scene7AmanecerVuelta: {
    id: "Scene7AmanecerVuelta",
    from: 3083,
    durationInFrames: 518,
    videoStartSec: 42,
    videoEndSec: 49,
  },
  scene8OutroCTA: {
    id: "Scene8OutroCTA",
    from: 3601,
    durationInFrames: 399,
    videoStartSec: 49,
    videoEndSec: 56,
  },
} as const;

export const INTERNET_CORTADO_CTA_START_LOCAL = 132;

export const INTERNET_CORTADO_SUBTITLES: Record<
  Exclude<keyof typeof INTERNET_CORTADO_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  scene1SinWifi: [
  {
    "from": 0,
    "to": 91,
    "words": [
      {
        "w": "Imaginá",
        "s": 0,
        "e": 19
      },
      {
        "w": "que",
        "s": 24,
        "e": 34
      },
      {
        "w": "ahora",
        "s": 36,
        "e": 48,
        "highlight": true
      },
      {
        "w": "mismo,",
        "s": 53,
        "e": 82
      }
    ]
  },
  {
    "from": 91,
    "to": 163,
    "words": [
      {
        "w": "en",
        "s": 91,
        "e": 101
      },
      {
        "w": "todo",
        "s": 106,
        "e": 115
      },
      {
        "w": "el",
        "s": 118,
        "e": 120
      },
      {
        "w": "planeta,",
        "s": 125,
        "e": 158,
        "highlight": true
      }
    ]
  },
  {
    "from": 163,
    "to": 230,
    "words": [
      {
        "w": "se",
        "s": 163,
        "e": 168
      },
      {
        "w": "corta",
        "s": 173,
        "e": 187,
        "highlight": true
      },
      {
        "w": "internet",
        "s": 202,
        "e": 216,
        "highlight": true
      },
      {
        "w": "por",
        "s": 221,
        "e": 226
      }
    ]
  },
  {
    "from": 230,
    "to": 335,
    "words": [
      {
        "w": "veinticuatro",
        "s": 230,
        "e": 269,
        "highlight": true
      },
      {
        "w": "horas.",
        "s": 274,
        "e": 317,
        "highlight": true
      }
    ]
  },
  {
    "from": 336,
    "to": 418,
    "words": [
      {
        "w": "Al",
        "s": 336,
        "e": 341
      },
      {
        "w": "principio",
        "s": 343,
        "e": 374
      },
      {
        "w": "todos",
        "s": 382,
        "e": 389
      },
      {
        "w": "pensarían",
        "s": 391,
        "e": 413
      }
    ]
  },
  {
    "from": 418,
    "to": 470,
    "words": [
      {
        "w": "lo",
        "s": 418,
        "e": 422
      },
      {
        "w": "mismo:",
        "s": 429,
        "e": 466
      }
    ]
  },
  {
    "from": 469,
    "to": 561,
    "words": [
      {
        "w": "\"se",
        "s": 469,
        "e": 475
      },
      {
        "w": "rompió",
        "s": 480,
        "e": 491,
        "highlight": true
      },
      {
        "w": "el",
        "s": 493,
        "e": 494
      },
      {
        "w": "WiFi\".",
        "s": 499,
        "e": 557,
        "highlight": true
      }
    ]
  }
],
  scene2AppsMuertas: [
  {
    "from": 0,
    "to": 66,
    "words": [
      {
        "w": "A",
        "s": 1,
        "e": 4
      },
      {
        "w": "los",
        "s": 8,
        "e": 13
      },
      {
        "w": "cinco",
        "s": 18,
        "e": 28,
        "highlight": true
      },
      {
        "w": "minutos",
        "s": 32,
        "e": 61,
        "highlight": true
      }
    ]
  },
  {
    "from": 66,
    "to": 193,
    "words": [
      {
        "w": "empezaría",
        "s": 66,
        "e": 95
      },
      {
        "w": "el",
        "s": 102,
        "e": 109
      },
      {
        "w": "pánico",
        "s": 112,
        "e": 128,
        "highlight": true
      },
      {
        "w": "real:",
        "s": 133,
        "e": 176
      }
    ]
  },
  {
    "from": 193,
    "to": 272,
    "words": [
      {
        "w": "WhatsApp,",
        "s": 193,
        "e": 224,
        "highlight": true
      },
      {
        "w": "Instagram,",
        "s": 229,
        "e": 268,
        "highlight": true
      }
    ]
  },
  {
    "from": 272,
    "to": 368,
    "words": [
      {
        "w": "TikTok",
        "s": 272,
        "e": 301,
        "highlight": true
      },
      {
        "w": "y",
        "s": 304,
        "e": 306
      },
      {
        "w": "YouTube",
        "s": 311,
        "e": 335,
        "highlight": true
      },
      {
        "w": "quedan",
        "s": 340,
        "e": 359
      }
    ]
  },
  {
    "from": 368,
    "to": 467,
    "words": [
      {
        "w": "completamente",
        "s": 368,
        "e": 412
      },
      {
        "w": "muertos.",
        "s": 416,
        "e": 460,
        "highlight": true
      }
    ]
  }
],
  scene3SuperError: [
  {
    "from": 3,
    "to": 69,
    "words": [
      {
        "w": "Pero",
        "s": 7,
        "e": 17
      },
      {
        "w": "lo",
        "s": 19,
        "e": 21
      },
      {
        "w": "grave",
        "s": 26,
        "e": 45,
        "highlight": true
      },
      {
        "w": "no",
        "s": 55,
        "e": 65
      }
    ]
  },
  {
    "from": 69,
    "to": 141,
    "words": [
      {
        "w": "son",
        "s": 69,
        "e": 74
      },
      {
        "w": "las",
        "s": 79,
        "e": 84
      },
      {
        "w": "redes.",
        "s": 89,
        "e": 127
      }
    ]
  },
  {
    "from": 141,
    "to": 189,
    "words": [
      {
        "w": "A",
        "s": 141,
        "e": 146
      },
      {
        "w": "la",
        "s": 151,
        "e": 156
      },
      {
        "w": "hora,",
        "s": 163,
        "e": 185,
        "highlight": true
      }
    ]
  },
  {
    "from": 189,
    "to": 241,
    "words": [
      {
        "w": "no",
        "s": 189,
        "e": 194
      },
      {
        "w": "podés",
        "s": 199,
        "e": 218
      },
      {
        "w": "pagar",
        "s": 221,
        "e": 233,
        "highlight": true
      },
      {
        "w": "en",
        "s": 235,
        "e": 237
      }
    ]
  },
  {
    "from": 240,
    "to": 289,
    "words": [
      {
        "w": "el",
        "s": 240,
        "e": 242
      },
      {
        "w": "súper:",
        "s": 247,
        "e": 285,
        "highlight": true
      }
    ]
  },
  {
    "from": 288,
    "to": 340,
    "words": [
      {
        "w": "ni",
        "s": 288,
        "e": 290
      },
      {
        "w": "tarjetas,",
        "s": 295,
        "e": 336,
        "highlight": true
      }
    ]
  },
  {
    "from": 338,
    "to": 401,
    "words": [
      {
        "w": "ni",
        "s": 338,
        "e": 343
      },
      {
        "w": "Mercado",
        "s": 350,
        "e": 367,
        "highlight": true
      },
      {
        "w": "Pago,",
        "s": 372,
        "e": 396,
        "highlight": true
      }
    ]
  },
  {
    "from": 401,
    "to": 536,
    "words": [
      {
        "w": "ni",
        "s": 401,
        "e": 405
      },
      {
        "w": "cajeros",
        "s": 410,
        "e": 429,
        "highlight": true
      },
      {
        "w": "automáticos",
        "s": 434,
        "e": 468
      },
      {
        "w": "funcionan.",
        "s": 473,
        "e": 528,
        "highlight": true
      }
    ]
  }
],
  scene4AeropuertoCaos: [
  {
    "from": 5,
    "to": 71,
    "words": [
      {
        "w": "A",
        "s": 9,
        "e": 13
      },
      {
        "w": "las",
        "s": 18,
        "e": 23
      },
      {
        "w": "tres",
        "s": 28,
        "e": 37,
        "highlight": true
      },
      {
        "w": "horas,",
        "s": 42,
        "e": 66,
        "highlight": true
      }
    ]
  },
  {
    "from": 71,
    "to": 119,
    "words": [
      {
        "w": "el",
        "s": 71,
        "e": 76
      },
      {
        "w": "caos",
        "s": 81,
        "e": 95,
        "highlight": true
      },
      {
        "w": "llega",
        "s": 100,
        "e": 111
      },
      {
        "w": "a",
        "s": 113,
        "e": 114
      }
    ]
  },
  {
    "from": 119,
    "to": 177,
    "words": [
      {
        "w": "las",
        "s": 119,
        "e": 124
      },
      {
        "w": "calles:",
        "s": 129,
        "e": 172,
        "highlight": true
      }
    ]
  },
  {
    "from": 177,
    "to": 241,
    "words": [
      {
        "w": "el",
        "s": 177,
        "e": 181
      },
      {
        "w": "GPS",
        "s": 186,
        "e": 215,
        "highlight": true
      },
      {
        "w": "deja",
        "s": 220,
        "e": 229
      },
      {
        "w": "de",
        "s": 234,
        "e": 237
      }
    ]
  },
  {
    "from": 239,
    "to": 313,
    "words": [
      {
        "w": "andar,",
        "s": 239,
        "e": 273
      },
      {
        "w": "se",
        "s": 275,
        "e": 277
      },
      {
        "w": "frenan",
        "s": 282,
        "e": 297,
        "highlight": true
      },
      {
        "w": "los",
        "s": 301,
        "e": 306
      }
    ]
  },
  {
    "from": 313,
    "to": 392,
    "words": [
      {
        "w": "envíos,",
        "s": 313,
        "e": 349,
        "highlight": true
      },
      {
        "w": "y",
        "s": 352,
        "e": 354
      },
      {
        "w": "miles",
        "s": 364,
        "e": 378,
        "highlight": true
      },
      {
        "w": "de",
        "s": 383,
        "e": 388
      }
    ]
  },
  {
    "from": 390,
    "to": 455,
    "words": [
      {
        "w": "vuelos",
        "s": 390,
        "e": 407,
        "highlight": true
      },
      {
        "w": "tienen",
        "s": 412,
        "e": 421
      },
      {
        "w": "que",
        "s": 426,
        "e": 431
      },
      {
        "w": "quedarse",
        "s": 434,
        "e": 450
      }
    ]
  },
  {
    "from": 455,
    "to": 544,
    "words": [
      {
        "w": "en",
        "s": 455,
        "e": 460
      },
      {
        "w": "tierra",
        "s": 465,
        "e": 484,
        "highlight": true
      },
      {
        "w": "o",
        "s": 489,
        "e": 493
      },
      {
        "w": "volver.",
        "s": 496,
        "e": 537,
        "highlight": true
      }
    ]
  }
],
  scene5BolsaCrash: [
  {
    "from": 3,
    "to": 59,
    "words": [
      {
        "w": "Los",
        "s": 7,
        "e": 17
      },
      {
        "w": "bancos",
        "s": 21,
        "e": 41,
        "highlight": true
      },
      {
        "w": "y",
        "s": 43,
        "e": 45
      },
      {
        "w": "las",
        "s": 50,
        "e": 55
      }
    ]
  },
  {
    "from": 57,
    "to": 141,
    "words": [
      {
        "w": "bolsas",
        "s": 57,
        "e": 79,
        "highlight": true
      },
      {
        "w": "pierden",
        "s": 84,
        "e": 108
      },
      {
        "w": "miles",
        "s": 113,
        "e": 132,
        "highlight": true
      },
      {
        "w": "de",
        "s": 134,
        "e": 137
      }
    ]
  },
  {
    "from": 141,
    "to": 204,
    "words": [
      {
        "w": "millones",
        "s": 141,
        "e": 161,
        "highlight": true
      },
      {
        "w": "de",
        "s": 165,
        "e": 170
      },
      {
        "w": "dólares",
        "s": 173,
        "e": 189,
        "highlight": true
      },
      {
        "w": "por",
        "s": 194,
        "e": 199
      }
    ]
  },
  {
    "from": 204,
    "to": 309,
    "words": [
      {
        "w": "segundo,",
        "s": 204,
        "e": 247,
        "highlight": true
      },
      {
        "w": "y",
        "s": 249,
        "e": 252
      },
      {
        "w": "muchas",
        "s": 257,
        "e": 271
      },
      {
        "w": "empresas",
        "s": 278,
        "e": 305,
        "highlight": true
      }
    ]
  },
  {
    "from": 309,
    "to": 365,
    "words": [
      {
        "w": "no",
        "s": 309,
        "e": 314
      },
      {
        "w": "pueden",
        "s": 319,
        "e": 333
      },
      {
        "w": "ni",
        "s": 336,
        "e": 338
      },
      {
        "w": "abrir",
        "s": 343,
        "e": 357
      }
    ]
  },
  {
    "from": 365,
    "to": 425,
    "words": [
      {
        "w": "sus",
        "s": 365,
        "e": 372
      },
      {
        "w": "puertas",
        "s": 374,
        "e": 401
      },
      {
        "w": "ni",
        "s": 405,
        "e": 410
      },
      {
        "w": "ver",
        "s": 415,
        "e": 420
      }
    ]
  },
  {
    "from": 425,
    "to": 496,
    "words": [
      {
        "w": "sus",
        "s": 425,
        "e": 434
      },
      {
        "w": "datos.",
        "s": 446,
        "e": 492,
        "highlight": true
      }
    ]
  }
],
  scene6NocheVereda: [
  {
    "from": 0,
    "to": 55,
    "words": [
      {
        "w": "A",
        "s": 1,
        "e": 3
      },
      {
        "w": "la",
        "s": 5,
        "e": 9
      },
      {
        "w": "noche,",
        "s": 14,
        "e": 48,
        "highlight": true
      }
    ]
  },
  {
    "from": 55,
    "to": 110,
    "words": [
      {
        "w": "por",
        "s": 55,
        "e": 62
      },
      {
        "w": "primera",
        "s": 69,
        "e": 86
      },
      {
        "w": "vez",
        "s": 91,
        "e": 96
      },
      {
        "w": "en",
        "s": 101,
        "e": 105
      }
    ]
  },
  {
    "from": 110,
    "to": 181,
    "words": [
      {
        "w": "años,",
        "s": 110,
        "e": 144,
        "highlight": true
      },
      {
        "w": "la",
        "s": 146,
        "e": 149
      },
      {
        "w": "gente",
        "s": 153,
        "e": 168
      },
      {
        "w": "no",
        "s": 173,
        "e": 177
      }
    ]
  },
  {
    "from": 180,
    "to": 240,
    "words": [
      {
        "w": "tiene",
        "s": 180,
        "e": 192
      },
      {
        "w": "otra",
        "s": 197,
        "e": 206
      },
      {
        "w": "que",
        "s": 211,
        "e": 213
      },
      {
        "w": "apagar",
        "s": 216,
        "e": 235,
        "highlight": true
      }
    ]
  },
  {
    "from": 240,
    "to": 300,
    "words": [
      {
        "w": "la",
        "s": 240,
        "e": 245
      },
      {
        "w": "pantalla,",
        "s": 249,
        "e": 293,
        "highlight": true
      }
    ]
  },
  {
    "from": 300,
    "to": 359,
    "words": [
      {
        "w": "salir",
        "s": 300,
        "e": 312
      },
      {
        "w": "a",
        "s": 314,
        "e": 317
      },
      {
        "w": "la",
        "s": 319,
        "e": 321
      },
      {
        "w": "vereda",
        "s": 326,
        "e": 355,
        "highlight": true
      }
    ]
  },
  {
    "from": 357,
    "to": 417,
    "words": [
      {
        "w": "y",
        "s": 357,
        "e": 360
      },
      {
        "w": "volver",
        "s": 365,
        "e": 384,
        "highlight": true
      },
      {
        "w": "a",
        "s": 386,
        "e": 389
      },
      {
        "w": "hablar",
        "s": 391,
        "e": 408,
        "highlight": true
      }
    ]
  },
  {
    "from": 417,
    "to": 489,
    "words": [
      {
        "w": "cara",
        "s": 417,
        "e": 432,
        "highlight": true
      },
      {
        "w": "a",
        "s": 437,
        "e": 441
      },
      {
        "w": "cara.",
        "s": 444,
        "e": 485,
        "highlight": true
      }
    ]
  }
],
  scene7AmanecerVuelta: [
  {
    "from": 0,
    "to": 47,
    "words": [
      {
        "w": "Y",
        "s": 1,
        "e": 3
      },
      {
        "w": "cuando",
        "s": 8,
        "e": 18
      },
      {
        "w": "vuelve",
        "s": 23,
        "e": 37,
        "highlight": true
      },
      {
        "w": "al",
        "s": 39,
        "e": 42
      }
    ]
  },
  {
    "from": 47,
    "to": 104,
    "words": [
      {
        "w": "día",
        "s": 47,
        "e": 51
      },
      {
        "w": "siguiente,",
        "s": 56,
        "e": 99
      }
    ]
  },
  {
    "from": 104,
    "to": 188,
    "words": [
      {
        "w": "el",
        "s": 104,
        "e": 109
      },
      {
        "w": "planeta",
        "s": 114,
        "e": 128,
        "highlight": true
      },
      {
        "w": "entero",
        "s": 140,
        "e": 157
      },
      {
        "w": "respira",
        "s": 164,
        "e": 184
      }
    ]
  },
  {
    "from": 187,
    "to": 287,
    "words": [
      {
        "w": "aliviado...",
        "s": 187,
        "e": 243,
        "highlight": true
      },
      {
        "w": "aunque",
        "s": 246,
        "e": 258
      },
      {
        "w": "nos",
        "s": 263,
        "e": 267
      },
      {
        "w": "deja",
        "s": 270,
        "e": 282
      }
    ]
  },
  {
    "from": 287,
    "to": 356,
    "words": [
      {
        "w": "claro",
        "s": 287,
        "e": 301
      },
      {
        "w": "que",
        "s": 306,
        "e": 315
      },
      {
        "w": "hoy",
        "s": 318,
        "e": 330
      },
      {
        "w": "sin",
        "s": 335,
        "e": 339
      }
    ]
  },
  {
    "from": 356,
    "to": 440,
    "words": [
      {
        "w": "internet,",
        "s": 356,
        "e": 387,
        "highlight": true
      },
      {
        "w": "el",
        "s": 395,
        "e": 402
      },
      {
        "w": "mundo",
        "s": 404,
        "e": 421,
        "highlight": true
      },
      {
        "w": "se",
        "s": 426,
        "e": 431
      }
    ]
  },
  {
    "from": 440,
    "to": 521,
    "words": [
      {
        "w": "frena",
        "s": 440,
        "e": 455,
        "highlight": true
      },
      {
        "w": "en",
        "s": 459,
        "e": 464
      },
      {
        "w": "seco.",
        "s": 467,
        "e": 517,
        "highlight": true
      }
    ]
  }
],
};

export const INTERNET_CORTADO_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 0,
    "to": 136,
    "words": [
      {
        "w": "¿Cuánto",
        "s": 1,
        "e": 13,
        "highlight": true
      },
      {
        "w": "tiempo",
        "s": 18,
        "e": 28,
        "highlight": true
      },
      {
        "w": "aguantarías",
        "s": 33,
        "e": 66,
        "highlight": true
      },
      {
        "w": "sin",
        "s": 69,
        "e": 71
      },
      {
        "w": "internet?",
        "s": 76,
        "e": 133,
        "highlight": true
      }
    ]
  }
];
