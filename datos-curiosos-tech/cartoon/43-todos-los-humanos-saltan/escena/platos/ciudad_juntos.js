// Escena 3: Todos los 8.000 millones apretados hombro con hombro en una sola ciudad brillante.
import '../piezas/salto.js';

export default {
  luz: 'dia',
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'adoquin', color: '#64748b' } },
  fondos: [
    { tipo: 'ciudad', distancia: 210, alto: 95, base: -3, luces: false },
  ],
  marcas: {
    h1: [-1.1, 0, 0.8],
    h2: [-0.35, 0, 0.7],
    h3: [0.38, 0, 0.75],
    h4: [1.1, 0, 0.85],
  },
  piezas: [
    ['mapa_ciudad', { en: [0, 2.3, -2.5], ancho: 3.1, alto: 1.55, id: 'mapaCiudad' }],
    ['edificio', { en: [-11, 0, -9], ancho: 10, pisos: 7, semilla: 2 }],
    ['edificio', { en: [11, 0, -9], ancho: 10, pisos: 7, semilla: 5 }],
    ['farola', { en: [-3.8, 0, -2.5], luz: false }],
    ['farola', { en: [3.8, 0, -2.5], gira: 180, luz: false }],
  ],
  multitudes: {
    humanidad: {
      tipo: 'grupo',
      en: [0, 0, -2.8],
      n: 24,
      zona: [6.5, 4.5],
      accion: 'vitorea',
      semilla: 11,
    },
  },
};
