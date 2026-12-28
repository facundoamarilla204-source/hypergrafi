// Plató 4: Despacho judicial en penumbra — expediente sin juicio oral (Acto 4)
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
    juez: [0, 0, -3.8],
  },
  piezas: [
    ['alfombra', { en: [0, 0.01, -3.5], ancho: 2.6, largo: 7.5, color: '#1e3a6e', borde: '#f2c230', motivo: '#122240' }],
    ['escritorio', { en: [0, 0, -2.8], ancho: 1.9, fondo: 0.85, color: '#4f321d' }],
    ['lampara_flexo', { en: [-0.65, 0.75, -2.65], color: '#d99b26', luz: true, colorLuz: '#ffe2a8', fuerza: 2.2 }],
    ['monitor_pared', { en: [0, 2.45, -6.1], ancho: 2.7, alto: 1.35, pantalla: 'texto', texto: 'SIN JUICIO ?', acento: '#f2c230', fondo: '#0c1324', luz: true, colorLuz: '#93c5fd', fuerza: 1.4 }],
    ['archivador', { en: [-2.8, 0, -5.0], color: '#64748b' }],
    ['archivador', { en: [2.8, 0, -5.0], color: '#64748b' }],
  ],
  banco: { centro: [0, 1.4, -3.8], amplitud: 11 },
};
