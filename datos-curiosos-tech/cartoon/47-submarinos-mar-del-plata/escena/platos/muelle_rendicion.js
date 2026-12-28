// Plató 2: Muelle naval de Mar del Plata de día (10 de julio de 1945: rendición del U-530)
import '../piezas/submarino.js';

export default {
  luz: {
    base: 'dia',
    cielo: { arriba: '#2665c4', medio: '#62a4e8', horizonte: '#d4e8fa', disco: '#fff4d2', tamDisco: 2.5, halo: 0.4 },
    grado: { exposicion: 1.02, saturacion: 1.14, contraste: 1.06, vineta: 0.16, resplandor: 0.5 },
  },
  cielo: { nubes: 9 },
  suelo: { tipo: 'adoquin', color: '#747d8c', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 18, base: -2, color: '#5c78a8', bruma: 0.4 },
  ],
  marcas: {
    capitan: [-0.95, 0, -3.4],
    armada: [0.95, 0, -3.4],
  },
  piezas: [
    ['submarino_aleman', { en: [0, 0.1, -9.8], largo: 10.5, color: '#475569', codigo: 'U-530' }],
    ['estandarte', { en: [2.8, 0, -5.6], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['tablon', { en: [-2.3, 0, -5.4], gira: 20, texto: '10 JUL 1945', color: '#7a4b2a' }],
    ['barril', { en: [-3.1, 0, -4.0] }],
    ['fardo', { en: [3.1, 0, -4.2], n: 3 }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
