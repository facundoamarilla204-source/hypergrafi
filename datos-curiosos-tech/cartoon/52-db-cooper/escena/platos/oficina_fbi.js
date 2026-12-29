// Plató 6: Oficina del FBI en 2016 (Acto 7 — Caso NORJAK suspendido sin resolver)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.2, fondo: 11.2, alto: 4.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#cfd6e0', metros: 2.4 },
    suelo: { tipo: 'tablones', color: '#8a6240', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#e2e8f0', metros: 2.2 },
    zocalo: { tipo: 'hormigon', color: '#475569', metros: 1.0 }, zocaloAlto: 0.45,
  },
  marcas: {
    agente: [0.1, 0, -3.3],
  },
  piezas: [
    ['escritorio', { en: [0, 0, -2.5], ancho: 1.8, fondo: 0.8, alto: 0.76, color: '#8a5a34', patas: '#1e293b' }],
    ['lampara_flexo', { en: [-0.65, 0.76, -2.45], color: '#1e3a6e', luz: true, colorLuz: '#ffe2a8', fuerza: 1.8 }],
    ['contrato', { en: [0.15, 0.78, -2.45], ancho: 0.55, tumbado: true }],
    ['maletin', { en: [0.68, 0.76, -2.45], color: '#3b2416', abierto: false }],
    ['monitor_pared', { en: [0, 2.55, -5.45], ancho: 3.1, alto: 1.45, pantalla: 'texto', texto: 'FBI · CASO NORJAK', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.3 }],
    ['archivador', { en: [-2.8, 0, -4.9], color: '#64748b', cajones: 4 }],
    ['archivador', { en: [-2.2, 0, -4.9], color: '#475569', cajones: 4 }],
    ['estanteria', { en: [2.7, 0, -4.9], ancho: 1.2, alto: 2.1, color: '#7c4a2d', libros: true }],
    ['reloj_pared', { en: [2.7, 3.1, -5.45], radio: 0.34, hora: 10.17, anda: false }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
