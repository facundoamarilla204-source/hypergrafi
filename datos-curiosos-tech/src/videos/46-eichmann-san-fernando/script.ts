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

export const EICHMANN_CONFIG = {
  id: "Tech46EichmannSanFernando",
  coverId: "Tech46Cover",
  title: "El nazi que vivió oculto en San Fernando (Adolf Eichmann)",
  fps: 60,
  totalFrames: 3780, // 63.00s @ 60fps (audio 62.40s = 3744f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/46-eichmann-san-fernando/cartoon-base.mp4",
  coverBgSrc: "cartoon/46-eichmann-san-fernando/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/eichmann-san-fernando-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const EICHMANN_SCENES = {
  "scene1HookCasa": {
    "id": "Scene1HookCasa",
    "from": 0,
    "durationInFrames": 539,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2Llegada1950": {
    "id": "Scene2Llegada1950",
    "from": 539,
    "durationInFrames": 538,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3RutinaFabrica": {
    "id": "Scene3RutinaFabrica",
    "from": 1077,
    "durationInFrames": 516,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4SospechaHermann": {
    "id": "Scene4SospechaHermann",
    "from": 1593,
    "durationInFrames": 697,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5MossadVigilancia": {
    "id": "Scene5MossadVigilancia",
    "from": 2290,
    "durationInFrames": 340,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6RamoFlores": {
    "id": "Scene6RamoFlores",
    "from": 2630,
    "durationInFrames": 310,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7Captura11Mayo": {
    "id": "Scene7Captura11Mayo",
    "from": 2940,
    "durationInFrames": 494,
    "videoStartSec": 42,
    "videoEndSec": 49
  },
  "scene8CierreBarrio": {
    "id": "Scene8CierreBarrio",
    "from": 3434,
    "durationInFrames": 346,
    "videoStartSec": 49,
    "videoEndSec": 56
  }
} as const;

export const EICHMANN_SUBTITLES: Record<
  keyof typeof EICHMANN_SCENES,
  SubtitleChunk[]
