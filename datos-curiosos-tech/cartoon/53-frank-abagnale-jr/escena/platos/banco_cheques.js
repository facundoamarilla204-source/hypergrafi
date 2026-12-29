// Plató 2: Mostrador de banco y memorias de 1980 (Acto 2 — Los supuestos $2.5 millones en cheques falsos)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 10, fondo: 12, alto: 5.2, sombra: true,
    pared: { tipo: 'hormigon', color: '#e5dccb', metros: 2.6 },
    suelo: { tipo: 'baldosa', color: '#cbd5e1', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#f1ede4', metros: 2.5 },
    zocalo: { tipo: 'hormigon', color: '#7c4a2d', metros: 1.2 }, zocaloAlto: 0.5,
  },
  marcas: {
    frank: [-0.45, 0, -3.15],
    cajera: [0.75, 0, -4.45],
  },
  piezas: [
    ['mostrador', { en: [0.3, 0, -3.95], largo: 3.4, alto: 1.05, color: '#7c4a2d', encimera: '#f1ede4', mampara: true, texto: 'BANCO · CHEQUES' }],
    ['monitor_pared', { en: [0, 2.9, -5.85], ancho: 3.2, alto: 1.3, pantalla: 'texto', texto: 'US$ 2.500.000', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.4 }],
    ['fajos', { en: [-1.7, 0, -3.6], n: 12, tam: 0.36, color: '#6dbf6a' }],
    ['libros', { en: [1.85, 0, -3.6], n: 6, apilados: true }],
    ['planta', { en: [-3.3, 0, -4.8], alto: 1.3, color: '#2fa866', maceta: '#8a5a34' }],
    ['lampara', { en: [0, 5.1, -3.4], tipo: 'techo', alto: 1.2, color: '#c95b3c', luz: true, fuerza: 1.8 }],
  ],
  banco: { centro: [0, 1.5, -3.8], amplitud: 10 },
};
