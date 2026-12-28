// Video 50 · «El atentado a la Embajada de Israel (1992)» — 7 actos 3D (49 s) en estilo Crónicas Arg
import { crearCorto } from './motor/src/motor.js';
import esquinaArroyo from './platos/esquina_arroyo.js';
import retiro1992 from './platos/retiro_1992.js';
import corteSuprema from './platos/corte_suprema.js';
import despachoCausa from './platos/despacho_causa.js';
import tripleFrontera from './platos/triple_frontera.js';

const reparto = {
  ciudadano1: {
    altura: 1.72,
    ancho: 0.9,
    ropa: { color: '#334155', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'corto',
    colorPelo: '#3b281c',
  },
  ciudadano2: {
    altura: 1.68,
    ancho: 0.86,
    ropa: { color: '#475569', color2: '#e2e8f0', patron: 'chaleco' },
    pelo: 'largo',
    colorPelo: '#3b281c',
    pestanas: true,
  },
  rescatista1: {
    altura: 1.76,
    ancho: 0.94,
    ropa: { color: '#dc2626', color2: '#fef08a', patron: 'chaleco' },
    sombrero: 'casco_obra',
  },
  rescatista2: {
    altura: 1.74,
    ancho: 0.92,
    ropa: { color: '#f97316', color2: '#fff7ed', patron: 'chaleco' },
    sombrero: 'casco_obra',
  },
  juez1: {
    altura: 1.78,
    ancho: 0.94,
    ropa: { color: '#0f172a', color2: '#f2c230', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'corto',
    colorPelo: '#cbd5e1',
    cejas: 'gruesas',
  },
  juez2: {
    altura: 1.76,
    ancho: 0.92,
    ropa: { color: '#1e3a6e', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'corto',
    colorPelo: '#64748b',
  },
  perito: {
    altura: 1.74,
    ancho: 0.9,
    ropa: { color: '#5c4028', color2: '#f6f1e4', patron: 'chaleco' },
    sombrero: 'sombrero',
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    esquinaArroyo,
    retiro1992,
    corteSuprema,
    despachoCausa,
    tripleFrontera,
  },
  reparto,
  planos: [
    // Acto 1 · (0–7 s) Pregunta inicial: esquina de Arroyo y Suipacha, columnas rotas y silencio (base de portada)
    {
      plato: 'esquinaArroyo',
      de: 0,
      camara: [
        { pos: [0, 1.85, 2.0], mira: [0, 1.5, -5.0], focal: 28 },
        { t: 2.0, pos: [0.15, 1.9, 1.2], mira: [0, 1.55, -5.2], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        ciudadano1: { en: 'ciudadano1', mira: 'fondo', pose: 'abajo', expresion: 'triste' },
        ciudadano2: { en: 'ciudadano2', mira: 'fondo', pose: 'abajo', expresion: 'triste' },
      },
      efectos: [
        { tipo: 'humo', en: [0, 1.5, -8.5], t: 0.2, dur: 6.5, escala: 1.5 },
      ],
    },

    // Acto 2 · (7–14 s) Contexto: 17 de marzo de 1992 en Retiro, emergencia y rescatistas
    {
      plato: 'retiro1992',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.9], mira: [0, 1.45, -4.8], focal: 28 },
        { t: 9.2, pos: [-0.2, 1.9, 1.15], mira: [0, 1.5, -4.8], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        rescatista1: { en: 'rescatista1', mira: 'der', pose: 'senalar', expresion: 'serio' },
        rescatista2: { en: 'rescatista2', mira: 'izq', pose: 'sostener', expresion: 'nervioso', objeto: 'lupa' },
      },
      efectos: [
        { tipo: 'humo', en: [0, 1.8, -8.8], t: 7.2, dur: 6.5, escala: 1.5 },
      ],
    },

    // Acto 3 · (14–21 s) Primera pista: competencia originaria de la Corte Suprema
    {
      plato: 'corteSuprema',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.9, 1.8], mira: [0, 1.55, -4.6], focal: 28 },
        { t: 16.5, pos: [0.15, 1.95, 1.1], mira: [0, 1.6, -4.8], focal: 30, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        juez2: { en: 'juez1', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'libro' },
        juez1: { en: 'juez2', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'martillo' },
        ciudadano1: { en: 'juez3', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'pergamino' },
      },
      efectos: [],
    },

    // Acto 4 · (21–28 s) Nueva pregunta: ¿cómo es posible que nunca haya llegado a juicio oral?
    {
      plato: 'despachoCausa',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.4], mira: [0, 1.45, -4.0], focal: 29 },
        { t: 23.2, pos: [0, 1.85, 0.7], mira: [0, 1.5, -4.2], focal: 32, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        juez1: { en: 'juez', mira: 'frente', pose: 'pensar', expresion: 'pensativo', objeto: 'pergamino' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'juez1', ancla: 'cabeza', t: 22.0, dur: 5.2, escala: 1.0 },
      ],
    },

    // Acto 5 · (28–35 s) Revelación: hipótesis enfrentadas, peritajes y Triple Frontera
    {
      plato: 'tripleFrontera',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.75, 1.3], mira: [0, 1.45, -4.0], focal: 29 },
        { t: 30.5, pos: [0.2, 1.75, 0.75], mira: [0, 1.45, -4.0], focal: 31, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        perito: { en: 'perito1', mira: 'der', pose: 'senalar', expresion: 'sospecha', objeto: 'lupa' },
        juez2: { en: 'perito2', mira: 'izq', pose: 'pensar', expresion: 'serio', objeto: 'pergamino' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'perito', ancla: 'cabeza', t: 29.5, dur: 4.5, escala: 0.95 },
      ],
    },

    // Acto 6 · (35–42 s) Giro final: fallo de 1999 y parálisis hacia los responsables (Corte al atardecer)
    {
      plato: 'corteSuprema',
      luz: 'dorado',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.2, 1.9, 1.8], mira: [0, 1.55, -4.6], focal: 28 },
        { t: 37.5, pos: [0.2, 1.95, 1.1], mira: [0, 1.6, -4.8], focal: 30, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        juez1: { en: 'juez2', mira: 'frente', pose: 'alto', expresion: 'serio', objeto: 'martillo' },
        juez2: { en: 'juez1', mira: 'der', pose: 'encoger', expresion: 'triste' },
      },
      efectos: [],
    },

    // Acto 7 · (42–49 s) Cierre sobrio: esquina de Arroyo y Suipacha de noche, memoria de las víctimas
    {
      plato: 'esquinaArroyo',
      luz: 'noche',
      de: 42,
      transicion: { tipo: 'fundido', dur: 0.45 },
      camara: [
        { pos: [0, 1.85, 1.8], mira: [0, 1.5, -5.2], focal: 29 },
        { t: 43.0, pos: [0, 2.2, 3.2], mira: [0, 1.65, -5.8], focal: 26, mov: 'suave', dur: 5.5 },
      ],
      actores: {
        ciudadano2: { en: 'centro', mira: 'fondo', pose: 'abajo', expresion: 'triste' },
      },
      efectos: [],
    },
  ],
});
