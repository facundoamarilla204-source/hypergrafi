// Video 46 · «El nazi oculto en San Fernando: el caso Eichmann» — 8 planos 3D (56 s) en estilo Crónicas Arg
import { crearCorto } from './motor/src/motor.js';
import calleGaribaldi from './platos/calle_garibaldi.js';
import puerto1950 from './platos/puerto_1950.js';
import paradaFabrica from './platos/parada_fabrica.js';
import despachoPista from './platos/despacho_pista.js';
import vigilanciaNoche from './platos/vigilancia_noche.js';
import puestoFlores from './platos/puesto_flores.js';

const reparto = {
  klement: {
    altura: 1.75,
    ancho: 0.88,
    ropa: { color: '#475569', color2: '#e2e8f0', patron: 'traje', cuello: '#f1f5f9' },
    pelo: 'calvo',
    cejas: 'gruesas',
  },
  vecino1: {
    altura: 1.72,
    ancho: 0.9,
    ropa: { color: '#38a1e8', color2: '#f6f1e4', patron: 'franjas' },
    sombrero: 'boina',
  },
  vecino2: {
    altura: 1.68,
    ancho: 0.86,
    ropa: { color: '#c95b3c', color2: '#f6f1e4', patron: 'chaleco' },
    pelo: 'largo',
    colorPelo: '#3b281c',
    pestanas: true,
  },
  oficial: {
    altura: 1.78,
    ancho: 0.94,
    ropa: { color: '#1e3a6e', color2: '#f2c230', patron: 'botones', cinturon: '#1e293b' },
    sombrero: 'policia',
    bigote: 'fino',
    colorBarba: '#334155',
  },
  hermann: {
    altura: 1.72,
    ancho: 0.92,
    ropa: { color: '#5c4028', color2: '#f6f1e4', patron: 'chaleco' },
    pelo: 'corto',
    colorPelo: '#cbd5e1',
    barba: 'corta',
    colorBarba: '#cbd5e1',
  },
  agente1: {
    altura: 1.78,
    ancho: 0.92,
    ropa: { color: '#1e293b', color2: '#94a3b8', patron: 'traje', cuello: '#e2e8f0' },
    sombrero: 'sombrero',
    cejas: 'gruesas',
  },
  agente2: {
    altura: 1.76,
    ancho: 0.9,
    ropa: { color: '#0f172a', color2: '#cbd5e1', patron: 'traje', cuello: '#e2e8f0' },
    sombrero: 'sombrero',
  },
};

