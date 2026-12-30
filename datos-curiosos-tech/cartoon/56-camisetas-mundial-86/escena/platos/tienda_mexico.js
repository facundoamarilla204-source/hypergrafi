// Plató 4: Tienda deportiva en Ciudad de México (Acto 5 — Moschella, Tito Benrós y "Qué linda esa brillosa")
import '../piezas/camiseta_10.js';

export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.8, fondo: 11.4, alto: 5.0, sombra: true,
    pared: { tipo: 'hormigon', color: '#e8e0d0', metros: 2.5 },
    suelo: { tipo: 'baldosa', color: '#cbd5e1', metros: 2.0 },
    techo: { tipo: 'enlucido', color: '#f6f1e4', metros: 2.2 },
    zocalo: { tipo: 'hormigon', color: '#c95b3c', metros: 1.0 }, zocaloAlto: 0.45,
  },
  marcas: {
    moschella: [-1.05, 0, -3.2],
    diego: [0.0, 0, -3.1],
    tito: [1.05, 0, -3.2],
  },
  piezas: [
    ['mostrador', { en: [0, 0, -4.35], largo: 3.4, alto: 1.0, color: '#8a5a34', encimera: '#f6f1e4', mampara: false, texto: 'DEPORTES · CDMX' }],
    ['camiseta_10', { en: [-0.85, 0.95, -4.35], color: '#1d4ed8', detalle: '#1d4ed8', escala: 0.72 }],
    ['camiseta_10', { en: [0.85, 0.95, -4.35], color: '#2563eb', detalle: '#2563eb', escala: 0.72 }],
    ['caja_registradora', { en: [0, 1.0, -4.35], color: '#c95b3c', texto: 'MXN' }],
    ['monitor_pared', { en: [0, 3.05, -5.55], ancho: 3.2, alto: 1.2, pantalla: 'texto', texto: '«QUÉ LINDA ESA BRILLOSA»', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#ffe2a8', fuerza: 1.3 }],
    ['lampara', { en: [0, 4.9, -3.2], tipo: 'techo', alto: 1.0, color: '#f2c230', luz: true, colorLuz: '#ffe2a8', fuerza: 2.0 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
