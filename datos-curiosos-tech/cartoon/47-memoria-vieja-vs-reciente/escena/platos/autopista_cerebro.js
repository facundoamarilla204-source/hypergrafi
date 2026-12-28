// Plató: Autopista neuronal dorada estilizada (Escenas 2 y 3)
import '../piezas/memoria.js';

export default {
  luz: 'noche',
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'adoquin', color: '#1b1d30' } },
  fondos: [
    { tipo: 'montanas', distancia: 460, alto: 120, base: -8, color: '#1b1e38' },
  ],
  marcas: {
    prota: [-0.95, 0, 1.0],
    vinilo: [1.05, 0, 0.6],
    auto: [-1.25, 0, -3.4],
  },
  piezas: [
    ['autopista_neuronal', { en: [0, 0.02, -4], largo: 28, ancho: 3.8 }],
    ['vinilo_retro', { en: 'vinilo', radio: 0.78, gira: -18, id: 'vinilo' }],
    ['coche', { en: 'auto', gira: 18, color: '#e01e2b', faros: true, escala: 0.62, id: 'autoClasico' }],
    ['caja_recuerdo', { en: [-2.4, 0, -1.0], texto: '1980', tam: 0.9, luz: true }],
    ['caja_recuerdo', { en: [2.5, 0, -2.5], texto: '1985', tam: 0.9, luz: true }],
    ['farola', { en: [-2.7, 0, -5.0], alto: 3.6, luz: true, colorLuz: '#fbbf24', fuerza: 2.2, alcance: 10 }],
    ['farola', { en: [2.7, 0, -5.0], alto: 3.6, gira: 180, luz: true, colorLuz: '#fbbf24', fuerza: 2.2, alcance: 10 }],
  ],
};
