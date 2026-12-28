// Video 48 · «La fotografía de José Luis Cabezas en Pinamar (1996–1997)» — 7 actos 3D (49 s) en estilo Crónicas Arg
import { crearCorto } from './motor/src/motor.js';
import playaPinamar from './platos/playa_pinamar.js';
import oficinaSombras from './platos/oficina_sombras.js';
import logisticaNoventa from './platos/logistica_noventa.js';
import kioscoTapa from './platos/kiosco_tapa.js';
import plazaPrensa from './platos/plaza_prensa.js';

const reparto = {
  fotografo: {
    altura: 1.75,
    ancho: 0.92,
    ropa: { color: '#2b5f8f', color2: '#f6f1e4', patron: 'chaleco' },
    pelo: 'corto',
    colorPelo: '#3b281c',
    bigote: 'fino',
    colorBarba: '#3b281c',
  },
  empresario: {
    altura: 1.78,
    ancho: 0.96,
    ropa: { color: '#1e293b', color2: '#e2e8f0', patron: 'traje', cuello: '#f1f5f9' },
    pelo: 'corto',
    colorPelo: '#475569',
    cejas: 'gruesas',
  },
  guardia: {
    altura: 1.82,
    ancho: 1.0,
    ropa: { color: '#0f172a', color2: '#94a3b8', patron: 'traje' },
    pelo: 'corto',
    colorPelo: '#1e293b',
  },
  politico: {
    altura: 1.76,
    ancho: 0.92,
    ropa: { color: '#334155', color2: '#f2c230', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'tupe',
    colorPelo: '#64748b',
  },
  vecino: {
    altura: 1.72,
    ancho: 0.9,
    ropa: { color: '#38a1e8', color2: '#f6f1e4', patron: 'franjas' },
    sombrero: 'boina',
  },
  periodista: {
    altura: 1.72,
    ancho: 0.88,
    ropa: { color: '#c95b3c', color2: '#f6f1e4', patron: 'chaleco' },
    pelo: 'largo',
    colorPelo: '#3b281c',
    pestanas: true,
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    playaPinamar,
    oficinaSombras,
    logisticaNoventa,
    kioscoTapa,
    plazaPrensa,
  },
  reparto,
  planos: [
    // Acto 1 · (0–7 s) Pregunta inicial: playa de Pinamar al atardecer (también base de portada)
    {
      plato: 'playaPinamar',
      de: 0,
      camara: [
        { pos: [0, 1.85, 2.0], mira: [0, 1.45, -4.6], focal: 28 },
        { t: 2.0, pos: [0.15, 1.85, 1.2], mira: [0, 1.45, -4.6], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        fotografo: { en: 'fotografo', mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'lupa' },
        empresario: { en: 'empresario', mira: 'fondo', pose: 'cruzados', expresion: 'serio' },
      },
      efectos: [
        { tipo: 'destello', actor: 'fotografo', ancla: 'manoDer', t: 2.2, dur: 0.7, escala: 1.2 },
      ],
    },

    // Acto 2 · (7–14 s) Contexto: años 90, empresario influyente del que casi nadie conocía el rostro
    {
      plato: 'oficinaSombras',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.35], mira: [0, 1.45, -4.0], focal: 29 },
        { t: 9.2, pos: [-0.2, 1.85, 0.85], mira: [0, 1.45, -4.0], focal: 31, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        empresario: { en: 'empresario', mira: 'fondo', pose: 'cruzados', expresion: 'serio' },
        guardia: { en: 'guardaespaldas', mira: 'izq', pose: 'alto', expresion: 'serio' },
      },
      efectos: [
        { tipo: 'interrogacion', actor: 'empresario', ancla: 'cabeza', t: 8.2, dur: 5.0, escala: 0.95 },
      ],
    },

    // Acto 3 · (14–21 s) Primera pista: empresas de correos, logística y vínculos políticos
    {
      plato: 'logisticaNoventa',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.8], mira: [0, 1.45, -4.5], focal: 28 },
        { t: 16.5, pos: [0.25, 1.85, 1.15], mira: [0, 1.45, -4.5], focal: 30, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        empresario: { en: 'empresario', mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'maletin' },
        politico: { en: 'politico', mira: 'izq', pose: 'ofrecer', expresion: 'serio', objeto: 'pergamino' },
      },
      efectos: [],
      alFotograma(t, { piezas }) {
        if (piezas.camion) {
          const k = Math.max(0, Math.min(1, (t - 14.5) / 6.0));
          piezas.camion.position.x = -2.6 + k * 4.0;
        }
      },
    },

    // Acto 4 · (21–28 s) Nueva pregunta: el día en que un periodista logra fotografiarlo en la costa
    {
      plato: 'playaPinamar',
      luz: 'dia',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.2, 1.85, 1.9], mira: [0, 1.45, -4.5], focal: 29 },
        { t: 23.2, pos: [0.15, 1.85, 1.05], mira: [0.2, 1.45, -4.6], focal: 32, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        fotografo: { en: 'fotografo', mira: 'der', pose: 'senalar', expresion: 'serio', objeto: 'lupa' },
        empresario: { en: 'empresario', mira: 'izq', pose: 'alto', expresion: 'sorpresa' },
      },
      efectos: [
        { tipo: 'destello', actor: 'fotografo', ancla: 'manoDer', t: 24.5, dur: 0.7, escala: 1.3 },
        { tipo: 'exclamacion', actor: 'empresario', ancla: 'cabeza', t: 24.7, dur: 2.8, escala: 1.0 },
      ],
    },

    // Acto 5 · (28–35 s) Revelación: verano de 1996, Cabezas retrata a Yabrán y la foto llega a la tapa de Noticias
    {
      plato: 'kioscoTapa',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.7], mira: [0, 1.45, -4.4], focal: 29 },
        { t: 30.5, pos: [0.2, 1.85, 1.05], mira: [0, 1.45, -4.4], focal: 31, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        fotografo: { en: 'fotografo', mira: 'der', pose: 'ofrecer', expresion: 'serio', objeto: 'pergamino' },
        vecino: { en: 'vecino', mira: 'izq', pose: 'abrir', expresion: 'sorpresa', objeto: 'pergamino' },
      },
      efectos: [
        { tipo: 'exclamacion', actor: 'vecino', ancla: 'cabeza', t: 29.5, dur: 4.5, escala: 0.95 },
      ],
    },

    // Acto 6 · (35–42 s) Giro final: enero de 1997, crimen en Pinamar y símbolo de la libertad de prensa
    {
      plato: 'plazaPrensa',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.9], mira: [0, 1.5, -4.8], focal: 28 },
        { t: 37.5, pos: [0, 1.9, 1.15], mira: [0, 1.55, -5.0], focal: 30, mov: 'suave', dur: 4.1 },
      ],
      actores: {
        vecino: { en: 'periodista1', mira: 'frente', pose: 'sostener', expresion: 'triste', objeto: 'lupa' },
        periodista: { en: 'periodista2', mira: 'frente', pose: 'arriba', expresion: 'serio', objeto: 'pergamino' },
        politico: { en: 'periodista3', mira: 'frente', pose: 'abajo', expresion: 'triste' },
      },
      efectos: [],
    },

    // Acto 7 · (42–49 s) Cierre sobrio: la playa de Pinamar de noche bajo la luna
    {
      plato: 'playaPinamar',
      luz: 'noche',
      de: 42,
      transicion: { tipo: 'fundido', dur: 0.45 },
      camara: [
        { pos: [0, 1.85, 1.8], mira: [0, 1.5, -5.2], focal: 29 },
        { t: 43.0, pos: [0, 2.2, 3.2], mira: [0, 1.65, -5.8], focal: 26, mov: 'suave', dur: 5.5 },
      ],
      actores: {},
      efectos: [],
    },
  ],
});
