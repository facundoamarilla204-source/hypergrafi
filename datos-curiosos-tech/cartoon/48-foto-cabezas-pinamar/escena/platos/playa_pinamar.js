// Plató 1: Playa de Pinamar al atardecer dorado (base de portada + Actos 1, 4 y 7)
export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#1d4ea8', medio: '#5fa4e6', horizonte: '#f5be82', disco: '#ffe5a3', tamDisco: 3.4, halo: 0.9 },
    grado: { exposicion: 1.03, saturacion: 1.15, contraste: 1.08, vineta: 0.22, resplandor: 0.65 },
  },
  cielo: { nubes: 7 },
  suelo: { tipo: 'tierra', color: '#d9bc8c', metros: 3.4 },
  fondos: [
    { tipo: 'dunas', distancia: 120, alto: 16, base: -2, color: '#9c8462', bruma: 0.35 },
  ],
  marcas: {
    fotografo: [-0.95, 0, -3.3],
    empresario: [0.95, 0, -4.6],
  },
  piezas: [
    // Mar al fondo y sombrilla/carpa de playa
    ['tienda', { en: [-3.2, 0, -6.5], radio: 1.5, alto: 2.7, color: '#38a1e8', color2: '#f6f1e4' }],
    ['tienda', { en: [3.4, 0, -7.2], radio: 1.5, alto: 2.7, color: '#c95b3c', color2: '#f6f1e4' }],
    ['banco_madera', { en: [-2.4, 0, -4.8], gira: 22, largo: 1.8, color: '#9c6638' }],
    ['tablon', { en: [2.5, 0, -5.6], gira: -20, texto: 'PINAMAR 1996', color: '#7a4b2a' }],
    ['farola', { en: [-2.8, 0, -2.5], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [2.8, 0, -2.5], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
