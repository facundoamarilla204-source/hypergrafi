// Plató 1: Bóveda subterránea de diamantes de Amberes (Base de portada + Acto 1 y Acto 7)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.08, saturacion: 1.18, contraste: 1.1, vineta: 0.24, resplandor: 0.65 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.6, fondo: 11.4, alto: 5.0, sombra: true,
    pared: { tipo: 'hormigon', color: '#334155', metros: 2.2 },
    suelo: { tipo: 'baldosa', color: '#1e293b', metros: 2.0 },
    techo: { tipo: 'hormigon', color: '#0f172a', metros: 2.2 },
  },
  marcas: {
    leonardo: [0.45, 0, -2.55],
    detective: [0.45, 0, -2.55],
  },
  piezas: [
    ['camara_acorazada', { en: [0, 0, -5.3], ancho: 5.2, alto: 4.1, abierta: 55, oro: true }],
    ['diamante', { en: [-1.15, 0, -3.4], tam: 0.65, color: '#7fe3ff', cojin: true }],
    ['lingotes', { en: [1.15, 0, -3.5], n: 10, tam: 0.38, color: '#f2c230' }],
    ['fajos', { en: [-1.35, 0, -2.65], n: 8, tam: 0.32, color: '#6dbf6a' }],
    ['monitor_pared', { en: [0, 3.35, -5.55], ancho: 3.1, alto: 1.1, pantalla: 'texto', texto: 'AMBERES · US$ 100M', acento: '#7fe3ff', fondo: '#0b1c36', luz: true, colorLuz: '#7fe3ff', fuerza: 1.4 }],
    ['lampara', { en: [0, 4.9, -3.1], tipo: 'techo', alto: 1.0, color: '#38a1e8', luz: true, colorLuz: '#e2f1ff', fuerza: 2.1 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
