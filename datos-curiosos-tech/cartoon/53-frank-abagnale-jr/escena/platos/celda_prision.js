// Plató 5: Celda de prisión (Acto 5 — Alan Logan descubre la verdad: estaba preso y robó < $1.500)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.06, saturacion: 1.12, contraste: 1.12, vineta: 0.28, resplandor: 0.5 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 8.4, fondo: 10.6, alto: 4.5, sombra: true,
    pared: { tipo: 'hormigon', color: '#94a3b8', metros: 2.2 },
    suelo: { tipo: 'hormigon', color: '#475569', metros: 2.0 },
    techo: { tipo: 'hormigon', color: '#64748b', metros: 2.0 },
  },
  marcas: {
    frankPreso: [-0.65, 0, -3.6],
    investigador: [0.95, 0, -2.9],
  },
  piezas: [
    ['valla', { en: [-0.65, 0, -2.9], largo: 3.4, alto: 2.5, tipo: 'metal', color: '#1e293b' }],
    ['cama', { en: [-1.7, 0, -4.6], ancho: 1.2, largo: 1.9, color: '#475569', madera: '#334155' }],
    ['monitor_pared', { en: [0, 2.75, -5.15], ancho: 3.0, alto: 1.25, pantalla: 'texto', texto: 'MENOS DE US$ 1.500', acento: '#dc2626', fondo: '#0b1c36', luz: true, colorLuz: '#fca5a5', fuerza: 1.3 }],
    ['mesa_simple', { en: [1.1, 0, -3.9], ancho: 1.0, fondo: 0.6, alto: 0.72, color: '#64748b' }],
    ['fajos', { en: [1.1, 0.72, -3.9], n: 2, tam: 0.24, color: '#6dbf6a' }],
    ['lampara', { en: [0, 4.4, -3.1], tipo: 'techo', alto: 0.9, color: '#475569', luz: true, colorLuz: '#e2e8f0', fuerza: 1.8 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 9 },
};
