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

export const DB_COOPER_CONFIG = {
  id: "Tech52DbCooper",
  coverId: "Tech52Cover",
  title: "D. B. Cooper: el único secuestro aéreo sin resolver de EE. UU. (1971)",
  fps: 60,
  totalFrames: 5378, // 89.63s @ 60fps (audio 89.04s = 5342f + fade-out limpio de 0.6s, sin CTA)
  defaultCoverFrames: 2,
  useRenderedCartoonVideo: true,
  cartoonVideoSrc: "cartoon/52-db-cooper/cartoon-base.mp4",
  coverBgSrc: "cartoon/52-db-cooper/cover-bg.png",
  voiceover: {
    enabled: true,
    src: "audio/db-cooper-voice.mp3",
    volume: 1,
  },
} as const;

// Sincronizado con los timestamps exactos de ElevenLabs (htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo · speed 1.05)
export const DB_COOPER_SCENES = {
  "scene1GanchoTormenta": {
    "id": "Scene1GanchoTormenta",
    "from": 0,
    "durationInFrames": 490,
    "videoStartSec": 0,
    "videoEndSec": 7
  },
  "scene2Portland1971": {
    "id": "Scene2Portland1971",
    "from": 490,
    "durationInFrames": 829,
    "videoStartSec": 7,
    "videoEndSec": 14
  },
  "scene3NotaBomba": {
    "id": "Scene3NotaBomba",
    "from": 1319,
    "durationInFrames": 534,
    "videoStartSec": 14,
    "videoEndSec": 21
  },
  "scene4SeattleRescate": {
    "id": "Scene4SeattleRescate",
    "from": 1853,
    "durationInFrames": 814,
    "videoStartSec": 21,
    "videoEndSec": 28
  },
  "scene5SaltoBosque": {
    "id": "Scene5SaltoBosque",
    "from": 2667,
    "durationInFrames": 1024,
    "videoStartSec": 28,
    "videoEndSec": 35
  },
  "scene6RioColumbia1980": {
    "id": "Scene6RioColumbia1980",
    "from": 3691,
    "durationInFrames": 944,
    "videoStartSec": 35,
    "videoEndSec": 42
  },
  "scene7CasoNorjakCierre": {
    "id": "Scene7CasoNorjakCierre",
    "from": 4635,
    "durationInFrames": 743,
    "videoStartSec": 42,
    "videoEndSec": 49
  }
} as const;

export const DB_COOPER_SUBTITLES: Record<
  keyof typeof DB_COOPER_SCENES,
  SubtitleChunk[]
