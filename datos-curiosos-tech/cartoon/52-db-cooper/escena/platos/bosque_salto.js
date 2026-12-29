// Plató 4: Bosque nocturno de Washington bajo tormenta (Acto 5 — El salto al vacío)
import '../piezas/avion.js';
import '../piezas/paracaidas.js';

export default {
  luz: {
    base: 'noche',
    cielo: { arriba: '#060f1f', medio: '#102240', horizonte: '#25426b', disco: '#e2e8f0', tamDisco: 1.8, halo: 0.5, estrellas: 0.4 },
    grado: { exposicion: 1.14, saturacion: 1.15, contraste: 1.12, vineta: 0.3, resplandor: 0.65 },
  },
  cielo: { nubes: 11 },
  suelo: { tipo: 'tierra', color: '#2b3a30', metros: 3.5 },
  fondos: [
    { tipo: 'montanas', distancia: 260, alto: 68, base: -4, color: '#142442', bruma: 0.45 },
    { tipo: 'bosque', distancia: 120, alto: 24, base: -2, color: '#0e2420', bruma: 0.35 },
  ],
  marcas: {
    agente: [0.65, 0, -3.3],
    agente2: [-1.15, 0, -3.6],
  },
  piezas: [
    ['avion_comercial', { en: [-4.5, 6.8, -17.0], gira: [0, 10, 6], largo: 9.0, color: '#f8fafc', cola: '#dc2626', franja: '#dc2626', id: 'avion_salto' }],
    ['paracaidas_salto', { en: [-0.2, 4.6, -9.8], color: '#f6f1e4', franja: '#dc2626', escala: 0.72, id: 'paracaidas' }],
    ['arbol', { dispersa: { n: 20, zona: [-24, -22, 24, -4], semilla: 17, libre: [[0, -3.5, 6.5]], separa: 3.4, escala: [0.95, 1.5] }, tipo: 'pino', color: '#1f5e3b', tronco: '#5c3c24' }],
    ['roca', { en: [-2.1, 0, -4.6], tam: 0.95, color: '#64748b', musgo: true }],
    ['tronco', { en: [2.2, 0, -4.8], largo: 2.2, radio: 0.3, color: '#5c3c24' }],
    ['farola', { en: [-2.6, 0, -2.6], luz: true, color: '#1e293b', colorLuz: '#ffd9a0', fuerza: 2.5 }],
  ],
  banco: { centro: [0, 2.2, -4.5], amplitud: 14 },
};
