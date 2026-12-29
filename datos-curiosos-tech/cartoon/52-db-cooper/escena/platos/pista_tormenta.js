// Plató 1: Pista nocturna bajo tormenta (Base de portada + Acto 1 y Acto 4 — Seattle)
import '../piezas/avion.js';

export default {
  luz: {
    base: 'noche',
    cielo: { arriba: '#071326', medio: '#132a4f', horizonte: '#2c4c7c', disco: '#e2e8f0', tamDisco: 2.0, halo: 0.45, estrellas: 0.35 },
    grado: { exposicion: 1.12, saturacion: 1.16, contraste: 1.12, vineta: 0.28, resplandor: 0.7 },
  },
  cielo: { nubes: 10 },
  suelo: { tipo: 'hormigon', color: '#475569', metros: 3.0 },
  fondos: [
    { tipo: 'montanas', distancia: 220, alto: 48, base: -3, color: '#182b4d', bruma: 0.45 },
    { tipo: 'bosque', distancia: 110, alto: 18, base: -1, color: '#10263b', bruma: 0.35 },
  ],
  marcas: {
    cooper: [0, 0, -3.4],
    agente: [1.15, 0, -3.5],
    azafata: [-1.15, 0, -3.5],
  },
  piezas: [
    ['avion_comercial', { en: [-1.2, 4.3, -14.5], gira: [0, 14, 13], largo: 9.8, color: '#f8fafc', cola: '#dc2626', franja: '#dc2626', id: 'avion' }],
    ['coche', { en: [4.2, 0, -7.8], gira: 165, color: '#1e293b', techo: 'sirena', faros: true, luz: true }],
    ['fajos', { en: [-1.15, 0, -3.9], n: 12, tam: 0.38, color: '#6dbf6a' }],
    ['saco_dinero', { en: [1.25, 0, -4.1], alto: 0.78, color: '#c7a467', simbolo: '$' }],
    ['cartel', { en: [-2.7, 0, -5.6], gira: 18, texto: 'VUELO 305', fondo: '#1e3a6e', colorTexto: '#fff7e0', alto: 2.3 }],
    ['farola', { en: [-3.1, 0, -2.2], luz: true, color: '#1e293b', colorLuz: '#ffd9a0', fuerza: 2.8 }],
    ['farola', { en: [3.1, 0, -2.2], luz: true, color: '#1e293b', colorLuz: '#ffd9a0', fuerza: 2.8 }],
  ],
  banco: { centro: [0, 1.5, -4.2], amplitud: 13 },
};
