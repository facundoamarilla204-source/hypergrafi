// Plató 4: Pared de cajas de seguridad vaciadas sin activar alarmas (Acto 4 — Laca para el pelo y botín)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.08, saturacion: 1.15, contraste: 1.1, vineta: 0.24, resplandor: 0.6 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.2, fondo: 10.8, alto: 4.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#334155', metros: 2.2 },
    suelo: { tipo: 'baldosa', color: '#1e293b', metros: 2.0 },
    techo: { tipo: 'hormigon', color: '#0f172a', metros: 2.0 },
  },
  marcas: {
    leonardo: [-0.75, 0, -3.2],
    complice: [0.85, 0, -3.2],
  },
  piezas: [
    ['cajas_seguridad', { en: [0, 0, -5.0], ancho: 4.2, alto: 2.8, color: '#94a3b8' }],
    ['camara_seguridad', { en: [0, 3.45, -5.1], inclinacion: 30 }],
    ['maletin', { en: [0.05, 0, -2.5], color: '#3b2416', abierto: true, lleno: true, angulo: 105 }],
    ['fajos', { en: [-1.45, 0, -2.9], n: 10, tam: 0.32, color: '#6dbf6a' }],
    ['saco_dinero', { en: [1.55, 0, -2.9], alto: 0.72, color: '#c7a467', simbolo: '$' }],
    ['lampara', { en: [0, 4.7, -3.0], tipo: 'techo', alto: 0.9, color: '#38a1e8', luz: true, colorLuz: '#e2f1ff', fuerza: 2.0 }],
  ],
  banco: { centro: [0, 1.5, -3.5], amplitud: 10 },
};
