// Plató 2: Puerto de Buenos Aires / llegada en 1950 con documentos falsos
export default {
  luz: {
    base: 'amanecer',
    cielo: { arriba: '#315ba8', medio: '#8fb4e0', horizonte: '#f5d9b5', disco: '#fff0c4', tamDisco: 3.0, halo: 0.75 },
    grado: { exposicion: 1.03, saturacion: 1.12, contraste: 1.08, vineta: 0.22, resplandor: 0.65 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'adoquin', color: '#6b7280', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 20, base: -2, color: '#4d6794', bruma: 0.45 },
  ],
  marcas: {
    klement: [-0.85, 0, -3.5],
    oficial: [0.95, 0, -3.5],
  },
  piezas: [
    ['barco', { en: [0, 0, -14], gira: 8, largo: 11, manga: 3.2, color: '#5c4028', vela: '#e2d8c5', color2: '#334155', escudos: false }],
    ['escritorio', { en: [0.8, 0, -4.4], ancho: 1.6, fondo: 0.8, color: '#784a29' }],
    ['tablon', { en: [-2.1, 0, -5.6], gira: 18, texto: 'R. KLEMENT 1950', color: '#7a4b2a' }],
    ['fardo', { en: [-3.2, 0, -6.5], n: 4 }],
    ['barril', { en: [3.2, 0, -5.8] }],
    ['farola', { en: [-2.8, 0, -2.6], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [2.8, 0, -2.6], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
