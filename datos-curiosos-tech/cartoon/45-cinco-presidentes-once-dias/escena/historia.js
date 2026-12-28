// Video 45 · «Cinco presidentes en once días (2001)» — 8 planos 3D (56 s) en estilo Crónicas Arg
import { crearCorto } from './motor/src/motor.js';
import plazaRosada from './platos/plaza_rosada.js';
import azoteaRosada from './platos/azotea_rosada.js';
import despachoSillon from './platos/despacho_sillon.js';
import asambleaCongreso from './platos/asamblea_congreso.js';
import congresoAmanecer from './platos/congreso_amanecer.js';
import leyAcefalia from './platos/ley_acefalia.js';

const reparto = {
  delarua: {
    altura: 1.76,
    ancho: 0.92,
    ropa: { color: '#1e3a6e', color2: '#74c0f4', patron: 'banda', cinturon: '#f2c230' },
    pelo: 'corto',
    colorPelo: '#cbd5e1',
    cejas: 'gruesas',
  },
  puerta: {
    altura: 1.76,
    ancho: 0.94,
    ropa: { color: '#2b4c7e', color2: '#74c0f4', patron: 'banda', cinturon: '#f2c230' },
    pelo: 'corto',
    colorPelo: '#475569',
    bigote: 'fino',
    colorBarba: '#475569',
  },
  saa: {
    altura: 1.78,
    ancho: 0.95,
    ropa: { color: '#1e293b', color2: '#74c0f4', patron: 'banda', cinturon: '#f2c230' },
    pelo: 'tupe',
    colorPelo: '#27272a',
    cejas: 'gruesas',
  },
  camano: {
    altura: 1.75,
    ancho: 0.92,
    ropa: { color: '#334155', color2: '#74c0f4', patron: 'banda', cinturon: '#f2c230' },
    pelo: 'corto',
    colorPelo: '#64748b',
  },
  duhalde: {
    altura: 1.76,
    ancho: 1.0,
    ropa: { color: '#172554', color2: '#74c0f4', patron: 'banda', cinturon: '#f2c230' },
    pelo: 'calvo',
    cejas: 'gruesas',
  },
  legislador1: {
    altura: 1.72,
    ancho: 0.88,
    ropa: { color: '#475569', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'corto',
    colorPelo: '#3f3f46',
  },
  legislador2: {
    altura: 1.72,
    ancho: 0.88,
    ropa: { color: '#64748b', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'largo',
    colorPelo: '#3b281c',
  },
  ciudadano: {
    altura: 1.72,
    ancho: 0.9,
    ropa: { color: '#38a1e8', color2: '#f6f1e4', patron: 'franjas' },
    sombrero: 'boina',
  },
};

crearCorto({
  duracion: 56,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    plazaRosada,
    azoteaRosada,
    despachoSillon,
    asambleaCongreso,
    congresoAmanecer,
    leyAcefalia,
  },
  reparto,
  planos: [
    // 1 · (0–7 s) Plaza de Mayo y Casa Rosada: los 5 mandatarios frente al sillón vacío (también base de portada)
    {
      plato: 'plazaRosada',
      de: 0,
      camara: [
        { pos: [0, 1.85, 2.2], mira: [0, 1.55, -5.2], focal: 28 },
        { t: 2.2, pos: [0.15, 1.9, 1.4], mira: [0, 1.5, -5.2], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        delarua: { en: 'pres1', mira: 'der', pose: 'encoger', expresion: 'preocupado' in {} ? 'nervioso' : 'nervioso' },
        puerta: { en: 'pres2', mira: 'frente', pose: 'pensar', expresion: 'serio' },
        saa: { en: 'pres3', mira: 'frente', pose: 'senalar', expresion: 'serio' },
        camano: { en: 'pres4', mira: 'frente', pose: 'alto', expresion: 'nervioso' },
        duhalde: { en: 'pres5', mira: 'izq', pose: 'cruzados', expresion: 'serio' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'puerta', ancla: 'cabeza', t: 1.5, dur: 4.5, escala: 0.95 },
      ],
    },

    // 2 · (7–14 s) 20 de diciembre: De la Rúa firma la renuncia, helicóptero en la azotea y silla del vice vacía
    {
      plato: 'azoteaRosada',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.2, 1.9, 1.6], mira: [0, 1.5, -4.4], focal: 28 },
        { t: 9.2, pos: [0.35, 2.15, 1.1], mira: [0.2, 1.8, -4.8], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        delarua: {
          en: 'delarua',
          mira: 'der',
          pose: 'sostener',
          expresion: 'triste',
          objeto: 'pergamino',
          acciones: [{ t: 10.2, pose: 'atras', expresion: 'nervioso' }],
        },
      },
      efectos: [
        { tipo: 'sudor', actor: 'delarua', ancla: 'cabeza', t: 7.4, dur: 6.0, escala: 0.9 },
        { tipo: 'interrogacion', en: [1.15, 1.75, -3.9], t: 10.0, dur: 3.8, escala: 1.15 },
      ],
      alFotograma(t, { piezas }) {
        if (piezas.heli) {
          const k = Math.max(0, Math.min(1, (t - 7.5) / 5.5));
          piezas.heli.position.y = 2.9 + k * 2.1;
          piezas.heli.position.x = 0.2 + k * 1.3;
        }
      },
    },

    // 3 · (14–21 s) Ramón Puerta: presidente del Senado asume interinamente por 48 horas
    {
      plato: 'despachoSillon',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.75, 1.2], mira: [0, 1.45, -3.8], focal: 30 },
        { t: 16.5, pos: [0.25, 1.75, 0.7], mira: [0.1, 1.45, -3.8], focal: 32, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        puerta: {
          en: 'presidente',
          mira: 'frente',
          pose: 'llamar',
          expresion: 'serio',
          objeto: 'pergamino',
          habla: true,
          acciones: [{ t: 17.8, pose: 'senalar', expresion: 'nervioso' }],
        },
        legislador1: { en: 'asesor', mira: 'izq', pose: 'pensar', expresion: 'pensativo' },
      },
      efectos: [
        { tipo: 'exclamacion', actor: 'puerta', ancla: 'cabeza', t: 17.8, dur: 2.8, escala: 0.95 },
      ],
    },

    // 4 · (21–28 s) Adolfo Rodríguez Saá: Asamblea, anuncio de default y renuncia a los 7 días
    {
      plato: 'asambleaCongreso',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.95, 1.5], mira: [0, 1.65, -4.4], focal: 28 },
        { t: 23.8, pos: [-0.2, 2.0, 0.9], mira: [0, 1.75, -4.6], focal: 30, mov: 'suave', dur: 3.8 },
      ],
      actores: {
        saa: {
          en: 'saa',
          mira: 'frente',
          pose: 'arriba',
          expresion: 'serio',
          objeto: 'pergamino',
          habla: true,
          acciones: [{ t: 25.0, pose: 'encoger', expresion: 'triste' }],
        },
        legislador1: {
          en: 'dip1',
          mira: 'der',
          pose: 'cruzados',
          expresion: 'sospecha',
          acciones: [{ t: 25.0, mira: 'izq', pose: 'atras', expresion: 'enfado' }],
        },
        legislador2: {
          en: 'dip2',
          mira: 'izq',
          pose: 'pensar',
          expresion: 'sospecha',
          acciones: [{ t: 25.0, mira: 'der', pose: 'atras', expresion: 'triste' }],
        },
      },
      efectos: [
        { tipo: 'sudor', actor: 'saa', ancla: 'cabeza', t: 25.0, dur: 2.8, escala: 0.95 },
      ],
    },

    // 5 · (28–35 s) Eduardo Camaño: asume de urgencia desde Diputados por solo 2 días (luz fría de urgencia)
    {
      plato: 'despachoSillon',
      luz: 'interior_frio',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.25, 1.75, 1.25], mira: [0, 1.45, -3.8], focal: 30 },
        { t: 30.5, pos: [0.15, 1.75, 0.75], mira: [0, 1.45, -3.8], focal: 32, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        camano: {
          en: 'presidente',
          mira: 'frente',
          pose: 'alto',
          expresion: 'nervioso',
          objeto: 'pergamino',
          habla: true,
          acciones: [{ t: 31.8, pose: 'sostener', expresion: 'serio' }],
        },
        legislador2: { en: 'asesor', mira: 'izq', pose: 'senalar', expresion: 'sorpresa' },
      },
      efectos: [
        { tipo: 'sudor', actor: 'camano', ancla: 'cabeza', t: 28.5, dur: 5.5, escala: 0.95 },
        { tipo: 'exclamacion', actor: 'legislador2', ancla: 'cabeza', t: 29.0, dur: 3.5, escala: 0.95 },
      ],
    },

    // 6 · (35–42 s) 1 de enero de 2002: Congreso al amanecer y Eduardo Duhalde (quinto mandatario)
    {
      plato: 'congresoAmanecer',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 2.0], mira: [0, 1.5, -4.5], focal: 28 },
        { t: 37.5, pos: [0, 1.9, 1.3], mira: [0, 1.55, -4.5], focal: 30, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        duhalde: { en: 'duhalde', mira: 'frente', pose: 'jarras', expresion: 'serio', habla: true },
        legislador1: { en: 'ciudadano1', mira: 'der', pose: 'abajo', expresion: 'pensativo' },
        ciudadano: { en: 'ciudadano2', mira: 'izq', pose: 'pensar', expresion: 'serio' },
      },
      efectos: [],
    },

    // 7 · (42–49 s) Mecanismo real: Ley de Acefalía (salto institucional por el Congreso)
    {
      plato: 'leyAcefalia',
      de: 42,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.9, 1.8], mira: [0, 1.55, -4.4], focal: 28 },
        { t: 44.5, pos: [0.1, 1.95, 1.15], mira: [0, 1.6, -4.6], focal: 30, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        puerta: { en: 'senado', mira: 'der', pose: 'senalar', expresion: 'serio', objeto: 'libro' },
        camano: { en: 'diputados', mira: 'der', pose: 'senalar', expresion: 'serio', objeto: 'pergamino' },
        duhalde: { en: 'asamblea', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'bandera' },
      },
      efectos: [
        { tipo: 'bombilla', actor: 'diputados' in {} ? 'camano' : 'camano', ancla: 'cabeza', t: 43.2, dur: 4.5, escala: 0.95 },
      ],
    },

    // 8 · (49–56 s) Cierre sobrio en Plaza de Mayo al atardecer
    {
      plato: 'plazaRosada',
      de: 49,
      transicion: { tipo: 'fundido', dur: 0.45 },
      camara: [
        { pos: [0, 1.9, 1.8], mira: [0, 1.55, -5.5], focal: 29 },
        { t: 50.0, pos: [0, 2.25, 3.2], mira: [0, 1.7, -6.0], focal: 26, mov: 'suave', dur: 5.5 },
      ],
      actores: {
        ciudadano: { en: 'centro', mira: 'fondo', pose: 'pensar', expresion: 'serio' },
      },
      efectos: [],
    },
  ],
});
