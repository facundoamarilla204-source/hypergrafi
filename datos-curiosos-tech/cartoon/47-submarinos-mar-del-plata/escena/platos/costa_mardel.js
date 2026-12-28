// Plató 1: Costa y puerto de Mar del Plata con el submarino emergiendo en el mar (base de portada)
import '../piezas/submarino.js';

export default {
  luz: {
    base: 'amanecer',
    cielo: { arriba: '#1e428a', medio: '#5b92cf', horizonte: '#f2cfa0', disco: '#ffebb8', tamDisco: 3.0, halo: 0.8 },
    grado: { exposicion: 1.03, saturacion: 1.15, contraste: 1.08, vineta: 0.24, resplandor: 0.65 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'agua', color: '#1e4f7a', metros: 4.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 20, base: -2, color: '#3b5480', bruma: 0.45 },
  ],
  marcas: {
    oficial1: [-1.0, 0.5, -2.5],
    oficial2: [1.0, 0.5, -2.5],
  },
  piezas: [
    // Muelle de piedra en primer plano donde se paran los oficiales
    ['puente', { en: [0, -1.7, -2.5], largo: 12, ancho: 3.4, alto: 2.2, color: '#7a8291', rampas: 2.0 }],
    // Submarino alemán emergiendo frente al muelle
    ['submarino_aleman', { en: [0, 0.0, -9.2], largo: 10.5, color: '#475569', codigo: 'U-530', id: 'submarino' }],
    ['farola', { en: [-2.8, 0.5, -2.2], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [2.8, 0.5, -2.2], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['estandarte', { en: [3.2, 0.5, -3.5], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
  ],
  banco: { centro: [0, 1.5, -5.0], amplitud: 14 },
};
