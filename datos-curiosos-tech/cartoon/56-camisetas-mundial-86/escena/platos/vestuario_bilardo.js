// Plató 2: Vestuario de la Selección en México 86 (Acto 2 y Acto 3 — Orden FIFA y furia de Bilardo)
import '../piezas/camiseta_10.js';

export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.2, fondo: 11.0, alto: 4.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#e2d9c8', metros: 2.4 },
    suelo: { tipo: 'baldosa', color: '#cbd5e1', metros: 2.0 },
    techo: { tipo: 'enlucido', color: '#f1ede4', metros: 2.2 },
    zocalo: { tipo: 'hormigon', color: '#1e3a6e', metros: 1.0 }, zocaloAlto: 0.5,
  },
  marcas: {
    bilardo: [-0.75, 0, -3.15],
    delegado: [0.95, 0, -3.15],
    jugador: [0.95, 0, -3.15],
  },
  piezas: [
    ['camiseta_10', { en: [0.1, 0, -3.7], color: '#1e3a6e', detalle: '#cbd5e1', escala: 0.92 }],
    ['monitor_pared', { en: [0, 2.8, -5.35], ancho: 3.3, alto: 1.3, pantalla: 'texto', texto: 'ARGENTINA vs INGLATERRA', acento: '#38a1e8', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.4 }],
    ['banco_calle', { en: [-2.2, 0, -4.4], largo: 1.8, color: '#8a5a34' }],
    ['pelota_futbol', { en: [-1.6, 0, -2.8], radio: 0.22 }],
    ['reloj_pared', { en: [2.5, 3.0, -5.35], radio: 0.34, hora: 12.0, anda: false }],
    ['lampara', { en: [0, 4.7, -3.0], tipo: 'techo', alto: 0.95, color: '#38a1e8', luz: true, colorLuz: '#ffe2a8', fuerza: 1.9 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
