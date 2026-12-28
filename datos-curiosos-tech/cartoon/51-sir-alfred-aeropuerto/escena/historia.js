// Video 51 · «Mehran Karimi Nasseri — 18 años en el aeropuerto Charles de Gaulle» — 7 actos 3D (49 s)
import { crearCorto } from './motor/src/motor.js';
import terminalPista from './platos/terminal_pista.js';
import hallCdg from './platos/hall_cdg.js';
import controlMigraciones from './platos/control_migraciones.js';
import puertaSalida from './platos/puerta_salida.js';
import cineY2006 from './platos/cine_y_2006.js';

const reparto = {
  mehran: {
    altura: 1.74,
    ancho: 0.88,
    ropa: { color: '#5c4028', color2: '#e6dfd3', patron: 'chaleco', cuello: '#f6f1e4' },
    pelo: 'rizado',
    colorPelo: '#3b281c',
    bigote: 'grande',
    colorBarba: '#3b281c',
  },
  oficial: {
    altura: 1.78,
    ancho: 0.94,
    ropa: { color: '#1e3a6e', color2: '#f2c230', patron: 'botones', cinturon: '#0f172a' },
    sombrero: 'policia',
    cejas: 'gruesas',
  },
  empleada: {
    altura: 1.68,
    ancho: 0.86,
    ropa: { color: '#38a1e8', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'coleta',
    colorPelo: '#3b281c',
    pestanas: true,
  },
  viajero: {
    altura: 1.75,
    ancho: 0.9,
    ropa: { color: '#475569', color2: '#e2e8f0', patron: 'traje' },
    pelo: 'corto',
    colorPelo: '#27272a',
  },
  abogado: {
    altura: 1.78,
    ancho: 0.92,
    ropa: { color: '#1e293b', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'corto',
    colorPelo: '#64748b',
  },
  asistente: {
    altura: 1.72,
    ancho: 0.88,
    ropa: { color: '#2fa866', color2: '#f6f1e4', patron: 'delantal' },
    pelo: 'corto',
    colorPelo: '#475569',
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    terminalPista,
    hallCdg,
    controlMigraciones,
    puertaSalida,
    cineY2006,
  },
  reparto,
  planos: [
    // Acto 1 · (0–7 s) Paradoja inicial: rodeado de aviones que despegan, Mehran junto al banco rojo (base de portada)
    {
      plato: 'terminalPista',
      de: 0,
      camara: [
        { pos: [0, 1.9, 2.0], mira: [0, 1.55, -5.0], focal: 28 },
        { t: 2.0, pos: [0.15, 1.95, 1.2], mira: [0, 1.6, -5.2], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        mehran: { en: 'mehran', mira: 'frente', pose: 'pensar', expresion: 'pensativo', objeto: 'maletin' },
      },
      efectos: [],
      alFotograma(t, { piezas }) {
        if (piezas.avion) {
          const k = Math.max(0, Math.min(1, t / 6.5));
          piezas.avion.position.x = -3.8 + k * 7.6;
          piezas.avion.position.y = 3.8 + k * 1.4;
        }
      },
    },

    // Acto 2 · (7–14 s) Contexto: 1988, Terminal 1 del aeropuerto Charles de Gaulle en París
    {
      plato: 'hallCdg',
      luz: 'dia',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.7], mira: [0, 1.5, -4.5], focal: 28 },
        { t: 9.2, pos: [-0.2, 1.85, 1.0], mira: [0, 1.5, -4.5], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        mehran: { en: 'mehran', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'maletin' },
        viajero: { en: 'viajero', mira: 'der', pose: 'sostener', expresion: 'neutro', objeto: 'maletin' },
      },
      efectos: [],
    },

    // Acto 3 · (14–21 s) Limbo migratorio: distintas versiones sobre sus documentos, sin papeles válidos
    {
      plato: 'controlMigraciones',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.75, 1.4], mira: [0, 1.45, -4.0], focal: 29 },
        { t: 16.5, pos: [0.2, 1.75, 0.8], mira: [0, 1.45, -4.0], focal: 31, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        mehran: { en: 'mehran', mira: 'der', pose: 'encoger', expresion: 'triste' },
        oficial: { en: 'oficial', mira: 'izq', pose: 'alto', expresion: 'serio', objeto: 'lupa' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'mehran', ancla: 'cabeza', t: 15.2, dur: 5.0, escala: 0.95 },
      ],
    },

    // Acto 4 · (21–28 s) Vida cotidiana: el banco rojo, pertenencias, empleados que lo ayudaban y «Sir Alfred»
    {
      plato: 'hallCdg',
      luz: 'interior_calido',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.1, 1.85, 1.6], mira: [0, 1.5, -4.4], focal: 29 },
        { t: 23.2, pos: [-0.15, 1.85, 0.95], mira: [0, 1.5, -4.4], focal: 31, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        mehran: { en: 'mehran', mira: 'der', pose: 'sostener', expresion: 'contento', objeto: 'libro' },
        empleada: { en: 'empleada', mira: 'izq', pose: 'ofrecer', expresion: 'contento', objeto: 'taza' },
      },
      efectos: [],
    },

    // Acto 5 · (28–35 s) El giro: recibe documentación para regularizarse, pero duda frente a la salida
    {
      plato: 'puertaSalida',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.45], mira: [0, 1.45, -4.2], focal: 29 },
        { t: 30.5, pos: [0.2, 1.85, 0.85], mira: [0, 1.45, -4.2], focal: 31, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        mehran: { en: 'mehran', mira: 'izq', pose: 'pensar', expresion: 'triste' },
        abogado: { en: 'abogado', mira: 'izq', pose: 'ofrecer', expresion: 'serio', objeto: 'pergamino' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'mehran', ancla: 'cabeza', t: 29.5, dur: 4.5, escala: 0.95 },
      ],
    },

    // Acto 6 · (35–42 s) The Terminal (inspiración libre) y salida en 2006 por motivos de salud
    {
      plato: 'cineY2006',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.7], mira: [0, 1.45, -4.5], focal: 29 },
        { t: 37.5, pos: [0.15, 1.85, 1.05], mira: [0, 1.45, -4.5], focal: 31, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        mehran: { en: 'mehran', mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'maletin' },
        asistente: { en: 'asistente', mira: 'izq', pose: 'ofrecer', expresion: 'neutro' },
      },
      efectos: [],
    },

    // Acto 7 · (42–49 s) Cierre sobrio: el banco rojo vacío en la Terminal 1 de noche (12 nov 2022)
    {
      plato: 'terminalPista',
      luz: 'noche',
      de: 42,
      transicion: { tipo: 'fundido', dur: 0.45 },
      camara: [
        { pos: [0, 1.85, 1.8], mira: [0, 1.45, -4.8], focal: 29 },
        { t: 43.0, pos: [0, 2.2, 3.2], mira: [0, 1.55, -5.2], focal: 26, mov: 'suave', dur: 5.5 },
      ],
      actores: {},
      efectos: [],
    },
  ],
});
