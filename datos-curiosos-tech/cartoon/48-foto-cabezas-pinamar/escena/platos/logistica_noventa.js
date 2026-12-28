// Plató 3: Centro de correos y logística de los años 90 (Acto 3: primera pista)
export default {
  luz: {
    base: 'dia',
    cielo: { arriba: '#2665c4', medio: '#62a4e8', horizonte: '#d4e8fa', disco: '#fff4d2', tamDisco: 2.5, halo: 0.4 },
    grado: { exposicion: 1.02, saturacion: 1.14, contraste: 1.06, vineta: 0.16, resplandor: 0.5 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'hormigon', color: '#788090', metros: 3.2 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 24, base: -2, color: '#5c78a8', bruma: 0.4 },
  ],
  marcas: {
    empresario: [-0.85, 0, -3.4],
    politico: [1.05, 0, -3.4],
  },
  piezas: [
    ['carretera', { en: [0, 0.01, -6.4], largo: 50, ancho: 6.4, color: '#454957', aceras: true }],
    ['furgoneta', { en: [0.2, 0, -6.2], color: '#f4f4f0', rotulo: 'CORREO', colorRotulo: '#1e3a6e', faros: false, id: 'camion' }],
    ['edificio', { en: [-7, 0, -14], ancho: 14, fondo: 8, pisos: 4, altoPiso: 3.3, color: '#cbd5e1', ventana: '#3b82f6' }],
    ['edificio', { en: [8, 0, -14], ancho: 12, fondo: 8, pisos: 5, altoPiso: 3.3, color: '#b8a99a', ventana: '#475569' }],
    ['buzon', { en: [-2.2, 0, -3.8], color: '#f2c230', texto: 'CORREO' }],
    ['camara_seguridad', { en: [2.4, 2.6, -4.5], inclinacion: 24 }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
