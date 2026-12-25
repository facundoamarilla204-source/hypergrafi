// Plató: Tierra de Nadie nevada entre las dos trincheras (Escenas 1, 3, 7 y 8)
import '../piezas/tregua.js';

export default {
  luz: 'noche',
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'hierba', color: '#cfdced' } },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 110, base: -6, color: '#1b2640' },
    { tipo: 'bosque', distancia: 220, alto: 36, base: -2, color: '#141e33' },
  ],
  marcas: {
    centroBrit: [-0.85, 0, 0.6],
    centroAlem: [0.85, 0, 0.6],
    bordeBrit: [-3.8, 0, 3.2],
    bordeAlem: [3.8, 0, -2.6],
    trincheraAlemCentro: [0, 0, -5.2],
  },
  piezas: [
    // Luna llena al fondo
    ['luna_llena', { en: [0, 14, -46], radio: 2.8 }],
    // Trinchera alemana (fondo -Z) con arbolitos con velas encendidas
    ['trinchera_muro', { en: [0, 0, -6.2], largo: 18, alto: 1.35, id: 'muroAleman' }],
    ['arbolito_vela', { en: [-2.4, 1.35, -6.0], alto: 1.05, luz: true }],
    ['arbolito_vela', { en: [0.0, 1.35, -6.0], alto: 1.15, luz: true, id: 'arbolCentro' }],
    ['arbolito_vela', { en: [2.4, 1.35, -6.0], alto: 1.05, luz: true }],
    ['arbolito_vela', { en: [-4.8, 1.35, -6.0], alto: 0.95, luz: false }],
    ['arbolito_vela', { en: [4.8, 1.35, -6.0], alto: 0.95, luz: false }],
    // Trinchera británica (frente +Z)
    ['trinchera_muro', { en: [0, 0, 5.4], largo: 18, alto: 1.3 }],
    // Alambres de púas en los laterales (dejando el corredor central libre para el encuentro)
    ['alambre_puas', { en: [-3.6, 0, -2.4], gira: 12, largo: 3.4 }],
    ['alambre_puas', { en: [3.6, 0, -2.2], gira: -14, largo: 3.4 }],
    ['alambre_puas', { en: [-3.8, 0, 2.2], gira: -10, largo: 3.2 }],
    ['alambre_puas', { en: [3.8, 0, 2.4], gira: 12, largo: 3.2 }],
    // Pinos invernales lejanos
    ['arbol', { tipo: 'pino', en: [-8.5, 0, -11], alto: 5.5, color: '#1b3a3a' }],
    ['arbol', { tipo: 'pino', en: [8.8, 0, -12], alto: 6.0, color: '#1b3a3a' }],
    ['roca', { en: [-5.5, 0, -0.5], color: '#5c6678' }],
    ['roca', { en: [5.8, 0, 0.4], color: '#5c6678' }],
  ],
};
