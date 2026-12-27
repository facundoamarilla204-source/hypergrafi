// Video 41 · «¿Por qué soñás que te caés y pegás un salto?» — 8 escenas 3D anim-cartoon (56 s)
import { crearCorto } from './motor/src/motor.js';
import { rampa } from './ayudas.js';
import dormitorioNoche from './platos/dormitorio_noche.js';
import cerebroControl from './platos/cerebro_control.js';
import cuerpoCalma from './platos/cuerpo_calma.js';
import panicoArbol from './platos/panico_arbol.js';
import botonRojo from './platos/boton_rojo.js';
import disparadoresTrio from './platos/disparadores_trio.js';

crearCorto({
  duracion: 56,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    dormitorioNoche,
    cerebroControl,
    cuerpoCalma,
    panicoArbol,
    botonRojo,
    disparadoresTrio,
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
    cerebro: {
      ancho: 0.88,
      altura: 1.56,
      ropa: { color: '#f472b6', color2: '#fdf2f8', patron: 'puntos' },
      sombrero: 'auriculares',
      gafas: 'redondas',
      cejas: 'gruesas',
    },
    ancestro: {
      ancho: 0.94,
      altura: 1.72,
      ropa: { color: '#b45309', color2: '#78350f', patron: 'remiendos' },
      pelo: 'rizado',
      barba: 'corta',
      colorPelo: '#3b2618',
      colorBarba: '#3b2618',
      cejas: 'gruesas',
    },
  },
  planos: [
    // 1 · (0–7 s) Dormitorio nocturno cálido: se queda dormido (Zzz) y de golpe pega un salto asustado
    {
      plato: 'dormitorioNoche',
      de: 0,
      camara: [
        { pos: [0.0, 1.7, 3.8], mira: [0.0, 1.15, -0.8], focal: 30 },
        { t: 3.7, pos: [0.0, 1.8, 3.1], mira: [0.0, 1.45, -0.8], focal: 34, mov: 'rafaga', dur: 0.45 },
      ],
      sacudidas: [{ t: 3.85, fuerza: 1.5 }],
      actores: {
        durmiente: {
          en: 'camaCentro',
          mira: 'der',
          pose: 'abajo',
          expresion: 'dormido',
          acciones: [
            { t: 3.8, salta: 0.72, dur: 0.65, expresion: 'grito', pose: 'arriba' },
            { t: 4.55, expresion: 'miedo', pose: 'taparse', tiembla: true, dur: 2.2 },
          ],
        },
      },
      efectos: [
        { tipo: 'zetas', en: 'durmiente', de: 0.3, a: 3.6 },
        { tipo: 'exclamacion', en: 'durmiente', de: 3.8, a: 6.4 },
        { tipo: 'sudor', en: 'durmiente', de: 4.1, a: 6.8 },
      ],
    },

    // 2 · (7–14 s) Sala de control del cerebro con cartel cian «SACUDIDA HÍPNICA»
    {
      plato: 'cerebroControl',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.0, 1.75, 4.3], mira: [0.0, 1.65, -1.6], focal: 30 },
        { t: 9.5, pos: [0.25, 1.65, 3.3], mira: [0.0, 1.65, -1.6], focal: 34, mov: 'suave', dur: 3.8 },
      ],
      actores: {
        cerebro: {
          en: 'controladorPos',
          mira: 'der',
          pose: 'teclear',
          expresion: 'pensativo',
          acciones: [
            { t: 9.8, pose: 'senalar', expresion: 'sorpresa' },
            { t: 11.6, pose: 'rascar', expresion: 'nervioso' },
          ],
        },
      },
      efectos: [
        { tipo: 'bombilla', en: 'cerebro', de: 8.2, a: 10.6 },
        { tipo: 'chispas', en: [0, 1.4, 0.25], de: 11.2, a: 13.6 },
      ],
      alFotograma(t, { piezas }) {
        const c = piezas.cartelHipnica;
        if (c) {
          c.position.y = 2.35 + Math.sin(t * 3.8) * 0.06;
        }
      },
    },

    // 3 · (14–21 s) Cuerpo relajándose en azul calmo + medidor «Ritmo cardíaco ↓ • Músculos OFF»
    {
      plato: 'cuerpoCalma',
      de: 14,
      transicion: { tipo: 'fundido', dur: 0.45 },
      camara: [
        { pos: [0.0, 1.65, 4.6], mira: [0.0, 1.35, -0.6], focal: 30 },
        { t: 16.0, pos: [0.2, 1.6, 3.8], mira: [0.1, 1.35, -0.6], focal: 33, mov: 'suave', dur: 4.4 },
      ],
      actores: {
        durmiente: {
          en: 'durmientePos',
          mira: 'der',
          pose: 'abajo',
          expresion: 'dormido',
          acciones: [
            { t: 17.0, agacha: true, expresion: 'dormido' },
          ],
        },
      },
      efectos: [
        { tipo: 'zetas', en: 'durmiente', de: 14.4, a: 20.8 },
        { tipo: 'brillos', en: [1.05, 1.5, -1.1], de: 14.8, a: 20.6 },
      ],
    },

    // 4 · (21–28 s) Zoom cómico al cerebro con alarma roja «¡NOS CAEMOS!» + ancestro resbalando de la rama
    {
      plato: 'panicoArbol',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.85, 1.85, 4.5], mira: [-0.85, 1.65, 0.2], focal: 32 },
        { t: 24.0, pos: [3.6, 3.1, 2.6], mira: [3.5, 2.8, -2.9], focal: 28, mov: 'rafaga', dur: 0.65 },
      ],
      sacudidas: [{ t: 21.5, fuerza: 1.2 }, { t: 25.0, fuerza: 1.1 }],
      actores: {
        cerebro: {
          en: 'cerebroPanico',
          mira: 'der',
          pose: 'taparse',
          expresion: 'grito',
          acciones: [
            { t: 22.2, salta: 0.35, expresion: 'miedo', pose: 'arriba', tiembla: true, dur: 2.0 },
          ],
        },
        ancestro: {
          en: 'ancestroRama',
          mira: 'der',
          pose: 'arriba',
          expresion: 'miedo',
          acciones: [
            { t: 24.8, cae: 'atras', expresion: 'grito' },
          ],
        },
      },
      efectos: [
        { tipo: 'exclamacion', en: 'cerebro', de: 21.2, a: 24.2 },
        { tipo: 'sudor', en: 'cerebro', de: 21.3, a: 24.2 },
        { tipo: 'sudor', en: 'ancestro', de: 24.1, a: 27.8 },
        { tipo: 'velocidad', en: 'ancestro', de: 24.8, a: 27.6 },
      ],
      alFotograma(t, { piezas }) {
        const a = piezas.alarmaCaida;
        if (a) {
          a.rotation.z = Math.sin(t * 20) * 0.06;
        }
      },
    },

    // 5 · (28–35 s) El cerebro golpea con ambos puños el botón rojo gigante EMERGENCIA + rayos eléctricos
    {
      plato: 'botonRojo',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.3 },
      camara: [
        { pos: [-0.2, 1.85, 4.9], mira: [-0.15, 1.35, 0.1], focal: 28 },
        { t: 30.2, pos: [-0.1, 1.75, 4.2], mira: [-0.1, 1.3, 0.15], focal: 32, mov: 'rafaga', dur: 0.5 },
      ],
      sacudidas: [{ t: 30.3, fuerza: 1.8 }, { t: 31.8, fuerza: 1.3 }],
      actores: {
        cerebro: {
          en: 'cerebroBtn',
          mira: 'der',
          pose: 'arriba',
          expresion: 'enfado',
          acciones: [
            { t: 29.8, salta: 0.45, dur: 0.45, expresion: 'grito', pose: 'empujar' },
            { t: 30.4, pose: 'empujar', expresion: 'grito', tiembla: true, dur: 3.8 },
          ],
        },
      },
      efectos: [
        { tipo: 'chispas', en: [0, 1.45, 0.25], de: 30.2, a: 34.8 },
        { tipo: 'explosion', en: [0, 1.45, 0.25], de: 30.2, a: 31.3 },
        { tipo: 'onda', en: [0, 1.35, 0.25], de: 30.3, a: 34.6 },
      ],
      alFotograma(t, { piezas }) {
        const active = t >= 30.2;
        const pulse = active ? 1 + Math.sin(t * 38) * 0.18 : 0.01;
        if (piezas.rayoIzq) piezas.rayoIzq.scale.set(pulse, pulse, pulse);
        if (piezas.rayoDer) piezas.rayoDer.scale.set(pulse, pulse, pulse);
      },
    },

    // 6 · (35–42 s) Vuelta al dormitorio: sentado derecho en la cama, jadeando con ojos saltones, luego aliviado
    {
      plato: 'dormitorioNoche',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.3 },
      camara: [
        { pos: [0.0, 1.75, 3.4], mira: [0.0, 1.35, -0.8], focal: 34 },
        { t: 38.2, pos: [0.2, 1.65, 3.8], mira: [0.0, 1.3, -0.8], focal: 32, mov: 'suave', dur: 3.2 },
      ],
      actores: {
        durmiente: {
          en: 'camaCentro',
          mira: 'der',
          pose: 'taparse',
          expresion: 'miedo',
          acciones: [
            { t: 36.2, mira: 'izq', pose: 'rascar', expresion: 'sorpresa' },
            { t: 38.2, mira: 'der', pose: 'abajo', expresion: 'contento' },
            { t: 39.8, pose: 'saludar', expresion: 'risa' },
          ],
        },
      },
      efectos: [
        { tipo: 'sudor', en: 'durmiente', de: 35.2, a: 38.0 },
        { tipo: 'interrogacion', en: 'durmiente', de: 36.2, a: 38.1 },
        { tipo: 'brillos', en: 'durmiente', de: 38.6, a: 41.8 },
      ],
    },

    // 7 · (42–49 s) Tres cortes rápidos: Cansancio (batería baja), Estrés (rayo) y Cafeína (taza humeante)
    {
      plato: 'disparadoresTrio',
      de: 42,
      transicion: { tipo: 'barrido', dur: 0.3 },
      camara: [
        { pos: [-5.4, 1.9, 4.3], mira: [-5.4, 1.75, -0.9], focal: 30 },
        { t: 44.3, pos: [0.0, 1.9, 4.3], mira: [0.0, 1.75, -0.9], focal: 30, mov: 'corte' },
        { t: 46.6, pos: [5.4, 1.9, 4.3], mira: [5.4, 1.75, -0.9], focal: 30, mov: 'corte' },
      ],
      actores: {
        durmiente: {
          en: 'posCansancio',
          mira: 'der',
          pose: 'abajo',
          expresion: 'aburrido',
          acciones: [
            { t: 44.3, al: 'corte', en: 'posEstres', pose: 'taparse', expresion: 'nervioso', tiembla: true, dur: 2.2 },
            { t: 46.6, al: 'corte', en: 'posCafeina', pose: 'sostener', objeto: 'taza', expresion: 'sorpresa', salta: 0.3 },
          ],
        },
      },
      efectos: [
        { tipo: 'zetas', en: 'durmiente', de: 42.2, a: 44.2 },
        { tipo: 'enfado', en: 'durmiente', de: 44.4, a: 46.5 },
        { tipo: 'chispas', en: 'durmiente', de: 46.7, a: 48.9 },
      ],
    },

    // 8 · (49–56 s) Dormitorio nocturno tranquilo: se vuelve a tapar en calma para el cierre CTA
    {
      plato: 'dormitorioNoche',
      de: 49,
      transicion: { tipo: 'fundido', dur: 0.5 },
      camara: [
        { pos: [0.0, 1.65, 3.9], mira: [0.0, 1.2, -0.8], focal: 32 },
        { t: 50.5, pos: [0.0, 1.6, 3.5], mira: [0.0, 1.2, -0.8], focal: 34, mov: 'suave', dur: 5.0 },
      ],
      actores: {
        durmiente: {
          en: 'camaCentro',
          mira: 'der',
          pose: 'abajo',
          expresion: 'contento',
          acciones: [
            { t: 51.0, expresion: 'dormido', agacha: true },
          ],
        },
      },
      efectos: [
        { tipo: 'zetas', en: 'durmiente', de: 51.2, a: 55.8 },
        { tipo: 'brillos', en: [0, 1.8, -0.8], de: 49.4, a: 55.8 },
      ],
    },
  ],
});
