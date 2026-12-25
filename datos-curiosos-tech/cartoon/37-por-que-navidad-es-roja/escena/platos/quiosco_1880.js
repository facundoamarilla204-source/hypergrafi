// Escena 3: Quiosco vintage de 1880 con portada gigante de Santa en rojo.
import '../piezas/navidad.js';

export default {
  luz: 'dorado',
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'adoquin', color: '#9c9288' } },
  fondos: [
    { tipo: 'pueblo', distancia: 260, alto: 54, base: -2 },
    { tipo: 'colinas', distancia: 420, alto: 70, base: -5 },
  ],
  marcas: {
    revista: [-0.35, 0, 0.7],
    lector: [1.15, 0, 1.15],
  },
  piezas: [
    ['revista_1880', { en: 'revista', gira: 10, ancho: 1.75, alto: 2.35, id: 'revista' }],
    ['kiosco', { en: [-2.6, 0, -2.8], gira: 18, color: '#2b5e4e', toldo: '#b32d2d', texto: 'PRENSA 1880' }],
    ['farola', { en: [2.8, 0, -1.8], luz: true, fuerza: 1.6, alcance: 9 }],
    ['edificio', { en: [-8.5, 0, -10], ancho: 10, pisos: 3, color: '#d9c2a3', semilla: 2 }],
    ['edificio', { en: [7.5, 0, -10.5], ancho: 11, pisos: 4, color: '#c9b396', semilla: 4 }],
    ['banco_calle', { en: [2.6, 0, -3.8], gira: -15 }],
    ['buzon', { en: [2.2, 0, -0.6], color: '#d93829', texto: '1880' }],
  ],
};
