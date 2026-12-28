// Video 49 · «El atentado a la AMIA (1994)» — 7 actos 3D (49 s) en estilo Crónicas Arg
import { crearCorto } from './motor/src/motor.js';
import callePasteur from './platos/calle_pasteur.js';
import onceRescate from './platos/once_rescate.js';
import tribunalesExpedientes from './platos/tribunales_expedientes.js';
import pasilloOscuro from './platos/pasillo_oscuro.js';
import juicioEscandalo from './platos/juicio_escandalo.js';
import corteInternacional from './platos/corte_internacional.js';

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
  fiscal: {
    altura: 1.76,
    ancho: 0.92,
    ropa: { color: '#1e3a6e', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'corto',
    colorPelo: '#64748b',
    cejas: 'gruesas',
  },
  juez: {
    altura: 1.78,
    ancho: 0.94,
    ropa: { color: '#0f172a', color2: '#f2c230', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'corto',
    colorPelo: '#cbd5e1',
    cejas: 'gruesas',
  },
  imputado: {
    altura: 1.74,
    ancho: 0.9,
    ropa: { color: '#5c4028', color2: '#e2e8f0', patron: 'chaleco' },
    pelo: 'tupe',
    colorPelo: '#27272a',
  },
  policia: {
    altura: 1.78,
    ancho: 0.94,
    ropa: { color: '#1e3a6e', color2: '#f2c230', patron: 'botones', cinturon: '#0f172a' },
    sombrero: 'policia',
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    callePasteur,
    onceRescate,
    tribunalesExpedientes,
    pasilloOscuro,
    juicioEscandalo,
    corteInternacional,
  },
  reparto,
  planos: [
    // Acto 1 · (0–7 s) Pregunta inicial: calle Pasteur 633, columnas rotas y silencio respetuoso (base de portada)
    {
      plato: 'callePasteur',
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
        { tipo: 'humo', en: [0, 1.5, -9.0], t: 0.2, dur: 6.5, escala: 1.6 },
      ],
    },

    // Acto 2 · (7–14 s) Contexto: 18 de julio de 1994 en Once, rescatistas y emergencia
    {
      plato: 'onceRescate',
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

    // Acto 3 · (14–21 s) Primera pista: expedientes, irregularidades y balanza inclinada
    {
      plato: 'tribunalesExpedientes',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.75, 1.3], mira: [0, 1.45, -4.0], focal: 29 },
        { t: 16.5, pos: [0.2, 1.75, 0.75], mira: [0, 1.45, -4.0], focal: 31, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        fiscal: { en: 'investigador', mira: 'der', pose: 'pensar', expresion: 'sospecha', objeto: 'lupa' },
        ciudadano1: { en: 'testigo', mira: 'izq', pose: 'ofrecer', expresion: 'nervioso', objeto: 'pergamino' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'fiscal', ancla: 'cabeza', t: 15.2, dur: 5.0, escala: 0.95 },
      ],
    },

    // Acto 4 · (21–28 s) Nueva pregunta: pasillos oscuros de tribunales — ¿desvío desde el Estado?
    {
      plato: 'pasilloOscuro',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.4], mira: [0, 1.45, -4.0], focal: 29 },
        { t: 23.2, pos: [0, 1.85, 0.7], mira: [0, 1.5, -4.2], focal: 32, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        juez: { en: 'figura', mira: 'fondo', pose: 'cruzados', expresion: 'serio' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'juez', ancla: 'cabeza', t: 22.0, dur: 5.2, escala: 1.0 },
      ],
    },

    // Acto 5 · (28–35 s) Revelación: 2004, primer juicio anulado por pruebas fabricadas y pagos
    {
      plato: 'juicioEscandalo',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.9, 1.5], mira: [0, 1.6, -4.4], focal: 28 },
        { t: 30.5, pos: [-0.2, 1.95, 0.9], mira: [0, 1.65, -4.6], focal: 30, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        juez: { en: 'juez', mira: 'frente', pose: 'alto', expresion: 'serio', objeto: 'martillo' },
        imputado: { en: 'imputado', mira: 'der', pose: 'ofrecer', expresion: 'nervioso', objeto: 'billete' },
        policia: { en: 'policia', mira: 'izq', pose: 'encoger', expresion: 'sorpresa' },
      },
      efectos: [
        { tipo: 'exclamacion', actor: 'policia', ancla: 'cabeza', t: 29.8, dur: 4.2, escala: 0.95 },
      ],
    },

    // Acto 6 · (35–42 s) Giro final: condena por encubrimiento, Corte IDH 2024 y juicio en ausencia 2025
    {
      plato: 'corteInternacional',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.9, 1.8], mira: [0, 1.55, -4.6], focal: 28 },
        { t: 37.5, pos: [0.15, 1.95, 1.1], mira: [0, 1.6, -4.8], focal: 30, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        fiscal: { en: 'juez1', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'libro' },
        juez: { en: 'juez2', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'martillo' },
        ciudadano1: { en: 'juez3', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'pergamino' },
      },
      efectos: [],
    },

    // Acto 7 · (42–49 s) Cierre sobrio: calle Pasteur 633 de noche, memoria de las 85 víctimas
    {
      plato: 'callePasteur',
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
