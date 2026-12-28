// Plató: Archivo cerebral con carpetas nuevas parpadeando en rojo vs. cajas viejas firmes (Escena 5)
import '../piezas/memoria.js';

export default {
  luz: 'noche',
  cielo: { nubes: 3 },
  suelo: { textura: { tipo: 'baldosa', color: '#1e2436' } },
  fondos: [
    { tipo: 'ciudad', distancia: 300, alto: 70, base: -4, luces: false },
  ],
  marcas: {
    archivo: [0, 0, -1.2],
    observador: [-1.45, 0, 0.9],
  },
  piezas: [
    ['archivo_cerebral', { en: 'archivo', ancho: 3.8, id: 'archivo' }],
    ['caja_recuerdo', { en: [2.1, 0, -0.4], texto: '1980', tam: 0.85, luz: true }],
    ['lampara', { tipo: 'pie', en: [-2.4, 0, -0.6], color: '#fbbf24', luz: true, fuerza: 1.8, alcance: 8 }],
  ],
};
