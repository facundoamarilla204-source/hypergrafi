// Video 56 · «Las camisetas de urgencia del Mundial 86 (Argentina vs Inglaterra)» — 7 actos 3D (49 s)
import { crearCorto } from './motor/src/motor.js';
import aztecaCamiseta from './platos/azteca_camiseta.js';
import vestuarioBilardo from './platos/vestuario_bilardo.js';
import relojCrisis from './platos/reloj_crisis.js';
import tiendaMexico from './platos/tienda_mexico.js';
import tallerMadrugada from './platos/taller_madrugada.js';

const reparto = {
  diego: {
    altura: 1.66,
    ancho: 0.88,
    ropa: { color: '#1d4ed8', color2: '#f8fafc', patron: 'franjas' },
    pelo: 'rizado',
    colorPelo: '#1e1b18',
  },
  bilardo: {
    altura: 1.78,
    ancho: 0.90,
    ropa: { color: '#1e293b', color2: '#f8fafc', patron: 'traje', cuello: '#f8fafc', corbata: '#38a1e8' },
    pelo: 'corto',
    colorPelo: '#3b281c',
    cejas: 'gruesas',
  },
  delegado: {
    altura: 1.78,
    ancho: 0.90,
    ropa: { color: '#475569', color2: '#f2c230', patron: 'traje', cuello: '#f8fafc' },
    pelo: 'corto',
    colorPelo: '#64748b',
  },
  jugador: {
    altura: 1.78,
    ancho: 0.88,
    ropa: { color: '#1e3a6e', color2: '#38a1e8', patron: 'franjas' },
    pelo: 'corto',
    colorPelo: '#3b281c',
  },
  moschella: {
    altura: 1.76,
    ancho: 0.90,
    ropa: { color: '#38a1e8', color2: '#f8fafc', patron: 'chaleco', cuello: '#f8fafc' },
    pelo: 'corto',
    colorPelo: '#3b281c',
  },
  tito: {
    altura: 1.74,
    ancho: 0.90,
    ropa: { color: '#2fa866', color2: '#f6f1e4', patron: 'chaleco' },
    bigote: 'grande',
    colorBarba: '#3b281c',
  },
  costurera1: {
    altura: 1.66,
    ancho: 0.84,
    ropa: { color: '#f2c230', color2: '#1e3a6e', patron: 'delantal' },
    pelo: 'coleta',
    colorPelo: '#1e1b18',
    pestanas: true,
  },
  costurera2: {
    altura: 1.66,
    ancho: 0.84,
    ropa: { color: '#c95b3c', color2: '#f6f1e4', patron: 'delantal' },
    pelo: 'coleta',
    colorPelo: '#3b281c',
    pestanas: true,
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    aztecaCamiseta,
    vestuarioBilardo,
    relojCrisis,
    tiendaMexico,
    tallerMadrugada,
  },
  reparto,
  planos: [
    // Acto 1 · (0–7 s) Gancho: Estadio Azteca al sol dorado con Diego y la camiseta azul #10 (base de portada)
    {
      plato: 'aztecaCamiseta',
      de: 0,
      camara: [
        { pos: [0, 1.8, 1.85], mira: [0, 1.35, -3.6], focal: 28 },
        { t: 2.0, pos: [0.16, 1.82, 1.15], mira: [0, 1.38, -3.6], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        diego: { en: 'diego', mira: 'frente', pose: 'jarras', expresion: 'orgulloso' },
      },
      efectos: [],
    },

    // Acto 2 · (7–14 s) Contexto: junio 1986, FIFA ordena camiseta azul alternativa contra Inglaterra
    {
      plato: 'vestuarioBilardo',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.82, 1.65], mira: [0, 1.5, -4.0], focal: 28 },
        { t: 9.2, pos: [-0.18, 1.84, 1.05], mira: [0, 1.5, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        bilardo: { en: 'bilardo', mira: 'der', pose: 'pensar', expresion: 'serio' },
        delegado: { en: 'delegado', mira: 'izq', pose: 'sostener', expresion: 'neutro', objeto: 'pergamino' },
      },
      efectos: [],
    },

    // Acto 3 · (14–21 s) Primera pista: camiseta de algodón grueso y pesado; Bilardo se planta
    {
      plato: 'vestuarioBilardo',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.1, 1.8, 1.6], mira: [0, 1.48, -4.0], focal: 28 },
        { t: 16.2, pos: [-0.15, 1.82, 1.0], mira: [0, 1.48, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        bilardo: { en: 'bilardo', mira: 'der', pose: 'alto', expresion: 'enfado' },
        jugador: { en: 'jugador', mira: 'izq', pose: 'encoger', expresion: 'triste' },
      },
      efectos: [
        { tipo: 'enfado', sobre: 'bilardo', de: 15.0, hasta: 19.5 },
        { tipo: 'sudor', sobre: 'jugador', de: 15.5, hasta: 20.0 },
      ],
    },

    // Acto 4 · (21–28 s) Re-gancho: menos de 48 horas y sin camisetas en Ciudad de México
    {
      plato: 'relojCrisis',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.82, 1.65], mira: [0, 1.5, -4.0], focal: 28 },
        { t: 23.2, pos: [0.18, 1.84, 1.05], mira: [0, 1.5, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        bilardo: { en: 'bilardo', mira: 'der', pose: 'senalar', expresion: 'serio' },
        moschella: { en: 'moschella', mira: 'izq', pose: 'encoger', expresion: 'asustado' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'moschella', de: 23.0, hasta: 27.2 }],
    },

    // Acto 5 · (28–35 s) Revelación: Moschella y Tito recorren tiendas; Maradona elige la brillosa
    {
      plato: 'tiendaMexico',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.82, 2.2], mira: [0, 1.52, -4.2], focal: 27 },
        { t: 30.2, pos: [-0.15, 1.85, 1.55], mira: [0, 1.52, -4.2], focal: 29, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        moschella: { en: 'moschella', mira: 'der', pose: 'sostener', expresion: 'orgulloso', objeto: 'billete' },
        diego: { en: 'diego', mira: 'frente', pose: 'senalar', expresion: 'risa' },
        tito: { en: 'tito', mira: 'izq', pose: 'jarras', expresion: 'orgulloso' },
      },
      efectos: [{ tipo: 'bombilla', sobre: 'diego', de: 30.5, hasta: 34.2 }],
    },

    // Acto 6 · (35–42 s) Giro final: números plateados de fútbol americano y escudos cosidos a mano de madrugada
    {
      plato: 'tallerMadrugada',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.65], mira: [0, 1.45, -3.8], focal: 28 },
        { t: 37.2, pos: [0.18, 1.82, 1.05], mira: [0, 1.45, -3.8], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        costurera1: { en: 'costurera1', mira: 'der', pose: 'sostener', expresion: 'serio' },
        costurera2: { en: 'costurera2', mira: 'izq', pose: 'sostener', expresion: 'serio' },
      },
      efectos: [{ tipo: 'exclamacion', sobre: 'costurera1', de: 36.2, hasta: 40.0 }],
    },

    // Acto 7 · (42–49 s) Cierre: Mano de Dios, Gol del Siglo y subasta récord de más de US$ 9 millones
    {
      plato: 'aztecaCamiseta',
      de: 42,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.85], mira: [0.1, 1.38, -3.6], focal: 28 },
        { t: 44.2, pos: [-0.15, 1.84, 1.2], mira: [0.1, 1.4, -3.6], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        diego: { en: 'diego', mira: 'frente', pose: 'senalar', expresion: 'risa' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'diego', de: 44.5, hasta: 48.2 }],
    },
  ],
});