> = {
  "scene1GanchoTormenta": [
    {
      "from": 0,
      "to": 60,
      "words": [
        {
          "w": "¿Cómo",
          "s": 0,
          "e": 14
        },
        {
          "w": "hizo",
          "s": 19,
          "e": 29
        },
        {
          "w": "un",
          "s": 34,
          "e": 38
        },
        {
          "w": "hombre",
          "s": 43,
          "e": 58
        }
      ]
    },
    {
      "from": 60,
      "to": 137,
      "words": [
        {
          "w": "de",
          "s": 60,
          "e": 62
        },
        {
          "w": "traje",
          "s": 67,
          "e": 91
        },
        {
          "w": "para",
          "s": 96,
          "e": 101
        },
        {
          "w": "secuestrar",
          "s": 106,
          "e": 134,
          "highlight": true
        }
      ]
    },
    {
      "from": 137,
      "to": 192,
      "words": [
        {
          "w": "un",
          "s": 137,
          "e": 139
        },
        {
          "w": "avión",
          "s": 144,
          "e": 154,
          "highlight": true
        },
        {
          "w": "en",
          "s": 158,
          "e": 163
        },
        {
          "w": "Estados",
          "s": 170,
          "e": 187
        }
      ]
    },
    {
      "from": 192,
      "to": 293,
      "words": [
        {
          "w": "Unidos,",
          "s": 192,
          "e": 230
        },
        {
          "w": "saltar",
          "s": 240,
          "e": 254
        },
        {
          "w": "en",
          "s": 259,
          "e": 269
        },
        {
          "w": "plena",
          "s": 271,
          "e": 288
        }
      ]
    },
    {
      "from": 293,
      "to": 403,
      "words": [
        {
          "w": "tormenta",
          "s": 293,
          "e": 336,
          "highlight": true
        },
        {
          "w": "y",
          "s": 338,
          "e": 341
        },
        {
          "w": "desaparecer",
          "s": 346,
          "e": 384,
          "highlight": true
        },
        {
          "w": "sin",
          "s": 389,
          "e": 398
        }
      ]
    },
    {
      "from": 403,
      "to": 490,
      "words": [
        {
          "w": "dejar",
          "s": 403,
          "e": 418
        },
        {
          "w": "rastro?",
          "s": 422,
          "e": 475
        }
      ]
    }
  ],
  "scene2Portland1971": [
    {
      "from": 14,
      "to": 86,
      "words": [
        {
          "w": "El",
          "s": 14,
          "e": 19
        },
        {
          "w": "24",
          "s": 21,
          "e": 48
        },
        {
          "w": "de",
          "s": 52,
          "e": 55
        },
        {
          "w": "noviembre",
          "s": 57,
          "e": 81
        }
      ]
    },
    {
      "from": 86,
      "to": 230,
      "words": [
        {
          "w": "de",
          "s": 86,
          "e": 91
        },
        {
          "w": "1971,",
          "s": 96,
          "e": 192,
          "highlight": true
        },
        {
          "w": "un",
          "s": 194,
          "e": 196
        },
        {
          "w": "pasajero",
          "s": 201,
          "e": 225
        }
      ]
    },
    {
      "from": 230,
      "to": 312,
      "words": [
        {
          "w": "tranquilo",
          "s": 230,
          "e": 264
        },
        {
          "w": "abordó",
          "s": 268,
          "e": 284
        },
        {
          "w": "el",
          "s": 286,
          "e": 288
        },
        {
          "w": "vuelo",
          "s": 292,
          "e": 307
        }
      ]
    },
    {
      "from": 312,
      "to": 436,
      "words": [
        {
          "w": "305",
          "s": 312,
          "e": 340,
          "highlight": true
        },
        {
          "w": "de",
          "s": 345,
          "e": 369
        },
        {
          "w": "Northwest",
          "s": 374,
          "e": 403
        },
        {
          "w": "Orient",
          "s": 408,
          "e": 432
        }
      ]
    },
    {
      "from": 436,
      "to": 504,
      "words": [
        {
          "w": "rumbo",
          "s": 436,
          "e": 451
        },
        {
          "w": "a",
          "s": 453,
          "e": 456
        },
        {
          "w": "Seattle",
          "s": 460,
          "e": 484,
          "highlight": true
        },
        {
          "w": "bajo",
          "s": 489,
          "e": 499
        }
      ]
    },
    {
      "from": 504,
      "to": 561,
      "words": [
        {
          "w": "el",
          "s": 504,
          "e": 506
        },
        {
          "w": "nombre",
          "s": 508,
          "e": 523
        },
        {
          "w": "de",
          "s": 528,
          "e": 532
        },
        {
          "w": "Dan",
          "s": 542,
          "e": 556,
          "highlight": true
        }
      ]
    },
    {
      "from": 561,
      "to": 656,
      "words": [
        {
          "w": "Cooper.",
          "s": 561,
          "e": 602,
          "highlight": true
        },
        {
          "w": "Un",
          "s": 619,
          "e": 624
        },
        {
          "w": "error",
          "s": 628,
          "e": 643
        },
        {
          "w": "de",
          "s": 648,
          "e": 652
        }
      ]
    },
    {
      "from": 656,
      "to": 744,
      "words": [
        {
          "w": "prensa",
          "s": 656,
          "e": 672
        },
        {
          "w": "lo",
          "s": 674,
          "e": 676
        },
        {
          "w": "inmortalizó",
          "s": 681,
          "e": 715
        },
        {
          "w": "como",
          "s": 720,
          "e": 734
        }
      ]
    },
    {
      "from": 744,
      "to": 829,
      "words": [
        {
          "w": "D.",
          "s": 744,
          "e": 758,
          "highlight": true
        },
        {
          "w": "B.",
          "s": 763,
          "e": 772,
          "highlight": true
        },
        {
          "w": "Cooper.",
          "s": 775,
          "e": 818,
          "highlight": true
        }
      ]
    }
  ],
  "scene3NotaBomba": [
    {
      "from": 11,
      "to": 92,
      "words": [
        {
          "w": "Tras",
          "s": 11,
          "e": 20
        },
        {
          "w": "despegar,",
          "s": 25,
          "e": 59
        },
        {
          "w": "le",
          "s": 61,
          "e": 63
        },
        {
          "w": "entregó",
          "s": 68,
          "e": 87
        }
      ]
    },
    {
      "from": 92,
      "to": 127,
      "words": [
        {
          "w": "una",
          "s": 92,
          "e": 97
        },
        {
          "w": "nota",
          "s": 102,
          "e": 111
        },
        {
          "w": "a",
          "s": 114,
          "e": 116
        },
        {
          "w": "la",
          "s": 121,
          "e": 124
        }
      ]
    },
    {
      "from": 127,
      "to": 239,
      "words": [
        {
          "w": "azafata:",
          "s": 127,
          "e": 179
        },
        {
          "w": "tenía",
          "s": 186,
          "e": 203
        },
        {
          "w": "una",
          "s": 207,
          "e": 212
        },
        {
          "w": "bomba",
          "s": 222,
          "e": 236,
          "highlight": true
        }
      ]
    },
    {
      "from": 239,
      "to": 337,
      "words": [
        {
          "w": "en",
          "s": 239,
          "e": 241
        },
        {
          "w": "su",
          "s": 243,
          "e": 246
        },
        {
          "w": "maletín.",
          "s": 251,
          "e": 279,
          "highlight": true
        },
        {
          "w": "Exigió",
          "s": 308,
          "e": 332
        }
      ]
    },
    {
      "from": 337,
      "to": 407,
      "words": [
        {
          "w": "doscientos",
          "s": 337,
          "e": 361,
          "highlight": true
        },
        {
          "w": "mil",
          "s": 366,
          "e": 375,
          "highlight": true
        },
        {
          "w": "dólares",
          "s": 380,
          "e": 399,
          "highlight": true
        },
        {
          "w": "en",
          "s": 402,
          "e": 404
        }
      ]
    },
    {
      "from": 407,
      "to": 534,
      "words": [
        {
          "w": "efectivo",
          "s": 407,
          "e": 438
        },
        {
          "w": "y",
          "s": 443,
          "e": 447
        },
        {
          "w": "cuatro",
          "s": 457,
          "e": 471,
          "highlight": true
        },
        {
          "w": "paracaídas.",
          "s": 476,
          "e": 519,
          "highlight": true
        }
      ]
    }
  ],
  "scene4SeattleRescate": [
    {
      "from": 14,
      "to": 86,
      "words": [
        {
          "w": "Al",
          "s": 14,
          "e": 24
        },
        {
          "w": "aterrizar",
          "s": 26,
          "e": 48
        },
        {
          "w": "en",
          "s": 50,
          "e": 53
        },
        {
          "w": "Seattle",
          "s": 57,
          "e": 81,
          "highlight": true
        }
      ]
    },
    {
      "from": 86,
      "to": 137,
      "words": [
        {
          "w": "liberó",
          "s": 86,
          "e": 103
        },
        {
          "w": "a",
          "s": 105,
          "e": 109
        },
        {
          "w": "los",
          "s": 112,
          "e": 115
        },
        {
          "w": "treinta",
          "s": 120,
          "e": 134,
          "highlight": true
        }
      ]
    },
    {
      "from": 137,
      "to": 228,
      "words": [
        {
          "w": "y",
          "s": 137,
          "e": 139
        },
        {
          "w": "seis",
          "s": 144,
          "e": 153,
          "highlight": true
        },
        {
          "w": "pasajeros,",
          "s": 158,
          "e": 201
        },
        {
          "w": "recibió",
          "s": 206,
          "e": 225
        }
      ]
    },
    {
      "from": 228,
      "to": 302,
      "words": [
        {
          "w": "el",
          "s": 228,
          "e": 230
        },
        {
          "w": "rescate",
          "s": 235,
          "e": 264,
          "highlight": true
        },
        {
          "w": "y",
          "s": 273,
          "e": 276
        },
        {
          "w": "ordenó",
          "s": 278,
          "e": 300
        }
      ]
    },
    {
      "from": 302,
      "to": 451,
      "words": [
        {
          "w": "despegar",
          "s": 302,
          "e": 326
        },
        {
          "w": "otra",
          "s": 341,
          "e": 355
        },
        {
          "w": "vez.",
          "s": 360,
          "e": 396
        },
        {
          "w": "Pero",
          "s": 417,
          "e": 432
        }
      ]
    },
    {
      "from": 451,
      "to": 581,
      "words": [
        {
          "w": "si",
          "s": 451,
          "e": 456
        },
        {
          "w": "pidió",
          "s": 461,
          "e": 480
        },
        {
          "w": "cuatro",
          "s": 485,
          "e": 499,
          "highlight": true
        },
        {
          "w": "paracaídas…",
          "s": 504,
          "e": 566
        }
      ]
    },
    {
      "from": 581,
      "to": 665,
      "words": [
        {
          "w": "¿por",
          "s": 581,
          "e": 585
        },
        {
          "w": "qué",
          "s": 590,
          "e": 595
        },
        {
          "w": "saltó",
          "s": 605,
          "e": 619
        },
        {
          "w": "solo,",
          "s": 624,
          "e": 662
        }
      ]
    },
    {
      "from": 665,
      "to": 734,
      "words": [
        {
          "w": "de",
          "s": 665,
          "e": 667
        },
        {
          "w": "noche",
          "s": 677,
          "e": 701,
          "highlight": true
        },
        {
          "w": "y",
          "s": 710,
          "e": 715
        },
        {
          "w": "sobre",
          "s": 717,
          "e": 729
        }
      ]
    },
    {
      "from": 734,
      "to": 814,
      "words": [
        {
          "w": "un",
          "s": 734,
          "e": 737
        },
        {
          "w": "bosque",
          "s": 739,
          "e": 758,
          "highlight": true
        },
        {
          "w": "helado?",
          "s": 765,
          "e": 787
        }
      ]
    }
  ],
  "scene5SaltoBosque": [
    {
      "from": 26,
      "to": 64,
      "words": [
        {
          "w": "En",
          "s": 26,
          "e": 35
        },
        {
          "w": "medio",
          "s": 38,
          "e": 45
        },
        {
          "w": "de",
          "s": 50,
          "e": 55
        },
        {
          "w": "la",
          "s": 57,
          "e": 59
        }
      ]
    },
    {
      "from": 64,
      "to": 129,
      "words": [
        {
          "w": "tormenta",
          "s": 64,
          "e": 88,
          "highlight": true
        },
        {
          "w": "sobre",
          "s": 93,
          "e": 103
        },
        {
          "w": "el",
          "s": 105,
          "e": 107
        },
        {
          "w": "estado",
          "s": 112,
          "e": 127
        }
      ]
    },
    {
      "from": 129,
      "to": 220,
      "words": [
        {
          "w": "de",
          "s": 129,
          "e": 131
        },
        {
          "w": "Washington,",
          "s": 136,
          "e": 184,
          "highlight": true
        },
        {
          "w": "Cooper",
          "s": 187,
          "e": 203
        },
        {
          "w": "bajó",
          "s": 207,
          "e": 218
        }
      ]
    },
    {
      "from": 220,
      "to": 285,
      "words": [
        {
          "w": "la",
          "s": 220,
          "e": 223
        },
        {
          "w": "escalera",
          "s": 230,
          "e": 247
        },
        {
          "w": "trasera",
          "s": 254,
          "e": 271
        },
        {
          "w": "del",
          "s": 275,
          "e": 280
        }
      ]
    },
    {
      "from": 285,
      "to": 400,
      "words": [
        {
          "w": "Boeing",
          "s": 285,
          "e": 299,
          "highlight": true
        },
        {
          "w": "727",
          "s": 304,
          "e": 333,
          "highlight": true
        },
        {
          "w": "y",
          "s": 338,
          "e": 388
        },
        {
          "w": "se",
          "s": 391,
          "e": 395
        }
      ]
    },
    {
      "from": 400,
      "to": 506,
      "words": [
        {
          "w": "lanzó",
          "s": 400,
          "e": 419
        },
        {
          "w": "al",
          "s": 424,
          "e": 429
        },
        {
          "w": "vacío.",
          "s": 436,
          "e": 491,
          "highlight": true
        },
        {
          "w": "El",
          "s": 496,
          "e": 501
        }
      ]
    },
    {
      "from": 506,
      "to": 592,
      "words": [
        {
          "w": "FBI",
          "s": 506,
          "e": 535,
          "highlight": true
        },
        {
          "w": "nunca",
          "s": 544,
          "e": 559
        },
        {
          "w": "encontró",
          "s": 563,
          "e": 583
        },
        {
          "w": "su",
          "s": 585,
          "e": 587
        }
      ]
    },
    {
      "from": 592,
      "to": 676,
      "words": [
        {
          "w": "cuerpo",
          "s": 592,
          "e": 616
        },
        {
          "w": "ni",
          "s": 621,
          "e": 626
        },
        {
          "w": "tampoco",
          "s": 631,
          "e": 655
        },
        {
          "w": "uno",
          "s": 664,
          "e": 674
        }
      ]
    },
    {
      "from": 676,
      "to": 767,
      "words": [
        {
          "w": "de",
          "s": 676,
          "e": 679
        },
        {
          "w": "los",
          "s": 683,
          "e": 688
        },
        {
          "w": "paracaídas,",
          "s": 693,
          "e": 746
        },
        {
          "w": "aunque",
          "s": 748,
          "e": 760
        }
      ]
    },
    {
      "from": 767,
      "to": 827,
      "words": [
        {
          "w": "descubrieron",
          "s": 767,
          "e": 794
        },
        {
          "w": "que",
          "s": 799,
          "e": 803
        },
        {
          "w": "uno",
          "s": 808,
          "e": 818
        },
        {
          "w": "de",
          "s": 820,
          "e": 823
        }
      ]
    },
    {
      "from": 827,
      "to": 911,
      "words": [
        {
          "w": "reserva",
          "s": 827,
          "e": 851
        },
        {
          "w": "estaba",
          "s": 856,
          "e": 871
        },
        {
          "w": "cosido",
          "s": 875,
          "e": 899,
          "highlight": true
        },
        {
          "w": "para",
          "s": 904,
          "e": 909
        }
      ]
    },
    {
      "from": 911,
      "to": 1024,
      "words": [
        {
          "w": "entrenamiento",
          "s": 911,
          "e": 952
        },
        {
          "w": "y",
          "s": 962,
          "e": 964
        },
        {
          "w": "no",
          "s": 967,
          "e": 971
        },
        {
          "w": "servía.",
          "s": 976,
          "e": 1005
        }
      ]
    }
  ],
  "scene6RioColumbia1980": [
    {
      "from": 19,
      "to": 111,
      "words": [
        {
          "w": "Durante",
          "s": 19,
          "e": 39
        },
        {
          "w": "casi",
          "s": 43,
          "e": 58
        },
        {
          "w": "nueve",
          "s": 63,
          "e": 82,
          "highlight": true
        },
        {
          "w": "años",
          "s": 87,
          "e": 106
        }
      ]
    },
    {
      "from": 111,
      "to": 187,
      "words": [
        {
          "w": "no",
          "s": 111,
          "e": 115
        },
        {
          "w": "apareció",
          "s": 120,
          "e": 149
        },
        {
          "w": "ni",
          "s": 159,
          "e": 168
        },
        {
          "w": "un",
          "s": 173,
          "e": 178
        }
      ]
    },
    {
      "from": 187,
      "to": 283,
      "words": [
        {
          "w": "solo",
          "s": 187,
          "e": 202
        },
        {
          "w": "billete.",
          "s": 207,
          "e": 245
        },
        {
          "w": "Hasta",
          "s": 259,
          "e": 274
        },
        {
          "w": "que",
          "s": 276,
          "e": 279
        }
      ]
    },
    {
      "from": 283,
      "to": 399,
      "words": [
        {
          "w": "en",
          "s": 283,
          "e": 288
        },
        {
          "w": "1980,",
          "s": 293,
          "e": 370,
          "highlight": true
        },
        {
          "w": "un",
          "s": 375,
          "e": 379
        },
        {
          "w": "chico",
          "s": 382,
          "e": 394
        }
      ]
    },
    {
      "from": 399,
      "to": 471,
      "words": [
        {
          "w": "de",
          "s": 399,
          "e": 403
        },
        {
          "w": "ocho",
          "s": 408,
          "e": 423
        },
        {
          "w": "años",
          "s": 427,
          "e": 447
        },
        {
          "w": "llamado",
          "s": 449,
          "e": 466
        }
      ]
    },
    {
      "from": 471,
      "to": 595,
      "words": [
        {
          "w": "Brian",
          "s": 471,
          "e": 490,
          "highlight": true
        },
        {
          "w": "Ingram",
          "s": 499,
          "e": 519,
          "highlight": true
        },
        {
          "w": "desenterró",
          "s": 533,
          "e": 567
        },
        {
          "w": "cinco",
          "s": 571,
          "e": 586,
          "highlight": true
        }
      ]
    },
    {
      "from": 595,
      "to": 679,
      "words": [
        {
          "w": "mil",
          "s": 595,
          "e": 605,
          "highlight": true
        },
        {
          "w": "ochocientos",
          "s": 610,
          "e": 643,
          "highlight": true
        },
        {
          "w": "dólares",
          "s": 648,
          "e": 672,
          "highlight": true
        },
        {
          "w": "en",
          "s": 675,
          "e": 677
        }
      ]
    },
    {
      "from": 679,
      "to": 725,
      "words": [
        {
          "w": "la",
          "s": 679,
          "e": 682
        },
        {
          "w": "orilla",
          "s": 687,
          "e": 701
        },
        {
          "w": "del",
          "s": 706,
          "e": 711
        },
        {
          "w": "río",
          "s": 713,
          "e": 720
        }
      ]
    },
    {
      "from": 725,
      "to": 821,
      "words": [
        {
          "w": "Columbia,",
          "s": 725,
          "e": 768,
          "highlight": true
        },
        {
          "w": "con",
          "s": 773,
          "e": 778
        },
        {
          "w": "los",
          "s": 785,
          "e": 792
        },
        {
          "w": "mismos",
          "s": 797,
          "e": 816
        }
      ]
    },
    {
      "from": 821,
      "to": 881,
      "words": [
        {
          "w": "números",
          "s": 821,
          "e": 840
        },
        {
          "w": "de",
          "s": 843,
          "e": 845
        },
        {
          "w": "serie",
          "s": 850,
          "e": 864
        },
        {
          "w": "del",
          "s": 869,
          "e": 874
        }
      ]
    },
    {
      "from": 881,
      "to": 944,
      "words": [
        {
          "w": "rescate.",
          "s": 881,
          "e": 941
        }
      ]
    }
  ],
  "scene7CasoNorjakCierre": [
    {
      "from": 2,
      "to": 103,
      "words": [
        {
          "w": "En",
          "s": 2,
          "e": 7
        },
        {
          "w": "2016",
          "s": 9,
          "e": 21,
          "highlight": true
        },
        {
          "w": "el",
          "s": 26,
          "e": 69
        },
        {
          "w": "FBI",
          "s": 74,
          "e": 98,
          "highlight": true
        }
      ]
    },
    {
      "from": 103,
      "to": 175,
      "words": [
        {
          "w": "suspendió",
          "s": 103,
          "e": 127
        },
        {
          "w": "el",
          "s": 129,
          "e": 131
        },
        {
          "w": "caso,",
          "s": 136,
          "e": 165
        },
        {
          "w": "que",
          "s": 167,
          "e": 170
        }
      ]
    },
    {
      "from": 175,
      "to": 247,
      "words": [
        {
          "w": "sigue",
          "s": 175,
          "e": 184
        },
        {
          "w": "siendo",
          "s": 187,
          "e": 203
        },
        {
          "w": "el",
          "s": 208,
          "e": 223
        },
        {
          "w": "único",
          "s": 230,
          "e": 242,
          "highlight": true
        }
      ]
    },
    {
      "from": 247,
      "to": 347,
      "words": [
        {
          "w": "secuestro",
          "s": 247,
          "e": 275
        },
        {
          "w": "aéreo",
          "s": 280,
          "e": 295
        },
        {
          "w": "sin",
          "s": 299,
          "e": 309
        },
        {
          "w": "resolver",
          "s": 326,
          "e": 343,
          "highlight": true
        }
      ]
    },
    {
      "from": 347,
      "to": 391,
      "words": [
        {
          "w": "en",
          "s": 347,
          "e": 352
        },
        {
          "w": "la",
          "s": 355,
          "e": 357
        },
        {
          "w": "historia",
          "s": 367,
          "e": 381
        },
        {
          "w": "de",
          "s": 383,
          "e": 386
        }
      ]
    },
    {
      "from": 391,
      "to": 501,
      "words": [
        {
          "w": "Estados",
          "s": 391,
          "e": 405
        },
        {
          "w": "Unidos.",
          "s": 410,
          "e": 453
        },
        {
          "w": "¿Creés",
          "s": 472,
          "e": 491
        },
        {
          "w": "que",
          "s": 494,
          "e": 496
        }
      ]
    },
    {
      "from": 501,
      "to": 602,
      "words": [
        {
          "w": "sobrevivió",
          "s": 501,
          "e": 530
        },
        {
          "w": "al",
          "s": 532,
          "e": 535
        },
        {
          "w": "salto,",
          "s": 539,
          "e": 583
        },
        {
          "w": "o",
          "s": 590,
          "e": 597
        }
      ]
    },
    {
      "from": 602,
      "to": 652,
      "words": [
        {
          "w": "el",
          "s": 602,
          "e": 607
        },
        {
          "w": "bosque",
          "s": 611,
          "e": 626,
          "highlight": true
        },
        {
          "w": "se",
          "s": 631,
          "e": 635
        },
        {
          "w": "quedó",
          "s": 639,
          "e": 650
        }
      ]
    },
    {
      "from": 652,
      "to": 743,
      "words": [
        {
          "w": "con",
          "s": 652,
          "e": 655
        },
        {
          "w": "el",
          "s": 659,
          "e": 662
        },
        {
          "w": "secreto?",
          "s": 664,
          "e": 707,
          "highlight": true
        }
      ]
    }
  ]
};
