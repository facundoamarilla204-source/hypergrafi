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

export const ESPASMOS_CONFIG = {
  id: "Tech42EspasmosAlDormir",
  title: "¿Por qué ocurren los espasmos al dormir? (Mioclonías)",
  fps: 60,
  totalFrames: 4350, // 72.50s @ 60fps (audio 70.40s = 4224f + respiro final en BrandOutroCTA)
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/42-espasmos-al-dormir/cartoon-base.mp4",
  voiceover: {
    enabled: true,
    src: "audio/espasmos-al-dormir-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const ESPASMOS_SCENES = {
  scene1EspasmosCama: {
    id: "Scene1EspasmosCama",
    from: 0,
    durationInFrames: 574,
    videoStartSec: 0,
    videoEndSec: 7,
  },
  scene2MiocloniasSueno: {
    id: "Scene2MiocloniasSueno",
    from: 574,
    durationInFrames: 515,
    videoStartSec: 7,
    videoEndSec: 14,
  },
  scene3PalancasOff: {
    id: "Scene3PalancasOff",
    from: 1089,
    durationInFrames: 562,
    videoStartSec: 14,
    videoEndSec: 21,
  },
  scene4ChispaAccidental: {
    id: "Scene4ChispaAccidental",
    from: 1651,
    durationInFrames: 612,
    videoStartSec: 21,
    videoEndSec: 28,
  },
  scene5CortoMovete: {
    id: "Scene5CortoMovete",
    from: 2263,
    durationInFrames: 534,
    videoStartSec: 28,
    videoEndSec: 35,
  },
  scene6TresDisparadores: {
    id: "Scene6TresDisparadores",
    from: 2797,
    durationInFrames: 521,
    videoStartSec: 35,
    videoEndSec: 42,
  },
  scene7TotalmenteNormal: {
    id: "Scene7TotalmenteNormal",
    from: 3318,
    durationInFrames: 550,
    videoStartSec: 42,
    videoEndSec: 49,
  },
  scene8OutroCTA: {
    id: "Scene8OutroCTA",
    from: 3868,
    durationInFrames: 482,
    videoStartSec: 49,
    videoEndSec: 56,
  },
} as const;

export const ESPASMOS_CTA_START_LOCAL = 206;

export const ESPASMOS_SUBTITLES: Record<
  Exclude<keyof typeof ESPASMOS_SCENES, "scene8OutroCTA">,
  SubtitleChunk[]
> = {
  scene1EspasmosCama: [
  {
    "from": 0,
    "to": 55,
    "words": [
      {
        "w": "¿Alguna",
        "s": 0,
        "e": 19
      },
      {
        "w": "vez",
        "s": 24,
        "e": 29
      },
      {
        "w": "viste",
        "s": 31,
        "e": 48
      },
      {
        "w": "a",
        "s": 50,
        "e": 51
      }
    ]
  },
  {
    "from": 53,
    "to": 134,
    "words": [
      {
        "w": "alguien",
        "s": 53,
        "e": 67
      },
      {
        "w": "durmiendo",
        "s": 72,
        "e": 101,
        "highlight": true
      },
      {
        "w": "que",
        "s": 106,
        "e": 115
      },
      {
        "w": "de",
        "s": 125,
        "e": 130
      }
    ]
  },
  {
    "from": 134,
    "to": 221,
    "words": [
      {
        "w": "repente",
        "s": 134,
        "e": 154
      },
      {
        "w": "mueve",
        "s": 158,
        "e": 168
      },
      {
        "w": "un",
        "s": 173,
        "e": 178
      },
      {
        "w": "brazo,",
        "s": 180,
        "e": 216,
        "highlight": true
      }
    ]
  },
  {
    "from": 221,
    "to": 302,
    "words": [
      {
        "w": "una",
        "s": 221,
        "e": 226
      },
      {
        "w": "pierna",
        "s": 235,
        "e": 259,
        "highlight": true
      },
      {
        "w": "o",
        "s": 269,
        "e": 274
      },
      {
        "w": "todo",
        "s": 283,
        "e": 298
      }
    ]
  },
  {
    "from": 302,
    "to": 373,
    "words": [
      {
        "w": "el",
        "s": 302,
        "e": 307
      },
      {
        "w": "cuerpo",
        "s": 310,
        "e": 322,
        "highlight": true
      },
      {
        "w": "de",
        "s": 326,
        "e": 329
      },
      {
        "w": "golpe?",
        "s": 331,
        "e": 355,
        "highlight": true
      }
    ]
  },
  {
    "from": 394,
    "to": 451,
    "words": [
      {
        "w": "¿Por",
        "s": 394,
        "e": 398
      },
      {
        "w": "qué",
        "s": 403,
        "e": 408
      },
      {
        "w": "ocurren",
        "s": 413,
        "e": 434
      },
      {
        "w": "esos",
        "s": 437,
        "e": 446
      }
    ]
  },
  {
    "from": 451,
    "to": 574,
    "words": [
      {
        "w": "espasmos",
        "s": 451,
        "e": 485,
        "highlight": true
      },
      {
        "w": "mientras",
        "s": 487,
        "e": 504
      },
      {
        "w": "dormimos?",
        "s": 506,
        "e": 562,
        "highlight": true
      }
    ]
  }
],
  scene2MiocloniasSueno: [
  {
    "from": 8,
    "to": 126,
    "words": [
      {
        "w": "Esas",
        "s": 12,
        "e": 26
      },
      {
        "w": "sacudidas",
        "s": 29,
        "e": 60,
        "highlight": true
      },
      {
        "w": "involuntarias",
        "s": 64,
        "e": 108,
        "highlight": true
      },
      {
        "w": "se",
        "s": 117,
        "e": 122
      }
    ]
  },
  {
    "from": 124,
    "to": 252,
    "words": [
      {
        "w": "llaman",
        "s": 124,
        "e": 141
      },
      {
        "w": "mioclonías",
        "s": 146,
        "e": 189,
        "highlight": true
      },
      {
        "w": "del",
        "s": 194,
        "e": 199
      },
      {
        "w": "sueño,",
        "s": 204,
        "e": 247,
        "highlight": true
      }
    ]
  },
  {
    "from": 252,
    "to": 304,
    "words": [
      {
        "w": "y",
        "s": 252,
        "e": 254
      },
      {
        "w": "pasan",
        "s": 256,
        "e": 276
      },
      {
        "w": "cuando",
        "s": 280,
        "e": 290
      },
      {
        "w": "tu",
        "s": 295,
        "e": 300
      }
    ]
  },
  {
    "from": 304,
    "to": 410,
    "words": [
      {
        "w": "cerebro",
        "s": 304,
        "e": 324,
        "highlight": true
      },
      {
        "w": "todavía",
        "s": 333,
        "e": 357
      },
      {
        "w": "está",
        "s": 362,
        "e": 374
      },
      {
        "w": "acomodando",
        "s": 376,
        "e": 405
      }
    ]
  },
  {
    "from": 410,
    "to": 515,
    "words": [
      {
        "w": "sus",
        "s": 410,
        "e": 415
      },
      {
        "w": "sistemas",
        "s": 420,
        "e": 444
      },
      {
        "w": "al",
        "s": 448,
        "e": 453
      },
      {
        "w": "descansar.",
        "s": 458,
        "e": 506,
        "highlight": true
      }
    ]
  }
],
  scene3PalancasOff: [
  {
    "from": 6,
    "to": 89,
    "words": [
      {
        "w": "Durante",
        "s": 10,
        "e": 25
      },
      {
        "w": "la",
        "s": 29,
        "e": 34
      },
      {
        "w": "transición",
        "s": 41,
        "e": 68,
        "highlight": true
      },
      {
        "w": "entre",
        "s": 75,
        "e": 82
      }
    ]
  },
  {
    "from": 89,
    "to": 173,
    "words": [
      {
        "w": "estar",
        "s": 89,
        "e": 97
      },
      {
        "w": "despierto",
        "s": 101,
        "e": 135,
        "highlight": true
      },
      {
        "w": "y",
        "s": 145,
        "e": 147
      },
      {
        "w": "dormir",
        "s": 149,
        "e": 169,
        "highlight": true
      }
    ]
  },
  {
    "from": 173,
    "to": 279,
    "words": [
      {
        "w": "profundo,",
        "s": 173,
        "e": 226
      },
      {
        "w": "el",
        "s": 229,
        "e": 231
      },
      {
        "w": "cerebro",
        "s": 236,
        "e": 255,
        "highlight": true
      },
      {
        "w": "envía",
        "s": 260,
        "e": 274
      }
    ]
  },
  {
    "from": 279,
    "to": 380,
    "words": [
      {
        "w": "señales",
        "s": 279,
        "e": 303
      },
      {
        "w": "para",
        "s": 308,
        "e": 322
      },
      {
        "w": "\"apagar\"",
        "s": 332,
        "e": 375,
        "highlight": true
      }
    ]
  },
  {
    "from": 380,
    "to": 466,
    "words": [
      {
        "w": "los",
        "s": 380,
        "e": 389
      },
      {
        "w": "músculos",
        "s": 394,
        "e": 423,
        "highlight": true
      },
      {
        "w": "y",
        "s": 437,
        "e": 440
      },
      {
        "w": "evitar",
        "s": 442,
        "e": 461
      }
    ]
  },
  {
    "from": 466,
    "to": 562,
    "words": [
      {
        "w": "que",
        "s": 466,
        "e": 469
      },
      {
        "w": "te",
        "s": 471,
        "e": 476
      },
      {
        "w": "muevas",
        "s": 481,
        "e": 500
      },
      {
        "w": "mientras",
        "s": 506,
        "e": 519
      },
      {
        "w": "soñás.",
        "s": 524,
        "e": 548,
        "highlight": true
      }
    ]
  }
],
  scene4ChispaAccidental: [
  {
    "from": 11,
    "to": 70,
    "words": [
      {
        "w": "Pero",
        "s": 15,
        "e": 24
      },
      {
        "w": "a",
        "s": 27,
        "e": 29
      },
      {
        "w": "veces,",
        "s": 31,
        "e": 63
      }
    ]
  },
  {
    "from": 70,
    "to": 129,
    "words": [
      {
        "w": "ese",
        "s": 70,
        "e": 77
      },
      {
        "w": "sistema",
        "s": 79,
        "e": 101
      },
      {
        "w": "no",
        "s": 111,
        "e": 115
      },
      {
        "w": "se",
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
        "w": "sincroniza",
        "s": 127,
        "e": 159,
        "highlight": true
      },
      {
        "w": "perfecto:",
        "s": 163,
        "e": 216
      }
    ]
  },
  {
    "from": 221,
    "to": 322,
    "words": [
      {
        "w": "una",
        "s": 221,
        "e": 231
      },
      {
        "w": "pequeña",
        "s": 235,
        "e": 264
      },
      {
        "w": "descarga",
        "s": 269,
        "e": 288,
        "highlight": true
      },
      {
        "w": "nerviosa",
        "s": 293,
        "e": 317,
        "highlight": true
      }
    ]
  },
  {
    "from": 322,
    "to": 408,
    "words": [
      {
        "w": "se",
        "s": 322,
        "e": 327
      },
      {
        "w": "escapa",
        "s": 331,
        "e": 351,
        "highlight": true
      },
      {
        "w": "por",
        "s": 355,
        "e": 360
      },
      {
        "w": "accidente",
        "s": 365,
        "e": 394,
        "highlight": true
      }
    ]
  },
  {
    "from": 408,
    "to": 451,
    "words": [
      {
        "w": "y",
        "s": 408,
        "e": 413
      },
      {
        "w": "hace",
        "s": 415,
        "e": 427
      },
      {
        "w": "que",
        "s": 432,
        "e": 437
      },
      {
        "w": "un",
        "s": 442,
        "e": 447
      }
    ]
  },
  {
    "from": 451,
    "to": 523,
    "words": [
      {
        "w": "músculo",
        "s": 451,
        "e": 475
      },
      {
        "w": "se",
        "s": 478,
        "e": 480
      },
      {
        "w": "sacuda",
        "s": 485,
        "e": 509,
        "highlight": true
      },
      {
        "w": "en",
        "s": 514,
        "e": 519
      }
    ]
  },
  {
    "from": 523,
    "to": 612,
    "words": [
      {
        "w": "una",
        "s": 523,
        "e": 528
      },
      {
        "w": "fracción",
        "s": 533,
        "e": 562
      },
      {
        "w": "de",
        "s": 564,
        "e": 567
      },
      {
        "w": "segundo.",
        "s": 571,
        "e": 600
      }
    ]
  }
],
  scene5CortoMovete: [
  {
    "from": 8,
    "to": 70,
    "words": [
      {
        "w": "Es",
        "s": 12,
        "e": 17
      },
      {
        "w": "como",
        "s": 22,
        "e": 31
      },
      {
        "w": "un",
        "s": 36,
        "e": 41
      },
      {
        "w": "pequeño",
        "s": 46,
        "e": 65
      }
    ]
  },
  {
    "from": 70,
    "to": 175,
    "words": [
      {
        "w": "cortocircuito",
        "s": 70,
        "e": 108,
        "highlight": true
      },
      {
        "w": "inofensivo:",
        "s": 113,
        "e": 171,
        "highlight": true
      }
    ]
  },
  {
    "from": 173,
    "to": 271,
    "words": [
      {
        "w": "el",
        "s": 173,
        "e": 175
      },
      {
        "w": "cerebro",
        "s": 180,
        "e": 199,
        "highlight": true
      },
      {
        "w": "dice",
        "s": 204,
        "e": 219
      },
      {
        "w": "\"listo,",
        "s": 238,
        "e": 267
      }
    ]
  },
  {
    "from": 269,
    "to": 324,
    "words": [
      {
        "w": "a",
        "s": 269,
        "e": 271
      },
      {
        "w": "dormir\",",
        "s": 274,
        "e": 319,
        "highlight": true
      }
    ]
  },
  {
    "from": 324,
    "to": 382,
    "words": [
      {
        "w": "pero",
        "s": 324,
        "e": 331
      },
      {
        "w": "un",
        "s": 334,
        "e": 339
      },
      {
        "w": "cable",
        "s": 343,
        "e": 363,
        "highlight": true
      },
      {
        "w": "manda",
        "s": 370,
        "e": 377
      }
    ]
  },
  {
    "from": 382,
    "to": 535,
    "words": [
      {
        "w": "una",
        "s": 382,
        "e": 391
      },
      {
        "w": "última",
        "s": 396,
        "e": 415
      },
      {
        "w": "orden",
        "s": 420,
        "e": 435,
        "highlight": true
      },
      {
        "w": "de",
        "s": 439,
        "e": 444
      },
      {
        "w": "\"¡movete!\".",
        "s": 459,
        "e": 531,
        "highlight": true
      }
    ]
  }
],
  scene6TresDisparadores: [
  {
    "from": 0,
    "to": 87,
    "words": [
      {
        "w": "Son",
        "s": 4,
        "e": 11
      },
      {
        "w": "súper",
        "s": 25,
        "e": 40
      },
      {
        "w": "comunes",
        "s": 45,
        "e": 69,
        "highlight": true
      },
      {
        "w": "en",
        "s": 76,
        "e": 83
      }
    ]
  },
  {
    "from": 85,
    "to": 168,
    "words": [
      {
        "w": "casi",
        "s": 85,
        "e": 102
      },
      {
        "w": "todo",
        "s": 112,
        "e": 126
      },
      {
        "w": "el",
        "s": 129,
        "e": 131
      },
      {
        "w": "mundo",
        "s": 136,
        "e": 150
      }
    ]
  },
  {
    "from": 169,
    "to": 237,
    "words": [
      {
        "w": "y",
        "s": 169,
        "e": 174
      },
      {
        "w": "suelen",
        "s": 177,
        "e": 189
      },
      {
        "w": "aparecer",
        "s": 193,
        "e": 217
      },
      {
        "w": "más",
        "s": 222,
        "e": 232
      }
    ]
  },
  {
    "from": 237,
    "to": 309,
    "words": [
      {
        "w": "seguido",
        "s": 237,
        "e": 256
      },
      {
        "w": "cuando",
        "s": 261,
        "e": 270
      },
      {
        "w": "venís",
        "s": 275,
        "e": 289
      },
      {
        "w": "con",
        "s": 294,
        "e": 299
      }
    ]
  },
  {
    "from": 309,
    "to": 365,
    "words": [
      {
        "w": "mucho",
        "s": 309,
        "e": 318
      },
      {
        "w": "estrés,",
        "s": 323,
        "e": 361,
        "highlight": true
      }
    ]
  },
  {
    "from": 364,
    "to": 448,
    "words": [
      {
        "w": "dormiste",
        "s": 364,
        "e": 390,
        "highlight": true
      },
      {
        "w": "mal",
        "s": 397,
        "e": 405,
        "highlight": true
      },
      {
        "w": "o",
        "s": 414,
        "e": 419
      },
      {
        "w": "tomaste",
        "s": 424,
        "e": 443
      }
    ]
  },
  {
    "from": 448,
    "to": 521,
    "words": [
      {
        "w": "cafeína",
        "s": 448,
        "e": 472,
        "highlight": true
      },
      {
        "w": "tarde.",
        "s": 477,
        "e": 513,
        "highlight": true
      }
    ]
  }
],
  scene7TotalmenteNormal: [
  {
    "from": 4,
    "to": 76,
    "words": [
      {
        "w": "La",
        "s": 8,
        "e": 13
      },
      {
        "w": "buena",
        "s": 16,
        "e": 23,
        "highlight": true
      },
      {
        "w": "noticia",
        "s": 28,
        "e": 56,
        "highlight": true
      },
      {
        "w": "es",
        "s": 61,
        "e": 71
      }
    ]
  },
  {
    "from": 76,
    "to": 162,
    "words": [
      {
        "w": "que,",
        "s": 76,
        "e": 90
      },
      {
        "w": "si",
        "s": 95,
        "e": 100
      },
      {
        "w": "son",
        "s": 104,
        "e": 109
      },
      {
        "w": "esporádicos",
        "s": 114,
        "e": 157,
        "highlight": true
      }
    ]
  },
  {
    "from": 162,
    "to": 215,
    "words": [
      {
        "w": "y",
        "s": 162,
        "e": 167
      },
      {
        "w": "no",
        "s": 172,
        "e": 176
      },
      {
        "w": "te",
        "s": 181,
        "e": 186
      },
      {
        "w": "duelen",
        "s": 191,
        "e": 210
      }
    ]
  },
  {
    "from": 215,
    "to": 291,
    "words": [
      {
        "w": "ni",
        "s": 215,
        "e": 220
      },
      {
        "w": "te",
        "s": 224,
        "e": 227
      },
      {
        "w": "interrumpen",
        "s": 229,
        "e": 263
      },
      {
        "w": "siempre",
        "s": 268,
        "e": 287
      }
    ]
  },
  {
    "from": 289,
    "to": 337,
    "words": [
      {
        "w": "el",
        "s": 289,
        "e": 292
      },
      {
        "w": "sueño,",
        "s": 296,
        "e": 330,
        "highlight": true
      }
    ]
  },
  {
    "from": 337,
    "to": 440,
    "words": [
      {
        "w": "son",
        "s": 337,
        "e": 344
      },
      {
        "w": "completamente",
        "s": 352,
        "e": 392
      },
      {
        "w": "normales",
        "s": 400,
        "e": 426,
        "highlight": true
      },
      {
        "w": "y",
        "s": 431,
        "e": 436
      }
    ]
  },
  {
    "from": 440,
    "to": 550,
    "words": [
      {
        "w": "no",
        "s": 440,
        "e": 445
      },
      {
        "w": "significan",
        "s": 450,
        "e": 484
      },
      {
        "w": "nada",
        "s": 488,
        "e": 498
      },
      {
        "w": "grave.",
        "s": 503,
        "e": 541,
        "highlight": true
      }
    ]
  }
],
};

export const ESPASMOS_OUTRO_SUBTITLES: SubtitleChunk[] = [
  {
    "from": 6,
    "to": 78,
    "words": [
      {
        "w": "¿Te",
        "s": 10,
        "e": 20
      },
      {
        "w": "pasó",
        "s": 25,
        "e": 34,
        "highlight": true
      },
      {
        "w": "alguna",
        "s": 37,
        "e": 49
      },
      {
        "w": "vez",
        "s": 54,
        "e": 73
      }
    ]
  },
  {
    "from": 78,
    "to": 130,
    "words": [
      {
        "w": "o",
        "s": 78,
        "e": 82
      },
      {
        "w": "viste",
        "s": 87,
        "e": 106
      },
      {
        "w": "a",
        "s": 108,
        "e": 110
      },
      {
        "w": "alguien",
        "s": 111,
        "e": 126
      }
    ]
  },
  {
    "from": 128,
    "to": 210,
    "words": [
      {
        "w": "hacerlo",
        "s": 128,
        "e": 147
      },
      {
        "w": "durmiendo?",
        "s": 150,
        "e": 207,
        "highlight": true
      }
    ]
  }
];