> = {
  "scene1HookCasa": [
    {
      "from": 0,
      "to": 58,
      "words": [
        {
          "w": "Uno",
          "s": 0,
          "e": 12
        },
        {
          "w": "de",
          "s": 14,
          "e": 18
        },
        {
          "w": "los",
          "s": 19,
          "e": 27
        },
        {
          "w": "mayores",
          "s": 29,
          "e": 54,
          "highlight": true
        }
      ]
    },
    {
      "from": 58,
      "to": 182,
      "words": [
        {
          "w": "criminales",
          "s": 58,
          "e": 91,
          "highlight": true
        },
        {
          "w": "nazis",
          "s": 96,
          "e": 125,
          "highlight": true
        },
        {
          "w": "vivió",
          "s": 130,
          "e": 144
        },
        {
          "w": "durante",
          "s": 149,
          "e": 173
        }
      ]
    },
    {
      "from": 182,
      "to": 240,
      "words": [
        {
          "w": "años",
          "s": 182,
          "e": 202,
          "highlight": true
        },
        {
          "w": "en",
          "s": 206,
          "e": 211
        },
        {
          "w": "una",
          "s": 216,
          "e": 221
        },
        {
          "w": "casa",
          "s": 226,
          "e": 235
        }
      ]
    },
    {
      "from": 240,
      "to": 314,
      "words": [
        {
          "w": "sencilla",
          "s": 240,
          "e": 269
        },
        {
          "w": "de",
          "s": 274,
          "e": 276
        },
        {
          "w": "la",
          "s": 278,
          "e": 283
        },
        {
          "w": "provincia",
          "s": 288,
          "e": 312
        }
      ]
    },
    {
      "from": 314,
      "to": 384,
      "words": [
        {
          "w": "de",
          "s": 314,
          "e": 317
        },
        {
          "w": "Buenos",
          "s": 319,
          "e": 331,
          "highlight": true
        },
        {
          "w": "Aires,",
          "s": 336,
          "e": 379,
          "highlight": true
        }
      ]
    },
    {
      "from": 384,
      "to": 434,
      "words": [
        {
          "w": "sin",
          "s": 384,
          "e": 389
        },
        {
          "w": "que",
          "s": 391,
          "e": 394
        },
        {
          "w": "sus",
          "s": 398,
          "e": 403
        },
        {
          "w": "vecinos",
          "s": 408,
          "e": 432
        }
      ]
    },
    {
      "from": 434,
      "to": 532,
      "words": [
        {
          "w": "sospecharan",
          "s": 434,
          "e": 475
        },
        {
          "w": "nada.",
          "s": 480,
          "e": 526
        }
      ]
    }
  ],
  "scene2Llegada1950": [
    {
      "from": 13,
      "to": 109,
      "words": [
        {
          "w": "En",
          "s": 13,
          "e": 18
        },
        {
          "w": "mil",
          "s": 23,
          "e": 25
        },
        {
          "w": "novecientos",
          "s": 27,
          "e": 54
        },
        {
          "w": "cincuenta,",
          "s": 56,
          "e": 104,
          "highlight": true
        }
      ]
    },
    {
      "from": 109,
      "to": 239,
      "words": [
        {
          "w": "Adolf",
          "s": 109,
          "e": 123,
          "highlight": true
        },
        {
          "w": "Eichmann,",
          "s": 133,
          "e": 167,
          "highlight": true
        },
        {
          "w": "arquitecto",
          "s": 171,
          "e": 198
        },
        {
          "w": "logístico",
          "s": 200,
          "e": 234
        }
      ]
    },
    {
      "from": 239,
      "to": 319,
      "words": [
        {
          "w": "del",
          "s": 239,
          "e": 243
        },
        {
          "w": "Holocausto,",
          "s": 246,
          "e": 296,
          "highlight": true
        },
        {
          "w": "llegó",
          "s": 301,
          "e": 313
        },
        {
          "w": "a",
          "s": 315,
          "e": 317
        }
      ]
    },
    {
      "from": 319,
      "to": 397,
      "words": [
        {
          "w": "la",
          "s": 319,
          "e": 320
        },
        {
          "w": "Argentina",
          "s": 335,
          "e": 349,
          "highlight": true
        },
        {
          "w": "con",
          "s": 354,
          "e": 359
        },
        {
          "w": "documentos",
          "s": 371,
          "e": 392
        }
      ]
    },
    {
      "from": 397,
      "to": 455,
      "words": [
        {
          "w": "falsos",
          "s": 397,
          "e": 421,
          "highlight": true
        },
        {
          "w": "a",
          "s": 426,
          "e": 428
        },
        {
          "w": "nombre",
          "s": 431,
          "e": 445
        },
        {
          "w": "de",
          "s": 450,
          "e": 452
        }
      ]
    },
    {
      "from": 455,
      "to": 528,
      "words": [
        {
          "w": "Ricardo",
          "s": 455,
          "e": 483,
          "highlight": true
        },
        {
          "w": "Klement.",
          "s": 488,
          "e": 522,
          "highlight": true
        }
      ]
    }
  ],
  "scene3RutinaFabrica": [
    {
      "from": 17,
      "to": 80,
      "words": [
        {
          "w": "Trabajaba",
          "s": 17,
          "e": 41
        },
        {
          "w": "en",
          "s": 44,
          "e": 46
        },
        {
          "w": "una",
          "s": 51,
          "e": 56
        },
        {
          "w": "fábrica",
          "s": 61,
          "e": 75,
          "highlight": true
        }
      ]
    },
    {
      "from": 80,
      "to": 190,
      "words": [
        {
          "w": "automotriz,",
          "s": 80,
          "e": 133
        },
        {
          "w": "tomaba",
          "s": 137,
          "e": 147
        },
        {
          "w": "el",
          "s": 152,
          "e": 154
        },
        {
          "w": "colectivo",
          "s": 157,
          "e": 181,
          "highlight": true
        }
      ]
    },
    {
      "from": 190,
      "to": 260,
      "words": [
        {
          "w": "todos",
          "s": 190,
          "e": 205
        },
        {
          "w": "los",
          "s": 209,
          "e": 214
        },
        {
          "w": "días",
          "s": 219,
          "e": 238
        },
        {
          "w": "y",
          "s": 253,
          "e": 257
        }
      ]
    },
    {
      "from": 260,
      "to": 317,
      "words": [
        {
          "w": "vivía",
          "s": 260,
          "e": 277
        },
        {
          "w": "con",
          "s": 279,
          "e": 281
        },
        {
          "w": "su",
          "s": 286,
          "e": 291
        },
        {
          "w": "familia",
          "s": 296,
          "e": 315
        }
      ]
    },
    {
      "from": 317,
      "to": 380,
      "words": [
        {
          "w": "en",
          "s": 317,
          "e": 320
        },
        {
          "w": "una",
          "s": 325,
          "e": 329
        },
        {
          "w": "casa",
          "s": 334,
          "e": 349
        },
        {
          "w": "modesta",
          "s": 353,
          "e": 377
        }
      ]
    },
    {
      "from": 380,
      "to": 452,
      "words": [
        {
          "w": "de",
          "s": 380,
          "e": 382
        },
        {
          "w": "la",
          "s": 387,
          "e": 389
        },
        {
          "w": "calle",
          "s": 392,
          "e": 406
        },
        {
          "w": "Garibaldi,",
          "s": 411,
          "e": 449,
          "highlight": true
        }
      ]
    },
    {
      "from": 452,
      "to": 503,
      "words": [
        {
          "w": "en",
          "s": 452,
          "e": 454
        },
        {
          "w": "San",
          "s": 459,
          "e": 464,
          "highlight": true
        },
        {
          "w": "Fernando.",
          "s": 469,
          "e": 497,
          "highlight": true
        }
      ]
    }
  ],
  "scene4SospechaHermann": [
    {
      "from": 20,
      "to": 111,
      "words": [
        {
          "w": "Parecía",
          "s": 20,
          "e": 39
        },
        {
          "w": "un",
          "s": 41,
          "e": 44
        },
        {
          "w": "vecino",
          "s": 49,
          "e": 58
        },
        {
          "w": "común,",
          "s": 63,
          "e": 106
        }
      ]
    },
    {
      "from": 111,
      "to": 169,
      "words": [
        {
          "w": "pero",
          "s": 111,
          "e": 121
        },
        {
          "w": "un",
          "s": 125,
          "e": 130
        },
        {
          "w": "detalle",
          "s": 145,
          "e": 159
        },
        {
          "w": "lo",
          "s": 161,
          "e": 164
        }
      ]
    },
    {
      "from": 169,
      "to": 284,
      "words": [
        {
          "w": "delató:",
          "s": 169,
          "e": 231,
          "highlight": true
        },
        {
          "w": "su",
          "s": 236,
          "e": 241
        },
        {
          "w": "hijo",
          "s": 245,
          "e": 265
        },
        {
          "w": "se",
          "s": 269,
          "e": 279
        }
      ]
    },
    {
      "from": 284,
      "to": 329,
      "words": [
        {
          "w": "puso",
          "s": 284,
          "e": 293
        },
        {
          "w": "de",
          "s": 296,
          "e": 298
        },
        {
          "w": "novio",
          "s": 303,
          "e": 317
        },
        {
          "w": "con",
          "s": 322,
          "e": 327
        }
      ]
    },
    {
      "from": 329,
      "to": 363,
      "words": [
        {
          "w": "la",
          "s": 329,
          "e": 332
        },
        {
          "w": "hija",
          "s": 337,
          "e": 346
        },
        {
          "w": "de",
          "s": 351,
          "e": 356
        },
        {
          "w": "un",
          "s": 358,
          "e": 361
        }
      ]
    },
    {
      "from": 363,
      "to": 466,
      "words": [
        {
          "w": "sobreviviente",
          "s": 363,
          "e": 399,
          "highlight": true
        },
        {
          "w": "alemán",
          "s": 404,
          "e": 423,
          "highlight": true
        },
        {
          "w": "que",
          "s": 428,
          "e": 433
        },
        {
          "w": "sospechó",
          "s": 437,
          "e": 464,
          "highlight": true
        }
      ]
    },
    {
      "from": 466,
      "to": 562,
      "words": [
        {
          "w": "de",
          "s": 466,
          "e": 471
        },
        {
          "w": "su",
          "s": 473,
          "e": 476
        },
        {
          "w": "verdadera",
          "s": 481,
          "e": 509
        },
        {
          "w": "identidad",
          "s": 519,
          "e": 543,
          "highlight": true
        }
      ]
    },
    {
      "from": 562,
      "to": 605,
      "words": [
        {
          "w": "y",
          "s": 562,
          "e": 567
        },
        {
          "w": "dio",
          "s": 572,
          "e": 577
        },
        {
          "w": "aviso",
          "s": 581,
          "e": 596
        },
        {
          "w": "a",
          "s": 598,
          "e": 601
        }
      ]
    },
    {
      "from": 605,
      "to": 688,
      "words": [
        {
          "w": "las",
          "s": 605,
          "e": 610
        },
        {
          "w": "autoridades.",
          "s": 617,
          "e": 682
        }
      ]
    }
  ],
  "scene5MossadVigilancia": [
    {
      "from": 14,
      "to": 55,
      "words": [
        {
          "w": "En",
          "s": 14,
          "e": 24
        },
        {
          "w": "mayo",
          "s": 28,
          "e": 36,
          "highlight": true
        },
        {
          "w": "de",
          "s": 38,
          "e": 43
        },
        {
          "w": "mil",
          "s": 48,
          "e": 52
        }
      ]
    },
    {
      "from": 55,
      "to": 158,
      "words": [
        {
          "w": "novecientos",
          "s": 55,
          "e": 86
        },
        {
          "w": "sesenta,",
          "s": 91,
          "e": 129,
          "highlight": true
        },
        {
          "w": "un",
          "s": 132,
          "e": 134
        },
        {
          "w": "equipo",
          "s": 139,
          "e": 153
        }
      ]
    },
    {
      "from": 158,
      "to": 237,
      "words": [
        {
          "w": "secreto",
          "s": 158,
          "e": 182
        },
        {
          "w": "del",
          "s": 187,
          "e": 192
        },
        {
          "w": "Mossad",
          "s": 196,
          "e": 216,
          "highlight": true
        },
        {
          "w": "viajó",
          "s": 223,
          "e": 235
        }
      ]
    },
    {
      "from": 237,
      "to": 292,
      "words": [
        {
          "w": "a",
          "s": 237,
          "e": 240
        },
        {
          "w": "Buenos",
          "s": 242,
          "e": 259,
          "highlight": true
        },
        {
          "w": "Aires",
          "s": 261,
          "e": 273,
          "highlight": true
        },
        {
          "w": "para",
          "s": 278,
          "e": 288
        }
      ]
    },
    {
      "from": 292,
      "to": 332,
      "words": [
        {
          "w": "vigilarlo.",
          "s": 292,
          "e": 326
        }
      ]
    }
  ],
  "scene6RamoFlores": [
    {
      "from": 15,
      "to": 94,
      "words": [
        {
          "w": "Confirmaron",
          "s": 15,
          "e": 44
        },
        {
          "w": "quién",
          "s": 48,
          "e": 63
        },
        {
          "w": "era",
          "s": 70,
          "e": 77
        },
        {
          "w": "cuando",
          "s": 80,
          "e": 92
        }
      ]
    },
    {
      "from": 94,
      "to": 164,
      "words": [
        {
          "w": "lo",
          "s": 94,
          "e": 96
        },
        {
          "w": "vieron",
          "s": 99,
          "e": 111
        },
        {
          "w": "comprar",
          "s": 116,
          "e": 130
        },
        {
          "w": "flores",
          "s": 135,
          "e": 159,
          "highlight": true
        }
      ]
    },
    {
      "from": 164,
      "to": 224,
      "words": [
        {
          "w": "el",
          "s": 164,
          "e": 168
        },
        {
          "w": "día",
          "s": 173,
          "e": 183
        },
        {
          "w": "exacto",
          "s": 197,
          "e": 214
        },
        {
          "w": "de",
          "s": 216,
          "e": 221
        }
      ]
    },
    {
      "from": 224,
      "to": 294,
      "words": [
        {
          "w": "su",
          "s": 224,
          "e": 226
        },
        {
          "w": "aniversario",
          "s": 231,
          "e": 260,
          "highlight": true
        },
        {
          "w": "real.",
          "s": 264,
          "e": 288
        }
      ]
    }
  ],
  "scene7Captura11Mayo": [
    {
      "from": 22,
      "to": 70,
      "words": [
        {
          "w": "La",
          "s": 22,
          "e": 26
        },
        {
          "w": "noche",
          "s": 29,
          "e": 41
        },
        {
          "w": "del",
          "s": 46,
          "e": 50
        },
        {
          "w": "once",
          "s": 58,
          "e": 65,
          "highlight": true
        }
      ]
    },
    {
      "from": 70,
      "to": 142,
      "words": [
        {
          "w": "de",
          "s": 70,
          "e": 72
        },
        {
          "w": "mayo",
          "s": 74,
          "e": 94,
          "highlight": true
        },
        {
          "w": "lo",
          "s": 96,
          "e": 98
        },
        {
          "w": "interceptaron",
          "s": 103,
          "e": 137,
          "highlight": true
        }
      ]
    },
    {
      "from": 142,
      "to": 238,
      "words": [
        {
          "w": "apenas",
          "s": 142,
          "e": 166
        },
        {
          "w": "bajó",
          "s": 170,
          "e": 182
        },
        {
          "w": "del",
          "s": 185,
          "e": 190
        },
        {
          "w": "colectivo",
          "s": 194,
          "e": 223,
          "highlight": true
        }
      ]
    },
    {
      "from": 238,
      "to": 295,
      "words": [
        {
          "w": "y",
          "s": 238,
          "e": 242
        },
        {
          "w": "lo",
          "s": 247,
          "e": 252
        },
        {
          "w": "trasladaron",
          "s": 257,
          "e": 286
        },
        {
          "w": "en",
          "s": 288,
          "e": 290
        }
      ]
    },
    {
      "from": 295,
      "to": 372,
      "words": [
        {
          "w": "secreto",
          "s": 295,
          "e": 319
        },
        {
          "w": "a",
          "s": 322,
          "e": 324
        },
        {
          "w": "Israel,",
          "s": 338,
          "e": 367,
          "highlight": true
        }
      ]
    },
    {
      "from": 372,
      "to": 425,
      "words": [
        {
          "w": "donde",
          "s": 372,
          "e": 382
        },
        {
          "w": "fue",
          "s": 385,
          "e": 391
        },
        {
          "w": "juzgado",
          "s": 394,
          "e": 415
        },
        {
          "w": "en",
          "s": 418,
          "e": 420
        }
      ]
    },
    {
      "from": 425,
      "to": 488,
      "words": [
        {
          "w": "Jerusalén.",
          "s": 425,
          "e": 482,
          "highlight": true
        }
      ]
    }
  ],
  "scene8CierreBarrio": [
    {
      "from": 12,
      "to": 94,
      "words": [
        {
          "w": "Diez",
          "s": 12,
          "e": 32,
          "highlight": true
        },
        {
          "w": "años",
          "s": 36,
          "e": 51,
          "highlight": true
        },
        {
          "w": "oculto",
          "s": 56,
          "e": 80,
          "highlight": true
        },
        {
          "w": "a",
          "s": 82,
          "e": 84
        }
      ]
    },
    {
      "from": 94,
      "to": 171,
      "words": [
        {
          "w": "plena",
          "s": 94,
          "e": 108
        },
        {
          "w": "vista,",
          "s": 113,
          "e": 152
        },
        {
          "w": "en",
          "s": 156,
          "e": 161
        },
        {
          "w": "un",
          "s": 164,
          "e": 166
        }
      ]
    },
    {
      "from": 171,
      "to": 262,
      "words": [
        {
          "w": "barrio",
          "s": 171,
          "e": 180
        },
        {
          "w": "tranquilo",
          "s": 185,
          "e": 214
        },
        {
          "w": "del",
          "s": 219,
          "e": 224
        },
        {
          "w": "conurbano",
          "s": 228,
          "e": 257,
          "highlight": true
        }
      ]
    },
    {
      "from": 262,
      "to": 316,
      "words": [
        {
          "w": "bonaerense.",
          "s": 262,
          "e": 310
        }
      ]
    }
  ]
};
