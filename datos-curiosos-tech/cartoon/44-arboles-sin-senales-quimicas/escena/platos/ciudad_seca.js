// Escena 6: Ciudad seca con furgoneta de mantenimiento y costos disparados.
import '../piezas/arboles.js';

export default {
  luz: 'dia',
  cielo: { nubes: 3 },
  suelo: { textura: { tipo: 'adoquin', color: '#78716c' } },
  fondos: [
    { tipo: 'ciudad', distancia: 220, alto: 90, base: -3, luces: false },
  ],
  marcas: {
    operarioPos: [-1.2, 0, 1.1],
  },
  piezas: [
    ['carretera', { en: [0, 0.02, -3.0], largo: 55, ancho: 7.0 }],
    ['furgoneta', { en: [1.3, 0, -2.5], color: '#facc15', rotulo: 'PODA' }],
    ['arbol_urbano', { en: [-2.2, 0, -1.2], escalaBase: 0.95, estado: 'seco' }],
    ['cartel_mantenimiento', { en: [0.0, 2.7, -1.2], ancho: 2.8, alto: 1.25, id: 'cartelMant' }],
    ['edificio', { en: [-11.5, 0, -10], ancho: 10, pisos: 6, semilla: 4 }],
    ['edificio', { en: [11.5, 0, -10], ancho: 10, pisos: 6, semilla: 8 }],
  ],
};
