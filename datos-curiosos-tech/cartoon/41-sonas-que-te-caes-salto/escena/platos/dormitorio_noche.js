// Escenas 1, 6 y 8: Dormitorio nocturno cálido con cama, velador y ventana estrellada.
import '../piezas/sueno.js';

export default {
  luz: { base: 'noche', cielo: { estrellas: 0.9 }, grado: { saturacion: 1.12, resplandor: 0.22 } },
  sala: {
    ancho: 9.5,
    fondo: 8.5,
    alto: 4.4,
    pared: '#27304d',
    suelo: { tipo: 'tablones', color: '#6b472b' },
    techo: '#1a2238',
    huecos: [{ muro: 'fondo', x: 0.2, y: 1.55, ancho: 2.1, alto: 1.65 }],
  },
  cielo: { nubes: 2 },
  marcas: {
    camaCentro: [0.0, 0.48, -0.8],
    juntoCama: [0.0, 0, 0.3],
  },
  piezas: [
    ['ventana', { en: [0.2, 1.55, -4.25], ancho: 2.1, alto: 1.65, cortinas: '#38bdf8' }],
    ['cama', { en: [0.0, 0, -1.1], ancho: 1.6, largo: 2.3, color: '#3b82f6', sabana: '#e0f2fe', almohadas: 2 }],
    ['mesa', { en: [-1.7, 0, -1.2], largo: 0.85, ancho: 0.7, alto: 0.72, color: '#7a4f2d' }],
    ['lampara_flexo', { en: [-1.7, 0.73, -1.2], color: '#f59e0b', luz: true, colorLuz: '#ffd584', fuerza: 2.8, alcance: 8.5 }],
    ['estanteria', { en: [2.9, 0, -3.4], gira: -18, ancho: 1.2, alto: 2.1, semilla: 4 }],
    ['planta', { en: [-3.1, 0, -3.2], alto: 1.35, semilla: 3 }],
  ],
};
