// Video 38 (Parte 1) · «La Tregua de Navidad de 1914» — 8 escenas 3D anim-cartoon (54 s)
import { crearCorto } from './motor/src/motor.js';
import tierraDeNadie from './platos/tierra_de_nadie.js';
import trincheraBritanica from './platos/trinchera_britanica.js';
import trincheraAlemana from './platos/trinchera_alemana.js';

crearCorto({
  duracion: 54,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    tierraDeNadie,
    trincheraBritanica,
    trincheraAlemana,
  },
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
    // 1 · (0–7 s) Plano general nocturno en perspectiva: trincheras enfrentadas en la nieve
    {
      plato: 'tierraDeNadie',
      de: 0,
      camara: [
        { pos: [0, 3.6, 10.5], mira: [0, 1.2, -5.5], focal: 28 },
        { t: 1.0, pos: [0, 2.8, 7.6], mira: [0, 1.1, -5.5], focal: 30, mov: 'suave', dur: 5.5 },
      ],
      actores: {
        brit1: { en: [-1.4, 0, 4.4], mira: 'der', espaldas: true, pose: 'sostener', expresion: 'serio' },
        brit2: { en: [1.5, 0, 4.4], mira: 'izq', espaldas: true, pose: 'sostener', expresion: 'serio' },
        alem1: { en: [-1.3, 0, -5.1], mira: 'der', pose: 'sostener', expresion: 'serio' },
        alem2: { en: [1.4, 0, -5.1], mira: 'izq', pose: 'sostener', expresion: 'serio' },
      },
      efectos: [
        { tipo: 'humo', en: [-2.2, 0.5, -2.0], t: 0.5, dur: 6.0, escala: 0.9 },
      ],
    },

    // 2 · (7–14 s) Soldado británico tiritando de frío con taza humeante mirando el silencio
    {
      plato: 'trincheraBritanica',
      de: 7,
      transicion: 'corte',
      camara: [
        { a: 'brit1', plano: 'americano', lado: -12, focal: 40, desplaza: [0, -0.05] },
        { t: 10.5, a: 'brit1', plano: 'medio', lado: -8, focal: 46, desplaza: [0, -0.05] },
      ],
      actores: {
        brit1: {
          en: 'britSolo',
          mira: 'der',
          objeto: 'taza',
          pose: 'sostener',
          expresion: 'nervioso',
          acciones: [
            { t: 7.2, tiembla: 0.7, dur: 3.0 },
            { t: 10.4, expresion: 'sorpresa', bote: true },
          ],
        },
      },
      efectos: [
        { tipo: 'humo', actor: 'brit1', ancla: 'manoDer', t: 7.0, dur: 7.0, escala: 0.35, desplaza: [0, 0.25, 0.1] },
        { tipo: 'interrogacion', sobre: 'brit1', t: 10.6, dur: 2.8, escala: 0.85 },
      ],
    },

    // 3 · (14–21 s) Paneo hacia la trinchera alemana: arbolitos con velas doradas iluminando la nieve
    {
      plato: 'tierraDeNadie',
      de: 14,
      transicion: 'barrido',
      camara: [
        { pos: [-2.8, 2.2, 2.2], mira: [-2.0, 1.5, -6.0], focal: 34 },
        { t: 15.0, pos: [2.2, 2.1, -0.6], mira: [0.4, 1.6, -6.0], focal: 38, mov: 'suave', dur: 5.5 },
      ],
      actores: {
        alem1: { en: [-1.1, 0, -5.0], mira: 'der', pose: 'ofrecer', expresion: 'contento' },
        alem2: { en: [1.3, 0, -5.0], mira: 'izq', pose: 'celebrar', expresion: 'contento' },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 2.1, -5.8], t: 14.2, dur: 6.5, n: 10 },
        { tipo: 'brillos', en: [-2.4, 2.0, -5.8], t: 15.0, dur: 5.5, n: 6 },
        { tipo: 'brillos', en: [2.4, 2.0, -5.8], t: 15.5, dur: 5.0, n: 6 },
      ],
    },

    // 4 · (21–28 s) Dos soldados alemanes cantando "Stille Nacht" con notas musicales doradas
    {
      plato: 'trincheraAlemana',
      de: 21,
      transicion: 'corte',
      camara: [
        { a: ['alem1', 'alem2'], plano: 'entero', lado: 6, altura: 3, focal: 36, desplaza: [0, -0.05] },
        { t: 24.5, a: ['alem1', 'alem2'], plano: 'americano', lado: -6, focal: 42, desplaza: [0, -0.05] },
      ],
      actores: {
        alem1: { en: 'alem1', mira: 'der', pose: 'celebrar', expresion: 'contento', habla: true },
        alem2: { en: 'alem2', mira: 'izq', pose: 'ofrecer', expresion: 'contento', habla: true },
      },
      efectos: [
        { tipo: 'notas', junto: 'alem1', t: 21.3, dur: 6.4, dir: -1, color: '#fbbf24' },
        { tipo: 'notas', junto: 'alem2', t: 22.0, dur: 5.8, dir: 1, color: '#fde68a' },
        { tipo: 'brillos', en: [0, 2.1, -1.2], t: 21.0, dur: 6.8, n: 8 },
      ],
    },

    // 5 · (28–35 s) Trinchera británica: bajan armas y responden cantando "Silent Night"
    {
      plato: 'trincheraBritanica',
      de: 28,
      transicion: 'barrido',
      camara: [
        { a: ['brit1', 'brit2'], plano: 'entero', lado: -8, altura: 3, focal: 36, desplaza: [0, -0.05] },
        { t: 31.5, a: ['brit1', 'brit2'], plano: 'americano', lado: 8, focal: 42, desplaza: [0, -0.05] },
      ],
      actores: {
        brit1: {
          en: 'brit1',
          mira: 'der',
          pose: 'saludar',
          expresion: 'contento',
          habla: true,
          acciones: [{ t: 30.2, pose: 'celebrar', expresion: 'risa', bote: true }],
        },
        brit2: {
          en: 'brit2',
          mira: 'izq',
          pose: 'ofrecer',
          expresion: 'contento',
          habla: true,
          acciones: [{ t: 31.0, pose: 'saludar', bote: true }],
        },
      },
      efectos: [
        { tipo: 'notas', junto: 'brit1', t: 28.4, dur: 6.2, dir: -1, color: '#fde68a' },
        { tipo: 'notas', junto: 'brit2', t: 29.0, dur: 5.8, dir: 1, color: '#fbbf24' },
      ],
    },

    // 6 · (35–42 s) Un soldado británico deja su rifle apoyado y sube hacia la nieve abierta
    {
      plato: 'trincheraBritanica',
      de: 35,
      transicion: 'corte',
      camara: [
        { a: ['brit1', 'rifle'], plano: 'entero', lado: 14, altura: 4, focal: 36, desplaza: [0, -0.05] },
        { t: 38.2, a: 'brit1', plano: 'americano', lado: 8, focal: 40, sigue: true, desplaza: [0, -0.04] },
      ],
      actores: {
        brit1: {
          en: 'britSolo',
          mira: 'izq',
          pose: 'pensar',
          expresion: 'serio',
          acciones: [
            { t: 36.8, mira: 'der', pose: 'abajo', expresion: 'nervioso', bote: true },
            { t: 38.0, anda: 'salida', dur: 3.4 },
          ],
        },
      },
      efectos: [
        { tipo: 'humo', actor: 'brit1', ancla: 'boca', t: 36.5, dur: 2.0, escala: 0.35, desplaza: [0.15, 0, 0.15] },
      ],
    },

    // 7 · (42–48 s) Tensión: el soldado enemigo sale desarmado con las manos arriba y ambos avanzan al centro
    {
      plato: 'tierraDeNadie',
      de: 42,
      transicion: 'destello',
      camara: [
        { pos: [0, 1.9, 4.3], mira: [0, 1.15, -1.6], focal: 30 },
        { t: 44.5, pos: [0, 1.75, 3.6], mira: [0, 1.15, -1.4], focal: 34, mov: 'suave', dur: 3.2 },
      ],
      actores: {
        brit1: {
          en: [-2.1, 0, -0.8],
          mira: 'der',
          pose: 'arriba',
          expresion: 'nervioso',
          acciones: [{ t: 42.6, anda: [-1.05, 0, -1.2], dur: 4.8 }],
        },
        alem1: {
          en: [2.1, 0, -1.6],
          mira: 'izq',
          pose: 'arriba',
          expresion: 'nervioso',
          acciones: [{ t: 42.6, anda: [1.05, 0, -1.2], dur: 4.8 }],
        },
      },
      efectos: [
        { tipo: 'sudor', actor: 'brit1', ancla: 'cabeza', t: 42.5, dur: 3.0, escala: 0.75 },
        { tipo: 'sudor', actor: 'alem1', ancla: 'cabeza', t: 42.8, dur: 3.0, escala: 0.75 },
      ],
    },

    // 8 · (48–54 s) Cara a cara bajo la luna llena en plena Nochebuena
    {
      plato: 'tierraDeNadie',
      de: 48,
      transicion: 'corte',
      camara: [
        { pos: [0, 1.55, 2.8], mira: [0, 1.15, -1.2], focal: 36 },
        { t: 50.8, pos: [0, 1.5, 2.1], mira: [0, 1.15, -1.2], focal: 40, mov: 'suave', dur: 2.8 },
      ],
      actores: {
        brit1: {
          en: [-0.82, 0, -1.2],
          mira: 'der',
          pose: 'abajo',
          expresion: 'serio',
          acciones: [{ t: 50.5, pose: 'ofrecer', expresion: 'contento', bote: true }],
        },
        alem1: {
          en: [0.82, 0, -1.2],
          mira: 'izq',
          pose: 'abajo',
          expresion: 'serio',
          acciones: [{ t: 50.8, pose: 'ofrecer', expresion: 'contento', bote: true }],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 1.8, -1.0], t: 50.5, dur: 3.5, n: 8 },
      ],
    },
  ],
});
