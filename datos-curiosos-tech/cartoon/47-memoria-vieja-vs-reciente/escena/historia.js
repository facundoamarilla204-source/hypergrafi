// Video 47 · «¿Por qué recordás mejor lo viejo que lo reciente?» — 7 escenas + portada (51 s)
import { crearCorto } from './motor/src/motor.js';
import livingCalido from './platos/living_calido.js';
import autopistaCerebro from './platos/autopista_cerebro.js';
import zonaDistraccion from './platos/zona_distraccion.js';
import archivoMente from './platos/archivo_mente.js';
import mesaEdicion from './platos/mesa_edicion.js';

crearCorto({
  duracion: 51,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    livingCalido,
    autopistaCerebro,
    zonaDistraccion,
    archivoMente,
    mesaEdicion,
  },
  reparto: {
    mayor: {
      ancho: 0.98,
      altura: 1.72,
      ropa: { color: '#b45309', color2: '#fde68a', patron: 'chaleco', cinturon: '#4a3020', cuello: '#fff8ec' },
      pelo: 'corto',
      colorPelo: '#cbd5e1',
      gafas: 'redondas',
      bigote: 'grande',
      colorBarba: '#e2e8f0',
      cejas: 'gruesas',
    },
    joven: {
      ancho: 0.9,
      altura: 1.7,
      ropa: { color: '#2563eb', color2: '#fbbf24', patron: 'franjas', cinturon: '#1e293b' },
      pelo: 'pincho',
      colorPelo: '#3b2618',
      cejas: 'normal',
    },
    distraido: {
      ancho: 0.92,
      altura: 1.7,
      ropa: { color: '#64748b', color2: '#94a3b8', patron: 'liso', cinturon: '#334155' },
      pelo: 'flequillo',
      colorPelo: '#334155',
      cejas: 'normal',
    },
  },
  planos: [
    // 1 · (0–7 s) Stickman mayor en el sillón con su mate/taza: 1980 nítido vs ¿qué comí ayer?
    {
      plato: 'livingCalido',
      de: 0,
      camara: [
        { a: ['mayor', 'caja1985'], plano: 'entero', lado: -8, altura: 4, focal: 35, desplaza: [0, -0.05] },
        { t: 3.4, a: 'mayor', plano: 'americano', lado: -12, focal: 42, desplaza: [0, -0.05] },
      ],
      actores: {
        mayor: {
          en: 'abuelo',
          mira: 'der',
          objeto: 'taza',
          pose: 'sostener',
          expresion: 'contento',
          acciones: [{ t: 3.4, pose: 'pensar', expresion: 'sospecha', bote: true }],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [1.05, 1.1, 0.7], t: 0, dur: 7.0, n: 8 },
        { tipo: 'interrogacion', sobre: 'mayor', t: 3.5, dur: 3.2, escala: 0.9 },
      ],
    },

    // 2 · (7–14 s) Curva de reminiscencia (10–30 años): primeras veces con chispas doradas
    {
      plato: 'autopistaCerebro',
      de: 7,
      transicion: 'barrido',
      camara: [
        { a: 'joven', plano: 'entero', lado: -10, altura: 4, focal: 34, desplaza: [0, -0.05] },
        { t: 10.5, a: 'joven', plano: 'americano', lado: 10, focal: 40, desplaza: [0, -0.05] },
      ],
      actores: {
        joven: {
          en: [0, 0, 0.8],
          mira: 'der',
          pose: 'celebrar',
          expresion: 'risa',
          acciones: [
            { t: 8.5, salta: 0.4, expresion: 'contento' },
            { t: 10.6, pose: 'senalar', expresion: 'risa', bote: true },
          ],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 1.8, 0.9], t: 7.2, dur: 6.5, n: 12 },
        { tipo: 'chispas', en: [0, 1.5, 0.9], t: 8.5, dur: 4.0, color: '#fbbf24' },
      ],
    },

    // 3 · (14–21 s) Autopista neuronal iluminada con vinilo y auto clásico
    {
      plato: 'autopistaCerebro',
      de: 14,
      transicion: 'destello',
      camara: [
        { pos: [0.4, 1.8, 4.2], mira: [0, 1.0, -2.5], focal: 32 },
        { t: 15.2, pos: [0.6, 1.5, 2.2], mira: [0.2, 0.9, -1.0], focal: 38, mov: 'suave', dur: 5.2 },
      ],
      actores: {
        mayor: { en: 'prota', mira: 'der', pose: 'senalar', expresion: 'contento', acciones: [{ t: 17.5, pose: 'celebrar', expresion: 'risa', bote: true }] },
      },
      efectos: [
        { tipo: 'brillos', en: [1.05, 1.1, 0.6], t: 14.2, dur: 6.5, n: 10 },
        { tipo: 'notas', junto: 'mayor', t: 16.0, dur: 4.5, dir: -1, color: '#fbbf24' },
      ],
    },

    // 4 · (21–28 s) Memoria reciente: stickman scrolleando el celu en piloto automático
    {
      plato: 'zonaDistraccion',
      de: 21,
      transicion: 'barrido',
      camara: [
        { a: 'distraido', plano: 'entero', lado: 10, altura: 4, focal: 36, desplaza: [0, -0.05] },
        { t: 24.5, a: 'distraido', plano: 'medio', lado: -10, focal: 44, desplaza: [0, -0.05] },
      ],
      actores: {
        distraido: {
          en: 'distraido',
          mira: 'izq',
          objeto: 'telefono',
          pose: 'sostener',
          expresion: 'aburrido',
          acciones: [{ t: 24.4, expresion: 'dormido', inclinacion: 8 }],
        },
      },
      efectos: [
        { tipo: 'zetas', sobre: 'distraido', t: 24.5, dur: 3.2, escala: 0.85 },
        { tipo: 'boletos', en: [0.6, 2.2, 0.6], t: 21.5, dur: 6.0, n: 12 },
      ],
    },

    // 5 · (28–35 s) Archivo cerebral: carpetas nuevas en rojo parpadeante vs cajas antiguas doradas
    {
      plato: 'archivoMente',
      de: 28,
      transicion: 'fundido',
      camara: [
        { pos: [0, 1.8, 3.8], mira: [0, 1.45, -1.2], focal: 34 },
        { t: 30.0, pos: [0.3, 1.7, 2.7], mira: [0, 1.45, -1.2], focal: 38, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        mayor: { en: 'observador', mira: 'der', pose: 'senalar', expresion: 'pensativo' },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 0.9, -0.8], t: 28.5, dur: 6.0, n: 8 },
      ],
    },

    // 6 · (35–42 s) Foto vieja editándose en vivo ("Reconstrucción")
    {
      plato: 'mesaEdicion',
      de: 35,
      transicion: 'corte',
      camara: [
        { a: ['mayor', 'fotoRecuerdo'], plano: 'entero', lado: -8, altura: 3, focal: 36, desplaza: [0, -0.05] },
        { t: 38.2, a: 'fotoRecuerdo', alto: 2.5, lado: -4, focal: 44, desplaza: [0, -0.05] },
      ],
      actores: {
        mayor: {
          en: 'editor',
          mira: 'der',
          pose: 'senalar',
          expresion: 'pillo',
          acciones: [{ t: 37.8, pose: 'frotar', expresion: 'guino', bote: true }],
        },
      },
      efectos: [
        { tipo: 'chispas', en: [0.35, 1.8, 0.45], t: 36.5, dur: 5.0, color: '#fbbf24' },
        { tipo: 'bombilla', sobre: 'mayor', t: 37.8, dur: 2.4, escala: 0.85 },
      ],
      alFotograma: (_, { piezas }) => {
        piezas.mesaBalanza.visible = false;
        piezas.balanza.visible = false;
      },
    },

    // 7 · (42–49 s) Balanza: Repetición + Atención inclinando el plato frente a Rutina distraída
    {
      plato: 'mesaEdicion',
      de: 42,
      transicion: 'barrido',
      camara: [
        { pos: [0, 1.65, 2.8], mira: [0, 1.25, 0.2], focal: 38 },
        { t: 44.5, pos: [0, 1.55, 2.15], mira: [0, 1.25, 0.2], focal: 42, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        mayor: { en: [-1.45, 0, 0.3], mira: 'der', pose: 'ofrecer', expresion: 'orgulloso' },
        distraido: { en: [1.45, 0, 0.3], mira: 'izq', pose: 'encoger', expresion: 'aburrido' },
      },
      efectos: [
        { tipo: 'brillos', en: [-0.45, 1.55, 0.35], t: 42.5, dur: 6.0, n: 8 },
      ],
      alFotograma: (_, { piezas }) => {
        piezas.fotoRecuerdo.visible = false;
      },
    },

    // 8 · (49–51 s) Encuadre dedicado para la portada CoverFrame (stickman mayor + caja 1985 brillante)
    {
      plato: 'livingCalido',
      de: 49,
      transicion: 'corte',
      camara: [
        { a: ['mayor', 'caja1985'], plano: 'entero', lado: -6, altura: 3, focal: 36, desplaza: [0, -0.08] },
      ],
      actores: {
        mayor: { en: 'abuelo', mira: 'der', pose: 'senalar', expresion: 'sorpresa' },
      },
      efectos: [
        { tipo: 'brillos', en: [1.05, 1.1, 0.7], t: 49, dur: 2.0, n: 10 },
      ],
    },
  ],
});
