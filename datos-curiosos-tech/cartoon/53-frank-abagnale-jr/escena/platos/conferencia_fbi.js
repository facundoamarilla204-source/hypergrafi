// Plató 6: Auditorio de conferencias (Acto 6 y Acto 7 — Charlas sin sueldo en el FBI y carrera millonaria vendiendo su mito)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.8, fondo: 11.6, alto: 5.2, sombra: true,
    pared: { tipo: 'enlucido', color: '#1e3a6e', metros: 2.5 },
    suelo: { tipo: 'tablones', color: '#8a5a34', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#0f172a', metros: 2.4 },
    zocalo: { tipo: 'hormigon', color: '#334155', metros: 1.0 }, zocaloAlto: 0.45,
  },
  marcas: {
    frank: [-0.35, 0, -3.35],
    agente: [1.05, 0, -3.2],
  },
  piezas: [
    ['atril', { en: [-0.35, 0, -2.55], color: '#8a5a34', alto: 1.12, texto: 'SEGURIDAD' }],
    ['monitor_pared', { en: [0, 2.8, -5.65], ancho: 3.3, alto: 1.4, pantalla: 'texto', texto: 'CONSULTOR · MITO', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.5 }],
    ['fajos', { en: [-1.55, 0, -3.6], n: 12, tam: 0.36, color: '#6dbf6a' }],
    ['saco_dinero', { en: [-1.75, 0, -2.7], alto: 0.72, color: '#c7a467', simbolo: '$' }],
    ['lampara', { en: [0, 5.1, -3.2], tipo: 'techo', alto: 1.1, color: '#f2c230', luz: true, colorLuz: '#ffe2a8', fuerza: 2.0 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
