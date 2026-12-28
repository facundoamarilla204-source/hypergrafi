// Plató 5: Sala de peritajes e inteligencia — hipótesis enfrentadas y Triple Frontera (Acto 5)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.0, fondo: 12, alto: 5.4, sombra: true,
    pared: { tipo: 'enlucido', color: '#e2d7c3', metros: 2.5 },
    suelo: { tipo: 'madera', color: '#6b462b', metros: 2.0 },
    techo: { tipo: 'enlucido', color: '#efe9dd', metros: 2.5 },
    zocalo: { tipo: 'madera', color: '#472d1a', metros: 1.2 }, zocaloAlto: 0.65,
  },
  marcas: {
    perito1: [-0.95, 0, -3.5],
    perito2: [1.05, 0, -3.5],
  },
  piezas: [
    ['alfombra', { en: [0, 0.01, -3.2], ancho: 3.4, largo: 6.2, color: '#1e3a6e', borde: '#f2c230', motivo: '#14284d' }],
    ['escritorio', { en: [0, 0, -2.7], ancho: 2.1, fondo: 0.9, color: '#6e4122' }],
    ['lampara_flexo', { en: [-0.75, 0.75, -2.55], color: '#d99b26', luz: true, colorLuz: '#ffe2a8', fuerza: 2.2 }],
    ['pizarra', { en: [0, 0, -5.6], ancho: 2.6, alto: 1.35, texto: 'TRIPLE FRONTERA', pie: true, marco: '#1e3a6e' }],
    ['estanteria', { en: [-3.2, 0, -5.4], ancho: 1.2, alto: 2.3, color: '#6e4122', semilla: 2 }],
    ['estanteria', { en: [3.2, 0, -5.4], ancho: 1.2, alto: 2.3, color: '#6e4122', semilla: 5 }],
  ],
  banco: { centro: [0, 1.3, -3.5], amplitud: 10 },
};
