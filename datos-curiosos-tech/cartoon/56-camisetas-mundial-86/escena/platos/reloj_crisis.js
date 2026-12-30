// Plató 3: Hotel de concentración a contrarreloj (Acto 4 — Menos de 48 horas y sin camisetas)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.07, saturacion: 1.14, contraste: 1.1, vineta: 0.25, resplandor: 0.58 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.0, fondo: 10.8, alto: 4.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#334155', metros: 2.2 },
    suelo: { tipo: 'tablones', color: '#7c4a2d', metros: 2.0 },
    techo: { tipo: 'enlucido', color: '#1e293b', metros: 2.0 },
  },
  marcas: {
    bilardo: [-0.8, 0, -3.15],
    moschella: [0.85, 0, -3.15],
  },
  piezas: [
    ['monitor_pared', { en: [0, 2.8, -5.25], ancho: 3.3, alto: 1.35, pantalla: 'texto', texto: 'MENOS DE 48 HORAS', acento: '#dc2626', fondo: '#0b1c36', luz: true, colorLuz: '#fca5a5', fuerza: 1.4 }],
    ['reloj_pared', { en: [2.4, 3.0, -5.25], radio: 0.38, hora: 10.17, anda: true, velocidad: 30 }],
    ['mesa_simple', { en: [0, 0, -2.4], ancho: 1.3, fondo: 0.7, alto: 0.75, color: '#8a5a34' }],
    ['telefono', { en: [0, 0.75, -2.4], alto: 0.45, pantalla: 'texto', texto: 'CDMX', acento: '#f2c230', luz: true }],
    ['lampara', { en: [0, 4.7, -3.0], tipo: 'techo', alto: 0.9, color: '#dc2626', luz: true, colorLuz: '#ffe2a8', fuerza: 1.9 }],
  ],
  banco: { centro: [0, 1.5, -3.5], amplitud: 10 },
};
