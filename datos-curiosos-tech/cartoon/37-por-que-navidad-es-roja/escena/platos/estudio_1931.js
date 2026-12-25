// Escena 4: Estudio de ilustrador en 1931 con lámpara cálida y caballete.
import '../piezas/navidad.js';

export default {
  luz: 'interior_calido',
  sala: {
    ancho: 8.5,
    fondo: 7.0,
    alto: 3.8,
    pared: '#3e4a6b',
    suelo: 'tablones',
    techo: '#262d45',
    zocalo: '#e2d7c5',
    zocaloAlto: 0.18,
    huecos: [{ pared: 'fondo', x: -1.8, y: 1.2, ancho: 1.5, alto: 1.5 }],
  },
  marcas: {
    ilustrador: [-0.95, 0, 0.9],
    caballete: [0.55, 0, 0.35],
  },
  piezas: [
    ['ventana', { en: [-1.8, 1.2, -3.5], ancho: 1.5, alto: 1.5 }],
    ['caballete_1931', { en: 'caballete', gira: -16, escalaLienzo: 1.05, id: 'caballete' }],
    ['escritorio', { en: [-1.8, 0, -1.3], gira: 18 }],
    ['lampara_flexo', { en: [-1.35, 0.75, -1.1], gira: 40, color: '#e23b3b', luz: true, fuerza: 2.2, alcance: 6 }],
    ['lampara', { tipo: 'pie', en: [2.2, 0, -1.5], color: '#f2c230', luz: true, fuerza: 2.0, alcance: 8 }],
    ['estanteria', { en: [2.6, 0, -3.2], alto: 2.3, semilla: 3 }],
    ['cuadro', { en: [0.6, 2.3, -3.45], tipo: 'abstracto', semilla: 4 }],
    ['alfombra', { en: [0, 0.02, 0.5], ancho: 3.4, largo: 2.6, color: '#9c2536', borde: '#f2c230' }],
    ['papelera', { en: [-2.6, 0, -0.7] }],
    ['libros', { en: [-2.1, 0.75, -1.4], n: 5 }],
  ],
};
