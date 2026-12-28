// Plató 2: Despacho corporativo en penumbra (Acto 2: el empresario en las sombras de los años 90)
export default {
  luz: 'interior_frio',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.0, fondo: 12, alto: 5.4, sombra: true,
    pared: { tipo: 'marmol', color: '#2b3447', metros: 2.6 },
    suelo: { tipo: 'madera', color: '#3b2c23', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#1f2636', metros: 2.5 },
    zocalo: { tipo: 'madera', color: '#1a1410', metros: 1.2 }, zocaloAlto: 0.65,
  },
  marcas: {
    empresario: [0, 0, -3.8],
    guardaespaldas: [1.4, 0, -3.5],
  },
  piezas: [
    ['alfombra', { en: [0, 0.01, -3.2], ancho: 3.6, largo: 6.4, color: '#1e3a6e', borde: '#f2c230', motivo: '#122240' }],
    ['escritorio', { en: [0, 0, -2.8], ancho: 2.2, fondo: 0.9, color: '#4f321d' }],
    ['lampara_flexo', { en: [-0.8, 0.75, -2.65], color: '#d99b26', luz: true, colorLuz: '#ffe2a8', fuerza: 2.2 }],
    ['monitor_pared', { en: [0, 2.45, -5.8], ancho: 2.5, alto: 1.3, pantalla: 'texto', texto: 'SIN ROSTRO', acento: '#f2c230', fondo: '#0b1529', luz: true, colorLuz: '#93c5fd', fuerza: 1.3 }],
    ['estanteria', { en: [-3.3, 0, -5.5], ancho: 1.2, alto: 2.4, color: '#4f321d', semilla: 2 }],
    ['estanteria', { en: [3.3, 0, -5.5], ancho: 1.2, alto: 2.4, color: '#4f321d', semilla: 5 }],
  ],
  banco: { centro: [0, 1.4, -3.6], amplitud: 10 },
};
