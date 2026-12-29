// Plató 4: Archivo judicial y registros carcelarios (Acto 4 — Las fechas no cierran)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.2, fondo: 11.2, alto: 4.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#d5dbe3', metros: 2.4 },
    suelo: { tipo: 'tablones', color: '#8a6240', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#e2e8f0', metros: 2.2 },
    zocalo: { tipo: 'hormigon', color: '#475569', metros: 1.0 }, zocaloAlto: 0.45,
  },
  marcas: {
    investigador: [0.0, 0, -3.2],
  },
  piezas: [
    ['escritorio', { en: [0, 0, -2.4], ancho: 1.9, fondo: 0.8, alto: 0.76, color: '#8a5a34', patas: '#1e293b' }],
    ['lampara_flexo', { en: [-0.7, 0.76, -2.35], color: '#dc2626', luz: true, colorLuz: '#ffe2a8', fuerza: 1.8 }],
    ['contrato', { en: [0.1, 0.78, -2.35], ancho: 0.55, tumbado: true }],
    ['libros', { en: [0.68, 0.76, -2.35], n: 5, apilados: true }],
    ['monitor_pared', { en: [0, 2.65, -5.45], ancho: 3.1, alto: 1.35, pantalla: 'texto', texto: 'ARCHIVOS · FECHAS', acento: '#38a1e8', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.3 }],
    ['archivador', { en: [-2.6, 0, -4.8], color: '#64748b', cajones: 4 }],
    ['archivador', { en: [-2.0, 0, -4.8], color: '#475569', cajones: 4 }],
    ['archivador', { en: [2.3, 0, -4.8], color: '#64748b', cajones: 4 }],
    ['reloj_pared', { en: [2.5, 3.0, -5.45], radio: 0.34, hora: 9.25, anda: true, velocidad: 6 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
