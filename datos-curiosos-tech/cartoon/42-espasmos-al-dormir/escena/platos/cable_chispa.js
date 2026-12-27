// Escena 4: Chispa amarilla/coral escapando por el cable directo hasta el stickman dormido.
import '../piezas/mioclonias.js';

export default {
  luz: { base: 'interior_frio', ambiente: { cielo: [0.1, 0.16, 0.3], suelo: [0.08, 0.12, 0.22] }, grado: { saturacion: 1.2, contraste: 1.08 } },
  sala: {
    ancho: 12,
    fondo: 9.5,
    alto: 4.6,
    pared: '#0d172a',
    suelo: { tipo: 'baldosa', color: '#14223b' },
    techo: '#080e1a',
  },
  marcas: {
    cerebroIzq: [-1.85, 0, -0.2],
    durmienteDer: [1.75, 0, -0.2],
  },
  piezas: [
    ['cable_nervio', { en: [0, 0, -0.2], largo: 4.2, id: 'cableNervio' }],
    ['chispa_viajera', { en: [-1.5, 1.1, 0.05], escalaBase: 0.95, id: 'chispaViajera' }],
    ['rack', { en: [-3.1, 0, -1.6], gira: 22, colorLuz: '#38bdf8', color2: '#facc15', luz: true, fuerza: 1.6 }],
    ['rack', { en: [3.2, 0, -1.8], gira: -22, colorLuz: '#38bdf8', color2: '#fb7185', luz: true, fuerza: 1.4 }],
  ],
};
