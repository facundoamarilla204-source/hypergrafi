// Plató: Interior de la trinchera británica en Nochebuena (Escenas 2, 5 y 6)
import '../piezas/tregua.js';

export default {
  luz: 'noche',
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'tablones', color: '#5e4634' } },
  fondos: [
    { tipo: 'montanas', distancia: 460, alto: 100, base: -6, color: '#182238' },
  ],
  marcas: {
    brit1: [-0.75, 0, 0.8],
    brit2: [0.85, 0, 0.9],
    britSolo: [0, 0, 0.85],
    salida: [0, 0.3, -1.6],
  },
  piezas: [
    ['trinchera_muro', { en: [0, 0, -1.8], largo: 14, alto: 1.35, id: 'parapetoBrit' }],
    ['rifle_apoyado', { en: [-1.15, 0, -1.45], inclina: 16, id: 'rifle' }],
    ['alambre_puas', { en: [-2.8, 0, -3.5], gira: 10, largo: 3.0 }],
    ['alambre_puas', { en: [2.8, 0, -3.5], gira: -10, largo: 3.0 }],
    // Arbolitos lejanos iluminándose en el horizonte alemán
    ['arbolito_vela', { en: [-1.6, 0.4, -7.5], alto: 1.1, luz: true }],
    ['arbolito_vela', { en: [1.5, 0.4, -7.8], alto: 1.1, luz: true }],
    // Caja de madera y lámpara cálida de trinchera
    ['caja', { en: [-2.1, 0, 0.4], tam: 0.72, tipo: 'madera' }],
    ['vela', { en: [-2.1, 0.72, 0.4], luz: true, fuerza: 1.8, alcance: 6 }],
    ['barril', { en: [2.2, 0, -0.3] }],
  ],
};
