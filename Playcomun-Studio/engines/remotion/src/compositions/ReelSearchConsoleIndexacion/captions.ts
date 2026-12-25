export interface GscKaraokeWord {
  word: string;
  startFrame: number;
  endFrame: number;
}

export interface GscCaptionBlock {
  id: string;
  startFrame: number;
  endFrame: number;
  lines: [GscKaraokeWord[], GscKaraokeWord[]];
}

/**
 * Subtítulos tipo karaoke sincronizados por alineación forzada palabra por palabra
 * con assets/audio/reel-search-console-voiceover.mp3 (30 fps, 2465 frames = 82.17 s).
 */
export const GSC_REEL_CAPTIONS: GscCaptionBlock[] = [
  {
    "id": "gsc-cap-01",
    "startFrame": 0,
    "endFrame": 120,
    "lines": [
      [
        {
          "word": "Publicaste",
          "startFrame": 2,
          "endFrame": 14
        },
        {
          "word": "tu",
          "startFrame": 16,
          "endFrame": 18
        },
        {
          "word": "página",
          "startFrame": 20,
          "endFrame": 29
        },
        {
          "word": "web,",
          "startFrame": 31,
          "endFrame": 37
        },
        {
          "word": "funciona",
          "startFrame": 48,
          "endFrame": 60
        }
      ],
      [
        {
          "word": "perfecto,",
          "startFrame": 65,
          "endFrame": 84
        },
        {
          "word": "pero",
          "startFrame": 96,
          "endFrame": 100
        },
        {
          "word": "si",
          "startFrame": 101,
          "endFrame": 104
        },
        {
          "word": "buscás",
          "startFrame": 104,
          "endFrame": 113
        },
        {
          "word": "tu",
          "startFrame": 114,
          "endFrame": 116
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-02",
    "startFrame": 116,
    "endFrame": 225,
    "lines": [
      [
        {
          "word": "nombre",
          "startFrame": 118,
          "endFrame": 125
        },
        {
          "word": "en",
          "startFrame": 125,
          "endFrame": 128
        },
        {
          "word": "Google",
          "startFrame": 130,
          "endFrame": 139
        },
        {
          "word": "no",
          "startFrame": 148,
          "endFrame": 151
        },
        {
          "word": "sale",
          "startFrame": 154,
          "endFrame": 162
        }
      ],
      [
        {
          "word": "nada.",
          "startFrame": 164,
          "endFrame": 175
        },
        {
          "word": "Casi",
          "startFrame": 187,
          "endFrame": 193
        },
        {
          "word": "siempre",
          "startFrame": 195,
          "endFrame": 208
        },
        {
          "word": "es",
          "startFrame": 209,
          "endFrame": 213
        },
        {
          "word": "porque",
          "startFrame": 214,
          "endFrame": 221
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-03",
    "startFrame": 221,
    "endFrame": 306,
    "lines": [
      [
        {
          "word": "todavía",
          "startFrame": 223,
          "endFrame": 235
        },
        {
          "word": "no",
          "startFrame": 238,
          "endFrame": 241
        },
        {
          "word": "le",
          "startFrame": 242,
          "endFrame": 244
        },
        {
          "word": "avisaste",
          "startFrame": 245,
          "endFrame": 258
        },
        {
          "word": "que",
          "startFrame": 259,
          "endFrame": 261
        }
      ],
      [
        {
          "word": "existe",
          "startFrame": 262,
          "endFrame": 278
        },
        {
          "word": "ni",
          "startFrame": 283,
          "endFrame": 286
        },
        {
          "word": "le",
          "startFrame": 287,
          "endFrame": 289
        },
        {
          "word": "dejaste",
          "startFrame": 290,
          "endFrame": 300
        },
        {
          "word": "el",
          "startFrame": 301,
          "endFrame": 302
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-04",
    "startFrame": 302,
    "endFrame": 425,
    "lines": [
      [
        {
          "word": "camino",
          "startFrame": 304,
          "endFrame": 312
        },
        {
          "word": "limpio",
          "startFrame": 316,
          "endFrame": 326
        },
        {
          "word": "para",
          "startFrame": 328,
          "endFrame": 332
        },
        {
          "word": "leerla.",
          "startFrame": 334,
          "endFrame": 346
        },
        {
          "word": "Arrancá",
          "startFrame": 359,
          "endFrame": 370
        }
      ],
      [
        {
          "word": "entrando",
          "startFrame": 371,
          "endFrame": 383
        },
        {
          "word": "a",
          "startFrame": 384,
          "endFrame": 386
        },
        {
          "word": "Google",
          "startFrame": 389,
          "endFrame": 396
        },
        {
          "word": "Search",
          "startFrame": 399,
          "endFrame": 406
        },
        {
          "word": "Console",
          "startFrame": 408,
          "endFrame": 421
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-05",
    "startFrame": 423,
    "endFrame": 506,
    "lines": [
      [
        {
          "word": "y",
          "startFrame": 425,
          "endFrame": 426
        },
        {
          "word": "cargá",
          "startFrame": 429,
          "endFrame": 437
        },
        {
          "word": "tu",
          "startFrame": 439,
          "endFrame": 441
        },
        {
          "word": "propiedad.",
          "startFrame": 443,
          "endFrame": 458
        }
      ],
      [
        {
          "word": "Si",
          "startFrame": 471,
          "endFrame": 473
        },
        {
          "word": "tenés",
          "startFrame": 475,
          "endFrame": 480
        },
        {
          "word": "dominio",
          "startFrame": 481,
          "endFrame": 490
        },
        {
          "word": "propio,",
          "startFrame": 492,
          "endFrame": 502
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-06",
    "startFrame": 508,
    "endFrame": 629,
    "lines": [
      [
        {
          "word": "validalo",
          "startFrame": 510,
          "endFrame": 524
        },
        {
          "word": "con",
          "startFrame": 525,
          "endFrame": 528
        },
        {
          "word": "el",
          "startFrame": 529,
          "endFrame": 531
        },
        {
          "word": "registro",
          "startFrame": 533,
          "endFrame": 547
        }
      ],
      [
        {
          "word": "TXT",
          "startFrame": 551,
          "endFrame": 572
        },
        {
          "word": "en",
          "startFrame": 576,
          "endFrame": 578
        },
        {
          "word": "tu",
          "startFrame": 581,
          "endFrame": 584
        },
        {
          "word": "DNS",
          "startFrame": 585,
          "endFrame": 605
        },
        {
          "word": "para",
          "startFrame": 609,
          "endFrame": 613
        },
        {
          "word": "cubrir",
          "startFrame": 616,
          "endFrame": 625
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-07",
    "startFrame": 629,
    "endFrame": 738,
    "lines": [
      [
        {
          "word": "todo",
          "startFrame": 631,
          "endFrame": 637
        },
        {
          "word": "el",
          "startFrame": 638,
          "endFrame": 640
        },
        {
          "word": "sitio;",
          "startFrame": 643,
          "endFrame": 653
        },
        {
          "word": "si",
          "startFrame": 667,
          "endFrame": 668
        },
        {
          "word": "usás",
          "startFrame": 669,
          "endFrame": 676
        }
      ],
      [
        {
          "word": "subdominio",
          "startFrame": 677,
          "endFrame": 698
        },
        {
          "word": "o",
          "startFrame": 703,
          "endFrame": 704
        },
        {
          "word": "una",
          "startFrame": 707,
          "endFrame": 711
        },
        {
          "word": "ruta",
          "startFrame": 713,
          "endFrame": 719
        },
        {
          "word": "puntual,",
          "startFrame": 721,
          "endFrame": 734
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-08",
    "startFrame": 740,
    "endFrame": 916,
    "lines": [
      [
        {
          "word": "seguí",
          "startFrame": 742,
          "endFrame": 748
        },
        {
          "word": "la",
          "startFrame": 749,
          "endFrame": 752
        },
        {
          "word": "verificación",
          "startFrame": 753,
          "endFrame": 771
        },
        {
          "word": "correspondiente.",
          "startFrame": 772,
          "endFrame": 795
        }
      ],
      [
        {
          "word": "Después,",
          "startFrame": 808,
          "endFrame": 821
        },
        {
          "word": "enviá",
          "startFrame": 827,
          "endFrame": 835
        },
        {
          "word": "tu",
          "startFrame": 836,
          "endFrame": 839
        },
        {
          "word": "sitemap.xml",
          "startFrame": 842,
          "endFrame": 902
        },
        {
          "word": "desde",
          "startFrame": 904,
          "endFrame": 910
        },
        {
          "word": "la",
          "startFrame": 911,
          "endFrame": 912
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-09",
    "startFrame": 912,
    "endFrame": 1022,
    "lines": [
      [
        {
          "word": "sección",
          "startFrame": 914,
          "endFrame": 926
        },
        {
          "word": "Sitemaps.",
          "startFrame": 932,
          "endFrame": 950
        },
        {
          "word": "Ahí",
          "startFrame": 964,
          "endFrame": 971
        },
        {
          "word": "le",
          "startFrame": 973,
          "endFrame": 975
        }
      ],
      [
        {
          "word": "dejás",
          "startFrame": 976,
          "endFrame": 984
        },
        {
          "word": "el",
          "startFrame": 986,
          "endFrame": 988
        },
        {
          "word": "mapa",
          "startFrame": 990,
          "endFrame": 995
        },
        {
          "word": "ordenado",
          "startFrame": 997,
          "endFrame": 1011
        },
        {
          "word": "de",
          "startFrame": 1012,
          "endFrame": 1014
        },
        {
          "word": "las",
          "startFrame": 1015,
          "endFrame": 1018
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-10",
    "startFrame": 1018,
    "endFrame": 1127,
    "lines": [
      [
        {
          "word": "rutas",
          "startFrame": 1020,
          "endFrame": 1027
        },
        {
          "word": "principales",
          "startFrame": 1029,
          "endFrame": 1050
        },
        {
          "word": "para",
          "startFrame": 1053,
          "endFrame": 1057
        },
        {
          "word": "que",
          "startFrame": 1059,
          "endFrame": 1061
        }
      ],
      [
        {
          "word": "sepa",
          "startFrame": 1063,
          "endFrame": 1070
        },
        {
          "word": "qué",
          "startFrame": 1075,
          "endFrame": 1081
        },
        {
          "word": "páginas",
          "startFrame": 1082,
          "endFrame": 1093
        },
        {
          "word": "importan",
          "startFrame": 1094,
          "endFrame": 1111
        },
        {
          "word": "y",
          "startFrame": 1115,
          "endFrame": 1117
        },
        {
          "word": "no",
          "startFrame": 1119,
          "endFrame": 1123
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-11",
    "startFrame": 1122,
    "endFrame": 1255,
    "lines": [
      [
        {
          "word": "ande",
          "startFrame": 1124,
          "endFrame": 1130
        },
        {
          "word": "adivinando.",
          "startFrame": 1131,
          "endFrame": 1148
        },
        {
          "word": "A",
          "startFrame": 1160,
          "endFrame": 1162
        },
        {
          "word": "continuación,",
          "startFrame": 1163,
          "endFrame": 1183
        }
      ],
      [
        {
          "word": "usá",
          "startFrame": 1189,
          "endFrame": 1194
        },
        {
          "word": "la",
          "startFrame": 1195,
          "endFrame": 1196
        },
        {
          "word": "inspección",
          "startFrame": 1198,
          "endFrame": 1214
        },
        {
          "word": "de",
          "startFrame": 1216,
          "endFrame": 1219
        },
        {
          "word": "URLs",
          "startFrame": 1224,
          "endFrame": 1246
        },
        {
          "word": "en",
          "startFrame": 1248,
          "endFrame": 1251
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-12",
    "startFrame": 1251,
    "endFrame": 1308,
    "lines": [
      [
        {
          "word": "tu",
          "startFrame": 1253,
          "endFrame": 1255
        },
        {
          "word": "inicio",
          "startFrame": 1256,
          "endFrame": 1270
        },
        {
          "word": "y",
          "startFrame": 1273,
          "endFrame": 1274
        },
        {
          "word": "en",
          "startFrame": 1275,
          "endFrame": 1276
        }
      ],
      [
        {
          "word": "las",
          "startFrame": 1277,
          "endFrame": 1280
        },
        {
          "word": "páginas",
          "startFrame": 1283,
          "endFrame": 1293
        },
        {
          "word": "clave,",
          "startFrame": 1295,
          "endFrame": 1304
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-13",
    "startFrame": 1312,
    "endFrame": 1445,
    "lines": [
      [
        {
          "word": "y",
          "startFrame": 1314,
          "endFrame": 1315
        },
        {
          "word": "tocá",
          "startFrame": 1317,
          "endFrame": 1326
        },
        {
          "word": "Solicitar",
          "startFrame": 1334,
          "endFrame": 1351
        },
        {
          "word": "indexación.",
          "startFrame": 1353,
          "endFrame": 1374
        }
      ],
      [
        {
          "word": "Eso",
          "startFrame": 1388,
          "endFrame": 1397
        },
        {
          "word": "acelera",
          "startFrame": 1399,
          "endFrame": 1411
        },
        {
          "word": "la",
          "startFrame": 1413,
          "endFrame": 1415
        },
        {
          "word": "primera",
          "startFrame": 1417,
          "endFrame": 1426
        },
        {
          "word": "pasada,",
          "startFrame": 1428,
          "endFrame": 1441
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-14",
    "startFrame": 1446,
    "endFrame": 1520,
    "lines": [
      [
        {
          "word": "pero",
          "startFrame": 1448,
          "endFrame": 1454
        },
        {
          "word": "no",
          "startFrame": 1457,
          "endFrame": 1460
        },
        {
          "word": "reemplaza",
          "startFrame": 1462,
          "endFrame": 1476
        },
        {
          "word": "tener",
          "startFrame": 1478,
          "endFrame": 1484
        }
      ],
      [
        {
          "word": "una",
          "startFrame": 1486,
          "endFrame": 1490
        },
        {
          "word": "buena",
          "startFrame": 1492,
          "endFrame": 1498
        },
        {
          "word": "estructura.",
          "startFrame": 1499,
          "endFrame": 1516
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-15",
    "startFrame": 1527,
    "endFrame": 1621,
    "lines": [
      [
        {
          "word": "Antes",
          "startFrame": 1529,
          "endFrame": 1535
        },
        {
          "word": "de",
          "startFrame": 1536,
          "endFrame": 1538
        },
        {
          "word": "cerrar,",
          "startFrame": 1540,
          "endFrame": 1550
        },
        {
          "word": "chequeá",
          "startFrame": 1556,
          "endFrame": 1565
        },
        {
          "word": "que",
          "startFrame": 1567,
          "endFrame": 1570
        }
      ],
      [
        {
          "word": "no",
          "startFrame": 1571,
          "endFrame": 1574
        },
        {
          "word": "haya",
          "startFrame": 1575,
          "endFrame": 1581
        },
        {
          "word": "bloqueos",
          "startFrame": 1582,
          "endFrame": 1594
        },
        {
          "word": "por",
          "startFrame": 1595,
          "endFrame": 1598
        },
        {
          "word": "accidente:",
          "startFrame": 1600,
          "endFrame": 1617
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-16",
    "startFrame": 1629,
    "endFrame": 1757,
    "lines": [
      [
        {
          "word": "revisá",
          "startFrame": 1631,
          "endFrame": 1640
        },
        {
          "word": "que",
          "startFrame": 1643,
          "endFrame": 1646
        },
        {
          "word": "robots.txt",
          "startFrame": 1653,
          "endFrame": 1698
        },
        {
          "word": "no",
          "startFrame": 1705,
          "endFrame": 1708
        }
      ],
      [
        {
          "word": "frene",
          "startFrame": 1711,
          "endFrame": 1718
        },
        {
          "word": "el",
          "startFrame": 1719,
          "endFrame": 1721
        },
        {
          "word": "rastreo",
          "startFrame": 1723,
          "endFrame": 1738
        },
        {
          "word": "y",
          "startFrame": 1743,
          "endFrame": 1744
        },
        {
          "word": "que",
          "startFrame": 1747,
          "endFrame": 1749
        },
        {
          "word": "no",
          "startFrame": 1750,
          "endFrame": 1753
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-17",
    "startFrame": 1751,
    "endFrame": 1851,
    "lines": [
      [
        {
          "word": "haya",
          "startFrame": 1753,
          "endFrame": 1759
        },
        {
          "word": "etiquetas",
          "startFrame": 1760,
          "endFrame": 1774
        },
        {
          "word": "noindex",
          "startFrame": 1778,
          "endFrame": 1796
        }
      ],
      [
        {
          "word": "escondidas",
          "startFrame": 1799,
          "endFrame": 1814
        },
        {
          "word": "en",
          "startFrame": 1816,
          "endFrame": 1817
        },
        {
          "word": "el",
          "startFrame": 1819,
          "endFrame": 1821
        },
        {
          "word": "código",
          "startFrame": 1824,
          "endFrame": 1836
        },
        {
          "word": "o",
          "startFrame": 1840,
          "endFrame": 1841
        },
        {
          "word": "en",
          "startFrame": 1842,
          "endFrame": 1844
        },
        {
          "word": "el",
          "startFrame": 1845,
          "endFrame": 1847
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-18",
    "startFrame": 1848,
    "endFrame": 1962,
    "lines": [
      [
        {
          "word": "panel.",
          "startFrame": 1850,
          "endFrame": 1859
        },
        {
          "word": "Por",
          "startFrame": 1871,
          "endFrame": 1875
        },
        {
          "word": "último,",
          "startFrame": 1877,
          "endFrame": 1888
        },
        {
          "word": "volvé",
          "startFrame": 1895,
          "endFrame": 1904
        },
        {
          "word": "en",
          "startFrame": 1905,
          "endFrame": 1907
        }
      ],
      [
        {
          "word": "unos",
          "startFrame": 1908,
          "endFrame": 1913
        },
        {
          "word": "días",
          "startFrame": 1915,
          "endFrame": 1922
        },
        {
          "word": "a",
          "startFrame": 1923,
          "endFrame": 1924
        },
        {
          "word": "revisar",
          "startFrame": 1926,
          "endFrame": 1937
        },
        {
          "word": "Páginas",
          "startFrame": 1943,
          "endFrame": 1958
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-19",
    "startFrame": 1958,
    "endFrame": 2057,
    "lines": [
      [
        {
          "word": "y",
          "startFrame": 1960,
          "endFrame": 1961
        },
        {
          "word": "cobertura.",
          "startFrame": 1964,
          "endFrame": 1981
        },
        {
          "word": "Si",
          "startFrame": 1996,
          "endFrame": 1998
        },
        {
          "word": "hay",
          "startFrame": 1999,
          "endFrame": 2006
        }
      ],
      [
        {
          "word": "URLs",
          "startFrame": 2008,
          "endFrame": 2027
        },
        {
          "word": "sin",
          "startFrame": 2030,
          "endFrame": 2034
        },
        {
          "word": "indexar,",
          "startFrame": 2035,
          "endFrame": 2053
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-20",
    "startFrame": 2060,
    "endFrame": 2184,
    "lines": [
      [
        {
          "word": "redirecciones",
          "startFrame": 2062,
          "endFrame": 2080
        },
        {
          "word": "rotas",
          "startFrame": 2083,
          "endFrame": 2096
        },
        {
          "word": "o",
          "startFrame": 2099,
          "endFrame": 2101
        },
        {
          "word": "fallos,",
          "startFrame": 2104,
          "endFrame": 2117
        }
      ],
      [
        {
          "word": "corregís",
          "startFrame": 2127,
          "endFrame": 2139
        },
        {
          "word": "ahí",
          "startFrame": 2141,
          "endFrame": 2147
        },
        {
          "word": "y",
          "startFrame": 2153,
          "endFrame": 2154
        },
        {
          "word": "pedís",
          "startFrame": 2156,
          "endFrame": 2164
        },
        {
          "word": "revisión.",
          "startFrame": 2165,
          "endFrame": 2180
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-21",
    "startFrame": 2193,
    "endFrame": 2280,
    "lines": [
      [
        {
          "word": "Guardá",
          "startFrame": 2195,
          "endFrame": 2201
        },
        {
          "word": "este",
          "startFrame": 2203,
          "endFrame": 2209
        },
        {
          "word": "video",
          "startFrame": 2210,
          "endFrame": 2221
        },
        {
          "word": "y",
          "startFrame": 2224,
          "endFrame": 2225
        },
        {
          "word": "hacelo",
          "startFrame": 2226,
          "endFrame": 2237
        }
      ],
      [
        {
          "word": "hoy",
          "startFrame": 2242,
          "endFrame": 2249
        },
        {
          "word": "si",
          "startFrame": 2251,
          "endFrame": 2254
        },
        {
          "word": "acabás",
          "startFrame": 2255,
          "endFrame": 2264
        },
        {
          "word": "de",
          "startFrame": 2264,
          "endFrame": 2267
        },
        {
          "word": "subir",
          "startFrame": 2269,
          "endFrame": 2276
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-22",
    "startFrame": 2276,
    "endFrame": 2371,
    "lines": [
      [
        {
          "word": "tu",
          "startFrame": 2278,
          "endFrame": 2280
        },
        {
          "word": "web.",
          "startFrame": 2282,
          "endFrame": 2288
        },
        {
          "word": "Si",
          "startFrame": 2301,
          "endFrame": 2303
        },
        {
          "word": "querés",
          "startFrame": 2304,
          "endFrame": 2309
        },
        {
          "word": "que",
          "startFrame": 2311,
          "endFrame": 2313
        },
        {
          "word": "revisemos",
          "startFrame": 2315,
          "endFrame": 2330
        }
      ],
      [
        {
          "word": "si",
          "startFrame": 2332,
          "endFrame": 2333
        },
        {
          "word": "está",
          "startFrame": 2334,
          "endFrame": 2340
        },
        {
          "word": "bien",
          "startFrame": 2341,
          "endFrame": 2346
        },
        {
          "word": "configurada,",
          "startFrame": 2347,
          "endFrame": 2367
        }
      ]
    ]
  },
  {
    "id": "gsc-cap-23",
    "startFrame": 2372,
    "endFrame": 2436,
    "lines": [
      [
        {
          "word": "mandanos",
          "startFrame": 2374,
          "endFrame": 2386
        },
        {
          "word": "el",
          "startFrame": 2387,
          "endFrame": 2389
        },
        {
          "word": "enlace",
          "startFrame": 2390,
          "endFrame": 2401
        }
      ],
      [
        {
          "word": "por",
          "startFrame": 2402,
          "endFrame": 2406
        },
        {
          "word": "mensaje",
          "startFrame": 2407,
          "endFrame": 2418
        },
        {
          "word": "privado.",
          "startFrame": 2420,
          "endFrame": 2432
        }
      ]
    ]
  }
];
