// Video 44 · «¿Y si los árboles dejaran de avisarse?» — 7 escenas 3D anim-cartoon (49 s)
import { crearCorto } from './motor/src/motor.js';
import plazaOndas from './platos/plaza_ondas.js';
import redRaices from './platos/red_raices.js';
import plagaCadena from './platos/plaga_cadena.js';
import veranoSequia from './platos/verano_sequia.js';
import ciudadSeca from './platos/ciudad_seca.js';

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    plazaOndas,
    redRaices,
    plagaCadena,
    veranoSequia,
    ciudadSeca,
  },
  reparto: {
    prota: {
      ancho: 0.92,
      altura: 1.72,
      ropa: { color: '#16a34a', color2: '#fef08a', patron: 'franjas' },
      pelo: 'pincho',
      colorPelo: '#2b1f16',
      cejas: 'normal',
    },
    operario: {
      ancho: 0.94,
      altura: 1.74,
      ropa: { color: '#f97316', color2: '#fff7ed', patron: 'chaleco' },
      sombrero: 'casco_obra',
      cejas: 'gruesas',
    },
  },
  planos: [
    // 1 · (0–7 s) Plaza urbana: stickman preocupado junto al árbol con ondas químicas tachadas (también base de portada)
    {
      plato: 'plazaOndas',
      de: 0,
      camara: [
        { pos: [0.0, 2.0, 5.2], mira: [0.0, 1.85, -0.3], focal: 28 },
        { t: 2.6, pos: [0.15, 2.05, 4.7], mira: [0.1, 1.9, -0.3], focal: 30, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        prota: {
          en: 'protaPlaza',
          mira: 'der',
          pose: 'taparse',
          expresion: 'nervioso',
          acciones: [
            { t: 3.0, pose: 'senalar', expresion: 'sorpresa' },
          ],
        },
      },
      efectos: [
        { tipo: 'sudor', en: 'prota', de: 0.4, a: 6.8 },
        { tipo: 'interrogacion', en: 'prota', de: 3.0, a: 6.5 },
      ],
      alFotograma(t, { piezas }) {
        if (piezas.ondasTachadas) {
          piezas.ondasTachadas.visible = true;
          piezas.ondasTachadas.position.y = 2.55 + Math.sin(t * 4.2) * 0.06;
        }
      },
    },

    // 2 · (7–14 s) Red química activa: señales verdes por el aire y por las raíces hacia el árbol vecino
    {
      plato: 'redRaices',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.0, 1.9, 5.8], mira: [0.0, 1.6, -0.5], focal: 27 },
        { t: 9.2, pos: [0.2, 1.85, 5.2], mira: [0.0, 1.6, -0.5], focal: 29, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        prota: {
          en: 'observador',
          mira: 'der',
          pose: 'senalar',
          expresion: 'sorpresa',
          acciones: [{ t: 10.2, pose: 'celebrar', expresion: 'contento' }],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 0.3, -0.4], de: 7.3, a: 13.8 },
        { tipo: 'onda', en: [-1.75, 2.4, -0.5], de: 7.5, a: 13.6 },
      ],
      alFotograma(_t, { piezas }) {
        if (piezas.ondasOk) piezas.ondasOk.visible = true;
        if (piezas.ondasOff) piezas.ondasOff.visible = false;
        if (piezas.redRaices) piezas.redRaices.visible = true;
      },
    },

    // 3 · (14–21 s) Se corta el aviso: el árbol atacado resiste solo y el vecino no se entera
    {
      plato: 'redRaices',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.3 },
      camara: [
        { pos: [0.0, 1.9, 5.6], mira: [0.0, 1.65, -0.5], focal: 28 },
      ],
      sacudidas: [{ t: 14.8, fuerza: 1.1 }],
      actores: {
        prota: {
          en: 'observador',
          mira: 'izq',
          pose: 'taparse',
          expresion: 'miedo',
        },
      },
      efectos: [
        { tipo: 'chispas', en: [0, 2.7, -0.2], de: 14.6, a: 16.5 },
        { tipo: 'sudor', en: 'prota', de: 14.8, a: 20.8 },
      ],
      alFotograma(_t, { piezas }) {
        if (piezas.ondasOk) piezas.ondasOk.visible = false;
        if (piezas.ondasOff) piezas.ondasOff.visible = true;
        if (piezas.redRaices) piezas.redRaices.visible = false;
      },
    },

    // 4 · (21–28 s) La plaga avanza en cadena por toda la vereda y plaza
    {
      plato: 'plagaCadena',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.8, 1.95, 5.6], mira: [-0.2, 1.65, -1.0], focal: 27 },
        { t: 23.0, pos: [0.8, 1.95, 5.6], mira: [0.2, 1.65, -1.0], focal: 27, mov: 'suave', dur: 4.4 },
      ],
      actores: {
        prota: {
          en: 'vecinoVereda',
          mira: 'der',
          pose: 'arriba',
          expresion: 'grito',
          acciones: [{ t: 24.0, mira: 'izq', pose: 'taparse', expresion: 'miedo' }],
        },
      },
      efectos: [
        { tipo: 'exclamacion', en: 'prota', de: 21.4, a: 26.8 },
        { tipo: 'humo', en: [-2.1, 2.5, -0.9], de: 21.3, a: 27.8 },
        { tipo: 'humo', en: [0.0, 2.6, -1.2], de: 22.8, a: 27.8 },
        { tipo: 'humo', en: [2.1, 2.5, -0.9], de: 24.4, a: 27.8 },
      ],
    },

    // 5 · (28–35 s) Estrés por sequía y calor de 42°C sin sombra
    {
      plato: 'veranoSequia',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.0, 1.85, 5.4], mira: [0.0, 1.75, -0.7], focal: 28 },
        { t: 30.2, pos: [0.2, 1.8, 4.7], mira: [0.0, 1.75, -0.7], focal: 31, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        prota: {
          en: 'protaCalor',
          mira: 'der',
          pose: 'rascar',
          expresion: 'dolor',
          acciones: [{ t: 30.8, pose: 'taparse', expresion: 'mareado', tiembla: true, dur: 3.5 }],
        },
      },
      efectos: [
        { tipo: 'sudor', en: 'prota', de: 28.3, a: 34.8 },
      ],
    },

    // 6 · (35–42 s) Aire más seco y mantenimiento municipal disparado
    {
      plato: 'ciudadSeca',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.0, 1.95, 5.7], mira: [0.0, 1.75, -1.1], focal: 27 },
        { t: 37.5, pos: [0.25, 1.9, 5.0], mira: [0.0, 1.75, -1.1], focal: 30, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        operario: {
          en: 'operarioPos',
          mira: 'der',
          pose: 'jarras',
          expresion: 'nervioso',
          acciones: [{ t: 37.5, pose: 'rascar', expresion: 'triste' }],
        },
      },
      efectos: [
        { tipo: 'sudor', en: 'operario', de: 35.4, a: 41.8 },
        { tipo: 'polvo', en: [0, 0.2, -1.5], de: 35.5, a: 41.8 },
      ],
    },

    // 7 · (42–49 s) Cierre: vuelta a la plaza tranquila con el árbol sano para BrandOutroCTA
    {
      plato: 'plazaOndas',
      de: 42,
      transicion: { tipo: 'fundido', dur: 0.5 },
      camara: [
        { pos: [-0.2, 1.95, 5.4], mira: [-0.15, 1.8, -0.4], focal: 28 },
        { t: 43.5, pos: [-0.1, 1.95, 4.9], mira: [-0.1, 1.85, -0.4], focal: 30, mov: 'suave', dur: 5.0 },
      ],
      actores: {
        prota: {
          en: 'protaPlaza',
          mira: 'der',
          pose: 'saludar',
          expresion: 'contento',
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0.85, 2.5, -0.2], de: 42.4, a: 48.8 },
      ],
      alFotograma(_t, { piezas }) {
        if (piezas.ondasTachadas) piezas.ondasTachadas.visible = false;
      },
    },
  ],
});
