// Escena 3: Tablero con palancas BRAZOS, PIERNAS y CUERPO pasando a OFF.
import '../piezas/mioclonias.js';

export default {
  luz: { base: 'interior_frio', ambiente: { cielo: [0.09, 0.2, 0.34], suelo: [0.07, 0.14, 0.24] }, grado: { saturacion: 1.16 } },
  sala: {
    ancho: 10,
    fondo: 9.5,
    alto: 4.6,
    pared: '#0c1c33',
    suelo: { tipo: 'baldosa', color: '#122642' },
    techo: '#081222',
  },
  marcas: {
    cerebroPalanca1: [-0.95, 0, -0.85],
    cerebroPalanca2: [0.0, 0, -0.85],
    cerebroPalanca3: [0.95, 0, -0.85],
  },
  piezas: [
    ['tablero_palancas', { en: [0, 0, 0.2], id: 'tableroPalancas' }],
    ['monitor_pared', { en: [0, 2.35, -3.5], ancho: 2.8, alto: 1.25, pantalla: 'texto', texto: 'MODO DESCANSO', acento: '#38bdf8', fondo: '#08172b', luz: true, colorLuz: '#38bdf8', fuerza: 1.9 }],
    ['rack', { en: [-3.4, 0, -2.4], gira: 20, colorLuz: '#38bdf8', color2: '#60a5fa', luz: true, fuerza: 1.4 }],
    ['rack', { en: [3.4, 0, -2.4], gira: -20, colorLuz: '#38bdf8', color2: '#60a5fa', luz: true, fuerza: 1.4 }],
  ],
};
