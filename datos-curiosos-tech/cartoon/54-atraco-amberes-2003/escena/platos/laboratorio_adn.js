// Plató 6: Laboratorio forense y condena (Acto 6 — ADN del sándwich y 10 años de prisión)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.07, saturacion: 1.14, contraste: 1.1, vineta: 0.25, resplandor: 0.55 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 8.8, fondo: 10.8, alto: 4.6, sombra: true,
    pared: { tipo: 'hormigon', color: '#cbd5e1', metros: 2.2 },
    suelo: { tipo: 'baldosa', color: '#64748b', metros: 2.0 },
    techo: { tipo: 'hormigon', color: '#94a3b8', metros: 2.0 },
  },
  marcas: {
    leonardoPreso: [-0.75, 0, -3.65],
    forense: [0.95, 0, -2.95],
  },
  piezas: [
    ['valla', { en: [-0.75, 0, -2.95], largo: 3.4, alto: 2.5, tipo: 'metal', color: '#1e293b' }],
    ['cama', { en: [-1.75, 0, -4.65], ancho: 1.2, largo: 1.9, color: '#475569', madera: '#334155' }],
    ['monitor_pared', { en: [0, 2.8, -5.25], ancho: 3.2, alto: 1.3, pantalla: 'texto', texto: 'ADN MATCH · 10 AÑOS', acento: '#dc2626', fondo: '#0b1c36', luz: true, colorLuz: '#fca5a5', fuerza: 1.4 }],
    ['mesa_simple', { en: [1.15, 0, -3.9], ancho: 1.1, fondo: 0.65, alto: 0.75, color: '#94a3b8' }],
    ['ordenador', { en: [1.15, 0.75, -3.9], pantalla: 'grafica', texto: 'ADN', acento: '#38a1e8', fondo: '#0b1c36', luz: true }],
    ['lampara', { en: [0, 4.5, -3.1], tipo: 'techo', alto: 0.9, color: '#38a1e8', luz: true, colorLuz: '#e2f1ff', fuerza: 1.9 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 9 },
};
