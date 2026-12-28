// Plató 5: Primer juicio oral 2004 — pruebas fabricadas, pagos y absoluciones (Acto 5)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.5, fondo: 13, alto: 5.6, sombra: true,
    pared: { tipo: 'marmol', color: '#dfd6c7', metros: 2.6 },
    suelo: { tipo: 'madera', color: '#6b462b', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#ede7dc', metros: 2.5 },
    zocalo: { tipo: 'madera', color: '#4a2e1b', metros: 1.2 }, zocaloAlto: 0.7,
  },
  marcas: {
    juez: [0, 0, -4.1],
    imputado: [-1.4, 0, -3.2],
    policia: [1.4, 0, -3.2],
  },
  piezas: [
    ['alfombra', { en: [0, 0.01, -3.5], ancho: 3.8, largo: 7.0, color: '#7f1d1d', borde: '#f2c230', motivo: '#5c1414' }],
    ['mesa_reuniones', { en: [0, 0, -3.2], largo: 3.0, ancho: 1.0, color: '#784a29' }],
    ['monitor_pared', { en: [0, 2.55, -6.2], ancho: 2.7, alto: 1.35, pantalla: 'texto', texto: 'JUICIO 2004', acento: '#ef4444', fondo: '#14192e', luz: false }],
    ['estandarte', { en: [-3.0, 0, -5.8], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.0, 0, -5.8], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
  ],
  banco: { centro: [0, 1.4, -4.0], amplitud: 11 },
};
