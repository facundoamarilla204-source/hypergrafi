// Plató 2: Mostrador del aeropuerto de Portland (Acto 2 — 24 nov 1971, "Dan Cooper")
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 10, fondo: 12, alto: 5.2, sombra: true,
    pared: { tipo: 'hormigon', color: '#e2d9c8', metros: 2.6 },
    suelo: { tipo: 'baldosa', color: '#cbd5e1', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#f1ede4', metros: 2.5 },
    zocalo: { tipo: 'hormigon', color: '#64748b', metros: 1.2 }, zocaloAlto: 0.5,
  },
  marcas: {
    cooper: [-0.3, 0, -3.2],
    empleada: [0.9, 0, -4.5],
    periodista: [1.8, 0, -3.0],
  },
  piezas: [
    ['mostrador', { en: [0.4, 0, -4.0], largo: 3.4, alto: 1.05, color: '#7c4a2d', encimera: '#f1ede4', mampara: false, texto: 'NORTHWEST 305' }],
    ['monitor_pared', { en: [0, 2.85, -5.85], ancho: 3.2, alto: 1.35, pantalla: 'tabla', texto: 'PORTLAND · SEATTLE', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.4 }],
    ['reloj_pared', { en: [-3.2, 2.9, -5.85], radio: 0.36, hora: 14.9, anda: true, velocidad: 4 }],
    ['planta', { en: [-3.4, 0, -4.8], alto: 1.3, color: '#2fa866', maceta: '#8a5a34' }],
    ['planta', { en: [3.4, 0, -4.8], alto: 1.3, color: '#2fa866', maceta: '#8a5a34' }],
    ['lampara', { en: [0, 5.1, -3.5], tipo: 'techo', alto: 1.2, color: '#c95b3c', luz: true, fuerza: 1.8 }],
  ],
  banco: { centro: [0, 1.5, -3.8], amplitud: 10 },
};
