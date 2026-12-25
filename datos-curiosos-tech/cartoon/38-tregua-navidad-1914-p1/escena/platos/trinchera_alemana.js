// Plató: Trinchera alemana iluminada con velitas cálidas (Escena 4)
import '../piezas/tregua.js';

export default {
  luz: 'noche',
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'tablones', color: '#4d3b2c' } },
  fondos: [
    { tipo: 'montanas', distancia: 460, alto: 100, base: -6, color: '#182238' },
  ],
  marcas: {
    alem1: [-0.72, 0, 0.8],
    alem2: [0.72, 0, 0.85],
  },
  piezas: [
    ['trinchera_muro', { en: [0, 0, -1.5], largo: 14, alto: 1.3 }],
    ['arbolito_vela', { en: [-1.45, 1.3, -1.35], alto: 1.05, luz: true }],
    ['arbolito_vela', { en: [0.0, 1.3, -1.35], alto: 1.15, luz: true }],
    ['arbolito_vela', { en: [1.45, 1.3, -1.35], alto: 1.05, luz: true }],
    ['vela', { en: [-0.9, 1.3, -1.2], luz: false }],
    ['vela', { en: [0.9, 1.3, -1.2], luz: false }],
    ['caja', { en: [2.0, 0, 0.4], tam: 0.75, tipo: 'madera' }],
    ['barril', { en: [-2.2, 0, 0.2] }],
  ],
};
