// Plató: Estudio cálido de edición de recuerdos y balanza (Escenas 6 y 7)
import '../piezas/memoria.js';

export default {
  luz: 'interior_calido',
  sala: {
    ancho: 8.5,
    fondo: 7.0,
    alto: 3.8,
    pared: '#5c3d2e',
    suelo: 'tablones',
    techo: '#3b241a',
    zocalo: '#e2d5c0',
    zocaloAlto: 0.18,
  },
  marcas: {
    foto: [0.35, 0, 0.25],
    editor: [-1.05, 0, 0.75],
    balanzaMesa: [0, 0.75, 0.2],
  },
  piezas: [
    ['foto_recuerdo', { en: 'foto', gira: -10, ancho: 1.9, alto: 2.15, id: 'fotoRecuerdo' }],
    ['mesa_simple', { en: [0, 0, 0.2], ancho: 2.2, fondo: 1.1, alto: 0.75, id: 'mesaBalanza' }],
    ['balanza', { en: 'balanzaMesa', alto: 1.25, inclina: -18, oro: true, id: 'balanza' }],
    ['lampara', { tipo: 'pie', en: [-2.3, 0, -0.8], color: '#fbbf24', luz: true, fuerza: 2.2, alcance: 9 }],
    ['lampara', { tipo: 'pie', en: [2.3, 0, -0.8], color: '#fde68a', luz: true, fuerza: 2.0, alcance: 9 }],
    ['estanteria', { en: [-2.6, 0, -3.2], alto: 2.3, semilla: 2 }],
    ['estanteria', { en: [2.6, 0, -3.2], alto: 2.3, semilla: 6 }],
    ['alfombra', { en: [0, 0.02, 0.6], ancho: 3.8, largo: 2.6, color: '#9c2536', borde: '#fbbf24' }],
  ],
};
