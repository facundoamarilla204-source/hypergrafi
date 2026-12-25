// Video 39 (Parte 2) · «La Tregua de Navidad de 1914» — 7 escenas 3D anim-cartoon (50 s)
import { crearCorto } from './motor/src/motor.js';
import { rampa } from './ayudas.js';
import campoTregua from './platos/campo_tregua.js';
import amanecerTregua from './platos/amanecer_tregua.js';

crearCorto({
  duracion: 50,
  palabras: './palabras.json',
  subtitulos: false,
  platos: { campoTregua, amanecerTregua },
  reparto: {
    brit1: {
      ancho: 0.94,
      altura: 1.72,
      ropa: { color: '#9c7c4e', color2: '#6e5230', patron: 'botones', cinturon: '#4a3020', cuello: '#b53939' },
      sombrero: 'casco',
      colorPelo: '#5a3a22',
      cejas: 'normal',
    },
    brit2: {
      ancho: 0.92,
      altura: 1.7,
      ropa: { color: '#8f7044', color2: '#634a2c', patron: 'botones', cinturon: '#4a3020', cuello: '#2b5e4e' },
      sombrero: 'casco',
      bigote: 'fino',
      colorPelo: '#3b2618',
      cejas: 'normal',
    },
    alem1: {
      ancho: 0.95,
      altura: 1.74,
      ropa: { color: '#586270', color2: '#39414d', patron: 'botones', cinturon: '#1f232b', cuello: '#8c2d2d' },
      sombrero: 'yelmo',
      colorPelo: '#3b2618',
      cejas: 'gruesas',
    },
    alem2: {
      ancho: 0.92,
      altura: 1.71,
      ropa: { color: '#4d5663', color2: '#313842', patron: 'botones', cinturon: '#1f232b', cuello: '#c9a032' },
      sombrero: 'yelmo',
      bigote: 'grande',
      colorBarba: '#4a3a2c',
      cejas: 'normal',
    },
  },
  planos: [
    // 1 · (0–7 s) Continuidad exacta del final de Parte 1: se miran y se dan la mano con brillo dorado
    {
      plato: 'campoTregua',
      de: 0,
      multitudes: [],
      camara: [
        { pos: [0, 1.5, 2.5], mira: [0, 1.15, -1.2], focal: 38 },
        { t: 3.2, pos: [0, 1.45, 1.85], mira: [0, 1.15, -1.2], focal: 42, mov: 'suave', dur: 3.2 },
      ],
      actores: {
        brit1: {
          en: 'encuentroBrit',
          mira: 'der',
          pose: 'abajo',
          expresion: 'serio',
          acciones: [{ t: 3.0, anda: [-0.52, 0, -1.2], dur: 1.2 }, { t: 4.0, pose: 'ofrecer', expresion: 'contento', bote: true }],
        },
        alem1: {
          en: 'encuentroAlem',
          mira: 'izq',
          pose: 'abajo',
          expresion: 'serio',
          acciones: [{ t: 3.0, anda: [0.52, 0, -1.2], dur: 1.2 }, { t: 4.0, pose: 'ofrecer', expresion: 'contento', bote: true }],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 1.1, -1.1], t: 3.9, dur: 3.0, n: 10 },
      ],
      alFotograma: (_, { piezas }) => {
        piezas.pelota.visible = false;
        piezas.arcoIzq.visible = false;
        piezas.arcoDer.visible = false;
      },
    },

    // 2 · (7–14 s) Multitud de ambos bandos saliendo y mezclándose en la nieve
    {
      plato: 'campoTregua',
      de: 7,
      transicion: 'barrido',
      multitudes: ['soldadosBrit', 'soldadosAlem'],
      camara: [
        { pos: [0, 2.8, 4.2], mira: [0, 1.2, -2.5], focal: 28 },
        { t: 8.5, pos: [0.5, 2.4, 3.0], mira: [0, 1.1, -2.4], focal: 32, mov: 'suave', dur: 5.0 },
      ],
      actores: {
        brit1: { en: [-0.9, 0, -0.5], mira: 'der', pose: 'saludar', expresion: 'risa', acciones: [{ t: 9.0, pose: 'celebrar', bote: true }] },
        alem1: { en: [0.9, 0, -0.5], mira: 'izq', pose: 'celebrar', expresion: 'risa', acciones: [{ t: 9.5, pose: 'saludar', bote: true }] },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 1.8, -1.5], t: 7.5, dur: 6.0, n: 10 },
      ],
      alFotograma: (_, { piezas }) => {
        piezas.pelota.visible = false;
        piezas.arcoIzq.visible = false;
        piezas.arcoDer.visible = false;
      },
    },

    // 3 · (14–21 s) Intercambio de chocolate y fotos de sus familias emocionados
    {
      plato: 'campoTregua',
      de: 14,
      transicion: 'corte',
      multitudes: ['soldadosBrit', 'soldadosAlem'],
      camara: [
        { pos: [0, 1.45, 2.1], mira: [0, 1.18, -0.6], focal: 42 },
        { t: 17.5, pos: [0.15, 1.45, 1.65], mira: [0, 1.2, -0.6], focal: 46, mov: 'suave', dur: 3.0 },
      ],
      actores: {
        brit1: {
          en: [-0.62, 0, -0.6],
          mira: 'der',
          objeto: 'pergamino',
          pose: 'sostener',
          expresion: 'contento',
          acciones: [{ t: 17.2, expresion: 'risa', bote: true }],
        },
        alem1: {
          en: [0.62, 0, -0.6],
          mira: 'izq',
          objeto: 'taza',
          pose: 'ofrecer',
          expresion: 'contento',
          acciones: [{ t: 17.5, expresion: 'risa', bote: true }],
        },
      },
      efectos: [
        { tipo: 'corazones', en: [0, 2.1, -0.5], t: 16.5, dur: 4.0, n: 5, escala: 0.75 },
      ],
      alFotograma: (_, { piezas }) => {
        piezas.pelota.visible = false;
        piezas.arcoIzq.visible = false;
        piezas.arcoDer.visible = false;
      },
    },

    // 4 · (21–28 s) Sacan una pelota de cuero, arman arcos con cascos y arranca el partido
    {
      plato: 'campoTregua',
      de: 21,
      transicion: 'destello',
      multitudes: [],
      camara: [
        { pos: [0, 1.6, 3.2], mira: [0, 0.9, -1.2], focal: 34 },
        { t: 24.0, pos: [-0.4, 1.45, 2.5], mira: [0, 0.9, -1.2], focal: 38, mov: 'suave', dur: 3.5 },
      ],
      actores: {
        brit1: {
          en: [-1.1, 0, -0.7],
          mira: 'der',
          pose: 'celebrar',
          expresion: 'risa',
          acciones: [{ t: 23.5, anda: [-0.35, 0, -0.7], dur: 1.1 }, { t: 24.7, salta: 0.35 }],
        },
        alem1: {
          en: [1.35, 0, -1.4],
          mira: 'izq',
          pose: 'jarras',
          expresion: 'contento',
          acciones: [{ t: 24.8, pose: 'arriba', expresion: 'risa', bote: true }],
        },
      },
      efectos: [
        { tipo: 'polvo', en: [0, 0, -0.7], t: 24.5, escala: 1.0 },
        { tipo: 'exclamacion', sobre: 'alem1', t: 24.8, dur: 2.0, escala: 0.8 },
      ],
      alFotograma: (tLocal, { piezas }) => {
        const k = rampa(tLocal, 3.4, 5.4);
        piezas.pelota.position.x = k * 1.1;
        piezas.pelota.position.y = Math.sin(k * Math.PI) * 0.85;
        piezas.pelota.position.z = -0.7 - k * 1.4;
      },
    },

    // 5 · (28–35 s) ¡Gol en la nieve! Británicos y alemanes festejan juntos
    {
      plato: 'campoTregua',
      de: 28,
      transicion: 'barrido',
      multitudes: ['soldadosBrit', 'soldadosAlem'],
      sacudidas: [31.2],
      camara: [
        { pos: [0, 1.7, 3.6], mira: [0, 1.1, -1.2], focal: 32 },
        { t: 31.2, pos: [0, 1.6, 2.7], mira: [0, 1.2, -1.2], focal: 38, mov: 'rafaga' },
      ],
      actores: {
        brit1: { en: [-0.95, 0, -1.0], mira: 'der', pose: 'celebrar', expresion: 'risa', acciones: [{ t: 31.2, salta: 0.45 }] },
        alem1: { en: [0.1, 0, -1.15], mira: 'izq', pose: 'celebrar', expresion: 'risa', acciones: [{ t: 31.3, salta: 0.48 }] },
        brit2: { en: [1.15, 0, -0.95], mira: 'izq', pose: 'arriba', expresion: 'risa', acciones: [{ t: 31.4, salta: 0.4 }] },
      },
      efectos: [
        { tipo: 'polvo', en: [0, 0, -1.1], t: 31.1, escala: 1.2 },
        { tipo: 'brillos', en: [0, 2.0, -1.1], t: 31.2, dur: 3.4, n: 12 },
      ],
      alFotograma: (tLocal, { piezas }) => {
        const k = rampa(tLocal, 0.2, 3.2);
        piezas.pelota.position.x = -0.5 + k * 0.5;
        piezas.pelota.position.y = Math.sin(k * Math.PI) * 0.65;
        piezas.pelota.position.z = -0.7 - k * 1.8;
      },
    },

    // 6 · (35–42 s) Amanecer gris frío: vuelven despacio a sus trincheras mirando atrás
    {
      plato: 'amanecerTregua',
      de: 35,
      transicion: 'fundido',
      camara: [
        { pos: [0, 2.0, 3.8], mira: [0, 1.1, -2.4], focal: 32 },
        { t: 36.5, pos: [0, 1.9, 4.4], mira: [0, 1.1, -2.8], focal: 34, mov: 'suave', dur: 5.0 },
      ],
      actores: {
        brit1: {
          en: [-0.9, 0, -1.4],
          mira: 'izq',
          pose: 'abajo',
          expresion: 'triste',
          acciones: [{ t: 35.6, anda: [-2.8, 0, -1.2], dur: 4.5 }, { t: 40.2, mira: 'der', pose: 'saludar', expresion: 'triste' }],
        },
        alem1: {
          en: [0.9, 0, -1.6],
          mira: 'der',
          espaldas: true,
          pose: 'abajo',
          expresion: 'triste',
          acciones: [{ t: 35.6, anda: [2.4, 0, -4.6], dur: 4.5 }, { t: 40.2, espaldas: false, mira: 'izq', pose: 'saludar', expresion: 'triste' }],
        },
      },
      efectos: [],
    },

    // 7 · (42–50 s) Plano final melancólico: la pelota en la nieve junto a la vela dorada encendida
    {
      plato: 'amanecerTregua',
      de: 42,
      transicion: 'fundido',
      camara: [
        { pos: [0, 1.05, 1.85], mira: [0, 0.35, -0.4], focal: 38 },
        { t: 43.0, pos: [0, 0.9, 1.3], mira: [0, 0.32, -0.4], focal: 42, mov: 'suave', dur: 6.5 },
      ],
      actores: {},
      efectos: [
        { tipo: 'brillos', en: [0.35, 0.55, -0.35], t: 42.2, dur: 7.5, n: 8, escala: 0.7 },
      ],
    },
  ],
});
