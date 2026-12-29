// Plató 3: Cabina del Boeing 727 (Acto 3 — La nota, el maletín y las exigencias)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.08, saturacion: 1.12, contraste: 1.08, vineta: 0.24, resplandor: 0.55 },
  },
  cielo: { nubes: 4 },
  sala: {
    ancho: 6.4, fondo: 10.5, alto: 3.8, sombra: true,
    pared: { tipo: 'enlucido', color: '#cfd9e6', metros: 2.2 },
    suelo: { tipo: 'baldosa', color: '#334155', metros: 1.8 },
    techo: { tipo: 'enlucido', color: '#e2e8f0', metros: 2.0 },
    huecos: [
      { pared: 'fondo', x: -1.6, y: 1.35, ancho: 0.9, alto: 0.95 },
      { pared: 'fondo', x: 1.6, y: 1.35, ancho: 0.9, alto: 0.95 },
    ],
  },
  marcas: {
    cooper: [-0.65, 0, -3.1],
    azafata: [0.85, 0, -2.9],
  },
  piezas: [
    ['ventana', { en: [-1.6, 1.35, -5.25], ancho: 0.9, alto: 0.95, marco: '#94a3b8', cruz: false }],
    ['ventana', { en: [1.6, 1.35, -5.25], ancho: 0.9, alto: 0.95, marco: '#94a3b8', cruz: false }],
    ['sofa', { en: [-0.9, 0, -3.9], ancho: 1.9, color: '#1e3a6e', cojines: 2, patas: '#334155' }],
    ['mesa_simple', { en: [0.1, 0, -2.2], ancho: 1.1, fondo: 0.65, alto: 0.72, color: '#64748b' }],
    ['maletin', { en: [-0.05, 0.72, -2.2], color: '#3b2416', abierto: true, lleno: true, angulo: 100 }],
    ['fajos', { en: [0.32, 0.72, -2.18], n: 4, tam: 0.24, color: '#6dbf6a' }],
    ['lampara', { en: [0, 3.7, -2.8], tipo: 'techo', alto: 0.7, color: '#38a1e8', luz: true, colorLuz: '#ffe2a8', fuerza: 2.0 }],
  ],
  banco: { centro: [0, 1.35, -3.2], amplitud: 8 },
};
