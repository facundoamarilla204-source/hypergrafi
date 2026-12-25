// Video 37 · «¿Por qué la Navidad es roja?» — 6 escenas 3D anim-cartoon (35.7 s)
import { crearCorto } from './motor/src/motor.js';
import navidadNoche from './platos/navidad_noche.js';
import tallerAntiguo from './platos/taller_antiguo.js';
import quiosco1880 from './platos/quiosco_1880.js';
import estudio1931 from './platos/estudio_1931.js';
import calleCarteles from './platos/calle_carteles.js';
import escenarioOficial from './platos/escenario_oficial.js';

crearCorto({
  duracion: 35.7,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    navidadNoche,
    tallerAntiguo,
    quiosco1880,
    estudio1931,
    calleCarteles,
    escenarioOficial,
  },
  reparto: {
    curioso: {
      ancho: 0.92,
      altura: 1.72,
      ropa: { color: '#2b7de9', color2: '#ffd23f', patron: 'franjas', cinturon: '#2b2227' },
      sombrero: 'gorro',
      colorPelo: '#3b2618',
      cejas: 'normal',
    },
    santaVerde: {
      cuerpo: 'tunica',
      ancho: 1.15,
      altura: 1.78,
      ropa: { color: '#248c46', color2: '#f4efe6', patron: 'banda', cinturon: '#4a3020' },
      sombrero: 'gorro',
      barba: 'larga',
      colorBarba: '#f5f5f8',
      cejas: 'gruesas',
    },
    santaAzul: {
      cuerpo: 'tunica',
      ancho: 1.15,
      altura: 1.78,
      ropa: { color: '#2b6cb0', color2: '#f4efe6', patron: 'banda', cinturon: '#4a3020' },
      sombrero: 'gorro',
      barba: 'larga',
      colorBarba: '#f5f5f8',
      cejas: 'gruesas',
    },
    santaVioleta: {
      cuerpo: 'tunica',
      ancho: 1.15,
      altura: 1.78,
      ropa: { color: '#7b2d8e', color2: '#f4efe6', patron: 'banda', cinturon: '#4a3020' },
      sombrero: 'gorro',
      barba: 'larga',
      colorBarba: '#f5f5f8',
      cejas: 'gruesas',
    },
    santaRojo: {
      cuerpo: 'tunica',
      ancho: 1.28,
      altura: 1.85,
      ropa: { color: '#e01e2b', color2: '#ffffff', patron: 'banda', cinturon: '#14141c' },
      sombrero: 'gorro',
      barba: 'larga',
      colorBarba: '#ffffff',
      cejas: 'gruesas',
    },
    ilustrador: {
      ancho: 0.94,
      altura: 1.74,
      ropa: { color: '#c87d32', color2: '#f6eedb', patron: 'delantal', cinturon: '#4a3020' },
      sombrero: 'boina',
      gafas: 'redondas',
      bigote: 'fino',
      colorPelo: '#4a3020',
      cejas: 'normal',
    },
  },
  planos: [
    // 1 · (0.0 – 6.2 s) Stickman sorprendido frente al árbol y la botella roja gigante
    {
      plato: 'navidadNoche',
      de: 0,
      camara: [
        { a: ['curioso', 'botella'], plano: 'entero', lado: -10, altura: 4, focal: 34, desplaza: [0, -0.06] },
        { t: 3.1, a: 'curioso', plano: 'medio', lado: -14, focal: 42, desplaza: [0, -0.05] },
      ],
      actores: {
        curioso: {
          en: 'prota',
          mira: 'der',
          pose: 'arriba',
          expresion: 'sorpresa',
          acciones: [
            { t: 0.5, bote: true },
            { t: 3.2, pose: 'pensar', expresion: 'sospecha', bote: true },
          ],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0.85, 1.5, 0.7], t: 0, dur: 6.2, n: 8 },
        { tipo: 'sudor', actor: 'curioso', ancla: 'cabeza', t: 0.4, dur: 2.6, escala: 0.85, desplaza: [0.04, 0.05, 0.05] },
        { tipo: 'interrogacion', sobre: 'curioso', t: 3.2, dur: 2.8, escala: 0.9 },
      ],
    },

    // 2 · (6.2 – 12.2 s) Siglo XIX: tres Papá Noel (verde, azul y violeta) mirándose confundidos
    {
      plato: 'tallerAntiguo',
      de: 6.2,
      transicion: 'barrido',
      camara: [
        { a: ['santaVerde', 'santaAzul', 'santaVioleta'], plano: 'conjunto', lado: 0, altura: 4, focal: 32, desplaza: [0, -0.06] },
        { t: 9.2, a: 'santaAzul', plano: 'americano', lado: 8, focal: 38, desplaza: [0, -0.06] },
      ],
      actores: {
        santaVerde: {
          en: 'santaVerde',
          mira: 'der',
          pose: 'encoger',
          expresion: 'sospecha',
          acciones: [{ t: 8.0, pose: 'senalar', expresion: 'sorpresa', bote: true }],
        },
        santaAzul: {
          en: 'santaAzul',
          mira: 'izq',
          pose: 'rascar',
          expresion: 'pensativo',
          acciones: [
            { t: 7.5, mira: 'der', pose: 'encoger', expresion: 'nervioso', bote: true },
            { t: 9.5, mira: 'izq', pose: 'arriba', expresion: 'sorpresa', bote: true },
          ],
        },
        santaVioleta: {
          en: 'santaVioleta',
          mira: 'izq',
          pose: 'jarras',
          expresion: 'enfado',
          acciones: [{ t: 8.6, pose: 'encoger', expresion: 'sospecha', bote: true }],
        },
      },
      efectos: [
        { tipo: 'interrogacion', sobre: 'santaVerde', t: 6.5, dur: 2.4, escala: 0.85 },
        { tipo: 'interrogacion', sobre: 'santaAzul', t: 7.6, dur: 3.6, escala: 0.9 },
        { tipo: 'sudor', actor: 'santaVioleta', ancla: 'cabeza', t: 8.6, dur: 3.0, escala: 0.8 },
      ],
    },

    // 3 · (12.2 – 17.7 s) Quiosco vintage de 1880 con portada de revista ya en rojo
    {
      plato: 'quiosco1880',
      de: 12.2,
      transicion: 'destello',
      camara: [
        { a: ['revista', 'curioso'], plano: 'entero', lado: 8, altura: 4, focal: 34, desplaza: [0, -0.05] },
        { t: 14.4, a: 'revista', alto: 3.0, lado: 6, altura: 2, focal: 42, desplaza: [0, -0.05] },
      ],
      actores: {
        curioso: {
          en: 'lector',
          mira: 'izq',
          pose: 'senalar',
          expresion: 'sorpresa',
          acciones: [
            { t: 12.2, al: 'corte', bote: true },
            { t: 14.5, pose: 'celebrar', expresion: 'contento', bote: true },
          ],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [-0.35, 1.8, 0.9], t: 12.4, dur: 5.2, n: 8 },
        { tipo: 'exclamacion', sobre: 'curioso', t: 12.4, dur: 1.8, escala: 0.85 },
      ],
    },

    // 4 · (17.7 – 24.2 s) Estudio de 1931 con ilustrador concentrado pintando
    {
      plato: 'estudio1931',
      de: 17.7,
      transicion: 'fundido',
      camara: [
        { a: ['ilustrador', 'caballete'], plano: 'entero', lado: -10, altura: 4, focal: 35, desplaza: [0, -0.06] },
        { t: 21.0, a: 'caballete', alto: 2.6, lado: -8, altura: 2, focal: 44, desplaza: [0, -0.05] },
      ],
      actores: {
        ilustrador: {
          en: 'ilustrador',
          mira: 'der',
          pose: 'ofrecer',
          expresion: 'pensativo',
          acciones: [
            { t: 19.3, pose: 'senalar', expresion: 'contento', bote: true },
            { t: 21.2, pose: 'celebrar', expresion: 'risa', bote: true },
          ],
        },
      },
      efectos: [
        { tipo: 'bombilla', sobre: 'ilustrador', t: 19.3, dur: 1.8, escala: 0.9 },
        { tipo: 'chispas', en: [0.55, 1.8, 0.55], t: 19.5, dur: 4.5, color: '#ffd23f' },
      ],
    },

    // 5 · (24.2 – 30.2 s) Zoom-out dramático: el cartel oficial multiplicándose por la avenida
    {
      plato: 'calleCarteles',
      de: 24.2,
      transicion: 'destello',
      camara: [
        { a: 'cartelPrincipal', alto: 3.8, lado: 0, altura: 2, focal: 42, desplaza: [0, -0.04] },
        { t: 25.4, pos: [0, 3.6, 11.5], mira: [0, 2.2, -5.5], focal: 28, mov: 'suave', dur: 4.4 },
      ],
      actores: {},
      efectos: [
        { tipo: 'brillos', en: [0, 3.2, -0.9], t: 24.2, dur: 5.8, n: 10 },
        { tipo: 'brillos', en: [-4.6, 3.2, -5.2], t: 26.2, dur: 3.8, n: 6 },
        { tipo: 'brillos', en: [4.6, 3.2, -5.2], t: 26.5, dur: 3.5, n: 6 },
      ],
    },

    // 6 · (30.2 – 35.7 s) Los otros colores se alejan al fondo; el rojo queda solo bajo el foco
    {
      plato: 'escenarioOficial',
      de: 30.2,
      transicion: 'barrido',
      sacudidas: [32.4],
      camara: [
        { a: ['santaRojo', 'fondoVerde', 'fondoVioleta'], plano: 'conjunto', lado: 0, altura: 5, focal: 34, desplaza: [0, -0.05] },
        { t: 32.4, a: 'santaRojo', plano: 'americano', lado: -8, altura: 2, focal: 42, desplaza: [0, -0.05] },
      ],
      actores: {
        santaRojo: {
          en: [0, 0.25, 1.3],
          mira: 'der',
          pose: 'jarras',
          expresion: 'orgulloso',
          acciones: [{ t: 32.4, pose: 'celebrar', expresion: 'risa', bote: true }],
        },
        santaVerde: {
          en: 'fondoVerde',
          mira: 'izq',
          espaldas: true,
          pose: 'abajo',
          expresion: 'triste',
          acciones: [{ t: 30.5, anda: [-6.5, 0, -5.5], dur: 2.8 }],
        },
        santaAzul: {
          en: 'fondoAzul',
          mira: 'der',
          espaldas: true,
          pose: 'abajo',
          expresion: 'triste',
          acciones: [{ t: 30.5, anda: [0, 0, -9.0], dur: 2.8 }],
        },
        santaVioleta: {
          en: 'fondoVioleta',
          mira: 'der',
          espaldas: true,
          pose: 'abajo',
          expresion: 'triste',
          acciones: [{ t: 30.5, anda: [6.5, 0, -5.5], dur: 2.8 }],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 1.8, 1.5], t: 32.4, dur: 3.2, n: 12 },
        { tipo: 'notas', junto: 'santaRojo', t: 32.8, dur: 2.4, dir: 1 },
      ],
    },
  ],
});
