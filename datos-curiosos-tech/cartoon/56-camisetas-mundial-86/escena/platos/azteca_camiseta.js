// Plató 1: Césped del Estadio Azteca bajo el sol de México 86 (Base de portada + Acto 1 y Acto 7)
import '../piezas/camiseta_10.js';

export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#1d4ea8', medio: '#59a6e8', horizonte: '#f5c482', disco: '#ffe5a3', tamDisco: 3.3, halo: 0.85 },
    grado: { exposicion: 1.04, saturacion: 1.18, contraste: 1.08, vineta: 0.22, resplandor: 0.65 },
  },
  cielo: { nubes: 7 },
  suelo: { tipo: 'hierba', color: '#2fa866', metros: 3.2 },
  fondos: [
    { tipo: 'ciudad', distancia: 155, alto: 24, base: -2, color: '#3b5480', bruma: 0.38 },
  ],
  marcas: {
    diego: [-0.65, 0, -3.2],
  },
  piezas: [
    ['camiseta_10', { en: [0.65, 0, -3.15], color: '#1d4ed8', detalle: '#e2e8f0', escala: 1.05 }],
    ['pelota_futbol', { en: [0.05, 0, -2.55], radio: 0.24 }],
    ['banderines', { en: [0, 3.8, -5.2], largo: 6.4, n: 11, colores: ['#38a1e8', '#ffffff', '#f2c230'] }],
    ['cartel', { en: [-2.4, 0, -5.4], gira: 18, texto: 'AZTECA · 1986', fondo: '#1e3a6e', colorTexto: '#fff7e0', alto: 2.3 }],
    ['fajos', { en: [1.55, 0, -3.8], n: 10, tam: 0.34, color: '#6dbf6a' }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 12 },
};
