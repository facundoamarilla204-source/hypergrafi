// Plató 4: Despacho donde nace la sospecha y se redacta la alerta a las autoridades
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 8.5, fondo: 12, alto: 5.2, sombra: true,
    pared: { tipo: 'enlucido', color: '#e6dcc8', metros: 2.5 },
    suelo: { tipo: 'madera', color: '#70492d', metros: 2.0 },
    techo: { tipo: 'enlucido', color: '#f2ece0', metros: 2.5 },
    zocalo: { tipo: 'madera', color: '#4d301c', metros: 1.2 }, zocaloAlto: 0.65,
  },
  marcas: {
    hermann: [-0.6, 0, -3.6],
    contacto: [1.1, 0, -3.3],
  },
  piezas: [
    ['alfombra', { en: [0, 0.01, -3.2], ancho: 3.4, largo: 6.2, color: '#2b436e', borde: '#f2c230', motivo: '#1b2d4d' }],
    ['escritorio', { en: [-0.5, 0, -2.7], ancho: 1.9, fondo: 0.85, color: '#6e4122' }],
    ['lampara_flexo', { en: [-1.15, 0.75, -2.55], color: '#d99b26', luz: true, colorLuz: '#ffe2a8', fuerza: 2.2 }],
    ['pizarra', { en: [0, 0, -5.6], ancho: 2.4, alto: 1.35, texto: 'KLEMENT = ?', pie: true, marco: '#1e3a6e' }],
    ['estanteria', { en: [-3.2, 0, -5.5], ancho: 1.2, alto: 2.3, color: '#6e4122', semilla: 3 }],
    ['estanteria', { en: [3.2, 0, -5.5], ancho: 1.2, alto: 2.3, color: '#6e4122', semilla: 6 }],
    ['archivador', { en: [2.2, 0, -4.6], color: '#64748b' }],
  ],
  banco: { centro: [0, 1.3, -3.5], amplitud: 10 },
};
