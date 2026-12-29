// Plató 1: Pista Pan Am al atardecer dorado (Base de portada + Acto 1 — El mito del piloto estafador)
import '../piezas/avion.js';

export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#1a4ba0', medio: '#59a0e3', horizonte: '#f5be82', disco: '#ffe5a3', tamDisco: 3.1, halo: 0.85 },
    grado: { exposicion: 1.04, saturacion: 1.16, contraste: 1.08, vineta: 0.24, resplandor: 0.65 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'hormigon', color: '#64748b', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 160, alto: 24, base: -2, color: '#334d78', bruma: 0.42 },
  ],
  marcas: {
    frank: [0, 0, -3.4],
  },
  piezas: [
    ['avion_comercial', { en: [-1.4, 4.3, -14.8], gira: [0, 14, 12], largo: 9.6, color: '#f8fafc', cola: '#38a1e8', franja: '#38a1e8', id: 'avion' }],
    ['fajos', { en: [-1.15, 0, -3.9], n: 12, tam: 0.38, color: '#6dbf6a' }],
    ['saco_dinero', { en: [1.15, 0, -4.0], alto: 0.78, color: '#c7a467', simbolo: '$' }],
    ['billete', { en: [0.0, 0.02, -4.6], ancho: 1.1, color: '#7ccf7a', valor: '100' }],
    ['cartel', { en: [-2.6, 0, -5.6], gira: 18, texto: 'PAN AM · 1980', fondo: '#1e3a6e', colorTexto: '#fff7e0', alto: 2.3 }],
    ['farola', { en: [-3.1, 0, -2.3], luz: true, color: '#1e293b', colorLuz: '#ffd9a0', fuerza: 2.4 }],
    ['farola', { en: [3.1, 0, -2.3], luz: true, color: '#1e293b', colorLuz: '#ffd9a0', fuerza: 2.4 }],
  ],
  banco: { centro: [0, 1.5, -4.2], amplitud: 13 },
};
