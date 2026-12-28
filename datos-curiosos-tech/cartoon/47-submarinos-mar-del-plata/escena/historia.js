// Video 47 · «Los submarinos alemanes en Mar del Plata (1945)» — 7 planos 3D (49 s) en estilo Crónicas Arg
import { crearCorto } from './motor/src/motor.js';
import costaMardel from './platos/costa_mardel.js';
import muelleRendicion from './platos/muelle_rendicion.js';
import salaInterrogatorio from './platos/sala_interrogatorio.js';
import costaPatagonia from './platos/costa_patagonia.js';

const reparto = {
  armada1: {
    altura: 1.78,
    ancho: 0.94,
    ropa: { color: '#1e3a6e', color2: '#f2c230', patron: 'botones', cinturon: '#f2c230' },
    sombrero: 'policia',
    bigote: 'fino',
    colorBarba: '#334155',
  },
  armada2: {
    altura: 1.76,
    ancho: 0.92,
    ropa: { color: '#f6f1e4', color2: '#1e3a6e', patron: 'botones', cinturon: '#1e3a6e' },
    sombrero: 'policia',
  },
  capitan: {
    altura: 1.78,
    ancho: 0.92,
    ropa: { color: '#334155', color2: '#cbd5e1', patron: 'traje', cuello: '#e2e8f0' },
    sombrero: 'gorra',
    cejas: 'gruesas',
  },
  marino: {
    altura: 1.74,
    ancho: 0.88,
    ropa: { color: '#475569', color2: '#e2e8f0', patron: 'franjas' },
    sombrero: 'gorra',
  },
  oficialEEUU: {
    altura: 1.8,
    ancho: 0.96,
    ropa: { color: '#3f5a36', color2: '#f2c230', patron: 'botones', cinturon: '#2b3a24' },
    sombrero: 'policia',
    cejas: 'gruesas',
  },
  cronista: {
    altura: 1.75,
    ancho: 0.9,
    ropa: { color: '#5c4028', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    sombrero: 'sombrero',
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    costaMardel,
    muelleRendicion,
    salaInterrogatorio,
    costaPatagonia,
  },
  reparto,
  planos: [
    // 1 · (0–7 s) Costa de Mar del Plata al amanecer: U-530 emergiendo frente a la Armada (base de portada)
    {
      plato: 'costaMardel',
      de: 0,
      camara: [
        { pos: [0, 2.25, 2.2], mira: [0, 1.5, -6.5], focal: 28 },
        { t: 2.0, pos: [0.15, 2.3, 1.3], mira: [0, 1.5, -7.2], focal: 30, mov: 'suave', dur: 4.6 },
      ],
      actores: {
        armada1: { en: 'oficial1', mira: 'der', pose: 'senalar', expresion: 'sorpresa', objeto: 'lupa' },
        armada2: { en: 'oficial2', mira: 'izq', pose: 'alto', expresion: 'sorpresa' },
      },
      efectos: [
        { tipo: 'exclamacion', actor: 'armada1', ancla: 'cabeza', t: 1.8, dur: 4.5, escala: 0.95 },
      ],
      alFotograma(t, { piezas }) {
        if (piezas.submarino) {
          const k = Math.max(0, Math.min(1, t / 4.5));
          piezas.submarino.position.y = -0.35 + k * 0.45;
        }
      },
    },

    // 2 · (7–14 s) 10 de julio de 1945: rendición del U-530 en el muelle de Mar del Plata
    {
      plato: 'muelleRendicion',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.8], mira: [0, 1.45, -4.8], focal: 28 },
        { t: 9.2, pos: [-0.2, 1.85, 1.1], mira: [0, 1.45, -4.8], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        capitan: { en: 'capitan', mira: 'der', pose: 'ofrecer', expresion: 'serio', objeto: 'pergamino' },
        armada1: { en: 'armada', mira: 'izq', pose: 'sostener', expresion: 'serio', objeto: 'bandera' },
      },
      efectos: [],
    },

    // 3 · (14–21 s) Sin torpedos, sin libro de bitácora y respuestas vagas
    {
      plato: 'salaInterrogatorio',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.75, 1.3], mira: [0, 1.45, -4.0], focal: 29 },
        { t: 16.5, pos: [0.2, 1.75, 0.75], mira: [0, 1.45, -4.0], focal: 31, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        armada1: { en: 'oficial', mira: 'der', pose: 'senalar', expresion: 'sospecha', objeto: 'lupa', habla: true },
        capitan: { en: 'marino1', mira: 'izq', pose: 'encoger', expresion: 'nervioso' },
        marino: { en: 'marino2', mira: 'izq', pose: 'cruzados', expresion: 'serio' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'armada1', ancla: 'cabeza', t: 15.0, dur: 5.0, escala: 0.95 },
      ],
    },

    // 4 · (21–28 s) 17 de agosto de 1945: aparece un segundo submarino (U-977) en el mismo puerto
    {
      plato: 'costaMardel',
      luz: 'dorado',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.2, 2.25, 2.2], mira: [0, 1.5, -6.5], focal: 28 },
        { t: 23.5, pos: [0.2, 2.3, 1.2], mira: [0, 1.5, -7.2], focal: 30, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        armada1: { en: 'oficial1', mira: 'der', pose: 'taparse', expresion: 'sorpresa' },
        armada2: { en: 'oficial2', mira: 'izq', pose: 'senalar', expresion: 'sorpresa', objeto: 'lupa' },
      },
      efectos: [
        { tipo: 'exclamacion', actor: 'armada2', ancla: 'cabeza', t: 22.0, dur: 5.0, escala: 1.0 },
      ],
    },

    // 5 · (28–35 s) Entrega a Estados Unidos e interrogatorios durante semanas (luz fría)
    {
      plato: 'salaInterrogatorio',
      luz: 'interior_frio',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.2, 1.75, 1.3], mira: [0, 1.45, -4.0], focal: 29 },
        { t: 30.5, pos: [0.15, 1.75, 0.8], mira: [0, 1.45, -4.0], focal: 31, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        oficialEEUU: { en: 'oficial', mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'pergamino', habla: true },
        capitan: { en: 'marino1', mira: 'izq', pose: 'pensar', expresion: 'nervioso' },
      },
      efectos: [
        { tipo: 'sudor', actor: 'capitan', ancla: 'cabeza', t: 28.8, dur: 5.5, escala: 0.9 },
      ],
    },

    // 6 · (35–42 s) Teorías sobre fugas secretas hacia la Patagonia (noche)
    {
      plato: 'costaPatagonia',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.8], mira: [0, 1.45, -5.0], focal: 28 },
        { t: 37.5, pos: [0.2, 1.9, 1.1], mira: [0, 1.5, -5.5], focal: 30, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        cronista: { en: 'cronista', mira: 'der', pose: 'senalar', expresion: 'pensativo', objeto: 'lupa' },
        marino: { en: 'testigo', mira: 'izq', pose: 'encoger', expresion: 'sospecha' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'cronista', ancla: 'cabeza', t: 36.2, dur: 4.8, escala: 0.95 },
      ],
    },

    // 7 · (42–49 s) Cierre sobrio: puerto de Mar del Plata de noche con el submarino en el agua
    {
      plato: 'costaMardel',
      luz: 'noche',
      de: 42,
      transicion: { tipo: 'fundido', dur: 0.45 },
      camara: [
        { pos: [0, 2.3, 1.8], mira: [0, 1.5, -7.2], focal: 29 },
        { t: 43.0, pos: [0, 2.7, 3.4], mira: [0, 1.6, -7.8], focal: 26, mov: 'suave', dur: 5.5 },
      ],
      actores: {},
      efectos: [],
    },
  ],
});
