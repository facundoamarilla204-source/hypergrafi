// Video 43 · «¿Qué pasaría si todos los humanos saltaran a la vez?» — 8 escenas 3D anim-cartoon (56 s)
import { crearCorto } from './motor/src/motor.js';
import { rampa } from './ayudas.js';
import espacioTierra from './platos/espacio_tierra.js';
import ciudadJuntos from './platos/ciudad_juntos.js';
import saltoAtomo from './platos/salto_atomo.js';
import balanzaCosmica from './platos/balanza_cosmica.js';
import paradaCaos from './platos/parada_caos.js';

crearCorto({
  duracion: 56,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    espacioTierra,
    ciudadJuntos,
    saltoAtomo,
    balanzaCosmica,
    paradaCaos,
  },
  reparto: {
    h1: {
      ancho: 0.9,
      altura: 1.7,
      ropa: { color: '#2563eb', color2: '#facc15', patron: 'franjas' },
      pelo: 'pincho',
      colorPelo: '#2b1f16',
      cejas: 'normal',
    },
    h2: {
      ancho: 0.88,
      altura: 1.66,
      ropa: { color: '#ec4899', color2: '#fef08a', patron: 'puntos' },
      pelo: 'coleta',
      colorPelo: '#4a2c18',
      pestanas: true,
      cejas: 'normal',
    },
    h3: {
      ancho: 0.92,
      altura: 1.72,
      ropa: { color: '#f97316', color2: '#fff7ed', patron: 'chaleco' },
      sombrero: 'gorra',
      colorPelo: '#3b2618',
      cejas: 'normal',
    },
    h4: {
      ancho: 0.92,
      altura: 1.74,
      ropa: { color: '#16a34a', color2: '#dcfce7', patron: 'rayas' },
      gafas: 'cuadradas',
      pelo: 'corto',
      colorPelo: '#1e293b',
      cejas: 'gruesas',
    },
  },
  planos: [
    // 1 · (0–7 s) Planeta Tierra en el espacio con stickmans diminutos arriba haciendo cuenta regresiva y saltando
    {
      plato: 'espacioTierra',
      de: 0,
      camara: [
        { pos: [0, 2.5, 6.2], mira: [0, 2.35, 0], focal: 28 },
        { t: 2.5, pos: [0, 2.65, 5.2], mira: [0, 2.45, 0], focal: 30, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        h1: {
          en: 'polo1',
          mira: 'der',
          escala: 0.48,
          pose: 'arriba',
          expresion: 'contento',
          acciones: [{ t: 4.2, salta: 0.75, dur: 0.9, expresion: 'risa', pose: 'celebrar' }],
        },
        h2: {
          en: 'polo2',
          mira: 'der',
          escala: 0.48,
          pose: 'arriba',
          expresion: 'risa',
          acciones: [{ t: 4.2, salta: 0.85, dur: 0.9, expresion: 'risa', pose: 'celebrar' }],
        },
        h3: {
          en: 'polo3',
          mira: 'izq',
          escala: 0.48,
          pose: 'arriba',
          expresion: 'contento',
          acciones: [{ t: 4.2, salta: 0.75, dur: 0.9, expresion: 'risa', pose: 'celebrar' }],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 3.8, 0.3], de: 4.1, a: 6.8 },
      ],
      alFotograma(t, { piezas }) {
        if (piezas.cartelMito) piezas.cartelMito.visible = false;
        if (piezas.cartelIntacta) piezas.cartelIntacta.visible = false;
        if (piezas.tierraEspacio) {
          piezas.tierraEspacio.rotation.y = t * 0.25;
          piezas.tierraEspacio.position.x = 0;
          piezas.tierraEspacio.position.y = 0.1;
        }
      },
    },

    // 2 · (7–14 s) Mito del desastre: Tierra rebotando como pelota de ping-pong hasta que aparece «MITO ❌»
    {
      plato: 'espacioTierra',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 2.5, 6.8], mira: [0, 2.45, 0], focal: 27 },
      ],
      sacudidas: [{ t: 8.5, fuerza: 1.5 }, { t: 10.6, fuerza: 1.6 }],
      actores: {},
      efectos: [
        { tipo: 'explosion', en: [0, 2.0, 0.5], de: 8.4, a: 10.2 },
        { tipo: 'chispas', en: [0, 2.2, 0.6], de: 10.5, a: 12.2 },
      ],
      alFotograma(t, { piezas }) {
        const dt = t - 7;
        const mitoOn = t >= 10.6;
        if (piezas.cartelMito) {
          piezas.cartelMito.visible = mitoOn;
          const sc = mitoOn ? 1 + Math.sin((t - 10.6) * 14) * 0.05 : 0.01;
          piezas.cartelMito.scale.set(sc, sc, sc);
        }
        if (piezas.cartelIntacta) piezas.cartelIntacta.visible = false;
        if (piezas.tierraEspacio) {
          if (!mitoOn) {
            piezas.tierraEspacio.position.x = Math.sin(dt * 9.5) * 1.1;
            piezas.tierraEspacio.position.y = 0.1 + Math.abs(Math.sin(dt * 7.2)) * 0.9;
            piezas.tierraEspacio.rotation.z = Math.sin(dt * 12) * 0.4;
          } else {
            piezas.tierraEspacio.position.x = 0;
            piezas.tierraEspacio.position.y = 0.1;
            piezas.tierraEspacio.rotation.z = 0;
          }
        }
      },
    },

    // 3 · (14–21 s) 8.000 millones juntos hombro con hombro dentro de una sola ciudad
    {
      plato: 'ciudadJuntos',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.9, 5.2], mira: [0, 1.7, -0.8], focal: 28 },
        { t: 16.5, pos: [0, 2.25, 6.2], mira: [0, 1.85, -1.2], focal: 27, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        h1: { en: 'h1', mira: 'der', pose: 'saludar', expresion: 'contento' },
        h2: { en: 'h2', mira: 'der', pose: 'celebrar', expresion: 'risa' },
        h3: { en: 'h3', mira: 'izq', pose: 'jarras', expresion: 'sorpresa' },
        h4: { en: 'h4', mira: 'izq', pose: 'saludar', expresion: 'contento' },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 2.8, -2.0], de: 14.4, a: 20.8 },
      ],
    },

    // 4 · (21–28 s) Todos saltan y caen juntos (¡BUM!) -> corte inmediato al átomo vibrando 0,000000000001 cm
    {
      plato: 'saltoAtomo',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.3 },
      camara: [
        { pos: [-4.6, 1.75, 4.8], mira: [-4.6, 1.35, 0.4], focal: 30 },
        { t: 24.1, pos: [4.6, 1.9, 4.4], mira: [4.6, 1.55, -0.4], focal: 32, mov: 'corte' },
      ],
      sacudidas: [{ t: 23.4, fuerza: 1.5 }],
      actores: {
        h1: {
          en: 'salto1',
          mira: 'der',
          pose: 'arriba',
          expresion: 'risa',
          acciones: [{ t: 22.1, salta: 0.85, dur: 1.25, expresion: 'grito', pose: 'celebrar' }],
        },
        h2: {
          en: 'salto2',
          mira: 'der',
          pose: 'arriba',
          expresion: 'risa',
          acciones: [{ t: 22.1, salta: 0.9, dur: 1.25, expresion: 'grito', pose: 'celebrar' }],
        },
        h3: {
          en: 'salto3',
          mira: 'izq',
          pose: 'arriba',
          expresion: 'risa',
          acciones: [{ t: 22.1, salta: 0.85, dur: 1.25, expresion: 'grito', pose: 'celebrar' }],
        },
      },
      efectos: [
        { tipo: 'polvo', en: [-4.6, 0.15, 0.4], de: 23.35, a: 24.05 },
        { tipo: 'onda', en: [-4.6, 0.2, 0.4], de: 23.35, a: 24.05 },
        { tipo: 'brillos', en: [4.6, 2.0, -0.3], de: 24.2, a: 27.9 },
      ],
      alFotograma(t, { piezas }) {
        const at = piezas.atomoMicro;
        if (at && t >= 24.1) {
          at.position.x = 4.6 + Math.sin(t * 45) * 0.035;
          at.rotation.y = Math.sin(t * 2.5) * 0.12;
        }
      },
    },

    // 5 · (28–35 s) Balanza cómica: Tierra enorme con gafas de sol vs. stickman intentando moverla
    {
      plato: 'balanzaCosmica',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.0, 2.15, 7.6], mira: [0.0, 1.75, -0.3], focal: 25 },
        { t: 30.5, pos: [-0.1, 2.15, 7.0], mira: [-0.05, 1.8, -0.3], focal: 27, mov: 'suave', dur: 3.8 },
      ],
      actores: {
        h1: {
          en: 'humanoBalanza',
          mira: 'izq',
          pose: 'empujar',
          expresion: 'dolor',
          acciones: [
            { t: 29.8, salta: 0.35, expresion: 'nervioso', pose: 'arriba' },
            { t: 31.8, pose: 'encoger', expresion: 'triste' },
          ],
        },
      },
      efectos: [
        { tipo: 'sudor', en: 'h1', de: 28.4, a: 34.5 },
        { tipo: 'brillos', en: [-1.55, 2.4, 0.4], de: 28.6, a: 34.8 },
      ],
    },

    // 6 · (35–42 s) La Tierra sigue girando exactamente igual en su órbita con «TIERRA INTACTA ✅»
    {
      plato: 'espacioTierra',
      de: 35,
      transicion: { tipo: 'fundido', dur: 0.45 },
      camara: [
        { pos: [0, 2.45, 6.1], mira: [0, 2.35, 0], focal: 28 },
        { t: 37.2, pos: [0, 2.5, 5.5], mira: [0, 2.4, 0], focal: 30, mov: 'suave', dur: 4.2 },
      ],
      actores: {},
      efectos: [
        { tipo: 'brillos', en: [0, 3.8, 0.5], de: 35.4, a: 41.8 },
      ],
      alFotograma(t, { piezas }) {
        if (piezas.cartelMito) piezas.cartelMito.visible = false;
        if (piezas.cartelIntacta) {
          piezas.cartelIntacta.visible = true;
          piezas.cartelIntacta.position.y = 3.7 + Math.sin(t * 3.5) * 0.06;
        }
        if (piezas.tierraEspacio) {
          piezas.tierraEspacio.position.x = 0;
          piezas.tierraEspacio.position.y = 0.1;
          piezas.tierraEspacio.rotation.z = 0;
          piezas.tierraEspacio.rotation.y = t * 0.35;
        }
      },
    },

    // 7 · (42–49 s) Remate cómico: 8.000 millones en la fila del colectivo «LLENO» intentando volver a casa
    {
      plato: 'paradaCaos',
      de: 42,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.0, 2.0, 5.5], mira: [0.0, 1.5, -1.0], focal: 28 },
        { t: 44.5, pos: [0.2, 2.25, 6.4], mira: [0.0, 1.5, -1.0], focal: 27, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        h1: {
          en: 'fila1',
          mira: 'der',
          pose: 'taparse',
          expresion: 'miedo',
          acciones: [{ t: 44.0, pose: 'senalar', expresion: 'grito' }],
        },
        h2: {
          en: 'fila2',
          mira: 'izq',
          pose: 'rascar',
          expresion: 'nervioso',
          acciones: [{ t: 44.5, pose: 'taparse', expresion: 'llorando' }],
        },
        h3: {
          en: 'fila3',
          mira: 'izq',
          pose: 'jarras',
          expresion: 'enfado',
        },
      },
      efectos: [
        { tipo: 'sudor', en: 'h1', de: 42.3, a: 48.8 },
        { tipo: 'sudor', en: 'h2', de: 42.5, a: 48.8 },
        { tipo: 'exclamacion', en: 'h3', de: 43.0, a: 47.8 },
      ],
    },

    // 8 · (49–56 s) Cierre CTA: Planeta Tierra girando tranquilo en el espacio
    {
      plato: 'espacioTierra',
      de: 49,
      transicion: { tipo: 'fundido', dur: 0.5 },
      camara: [
        { pos: [0, 2.0, 5.8], mira: [0, 1.85, 0], focal: 30 },
        { t: 50.5, pos: [0, 2.05, 5.3], mira: [0, 1.85, 0], focal: 32, mov: 'suave', dur: 5.0 },
      ],
      actores: {},
      efectos: [
        { tipo: 'brillos', en: [0, 2.2, 1.4], de: 49.4, a: 55.8 },
      ],
      alFotograma(t, { piezas }) {
        if (piezas.cartelMito) piezas.cartelMito.visible = false;
        if (piezas.cartelIntacta) piezas.cartelIntacta.visible = false;
        if (piezas.tierraEspacio) {
          piezas.tierraEspacio.position.x = 0;
          piezas.tierraEspacio.position.y = 0.1;
          piezas.tierraEspacio.rotation.z = 0;
          piezas.tierraEspacio.rotation.y = t * 0.35;
        }
      },
    },
  ],
});
