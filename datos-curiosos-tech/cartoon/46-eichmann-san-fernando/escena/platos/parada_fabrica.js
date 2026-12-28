// Plató 3: Parada de colectivo y fábrica automotriz (rutina diaria en Buenos Aires)
export default {
  luz: {
    base: 'dia',
    cielo: { arriba: '#2868c7', medio: '#64a7eb', horizonte: '#d4e8fa', disco: '#fff4d2', tamDisco: 2.5, halo: 0.4 },
    grado: { exposicion: 1.02, saturacion: 1.14, contraste: 1.06, vineta: 0.16, resplandor: 0.5 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'hormigon', color: '#7c8291', metros: 3.2 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 22, base: -2, color: '#5c78a8', bruma: 0.4 },
  ],
  marcas: {
    klement: [-0.95, 0, -3.2],
    vecino: [1.15, 0, -3.4],
  },
  piezas: [
    ['carretera', { en: [0, 0.01, -6.4], largo: 50, ancho: 6.5, color: '#454957', aceras: true }],
    ['furgoneta', { en: [0.4, 0, -6.2], color: '#38a1e8', rotulo: 'LINEA 203', colorRotulo: '#0b1c36', faros: true, id: 'colectivo' }],
    ['edificio', { en: [-6, 0, -14], ancho: 14, fondo: 8, pisos: 3, altoPiso: 3.4, color: '#9ca3af', ventana: '#475569' }],
    ['edificio', { en: [8, 0, -14], ancho: 12, fondo: 8, pisos: 3, altoPiso: 3.4, color: '#b49a82', ventana: '#475569' }],
    ['senal', { en: [-2.1, 0, -3.8], tipo: 'cartel', texto: 'PARADA' }],
    ['banco_calle', { en: [0.2, 0, -4.0], largo: 1.8, color: '#8f5a30', metal: '#1d2433' }],
    ['farola', { en: [2.6, 0, -3.8], luz: false, color: '#1b2233' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
