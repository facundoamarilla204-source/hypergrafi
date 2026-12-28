// Plató: Living cálido dorado (Escena 1 + fondo de portada CoverFrame)
import '../piezas/memoria.js';

export default {
  luz: 'interior_calido',
  sala: {
    ancho: 9.0,
    fondo: 7.5,
    alto: 4.0,
    pared: '#7a4432',
    suelo: 'tablones',
    techo: '#4a281e',
    zocalo: '#e6d8c3',
    zocaloAlto: 0.2,
    huecos: [{ pared: 'fondo', x: -1.6, y: 1.3, ancho: 1.6, alto: 1.5 }],
  },
  marcas: {
    abuelo: [-0.35, 0, 0.7],
    caja1985: [1.05, 0, 0.55],
  },
  piezas: [
    ['ventana', { en: [-1.6, 1.3, -3.75], ancho: 1.6, alto: 1.5, cortinas: '#b45309' }],
    ['sofa', { en: [-0.4, 0, -0.35], ancho: 2.2, color: '#9c2536' }],
    ['alfombra', { en: [0, 0.02, 0.6], ancho: 4.2, largo: 2.8, color: '#b45309', borde: '#fbbf24' }],
    ['lampara', { tipo: 'pie', en: [-2.3, 0, -0.8], color: '#fbbf24', luz: true, fuerza: 2.4, alcance: 9 }],
    ['estanteria', { en: [2.4, 0, -3.4], alto: 2.4, semilla: 3 }],
    ['cuadro', { en: [0.9, 2.3, -3.7], tipo: 'retrato', semilla: 5 }],
    ['reloj_pared', { en: [2.4, 3.0, -3.7], hora: 10.15 }],
    ['caja_recuerdo', { en: 'caja1985', texto: '1985', tam: 1.05, luz: true, id: 'caja1985' }],
  ],
};
