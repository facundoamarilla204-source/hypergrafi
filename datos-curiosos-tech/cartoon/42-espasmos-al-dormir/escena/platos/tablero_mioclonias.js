// Escena 2: Interior de la cabeza — cerebro-controlador frente a tablero y cartel cian «MIOCLONÍAS DEL SUEÑO».
import '../piezas/mioclonias.js';

export default {
  luz: { base: 'interior_frio', ambiente: { cielo: [0.1, 0.24, 0.36], suelo: [0.08, 0.16, 0.25] }, grado: { saturacion: 1.18, contraste: 1.08 } },
  sala: {
    ancho: 10,
    fondo: 9.5,
    alto: 4.6,
    pared: '#0f233b',
    suelo: { tipo: 'baldosa', color: '#162d47' },
    techo: '#0a1829',
  },
  marcas: {
    cerebroCentro: [0.0, 0, -0.35],
  },
  piezas: [
    ['cartel_mioclonias', { en: [0, 2.4, -3.6], ancho: 3.3, alto: 1.35, id: 'cartelMioclonias' }],
    ['escritorio', { en: [0, 0, 0.35], ancho: 2.4, color: '#1e3a5f' }],
    ['ordenador', { en: [-0.68, 0.75, 0.35], pantalla: 'grafica', acento: '#38bdf8', fondo: '#08182b', luz: true, colorLuz: '#38bdf8', fuerza: 1.6 }],
    ['ordenador', { en: [0.68, 0.75, 0.35], pantalla: 'tabla', acento: '#38bdf8', fondo: '#08182b', luz: true, colorLuz: '#38bdf8', fuerza: 1.6 }],
    ['rack', { en: [-3.2, 0, -2.2], gira: 22, colorLuz: '#38bdf8', color2: '#818cf8', luz: true, fuerza: 1.5 }],
    ['rack', { en: [3.2, 0, -2.2], gira: -22, colorLuz: '#38bdf8', color2: '#818cf8', luz: true, fuerza: 1.5 }],
  ],
};
