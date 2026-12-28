// Plató 4: Kiosco de diarios y revistas en Buenos Aires (Acto 5: la tapa de la revista Noticias)
export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#2158b8', medio: '#6caee8', horizonte: '#f7c98d', disco: '#ffebb5', tamDisco: 3.1, halo: 0.8 },
    grado: { exposicion: 1.03, saturacion: 1.18, contraste: 1.08, vineta: 0.22, resplandor: 0.65 },
  },
  cielo: { nubes: 7 },
  suelo: { tipo: 'adoquin', color: '#757d8f', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 24, base: -2, color: '#45608f', bruma: 0.35 },
  ],
  marcas: {
    fotografo: [-0.95, 0, -3.4],
    vecino: [0.95, 0, -3.5],
  },
  piezas: [
    ['kiosco', { en: [0, 0, -5.6], color: '#1e3a6e', toldo: '#dc2626', texto: 'NOTICIAS' }],
    ['tablon', { en: [-2.4, 0, -5.0], gira: 22, texto: 'TAPA 1996', color: '#7a4b2a' }],
    ['edificio', { en: [-9, 0, -11], gira: 16, ancho: 9, fondo: 8, pisos: 4, color: '#d9c5a3' }],
    ['edificio', { en: [9, 0, -11], gira: -16, ancho: 9, fondo: 8, pisos: 4, color: '#c9886b' }],
    ['farola', { en: [-2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 12 },
};
