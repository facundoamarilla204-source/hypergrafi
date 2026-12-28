// Plató 3: Despacho presidencial (usado para Ramón Puerta 48h en interior_calido y Eduardo Camaño 2 días en interior_frio)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 8.5, fondo: 12, alto: 5.2, sombra: true,
    pared: { tipo: 'enlucido', color: '#e8dcc4', metros: 2.5 },
    suelo: { tipo: 'madera', color: '#7d5233', metros: 2.0 },
    techo: { tipo: 'enlucido', color: '#f4efe6', metros: 2.5 },
    zocalo: { tipo: 'madera', color: '#54351e', metros: 1.2 }, zocaloAlto: 0.65,
  },
  marcas: {
    presidente: [0, 0, -3.8],
    asesor: [1.35, 0, -3.2],
  },
  piezas: [
    ['alfombra', { en: [0, 0.01, -3.2], ancho: 3.4, largo: 6.5, color: '#8f1d2c', borde: '#f2c230', motivo: '#691420' }],
    ['escritorio', { en: [0, 0, -2.8], ancho: 2.1, fondo: 0.9, color: '#6e4122' }],
    ['lampara_flexo', { en: [-0.75, 0.75, -2.65], color: '#d99b26', luz: true, colorLuz: '#ffe2a8', fuerza: 2.2 }],
    ['trono', { en: [0, 0, -4.6], alto: 2.1, ancho: 1.0, color: '#8f1d2c', oro: '#f2c230', tarima: false }],
    ['estandarte', { en: [-2.4, 0, -5.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [2.4, 0, -5.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estanteria', { en: [-3.3, 0, -5.6], ancho: 1.3, alto: 2.4, color: '#6e4122', semilla: 2 }],
    ['estanteria', { en: [3.3, 0, -5.6], ancho: 1.3, alto: 2.4, color: '#6e4122', semilla: 5 }],
    ['monitor_pared', { en: [0, 2.35, -5.85], ancho: 2.2, alto: 1.15, pantalla: 'texto', texto: 'INTERINO', acento: '#ffd23f', fondo: '#0b1c36', luz: false }],
  ],
  banco: { centro: [0, 1.3, -3.4], amplitud: 10 },
};
