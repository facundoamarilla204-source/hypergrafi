// Escena 2: Taller/salón antiguo del siglo XIX en perspectiva.
export default {
  luz: 'interior_calido',
  sala: {
    ancho: 10,
    fondo: 8,
    alto: 4.2,
    pared: '#7a3b2e',
    suelo: 'tablones',
    techo: '#4a261d',
    zocalo: '#d9c5a0',
    zocaloAlto: 0.22,
    huecos: [{ pared: 'fondo', x: 0, y: 1.3, ancho: 2.0, alto: 1.8, arco: true }],
  },
  marcas: {
    santaVerde: [-1.55, 0, 0.7],
    santaAzul: [0, 0, 0.85],
    santaVioleta: [1.55, 0, 0.7],
  },
  piezas: [
    ['ventana', { en: [0, 1.3, -4.0], ancho: 2.0, alto: 1.8, cortinas: '#b3202c' }],
    ['alfombra', { en: [0, 0.02, 0.7], ancho: 4.6, largo: 3.0, color: '#9c2536', borde: '#f2c230' }],
    ['estanteria', { en: [-3.5, 0, -3.7], alto: 2.5, semilla: 2 }],
    ['estanteria', { en: [3.5, 0, -3.7], alto: 2.5, semilla: 4 }],
    ['cuadro', { en: [-2.1, 2.4, -3.95], tipo: 'retrato', semilla: 2 }],
    ['cuadro', { en: [2.1, 2.4, -3.95], tipo: 'paisaje', semilla: 3 }],
    ['candelabro', { en: [-3.6, 0, -1.2], luz: true, fuerza: 2.0, alcance: 9 }],
    ['candelabro', { en: [3.6, 0, -1.2], luz: true, fuerza: 2.0, alcance: 9 }],
    ['mesa', { en: [-3.8, 0, 0.8], gira: 90, largo: 1.6 }],
    ['reloj_pared', { en: [0, 3.45, -3.95], hora: 9.25 }],
  ],
};
