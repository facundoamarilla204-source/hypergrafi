// Video 42 · «¿Por qué ocurren los espasmos al dormir? (Mioclonías del sueño)» — 8 escenas 3D anim-cartoon (56 s)
import { crearCorto } from './motor/src/motor.js';
import { rampa } from './ayudas.js';
import dormitorioPareja from './platos/dormitorio_pareja.js';
import tableroMioclonias from './platos/tablero_mioclonias.js';
import palancasOff from './platos/palancas_off.js';
import cableChispa from './platos/cable_chispa.js';
import cortoMovete from './platos/corto_movete.js';
import disparadores42 from './platos/disparadores_42.js';

crearCorto({
  duracion: 56,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    dormitorioPareja,
    tableroMioclonias,
    palancasOff,
    cableChispa,
    cortoMovete,
    disparadores42,
  },
  reparto: {
    durmiente: {
      ancho: 0.92,
      altura: 1.72,
      ropa: { color: '#38bdf8', color2: '#e0f2fe', patron: 'rayas' },
      pelo: 'pincho',
      colorPelo: '#2b1f16',
      cejas: 'normal',
    },
    pareja: {
      ancho: 0.88,
      altura: 1.66,
      ropa: { color: '#ec4899', color2: '#fef08a', patron: 'puntos' },
      pelo: 'coleta',
      colorPelo: '#4a2c18',
      pestanas: true,
      cejas: 'normal',
    },
    cerebro: {
      ancho: 0.88,
      altura: 1.56,
      ropa: { color: '#f472b6', color2: '#fdf2f8', patron: 'puntos' },
      sombrero: 'auriculares',
      gafas: 'redondas',
      cejas: 'gruesas',
    },
  },
  planos: [
    // 1 · (0–7 s) Dormitorio nocturno: durmiente Zzz pega sacudidas rápidas mientras pareja lo mira sorprendida
    {
      plato: 'dormitorioPareja',
      de: 0,
      camara: [
        { pos: [0.05, 1.7, 4.6], mira: [0.05, 1.15, -0.75], focal: 27 },
        { t: 3.3, pos: [0.0, 1.65, 4.1], mira: [0.0, 1.18, -0.75], focal: 30, mov: 'suave', dur: 3.0 },
      ],
      sacudidas: [{ t: 2.8, fuerza: 0.9 }, { t: 4.2, fuerza: 1.1 }],
      actores: {
        pareja: {
          en: 'observadorPos',
          mira: 'izq',
          pose: 'pensar',
          expresion: 'neutro',
          acciones: [
            { t: 2.85, pose: 'taparse', expresion: 'sorpresa', salta: 0.2 },
            { t: 4.3, pose: 'senalar', expresion: 'sorpresa' },
          ],
        },
      },
      efectos: [
        { tipo: 'zetas', en: [-1.05, 1.15, -1.0], de: 0.3, a: 6.7 },
        { tipo: 'interrogacion', en: 'pareja', de: 3.0, a: 6.7 },
        { tipo: 'chispas', en: [-0.25, 0.95, -0.75], de: 2.75, a: 3.3 },
        { tipo: 'chispas', en: [0.35, 0.95, -0.85], de: 4.15, a: 4.7 },
      ],
      alFotograma(t, { piezas }) {
        if (piezas.tildeNormal) piezas.tildeNormal.visible = false;
        const d = piezas.durmienteAcostado;
        if (d) {
          const jolt1 = t >= 2.8 && t <= 3.2 ? Math.sin((t - 2.8) * Math.PI / 0.4) * 0.22 : 0;
          const jolt2 = t >= 4.2 && t <= 4.65 ? Math.sin((t - 4.2) * Math.PI / 0.45) * 0.28 : 0;
          d.position.y = jolt1 + jolt2 + Math.sin(t * 2.2) * 0.015;
          d.rotation.z = jolt1 * 0.18 - jolt2 * 0.22;
        }
      },
    },

    // 2 · (7–14 s) Sala de control del cerebro: cartel cian «MIOCLONÍAS DEL SUEÑO»
    {
      plato: 'tableroMioclonias',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.0, 1.75, 4.4], mira: [0.0, 1.65, -1.6], focal: 29 },
        { t: 9.5, pos: [0.25, 1.65, 3.4], mira: [0.0, 1.65, -1.6], focal: 33, mov: 'suave', dur: 3.8 },
      ],
      actores: {
        cerebro: {
          en: 'cerebroCentro',
          mira: 'der',
          pose: 'teclear',
          expresion: 'pensativo',
          acciones: [
            { t: 9.8, pose: 'senalar', expresion: 'contento' },
            { t: 11.8, pose: 'teclear', expresion: 'serio' },
          ],
        },
      },
      efectos: [
        { tipo: 'bombilla', en: 'cerebro', de: 8.4, a: 11.0 },
        { tipo: 'brillos', en: [0, 2.4, -3.4], de: 7.4, a: 13.8 },
      ],
      alFotograma(t, { piezas }) {
        const c = piezas.cartelMioclonias;
        if (c) c.position.y = 2.4 + Math.sin(t * 3.8) * 0.06;
      },
    },

    // 3 · (14–21 s) El cerebro baja una por una las palancas BRAZOS, PIERNAS y CUERPO a OFF
    {
      plato: 'palancasOff',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.0, 1.85, 5.1], mira: [0.0, 1.45, -0.3], focal: 28 },
        { t: 16.5, pos: [0.2, 1.8, 4.5], mira: [0.0, 1.45, -0.3], focal: 31, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        cerebro: {
          en: 'cerebroPalanca1',
          mira: 'der',
          pose: 'empujar',
          expresion: 'serio',
          acciones: [
            { t: 16.0, anda: [0.0, 0, -0.85], dur: 0.75, pose: 'empujar', expresion: 'pensativo' },
            { t: 18.2, anda: [0.95, 0, -0.85], dur: 0.75, pose: 'empujar', expresion: 'contento' },
            { t: 19.6, pose: 'celebrar', expresion: 'contento' },
          ],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [-0.95, 1.9, 0.2], de: 14.5, a: 15.6 },
        { tipo: 'brillos', en: [0.0, 1.9, 0.2], de: 16.8, a: 17.9 },
        { tipo: 'brillos', en: [0.95, 1.9, 0.2], de: 19.0, a: 20.6 },
      ],
    },

    // 4 · (21–28 s) Chispa amarilla/coral escapa por el cable y sacude la mano del durmiente
    {
      plato: 'cableChispa',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.3 },
      camara: [
        { pos: [0.0, 1.8, 5.4], mira: [0.0, 1.3, -0.2], focal: 26 },
        { t: 24.4, pos: [1.1, 1.7, 4.0], mira: [1.45, 1.25, -0.2], focal: 32, mov: 'rafaga', dur: 0.65 },
      ],
      sacudidas: [{ t: 24.8, fuerza: 1.3 }],
      actores: {
        cerebro: {
          en: 'cerebroIzq',
          mira: 'der',
          pose: 'sorpresa' === 'sorpresa' ? 'taparse' : 'arriba',
          expresion: 'sorpresa',
          acciones: [
            { t: 22.8, pose: 'senalar', expresion: 'nervioso' },
          ],
        },
        durmiente: {
          en: 'durmienteDer',
          mira: 'izq',
          pose: 'abajo',
          expresion: 'dormido',
          acciones: [
            { t: 24.75, pose: 'arriba', salta: 0.42, dur: 0.35, expresion: 'sorpresa' },
            { t: 25.3, pose: 'abajo', expresion: 'dormido' },
          ],
        },
      },
      efectos: [
        { tipo: 'exclamacion', en: 'cerebro', de: 21.8, a: 24.2 },
        { tipo: 'chispas', en: [1.75, 1.3, -0.1], de: 24.65, a: 26.2 },
        { tipo: 'onda', en: [1.75, 1.3, -0.1], de: 24.7, a: 26.5 },
      ],
      alFotograma(t, { piezas }) {
        const ch = piezas.chispaViajera;
        if (ch) {
          const k = rampa(t, 22.0, 24.75);
          ch.position.x = -1.6 + k * 3.25;
          ch.position.y = 1.1 + Math.sin(t * 24) * 0.1;
          ch.rotation.z = t * 12;
          ch.visible = t < 25.1;
        }
      },
    },

    // 5 · (28–35 s) Primer plano cómico del cortocircuito: «¡MOVETE!» y enseguida vuelve a «Zzz...»
    {
      plato: 'cortoMovete',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.3 },
      camara: [
        { pos: [0.0, 1.75, 4.3], mira: [0.0, 1.55, -0.5], focal: 30 },
        { t: 30.8, pos: [0.1, 1.8, 3.7], mira: [0.0, 1.65, -0.6], focal: 33, mov: 'suave', dur: 3.4 },
      ],
      sacudidas: [{ t: 30.4, fuerza: 1.2 }],
      actores: {
        cerebro: {
          en: 'cerebroCorto',
          mira: 'der',
          pose: 'abajo',
          expresion: 'dormido',
          acciones: [
            { t: 30.3, pose: 'arriba', expresion: 'sorpresa', salta: 0.32 },
            { t: 32.8, pose: 'encoger', expresion: 'guino' },
          ],
        },
      },
      efectos: [
        { tipo: 'chispas', en: [0.55, 1.15, 0.15], de: 30.2, a: 32.6 },
        { tipo: 'zetas', en: 'cerebro', de: 28.2, a: 30.1 },
        { tipo: 'zetas', en: 'cerebro', de: 32.9, a: 34.8 },
      ],
      alFotograma(t, { piezas }) {
        const mov = t >= 30.3 && t < 32.8;
        if (piezas.cartelMovete) {
          piezas.cartelMovete.visible = mov;
          piezas.cartelMovete.rotation.z = mov ? Math.sin(t * 32) * 0.08 : 0;
        }
        if (piezas.cartelZzz) {
          piezas.cartelZzz.visible = !mov;
        }
        if (piezas.chispaCorto) {
          piezas.chispaCorto.visible = mov;
          piezas.chispaCorto.rotation.z = t * 18;
        }
      },
    },

    // 6 · (35–42 s) Tres cortes rápidos: Estrés, Poco sueño y Cafeína
    {
      plato: 'disparadores42',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.3 },
      camara: [
        { pos: [-5.4, 1.9, 4.3], mira: [-5.4, 1.75, -0.9], focal: 30 },
        { t: 37.3, pos: [0.0, 1.9, 4.3], mira: [0.0, 1.75, -0.9], focal: 30, mov: 'corte' },
        { t: 39.6, pos: [5.4, 1.9, 4.3], mira: [5.4, 1.75, -0.9], focal: 30, mov: 'corte' },
      ],
      actores: {
        durmiente: {
          en: 'posEstres',
          mira: 'der',
          pose: 'taparse',
          expresion: 'nervioso',
          acciones: [
            { t: 37.3, al: 'corte', en: 'posSueno', pose: 'abajo', expresion: 'aburrido' },
            { t: 39.6, al: 'corte', en: 'posCafeina', pose: 'sostener', objeto: 'taza', expresion: 'sorpresa', salta: 0.3 },
          ],
        },
      },
      efectos: [
        { tipo: 'enfado', en: 'durmiente', de: 35.2, a: 37.2 },
        { tipo: 'zetas', en: 'durmiente', de: 37.4, a: 39.5 },
        { tipo: 'chispas', en: 'durmiente', de: 39.7, a: 41.9 },
      ],
    },

    // 7 · (42–49 s) Dormitorio calmo: durmiendo profundo con el tilde verde menta «TOTALMENTE NORMAL»
    {
      plato: 'dormitorioPareja',
      de: 42,
      transicion: { tipo: 'fundido', dur: 0.5 },
      camara: [
        { pos: [-0.2, 1.75, 4.1], mira: [-0.25, 1.4, -0.9], focal: 30 },
        { t: 44.0, pos: [-0.2, 1.7, 3.6], mira: [-0.25, 1.4, -0.9], focal: 33, mov: 'suave', dur: 4.5 },
      ],
      actores: {},
      efectos: [
        { tipo: 'zetas', en: [-1.05, 1.15, -1.0], de: 42.3, a: 48.8 },
        { tipo: 'brillos', en: [-0.2, 2.5, -1.1], de: 42.5, a: 48.8 },
      ],
      alFotograma(t, { piezas }) {
        if (piezas.tildeNormal) {
          piezas.tildeNormal.visible = true;
          piezas.tildeNormal.position.y = 2.25 + Math.sin(t * 3.5) * 0.06;
        }
        if (piezas.durmienteAcostado) {
          piezas.durmienteAcostado.position.y = Math.sin(t * 2.0) * 0.02;
          piezas.durmienteAcostado.rotation.z = 0;
        }
      },
    },

    // 8 · (49–56 s) Dormitorio nocturno tranquilo para el cierre BrandOutroCTA
    {
      plato: 'dormitorioPareja',
      de: 49,
      camara: [
        { pos: [-0.3, 1.65, 3.9], mira: [-0.35, 1.15, -0.9], focal: 32 },
        { t: 50.5, pos: [-0.3, 1.6, 3.5], mira: [-0.35, 1.15, -0.9], focal: 34, mov: 'suave', dur: 5.0 },
      ],
      actores: {},
      efectos: [
        { tipo: 'zetas', en: [-1.05, 1.15, -1.0], de: 49.3, a: 55.8 },
        { tipo: 'brillos', en: [-0.3, 1.7, -0.9], de: 49.4, a: 55.8 },
      ],
      alFotograma(t, { piezas }) {
        if (piezas.tildeNormal) piezas.tildeNormal.visible = false;
        if (piezas.durmienteAcostado) {
          piezas.durmienteAcostado.position.y = Math.sin(t * 2.0) * 0.02;
          piezas.durmienteAcostado.rotation.z = 0;
        }
      },
    },
  ],
});
