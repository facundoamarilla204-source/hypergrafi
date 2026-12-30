// Plató 5: Taller de costura del Club América de madrugada (Acto 6 — Números plateados y escudo viejo cosidos a mano)
import '../piezas/camiseta_10.js';

export default {
  luz: {
    base: 'interior_calido',
    grado: { exposicion: 1.05, saturacion: 1.15, contraste: 1.1, vineta: 0.26, resplandor: 0.62 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.2, fondo: 11.0, alto: 4.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#334155', metros: 2.4 },
    suelo: { tipo: 'tablones', color: '#7c4a2d', metros: 2.0 },
    techo: { tipo: 'enlucido', color: '#1e293b', metros: 2.0 },
  },
  marcas: {
    costurera1: [-0.95, 0, -3.15],
    costurera2: [0.95, 0, -3.15],
  },
  piezas: [
    ['mesa_simple', { en: [0, 0, -2.5], ancho: 2.0, fondo: 0.85, alto: 0.76, color: '#8a5a34' }],
    ['camiseta_10', { en: [0, 0.76, -2.5], color: '#1d4ed8', detalle: '#e2e8f0', escala: 0.68 }],
    ['lampara_flexo', { en: [-0.75, 0.76, -2.45], color: '#f2c230', luz: true, colorLuz: '#ffe2a8', fuerza: 1.9 }],
    ['lampara_flexo', { en: [0.75, 0.76, -2.45], color: '#38a1e8', luz: true, colorLuz: '#ffe2a8', fuerza: 1.9 }],
    ['monitor_pared', { en: [0, 2.85, -5.35], ancho: 3.3, alto: 1.3, pantalla: 'texto', texto: 'COSIDAS A MANO · 03:00 AM', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#ffe2a8', fuerza: 1.4 }],
    ['reloj_pared', { en: [2.5, 3.0, -5.35], radio: 0.36, hora: 3.0, anda: true, velocidad: 15 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
