// Plató 2: Celda de máxima seguridad del penal del Altiplano (Acto 2 — 11 jul 2015, 20:52)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.07, saturacion: 1.12, contraste: 1.1, vineta: 0.25, resplandor: 0.55 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 7.8, fondo: 10.2, alto: 4.5, sombra: true,
    pared: { tipo: 'hormigon', color: '#94a3b8', metros: 2.2 },
    suelo: { tipo: 'hormigon', color: '#475569', metros: 2.0 },
    techo: { tipo: 'hormigon', color: '#64748b', metros: 2.0 },
  },
  marcas: {
    preso: [0.0, 0, -3.1],
  },
  piezas: [
    ['cama', { en: [-1.85, 0, -4.2], ancho: 1.25, largo: 1.9, color: '#334155', madera: '#1e293b' }],
    ['camara_seguridad', { en: [1.7, 3.45, -4.95], inclinacion: 28, lado: -20 }],
    ['monitor_pared', { en: [-0.2, 2.85, -4.95], ancho: 2.9, alto: 1.2, pantalla: 'texto', texto: 'ALTIPLANO · 20:52', acento: '#38a1e8', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.3 }],
    ['reloj_pared', { en: [-2.3, 2.9, -4.95], radio: 0.34, hora: 20.87, anda: true, velocidad: 6 }],
    ['lampara', { en: [0, 4.4, -3.0], tipo: 'techo', alto: 0.85, color: '#475569', luz: true, colorLuz: '#e2e8f0', fuerza: 1.9 }],
  ],
  banco: { centro: [0, 1.5, -3.4], amplitud: 9 },
};
