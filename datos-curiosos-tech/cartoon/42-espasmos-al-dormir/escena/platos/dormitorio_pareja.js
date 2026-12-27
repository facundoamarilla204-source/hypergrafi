// Escenas 1, 7 y 8: Dormitorio nocturno cálido con cama, velador, ventana estrellada y tilde verde opcional.
import '../piezas/mioclonias.js';

export default {
  luz: { base: 'noche', cielo: { estrellas: 0.9 }, grado: { saturacion: 1.12, resplandor: 0.22 } },
  sala: {
    ancho: 10,
    fondo: 8.8,
    alto: 4.5,
    pared: '#242f4d',
    suelo: { tipo: 'tablones', color: '#6b472b' },
    techo: '#182138',
    huecos: [{ muro: 'fondo', x: 0.0, y: 1.55, ancho: 2.2, alto: 1.65 }],
  },
  cielo: { nubes: 2 },
  marcas: {
    durmienteCama: [-0.45, 0.48, -0.8],
    observadorPos: [1.15, 0, -0.2],
  },
  piezas: [
    ['ventana', { en: [0.0, 1.55, -4.4], ancho: 2.2, alto: 1.65, cortinas: '#38bdf8' }],
    ['cama', { en: [-0.45, 0, -1.1], ancho: 1.65, largo: 2.3, color: '#3b82f6', sabana: '#e0f2fe', almohadas: 2 }],
    ['durmiente_acostado', { en: [-0.45, 0, -1.1], id: 'durmienteAcostado' }],
    ['mesa', { en: [-2.15, 0, -1.2], largo: 0.85, ancho: 0.7, alto: 0.72, color: '#7a4f2d' }],
    ['lampara_flexo', { en: [-2.15, 0.73, -1.2], color: '#f59e0b', luz: true, colorLuz: '#ffd584', fuerza: 2.8, alcance: 8.5 }],
    ['tilde_normal', { en: [-0.2, 2.35, -1.2], ancho: 2.2, alto: 1.0, id: 'tildeNormal' }],
    ['estanteria', { en: [3.1, 0, -3.5], gira: -18, ancho: 1.2, alto: 2.1, semilla: 5 }],
    ['planta', { en: [-3.3, 0, -3.3], alto: 1.35, semilla: 2 }],
  ],
};
