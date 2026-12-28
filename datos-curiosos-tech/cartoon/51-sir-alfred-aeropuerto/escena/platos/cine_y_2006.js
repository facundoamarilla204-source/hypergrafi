// Plató 5: Referencia cultural (The Terminal) y salida en 2006 (Acto 6)
export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#2158b8', medio: '#6caee8', horizonte: '#f7c98d', disco: '#ffebb5', tamDisco: 3.1, halo: 0.8 },
    grado: { exposicion: 1.03, saturacion: 1.16, contraste: 1.08, vineta: 0.22, resplandor: 0.65 },
  },
  cielo: { nubes: 7 },
  suelo: { tipo: 'baldosa', color: '#cbd5e1', metros: 2.8 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 24, base: -2, color: '#45608f', bruma: 0.35 },
  ],
  marcas: {
    mehran: [-0.75, 0, -3.4],
    asistente: [1.05, 0, -3.4],
  },
  piezas: [
    ['kiosco', { en: [0, 0, -5.8], color: '#1e3a6e', toldo: '#dc2626', texto: 'THE TERMINAL' }],
    ['tablon', { en: [-2.4, 0, -5.0], gira: 22, texto: 'AÑO 2006', color: '#7a4b2a' }],
    ['sofa', { en: [2.3, 0, -5.2], gira: -25, ancho: 1.7, color: '#dc2626', cojines: 2, patas: '#1e293b' }],
    ['farola', { en: [-2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 12 },
};