crearCorto({
  duracion: 56,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    calleGaribaldi,
    puerto1950,
    paradaFabrica,
    despachoPista,
    vigilanciaNoche,
    puestoFlores,
  },
  reparto,
  planos: [
    // 1 · (0–7 s) Calle Garibaldi en San Fernando: Klement pasa desapercibido entre vecinos (también base de portada)
    {
      plato: 'calleGaribaldi',
      de: 0,
      camara: [
        { pos: [0, 1.85, 1.9], mira: [0, 1.45, -4.5], focal: 28 },
        { t: 2.0, pos: [0.15, 1.85, 1.2], mira: [0, 1.45, -4.5], focal: 30, mov: 'suave', dur: 4.6 },
      ],
      actores: {
        klement: { en: 'klement', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'maletin' },
        vecino1: { en: 'vecino1', mira: 'der', pose: 'saludar', expresion: 'contento', objeto: 'taza' },
        vecino2: { en: 'vecino2', mira: 'izq', pose: 'saludar', expresion: 'neutro' },
      },
      efectos: [],
    },

    // 2 · (7–14 s) 1950: Llegada a la Argentina con documentos falsos a nombre de Ricardo Klement
    {
      plato: 'puerto1950',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.7], mira: [0, 1.45, -4.2], focal: 29 },
        { t: 9.2, pos: [-0.2, 1.85, 1.0], mira: [0, 1.45, -4.2], focal: 31, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        klement: { en: 'klement', mira: 'der', pose: 'ofrecer', expresion: 'serio', objeto: 'pergamino' },
        oficial: { en: 'oficial', mira: 'izq', pose: 'pensar', expresion: 'neutro', objeto: 'lupa' },
      },
      efectos: [],
    },

    // 3 · (14–21 s) Rutina diaria: fábrica automotriz y colectivo 203 hacia San Fernando
    {
      plato: 'paradaFabrica',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.9], mira: [0, 1.45, -4.5], focal: 28 },
        { t: 16.5, pos: [0.25, 1.85, 1.2], mira: [0, 1.45, -4.5], focal: 30, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        klement: { en: 'klement', mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'maletin' },
        vecino1: { en: 'vecino', mira: 'izq', pose: 'abajo', expresion: 'aburrido' },
      },
      efectos: [],
      alFotograma(t, { piezas }) {
        if (piezas.colectivo) {
          const k = Math.max(0, Math.min(1, (t - 14.5) / 6.0));
          piezas.colectivo.position.x = -3.0 + k * 4.2;
        }
      },
    },

    // 4 · (21–28 s) La pista que lo delató: sospecha de Lothar Hermann y aviso a las autoridades
    {
      plato: 'despachoPista',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.75, 1.3], mira: [0, 1.45, -4.0], focal: 29 },
        { t: 23.8, pos: [-0.2, 1.75, 0.75], mira: [0, 1.45, -4.2], focal: 31, mov: 'suave', dur: 3.9 },
      ],
      actores: {
        hermann: {
          en: 'hermann',
          mira: 'der',
          pose: 'senalar',
          expresion: 'sospecha',
          objeto: 'lupa',
          habla: true,
          acciones: [{ t: 24.8, pose: 'ofrecer', expresion: 'serio' }],
        },
        agente1: { en: 'contacto', mira: 'izq', pose: 'sostener', expresion: 'sorpresa', objeto: 'pergamino' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'hermann', ancla: 'cabeza', t: 21.6, dur: 3.0, escala: 0.95 },
        { tipo: 'exclamacion', actor: 'agente1', ancla: 'cabeza', t: 24.8, dur: 2.8, escala: 0.95 },
      ],
    },

    // 5 · (28–35 s) Mayo de 1960: equipo secreto del Mossad vigilando en Buenos Aires
    {
      plato: 'vigilanciaNoche',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.8], mira: [0, 1.45, -4.2], focal: 29 },
        { t: 30.5, pos: [0.2, 1.85, 1.1], mira: [0, 1.45, -4.2], focal: 31, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        agente1: { en: 'esquina1', mira: 'der', pose: 'sostener', expresion: 'sospecha', objeto: 'lupa' },
        agente2: { en: 'esquina2', mira: 'izq', pose: 'pensar', expresion: 'serio', objeto: 'pergamino' },
      },
      efectos: [],
    },

    // 6 · (35–42 s) Confirmación de identidad: comprando flores en su aniversario real
    {
      plato: 'puestoFlores',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.7], mira: [0, 1.45, -4.2], focal: 29 },
        { t: 37.5, pos: [0.25, 1.85, 1.05], mira: [0, 1.45, -4.2], focal: 31, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        klement: { en: 'klement', mira: 'izq', pose: 'sostener', expresion: 'neutro', objeto: 'bolsa' },
        agente1: { en: 'agente', mira: 'izq', pose: 'senalar', expresion: 'sorpresa', objeto: 'lupa' },
      },
      efectos: [
        { tipo: 'exclamacion', actor: 'agente1', ancla: 'cabeza', t: 37.0, dur: 4.2, escala: 1.0 },
      ],
    },

    // 7 · (42–49 s) Noche del 11 de mayo de 1960: interceptación al bajar del colectivo
    {
      plato: 'vigilanciaNoche',
      de: 42,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.7], mira: [0, 1.45, -4.2], focal: 29 },
        { t: 44.2, pos: [0, 1.85, 0.95], mira: [0, 1.45, -4.2], focal: 32, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        klement: {
          en: 'klement',
          mira: 'frente',
          pose: 'alto',
          expresion: 'miedo',
          acciones: [{ t: 44.5, tiembla: 0.7, dur: 4.0 }],
        },
        agente1: { en: 'agente1', mira: 'der', pose: 'senalar', expresion: 'serio' },
        agente2: { en: 'agente2', mira: 'izq', pose: 'alto', expresion: 'serio' },
      },
      efectos: [
        { tipo: 'exclamacion', actor: 'klement', ancla: 'cabeza', t: 42.6, dur: 3.0, escala: 1.0 },
        { tipo: 'sudor', actor: 'klement', ancla: 'cabeza', t: 43.2, dur: 5.0, escala: 0.95 },
      ],
    },

    // 8 · (49–56 s) Cierre sobrio: la casa vacía de calle Garibaldi bajo la noche del conurbano
    {
      plato: 'calleGaribaldi',
      luz: 'noche',
      de: 49,
      transicion: { tipo: 'fundido', dur: 0.45 },
      camara: [
        { pos: [0, 1.85, 1.8], mira: [0, 1.5, -5.5], focal: 29 },
        { t: 50.0, pos: [0, 2.15, 3.2], mira: [0, 1.65, -6.0], focal: 26, mov: 'suave', dur: 5.5 },
      ],
      actores: {},
      efectos: [],
    },
  ],
});
