export interface SeoKaraokeWord {
  word: string;
  startFrame: number;
  endFrame: number;
}

export interface SeoCaptionBlock {
  id: string;
  startFrame: number;
  endFrame: number;
  lines: [SeoKaraokeWord[], SeoKaraokeWord[]];
}

/**
 * Subtítulos tipo karaoke sincronizados por alineación forzada palabra por palabra
 * con assets/audio/reel-seo-tecnico-ia-voiceover.mp3 (30 fps, 2350 frames = 78.33 s).
 */
export const SEO_REEL_CAPTIONS: SeoCaptionBlock[] = [
  {
    "id": "cap-01",
    "startFrame": 0,
    "endFrame": 108,
    "lines": [
      [
        {
          "word": "Tu",
          "startFrame": 2,
          "endFrame": 4
        },
        {
          "word": "web",
          "startFrame": 6,
          "endFrame": 11
        },
        {
          "word": "puede",
          "startFrame": 16,
          "endFrame": 22
        },
        {
          "word": "verse",
          "startFrame": 23,
          "endFrame": 33
        },
        {
          "word": "linda,",
          "startFrame": 34,
          "endFrame": 49
        }
      ],
      [
        {
          "word": "cargar",
          "startFrame": 55,
          "endFrame": 63
        },
        {
          "word": "rápido",
          "startFrame": 66,
          "endFrame": 81
        },
        {
          "word": "y",
          "startFrame": 86,
          "endFrame": 88
        },
        {
          "word": "aun",
          "startFrame": 89,
          "endFrame": 95
        },
        {
          "word": "así",
          "startFrame": 96,
          "endFrame": 104
        }
      ]
    ]
  },
  {
    "id": "cap-02",
    "startFrame": 110,
    "endFrame": 178,
    "lines": [
      [
        {
          "word": "no",
          "startFrame": 112,
          "endFrame": 115
        },
        {
          "word": "aparecer",
          "startFrame": 116,
          "endFrame": 130
        },
        {
          "word": "cuando",
          "startFrame": 132,
          "endFrame": 139
        },
        {
          "word": "alguien",
          "startFrame": 140,
          "endFrame": 148
        }
      ],
      [
        {
          "word": "busca",
          "startFrame": 149,
          "endFrame": 156
        },
        {
          "word": "lo",
          "startFrame": 158,
          "endFrame": 160
        },
        {
          "word": "que",
          "startFrame": 161,
          "endFrame": 163
        },
        {
          "word": "hacés.",
          "startFrame": 163,
          "endFrame": 174
        }
      ]
    ]
  },
  {
    "id": "cap-03",
    "startFrame": 186,
    "endFrame": 265,
    "lines": [
      [
        {
          "word": "Porque",
          "startFrame": 188,
          "endFrame": 194
        },
        {
          "word": "un",
          "startFrame": 195,
          "endFrame": 197
        },
        {
          "word": "buen",
          "startFrame": 199,
          "endFrame": 204
        },
        {
          "word": "SEO",
          "startFrame": 206,
          "endFrame": 215
        },
        {
          "word": "no",
          "startFrame": 222,
          "endFrame": 226
        }
      ],
      [
        {
          "word": "es",
          "startFrame": 228,
          "endFrame": 232
        },
        {
          "word": "un",
          "startFrame": 233,
          "endFrame": 237
        },
        {
          "word": "truco",
          "startFrame": 238,
          "endFrame": 245
        },
        {
          "word": "de",
          "startFrame": 246,
          "endFrame": 248
        },
        {
          "word": "palabras",
          "startFrame": 250,
          "endFrame": 261
        }
      ]
    ]
  },
  {
    "id": "cap-04",
    "startFrame": 261,
    "endFrame": 377,
    "lines": [
      [
        {
          "word": "clave:",
          "startFrame": 263,
          "endFrame": 272
        },
        {
          "word": "es",
          "startFrame": 286,
          "endFrame": 290
        },
        {
          "word": "orden.",
          "startFrame": 296,
          "endFrame": 308
        },
        {
          "word": "Lo",
          "startFrame": 324,
          "endFrame": 326
        }
      ],
      [
        {
          "word": "primero",
          "startFrame": 328,
          "endFrame": 340
        },
        {
          "word": "es",
          "startFrame": 346,
          "endFrame": 349
        },
        {
          "word": "la",
          "startFrame": 350,
          "endFrame": 352
        },
        {
          "word": "jerarquía.",
          "startFrame": 355,
          "endFrame": 373
        }
      ]
    ]
  },
  {
    "id": "cap-05",
    "startFrame": 386,
    "endFrame": 508,
    "lines": [
      [
        {
          "word": "Un",
          "startFrame": 388,
          "endFrame": 390
        },
        {
          "word": "título",
          "startFrame": 392,
          "endFrame": 400
        },
        {
          "word": "principal",
          "startFrame": 403,
          "endFrame": 418
        },
        {
          "word": "claro,",
          "startFrame": 423,
          "endFrame": 433
        }
      ],
      [
        {
          "word": "subtítulos",
          "startFrame": 444,
          "endFrame": 460
        },
        {
          "word": "que",
          "startFrame": 462,
          "endFrame": 464
        },
        {
          "word": "siguen",
          "startFrame": 467,
          "endFrame": 475
        },
        {
          "word": "una",
          "startFrame": 476,
          "endFrame": 479
        },
        {
          "word": "lógica",
          "startFrame": 482,
          "endFrame": 497
        },
        {
          "word": "y",
          "startFrame": 503,
          "endFrame": 504
        }
      ]
    ]
  },
  {
    "id": "cap-06",
    "startFrame": 503,
    "endFrame": 623,
    "lines": [
      [
        {
          "word": "enlaces",
          "startFrame": 505,
          "endFrame": 519
        },
        {
          "word": "internos",
          "startFrame": 521,
          "endFrame": 535
        },
        {
          "word": "que",
          "startFrame": 536,
          "endFrame": 539
        },
        {
          "word": "conectan",
          "startFrame": 541,
          "endFrame": 554
        },
        {
          "word": "tus",
          "startFrame": 556,
          "endFrame": 560
        }
      ],
      [
        {
          "word": "servicios",
          "startFrame": 562,
          "endFrame": 579
        },
        {
          "word": "con",
          "startFrame": 582,
          "endFrame": 586
        },
        {
          "word": "tus",
          "startFrame": 587,
          "endFrame": 590
        },
        {
          "word": "casos",
          "startFrame": 593,
          "endFrame": 601
        },
        {
          "word": "reales.",
          "startFrame": 604,
          "endFrame": 619
        }
      ]
    ]
  },
  {
    "id": "cap-07",
    "startFrame": 632,
    "endFrame": 738,
    "lines": [
      [
        {
          "word": "Si",
          "startFrame": 634,
          "endFrame": 636
        },
        {
          "word": "todo",
          "startFrame": 640,
          "endFrame": 646
        },
        {
          "word": "compite",
          "startFrame": 649,
          "endFrame": 659
        },
        {
          "word": "por",
          "startFrame": 661,
          "endFrame": 664
        },
        {
          "word": "atención,",
          "startFrame": 665,
          "endFrame": 682
        }
      ],
      [
        {
          "word": "ni",
          "startFrame": 691,
          "endFrame": 694
        },
        {
          "word": "el",
          "startFrame": 695,
          "endFrame": 697
        },
        {
          "word": "usuario",
          "startFrame": 698,
          "endFrame": 713
        },
        {
          "word": "ni",
          "startFrame": 718,
          "endFrame": 722
        },
        {
          "word": "Google",
          "startFrame": 723,
          "endFrame": 734
        }
      ]
    ]
  },
  {
    "id": "cap-08",
    "startFrame": 736,
    "endFrame": 845,
    "lines": [
      [
        {
          "word": "entienden",
          "startFrame": 738,
          "endFrame": 753
        },
        {
          "word": "qué",
          "startFrame": 757,
          "endFrame": 761
        },
        {
          "word": "es",
          "startFrame": 763,
          "endFrame": 766
        },
        {
          "word": "lo",
          "startFrame": 767,
          "endFrame": 769
        },
        {
          "word": "más",
          "startFrame": 771,
          "endFrame": 776
        }
      ],
      [
        {
          "word": "importante.",
          "startFrame": 777,
          "endFrame": 796
        },
        {
          "word": "Lo",
          "startFrame": 811,
          "endFrame": 812
        },
        {
          "word": "segundo",
          "startFrame": 815,
          "endFrame": 827
        },
        {
          "word": "es",
          "startFrame": 833,
          "endFrame": 836
        },
        {
          "word": "el",
          "startFrame": 838,
          "endFrame": 841
        }
      ]
    ]
  },
  {
    "id": "cap-09",
    "startFrame": 842,
    "endFrame": 947,
    "lines": [
      [
        {
          "word": "texto",
          "startFrame": 844,
          "endFrame": 854
        },
        {
          "word": "real.",
          "startFrame": 857,
          "endFrame": 867
        },
        {
          "word": "Si",
          "startFrame": 881,
          "endFrame": 883
        },
        {
          "word": "lo",
          "startFrame": 884,
          "endFrame": 886
        },
        {
          "word": "que",
          "startFrame": 887,
          "endFrame": 890
        },
        {
          "word": "vendés",
          "startFrame": 891,
          "endFrame": 900
        }
      ],
      [
        {
          "word": "está",
          "startFrame": 901,
          "endFrame": 907
        },
        {
          "word": "metido",
          "startFrame": 909,
          "endFrame": 917
        },
        {
          "word": "en",
          "startFrame": 919,
          "endFrame": 921
        },
        {
          "word": "imágenes",
          "startFrame": 922,
          "endFrame": 943
        }
      ]
    ]
  },
  {
    "id": "cap-10",
    "startFrame": 942,
    "endFrame": 1045,
    "lines": [
      [
        {
          "word": "o",
          "startFrame": 944,
          "endFrame": 945
        },
        {
          "word": "en",
          "startFrame": 946,
          "endFrame": 949
        },
        {
          "word": "frases",
          "startFrame": 950,
          "endFrame": 959
        },
        {
          "word": "vacías,",
          "startFrame": 961,
          "endFrame": 976
        },
        {
          "word": "un",
          "startFrame": 985,
          "endFrame": 987
        }
      ],
      [
        {
          "word": "buscador",
          "startFrame": 988,
          "endFrame": 1004
        },
        {
          "word": "o",
          "startFrame": 1008,
          "endFrame": 1010
        },
        {
          "word": "una",
          "startFrame": 1013,
          "endFrame": 1018
        },
        {
          "word": "IA",
          "startFrame": 1022,
          "endFrame": 1030
        },
        {
          "word": "no",
          "startFrame": 1038,
          "endFrame": 1041
        }
      ]
    ]
  },
  {
    "id": "cap-11",
    "startFrame": 1042,
    "endFrame": 1151,
    "lines": [
      [
        {
          "word": "tiene",
          "startFrame": 1044,
          "endFrame": 1051
        },
        {
          "word": "material",
          "startFrame": 1052,
          "endFrame": 1064
        },
        {
          "word": "concreto",
          "startFrame": 1065,
          "endFrame": 1078
        },
        {
          "word": "para",
          "startFrame": 1080,
          "endFrame": 1085
        }
      ],
      [
        {
          "word": "leer,",
          "startFrame": 1087,
          "endFrame": 1096
        },
        {
          "word": "resumir",
          "startFrame": 1104,
          "endFrame": 1120
        },
        {
          "word": "o",
          "startFrame": 1125,
          "endFrame": 1126
        },
        {
          "word": "recomendar.",
          "startFrame": 1129,
          "endFrame": 1147
        }
      ]
    ]
  },
  {
    "id": "cap-12",
    "startFrame": 1160,
    "endFrame": 1280,
    "lines": [
      [
        {
          "word": "Lo",
          "startFrame": 1162,
          "endFrame": 1163
        },
        {
          "word": "tercero",
          "startFrame": 1165,
          "endFrame": 1178
        },
        {
          "word": "son",
          "startFrame": 1184,
          "endFrame": 1188
        },
        {
          "word": "los",
          "startFrame": 1189,
          "endFrame": 1192
        },
        {
          "word": "datos",
          "startFrame": 1195,
          "endFrame": 1204
        }
      ],
      [
        {
          "word": "estructurados.",
          "startFrame": 1205,
          "endFrame": 1230
        },
        {
          "word": "Por",
          "startFrame": 1241,
          "endFrame": 1244
        },
        {
          "word": "debajo",
          "startFrame": 1245,
          "endFrame": 1255
        },
        {
          "word": "del",
          "startFrame": 1256,
          "endFrame": 1259
        },
        {
          "word": "diseño,",
          "startFrame": 1261,
          "endFrame": 1276
        }
      ]
    ]
  },
  {
    "id": "cap-13",
    "startFrame": 1282,
    "endFrame": 1368,
    "lines": [
      [
        {
          "word": "dejar",
          "startFrame": 1284,
          "endFrame": 1291
        },
        {
          "word": "bien",
          "startFrame": 1297,
          "endFrame": 1303
        },
        {
          "word": "definido",
          "startFrame": 1304,
          "endFrame": 1319
        },
        {
          "word": "qué",
          "startFrame": 1325,
          "endFrame": 1328
        }
      ],
      [
        {
          "word": "tipo",
          "startFrame": 1330,
          "endFrame": 1337
        },
        {
          "word": "de",
          "startFrame": 1338,
          "endFrame": 1340
        },
        {
          "word": "negocio",
          "startFrame": 1342,
          "endFrame": 1352
        },
        {
          "word": "sos,",
          "startFrame": 1356,
          "endFrame": 1364
        }
      ]
    ]
  },
  {
    "id": "cap-14",
    "startFrame": 1372,
    "endFrame": 1490,
    "lines": [
      [
        {
          "word": "qué",
          "startFrame": 1374,
          "endFrame": 1376
        },
        {
          "word": "ofrecés",
          "startFrame": 1377,
          "endFrame": 1394
        },
        {
          "word": "y",
          "startFrame": 1399,
          "endFrame": 1401
        },
        {
          "word": "qué",
          "startFrame": 1405,
          "endFrame": 1408
        },
        {
          "word": "preguntas",
          "startFrame": 1409,
          "endFrame": 1421
        }
      ],
      [
        {
          "word": "responde",
          "startFrame": 1423,
          "endFrame": 1436
        },
        {
          "word": "cada",
          "startFrame": 1440,
          "endFrame": 1446
        },
        {
          "word": "sección",
          "startFrame": 1448,
          "endFrame": 1462
        },
        {
          "word": "reduce",
          "startFrame": 1470,
          "endFrame": 1482
        },
        {
          "word": "el",
          "startFrame": 1483,
          "endFrame": 1486
        }
      ]
    ]
  },
  {
    "id": "cap-15",
    "startFrame": 1485,
    "endFrame": 1582,
    "lines": [
      [
        {
          "word": "margen",
          "startFrame": 1487,
          "endFrame": 1497
        },
        {
          "word": "de",
          "startFrame": 1498,
          "endFrame": 1499
        },
        {
          "word": "error.",
          "startFrame": 1500,
          "endFrame": 1509
        },
        {
          "word": "Lo",
          "startFrame": 1523,
          "endFrame": 1525
        }
      ],
      [
        {
          "word": "cuarto",
          "startFrame": 1528,
          "endFrame": 1538
        },
        {
          "word": "es",
          "startFrame": 1544,
          "endFrame": 1547
        },
        {
          "word": "la",
          "startFrame": 1549,
          "endFrame": 1551
        },
        {
          "word": "base",
          "startFrame": 1552,
          "endFrame": 1560
        },
        {
          "word": "técnica.",
          "startFrame": 1564,
          "endFrame": 1578
        }
      ]
    ]
  },
  {
    "id": "cap-16",
    "startFrame": 1589,
    "endFrame": 1729,
    "lines": [
      [
        {
          "word": "Rutas",
          "startFrame": 1591,
          "endFrame": 1599
        },
        {
          "word": "limpias,",
          "startFrame": 1601,
          "endFrame": 1621
        },
        {
          "word": "índice",
          "startFrame": 1625,
          "endFrame": 1634
        },
        {
          "word": "actualizado,",
          "startFrame": 1635,
          "endFrame": 1658
        }
      ],
      [
        {
          "word": "buen",
          "startFrame": 1666,
          "endFrame": 1672
        },
        {
          "word": "rendimiento",
          "startFrame": 1673,
          "endFrame": 1688
        },
        {
          "word": "en",
          "startFrame": 1689,
          "endFrame": 1691
        },
        {
          "word": "celular",
          "startFrame": 1693,
          "endFrame": 1706
        },
        {
          "word": "y",
          "startFrame": 1711,
          "endFrame": 1712
        },
        {
          "word": "cero",
          "startFrame": 1718,
          "endFrame": 1725
        }
      ]
    ]
  },
  {
    "id": "cap-17",
    "startFrame": 1725,
    "endFrame": 1853,
    "lines": [
      [
        {
          "word": "bloqueos",
          "startFrame": 1727,
          "endFrame": 1739
        },
        {
          "word": "accidentales.",
          "startFrame": 1741,
          "endFrame": 1765
        },
        {
          "word": "Y",
          "startFrame": 1780,
          "endFrame": 1781
        },
        {
          "word": "por",
          "startFrame": 1783,
          "endFrame": 1786
        }
      ],
      [
        {
          "word": "último,",
          "startFrame": 1789,
          "endFrame": 1799
        },
        {
          "word": "coherencia",
          "startFrame": 1807,
          "endFrame": 1828
        },
        {
          "word": "y",
          "startFrame": 1832,
          "endFrame": 1834
        },
        {
          "word": "prueba.",
          "startFrame": 1837,
          "endFrame": 1849
        }
      ]
    ]
  },
  {
    "id": "cap-18",
    "startFrame": 1859,
    "endFrame": 1938,
    "lines": [
      [
        {
          "word": "Que",
          "startFrame": 1861,
          "endFrame": 1862
        },
        {
          "word": "lo",
          "startFrame": 1864,
          "endFrame": 1865
        },
        {
          "word": "que",
          "startFrame": 1867,
          "endFrame": 1870
        },
        {
          "word": "dice",
          "startFrame": 1870,
          "endFrame": 1877
        },
        {
          "word": "tu",
          "startFrame": 1879,
          "endFrame": 1881
        },
        {
          "word": "inicio",
          "startFrame": 1882,
          "endFrame": 1895
        }
      ],
      [
        {
          "word": "coincida",
          "startFrame": 1899,
          "endFrame": 1912
        },
        {
          "word": "con",
          "startFrame": 1913,
          "endFrame": 1917
        },
        {
          "word": "tus",
          "startFrame": 1918,
          "endFrame": 1922
        },
        {
          "word": "páginas",
          "startFrame": 1924,
          "endFrame": 1934
        }
      ]
    ]
  },
  {
    "id": "cap-19",
    "startFrame": 1935,
    "endFrame": 2028,
    "lines": [
      [
        {
          "word": "internas",
          "startFrame": 1937,
          "endFrame": 1953
        },
        {
          "word": "y",
          "startFrame": 1956,
          "endFrame": 1957
        },
        {
          "word": "con",
          "startFrame": 1958,
          "endFrame": 1962
        },
        {
          "word": "resultados",
          "startFrame": 1964,
          "endFrame": 1980
        }
      ],
      [
        {
          "word": "reales,",
          "startFrame": 1982,
          "endFrame": 1997
        },
        {
          "word": "sin",
          "startFrame": 2009,
          "endFrame": 2015
        },
        {
          "word": "humo.",
          "startFrame": 2016,
          "endFrame": 2024
        }
      ]
    ]
  },
  {
    "id": "cap-20",
    "startFrame": 2036,
    "endFrame": 2114,
    "lines": [
      [
        {
          "word": "Guardá",
          "startFrame": 2038,
          "endFrame": 2045
        },
        {
          "word": "este",
          "startFrame": 2046,
          "endFrame": 2052
        },
        {
          "word": "video",
          "startFrame": 2053,
          "endFrame": 2064
        },
        {
          "word": "y",
          "startFrame": 2068,
          "endFrame": 2069
        }
      ],
      [
        {
          "word": "revisá",
          "startFrame": 2072,
          "endFrame": 2082
        },
        {
          "word": "si",
          "startFrame": 2084,
          "endFrame": 2086
        },
        {
          "word": "tu",
          "startFrame": 2088,
          "endFrame": 2091
        },
        {
          "word": "web",
          "startFrame": 2093,
          "endFrame": 2098
        },
        {
          "word": "tiene",
          "startFrame": 2101,
          "endFrame": 2105
        },
        {
          "word": "una",
          "startFrame": 2107,
          "endFrame": 2110
        }
      ]
    ]
  },
  {
    "id": "cap-21",
    "startFrame": 2110,
    "endFrame": 2211,
    "lines": [
      [
        {
          "word": "jerarquía",
          "startFrame": 2112,
          "endFrame": 2127
        },
        {
          "word": "clara",
          "startFrame": 2131,
          "endFrame": 2141
        },
        {
          "word": "antes",
          "startFrame": 2148,
          "endFrame": 2155
        },
        {
          "word": "de",
          "startFrame": 2156,
          "endFrame": 2158
        }
      ],
      [
        {
          "word": "tocar",
          "startFrame": 2159,
          "endFrame": 2167
        },
        {
          "word": "cualquier",
          "startFrame": 2171,
          "endFrame": 2185
        },
        {
          "word": "otro",
          "startFrame": 2186,
          "endFrame": 2192
        },
        {
          "word": "detalle.",
          "startFrame": 2194,
          "endFrame": 2207
        }
      ]
    ]
  },
  {
    "id": "cap-22",
    "startFrame": 2217,
    "endFrame": 2322,
    "lines": [
      [
        {
          "word": "Si",
          "startFrame": 2219,
          "endFrame": 2221
        },
        {
          "word": "querés",
          "startFrame": 2222,
          "endFrame": 2228
        },
        {
          "word": "que",
          "startFrame": 2229,
          "endFrame": 2231
        },
        {
          "word": "la",
          "startFrame": 2232,
          "endFrame": 2234
        },
        {
          "word": "revisemos,",
          "startFrame": 2236,
          "endFrame": 2254
        },
        {
          "word": "mandanos",
          "startFrame": 2260,
          "endFrame": 2272
        }
      ],
      [
        {
          "word": "el",
          "startFrame": 2273,
          "endFrame": 2275
        },
        {
          "word": "enlace",
          "startFrame": 2276,
          "endFrame": 2287
        },
        {
          "word": "por",
          "startFrame": 2289,
          "endFrame": 2292
        },
        {
          "word": "mensaje",
          "startFrame": 2293,
          "endFrame": 2305
        },
        {
          "word": "privado.",
          "startFrame": 2306,
          "endFrame": 2318
        }
      ]
    ]
  }
];
