// Escena 7: Tres cortes rápidos con los disparadores cartoon — Cansancio, Estrés y Cafeína.
import '../piezas/sueno.js';

export default {
  luz: { base: 'interior_calido', grado: { saturacion: 1.18, contraste: 1.06 } },
  sala: {
    ancho: 18,
    fondo: 10,
    alto: 4.8,
    pared: '#1a1f36',
    suelo: { tipo: 'tablones', color: '#3b3348' },
    techo: '#121629',
  },
  marcas: {
    posCansancio: [-5.4, 0, 0.5],
    posEstres: [0.0, 0, 0.5],
    posCafeina: [5.4, 0, 0.5],
  },
  piezas: [
    ['tarjeta_disparador', { en: [-5.4, 1.85, -1.6], tipo: 'cansancio', ancho: 2.1, alto: 2.3, id: 'cardCansancio' }],
    ['tarjeta_disparador', { en: [0.0, 1.85, -1.6], tipo: 'estres', ancho: 2.1, alto: 2.3, id: 'cardEstres' }],
    ['tarjeta_disparador', { en: [5.4, 1.85, -1.6], tipo: 'cafeina', ancho: 2.1, alto: 2.3, id: 'cardCafeina' }],
  ],
};
