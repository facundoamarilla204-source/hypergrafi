// Plató 4: Costa patagónica de noche (teorías sobre rutas secretas hacia la Patagonia)
import '../piezas/submarino.js';

export default {
  luz: {
    base: 'noche',
    cielo: { arriba: '#070e30', medio: '#15235c', horizonte: '#2e3e82', disco: '#f3f1ff', tamDisco: 2.6, halo: 0.55, estrellas: 1 },
    grado: { exposicion: 1.04, saturacion: 1.15, contraste: 1.1, vineta: 0.3, resplandor: 0.85 },
  },
  cielo: { nubes: 4 },
  suelo: { tipo: 'tierra', color: '#4b5563', metros: 3.5 },
  fondos: [
    { tipo: 'montanas', distancia: 160, alto: 36, base: -4, color: '#1b2654', bruma: 0.3 },
  ],
  marcas: {
    cronista: [-0.75, 0, -3.2],
    testigo: [1.05, 0, -3.6],
  },
  piezas: [
    ['submarino_aleman', { en: [0.3, 0.1, -11.5], largo: 9.5, color: '#334155', codigo: 'U-977' }],
    ['hoguera', { en: [-2.2, 0, -4.6], luz: true, fuerza: 2.6, alcance: 9 }],
    ['tablon', { en: [2.1, 0, -5.4], gira: -22, texto: 'PATAGONIA ?', color: '#5c381f' }],
    ['farola', { en: [2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
