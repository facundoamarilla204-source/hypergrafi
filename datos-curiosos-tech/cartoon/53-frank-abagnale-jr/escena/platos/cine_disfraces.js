// Plató 3: Escenario de los disfraces y Hollywood (Acto 3 — Piloto, médico, abogado y Spielberg)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.08, saturacion: 1.15, contraste: 1.08, vineta: 0.22, resplandor: 0.6 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.6, fondo: 11.4, alto: 5.0, sombra: true,
    pared: { tipo: 'enlucido', color: '#1e293b', metros: 2.4 },
    suelo: { tipo: 'tablones', color: '#7c4a2d', metros: 2.0 },
    techo: { tipo: 'enlucido', color: '#0f172a', metros: 2.2 },
    zocalo: { tipo: 'hormigon', color: '#334155', metros: 1.0 }, zocaloAlto: 0.4,
  },
  marcas: {
    piloto: [-1.05, 0, -3.35],
    medico: [0.0, 0, -3.25],
    abogado: [1.05, 0, -3.35],
  },
  piezas: [
    ['monitor_pared', { en: [0, 2.85, -5.55], ancho: 3.4, alto: 1.4, pantalla: 'texto', texto: 'PILOTO · MÉDICO · ABOGADO', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.5 }],
    ['alfombra', { en: [0, 0.01, -3.2], ancho: 3.4, largo: 2.4, color: '#a52a3c', borde: '#f2c230' }],
    ['lampara', { en: [0, 4.9, -3.2], tipo: 'techo', alto: 1.0, color: '#f2c230', luz: true, colorLuz: '#ffe2a8', fuerza: 2.1 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
