// Plató 4: Pasillos oscuros de tribunales — la pregunta sobre el desvío desde el Estado (Acto 4)
export default {
  luz: 'interior_frio',
  cielo: { nubes: 0 },
  sala: {
    ancho: 8.5, fondo: 13, alto: 5.4, sombra: true,
    pared: { tipo: 'marmol', color: '#2b3447', metros: 2.6 },
    suelo: { tipo: 'baldosa', color: '#394152', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#1e2536', metros: 2.5 },
    zocalo: { tipo: 'madera', color: '#1b1613', metros: 1.2 }, zocaloAlto: 0.65,
  },
  marcas: {
    figura: [0, 0, -3.8],
  },
  piezas: [
    ['alfombra', { en: [0, 0.01, -3.5], ancho: 2.6, largo: 7.5, color: '#7f1d1d', borde: '#f2c230', motivo: '#5c1414' }],
    ['escritorio', { en: [0, 0, -2.8], ancho: 1.8, fondo: 0.85, color: '#4f321d' }],
    ['lampara_flexo', { en: [-0.65, 0.75, -2.65], color: '#d99b26', luz: true, colorLuz: '#ffe2a8', fuerza: 2.2 }],
    ['monitor_pared', { en: [0, 2.45, -6.1], ancho: 2.5, alto: 1.3, pantalla: 'texto', texto: 'DESVIO ?', acento: '#ef4444', fondo: '#0c1324', luz: true, colorLuz: '#fca5a5', fuerza: 1.4 }],
    ['columna', { en: [-3.4, 0, -5.0], alto: 5.2, color: '#475569' }],
    ['columna', { en: [3.4, 0, -5.0], alto: 5.2, color: '#475569' }],
  ],
  banco: { centro: [0, 1.4, -3.8], amplitud: 11 },
};
