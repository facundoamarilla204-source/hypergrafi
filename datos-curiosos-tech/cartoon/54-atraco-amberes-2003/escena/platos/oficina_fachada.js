// Plató 3: Oficina fachada de Leonardo Notarbartolo (Acto 3 — Dos años estudiando cada rutina)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.2, fondo: 11.0, alto: 4.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#dfd6c5', metros: 2.4 },
    suelo: { tipo: 'tablones', color: '#8a5a34', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#f1ede4', metros: 2.2 },
    zocalo: { tipo: 'hormigon', color: '#5c3c24', metros: 1.0 }, zocaloAlto: 0.45,
  },
  marcas: {
    leonardo: [0, 0, -3.2],
  },
  piezas: [
    ['escritorio', { en: [0, 0, -2.4], ancho: 1.85, fondo: 0.8, alto: 0.76, color: '#7c4a2d', patas: '#1e293b' }],
    ['lampara_flexo', { en: [-0.68, 0.76, -2.35], color: '#f2c230', luz: true, colorLuz: '#ffe2a8', fuerza: 1.8 }],
    ['diamante', { en: [0.1, 0.76, -2.35], tam: 0.34, color: '#7fe3ff', cojin: true }],
    ['contrato', { en: [0.62, 0.78, -2.35], ancho: 0.45, tumbado: true }],
    ['monitor_pared', { en: [0, 2.7, -5.35], ancho: 3.2, alto: 1.35, pantalla: 'texto', texto: '2 AÑOS DE PLANIFICACIÓN', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.3 }],
    ['estanteria', { en: [-2.6, 0, -4.8], ancho: 1.2, alto: 2.1, color: '#7c4a2d', libros: true }],
    ['planta', { en: [2.6, 0, -4.7], alto: 1.25, color: '#2fa866', maceta: '#8a5a34' }],
    ['reloj_pared', { en: [2.5, 3.0, -5.35], radio: 0.34, hora: 10.17, anda: true, velocidad: 6 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
