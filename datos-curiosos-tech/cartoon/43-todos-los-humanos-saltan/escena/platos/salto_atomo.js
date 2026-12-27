// Escena 4: Salto sincronizado (izquierda) + corte a zoom microscópico del átomo (derecha).
import '../piezas/salto.js';

export default {
  luz: { base: 'interior_frio', ambiente: { cielo: [0.1, 0.2, 0.35], suelo: [0.08, 0.14, 0.25] }, grado: { saturacion: 1.22, contraste: 1.08 } },
  sala: {
    ancho: 18,
    fondo: 10,
    alto: 5.0,
    pared: '#0b1529',
    suelo: { tipo: 'baldosa', color: '#13223d' },
    techo: '#070e1c',
  },
  marcas: {
    salto1: [-5.6, 0, 0.5],
    salto2: [-4.6, 0, 0.4],
    salto3: [-3.6, 0, 0.5],
  },
  piezas: [
    ['atomo_micro', { en: [4.6, 0.85, -0.5], id: 'atomoMicro' }],
    ['rack', { en: [1.4, 0, -2.5], gira: 18, colorLuz: '#38bdf8', color2: '#facc15', luz: true, fuerza: 1.4 }],
    ['rack', { en: [7.6, 0, -2.5], gira: -18, colorLuz: '#38bdf8', color2: '#ef4444', luz: true, fuerza: 1.4 }],
  ],
};
