// Escena 5: Oficina financiera moderna a oscuras con gráficos cayendo en picada roja y pánico total.
import '../piezas/internet.js';

export default {
  luz: { base: 'interior_frio', ambiente: { cielo: [0.22, 0.08, 0.12], suelo: [0.16, 0.06, 0.08] }, grado: { contraste: 1.15, saturacion: 1.22, vineta: 0.35 } },
  sala: {
    ancho: 12,
    fondo: 11,
    alto: 4.8,
    pared: '#161926',
    suelo: { tipo: 'baldosa', color: '#1e2433' },
    techo: '#0f131f',
  },
  marcas: {
    trader1: [-1.5, 0, 0.8],
    trader2: [1.4, 0, 0.6],
    trader3: [0.0, 0, 1.9],
  },
  piezas: [
    ['cartel_bolsa', { en: [0, 2.05, -4.8], ancho: 3.8, alto: 1.95, id: 'cartelCrash' }],
    ['monitor_pared', { en: [-3.8, 1.85, -4.7], ancho: 2.3, alto: 1.35, pantalla: 'grafica', sube: false, acento: '#ff2d44', fondo: '#14070c', luz: true, colorLuz: '#ff2d44', fuerza: 2.2 }],
    ['monitor_pared', { en: [3.8, 1.85, -4.7], ancho: 2.3, alto: 1.35, pantalla: 'grafica', sube: false, acento: '#ff2d44', fondo: '#14070c', luz: true, colorLuz: '#ff2d44', fuerza: 2.2 }],
    ['escritorio', { en: [-2.4, 0, -1.6], ancho: 1.8, color: '#2b3142' }],
    ['escritorio', { en: [2.4, 0, -1.6], ancho: 1.8, color: '#2b3142' }],
    ['ordenador', { en: [-2.4, 0.75, -1.6], pantalla: 'grafica', sube: false, acento: '#ff2d44', fondo: '#16070c', luz: true, colorLuz: '#ff3b4f', fuerza: 1.4 }],
    ['ordenador', { en: [2.4, 0.75, -1.6], pantalla: 'grafica', sube: false, acento: '#ff2d44', fondo: '#16070c', luz: true, colorLuz: '#ff3b4f', fuerza: 1.4 }],
    ['silla_oficina', { en: [-2.4, 0, -0.7], color: '#dc2626' }],
    ['silla_oficina', { en: [2.4, 0, -0.7], color: '#dc2626' }],
    ['rack', { en: [-4.8, 0, -3.0], gira: 28, colorLuz: '#ff2d44', color2: '#f97316', luz: true, fuerza: 1.6 }],
    ['rack', { en: [4.8, 0, -3.0], gira: -28, colorLuz: '#ff2d44', color2: '#f97316', luz: true, fuerza: 1.6 }],
  ],
};
