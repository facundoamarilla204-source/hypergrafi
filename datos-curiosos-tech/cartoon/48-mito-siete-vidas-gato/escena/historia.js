// Video 48 · «¿De dónde salió el mito de las 7 vidas del gato?» — 7 escenas + portada (51 s)
import { crearCorto } from './motor/src/motor.js';
import { rampa } from './ayudas.js';
import callejonAtardecer from './platos/callejon_atardecer.js';
import culturaSiete from './platos/cultura_siete.js';
import callejonNoche from './platos/callejon_noche.js';
import balconCiudad from './platos/balcon_ciudad.js';

crearCorto({
  duracion: 51,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    callejonAtardecer,
    culturaSiete,
    callejonNoche,
    balconCiudad,
  },
  reparto: {
    vecino: {
      ancho: 0.92,
      altura: 1.72,
      ropa: { color: '#2563eb', color2: '#fbbf24', patron: 'franjas', cinturon: '#1e293b' },
      pelo: 'corto',
      colorPelo: '#3b2618',
      cejas: 'normal',
    },
  },
  planos: [
    // 1 · (0–7 s) Callejón al atardecer: gato mirando a cámara con actitud heroica
    {
      plato: 'callejonAtardecer',
      de: 0,
      camara: [
        { pos: [0, 1.15, 3.6], mira: [0, 0.8, 0.8], focal: 38 },
        { t: 3.2, pos: [0.25, 1.05, 2.85], mira: [0, 0.85, 0.8], focal: 42, mov: 'suave', dur: 3.5 },
      ],
      actores: {
        vecino: { en: [-1.75, 0, -0.4], mira: 'der', pose: 'senalar', expresion: 'sorpresa' },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 1.4, 0.9], t: 0.2, dur: 6.5, n: 10 },
      ],
      alFotograma: (_, { piezas }) => {
        piezas.gatoGuino.visible = false;
      },
    },

    // 2 · (7–14 s) Reflejo de enderezamiento: el gato gira en el aire y cae firme sobre las 4 patas
    {
      plato: 'callejonAtardecer',
      de: 7,
      transicion: 'barrido',
      camara: [
        { pos: [0, 1.65, 4.4], mira: [0, 1.15, 0.8], focal: 34 },
      ],
      actores: {},
      efectos: [
        { tipo: 'polvo', en: [0, 0, 0.8], t: 11.4, escala: 1.2 },
        { tipo: 'brillos', en: [0, 0.9, 0.9], t: 11.5, dur: 2.2, n: 8 },
      ],
      alFotograma: (tLocal, { piezas }) => {
        piezas.gatoGuino.visible = false;
        const g = piezas.gato;
        const kCaida = rampa(tLocal, 0.5, 4.4);
        const kGiro = rampa(tLocal, 0.9, 3.3);
        const bounce = tLocal > 4.4 ? Math.abs(Math.sin((tLocal - 4.4) * 9)) * Math.exp(-(tLocal - 4.4) * 3.5) * 0.22 : 0;
        g.position.y = (1 - kCaida) * 2.4 + bounce;
        g.rotation.z = (1 - kGiro) * Math.PI;
      },
    },

    // 3 · (14–21 s) Comparación cultural: "7 VIDAS" (español) vs "9 VIDAS" (inglés)
    {
      plato: 'culturaSiete',
      de: 14,
      transicion: 'destello',
      camara: [
        { pos: [0, 1.65, 6.2], mira: [0, 1.55, -0.4], focal: 28 },
        { t: 16.0, pos: [0, 1.65, 5.5], mira: [0, 1.55, -0.4], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {},
      efectos: [
        { tipo: 'brillos', en: [-1.15, 2.0, -0.2], t: 14.2, dur: 6.5, n: 8 },
        { tipo: 'brillos', en: [1.15, 2.0, -0.2], t: 15.8, dur: 5.0, n: 8 },
      ],
    },

    // 4 · (21–28 s) Escena nocturna con faroles: ojos brillantes y salto ágil por el muro
    {
      plato: 'callejonNoche',
      de: 21,
      transicion: 'barrido',
      camara: [
        { pos: [0, 2.1, 3.0], mira: [0, 2.1, -1.9], focal: 36 },
        { t: 23.8, pos: [0.8, 1.9, 3.6], mira: [0.5, 1.7, -1.9], focal: 34, mov: 'suave', dur: 3.8 },
      ],
      actores: {},
      efectos: [
        { tipo: 'polvo', en: [1.8, 1.94, -1.9], t: 25.4, escala: 0.9 },
      ],
      alFotograma: (tLocal, { piezas }) => {
        piezas.cocheAlerta.visible = false;
        const k = rampa(tLocal, 2.8, 5.2);
        piezas.gatoNoche.position.x = -1.6 + k * 3.4;
        piezas.gatoNoche.position.y = 1.94 + Math.sin(k * Math.PI) * 1.1;
      },
    },

    // 5 · (28–35 s) Lado peligroso: calle nocturna con auto avanzando (riesgos reales)
    {
      plato: 'callejonNoche',
      de: 28,
      transicion: 'corte',
      camara: [
        { pos: [0, 1.6, 5.8], mira: [0, 1.0, 1.4], focal: 32 },
      ],
      actores: {
        vecino: { en: [1.8, 0, -0.4], mira: 'izq', pose: 'arriba', expresion: 'miedo' },
      },
      efectos: [
        { tipo: 'exclamacion', sobre: 'vecino', t: 29.0, dur: 3.5, escala: 0.95 },
      ],
      alFotograma: (tLocal, { piezas }) => {
        const k = rampa(tLocal, 0.2, 6.2);
        piezas.cocheAlerta.position.x = -5.5 + k * 8.5;
      },
    },

    // 6 · (35–42 s) Balcón alto mirando la ciudad (cuidado y no gráfico: "No es invencible")
    {
      plato: 'balconCiudad',
      de: 35,
      transicion: 'fundido',
      camara: [
        { pos: [0, 1.55, 2.5], mira: [0, 0.95, -0.5], focal: 34 },
        { t: 37.0, pos: [0.3, 1.45, 1.95], mira: [0, 0.9, -0.6], focal: 38, mov: 'suave', dur: 4.5 },
      ],
      actores: {},
      efectos: [],
    },

    // 7 · (42–49 s) Primer plano del gato entrecerrando los ojos ("1/1" en verde menta)
    {
      plato: 'callejonAtardecer',
      de: 42,
      transicion: 'corte',
      camara: [
        { pos: [0, 1.15, 3.55], mira: [0, 1.0, 0.8], focal: 38 },
        { t: 44.0, pos: [0, 1.18, 3.15], mira: [0, 1.02, 0.8], focal: 40, mov: 'suave', dur: 4.5 },
      ],
      actores: {},
      efectos: [
        { tipo: 'corazones', en: [0, 1.85, 0.9], t: 43.2, dur: 5.0, n: 5, escala: 0.7 },
      ],
      alFotograma: (_, { piezas }) => {
        piezas.gato.visible = false;
      },
    },

    // 8 · (49–51 s) Encuadre heroico para la portada CoverFrame
    {
      plato: 'callejonAtardecer',
      de: 49,
      transicion: 'corte',
      camara: [
        { pos: [0, 1.05, 2.75], mira: [0, 0.88, 0.8], focal: 42 },
      ],
      actores: {},
      efectos: [
        { tipo: 'brillos', en: [0, 1.5, 0.9], t: 49, dur: 2.0, n: 10 },
      ],
      alFotograma: (_, { piezas }) => {
        piezas.gatoGuino.visible = false;
      },
    },
  ],
});
