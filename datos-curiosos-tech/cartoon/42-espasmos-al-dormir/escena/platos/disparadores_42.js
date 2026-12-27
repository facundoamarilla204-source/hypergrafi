// Escena 6: Tres cortes rápidos con los disparadores — Estrés, Poco sueño y Cafeína.
import '../piezas/mioclonias.js';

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
    posEstres: [-5.4, 0, 0.5],
    posSueno: [0.0, 0, 0.5],
    posCafeina: [5.4, 0, 0.5],
  },
  piezas: [
    ['tarjeta_42', { en: [-5.4, 1.85, -1.6], tipo: 'estres', ancho: 2.1, alto: 2.3, id: 'cardEstres' }],
    ['tarjeta_42', { en: [0.0, 1.85, -1.6], tipo: 'sueno', ancho: 2.1, alto: 2.3, id: 'cardSueno' }],
    ['tarjeta_42', { en: [5.4, 1.85, -1.6], tipo: 'cafeina', ancho: 2.1, alto: 2.3, id: 'cardCafeina' }],
  ],
};
