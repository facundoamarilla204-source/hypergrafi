// Plató 1: Túnel subterráneo de 1,5 km con moto sobre rieles (Base de portada + Acto 1 y Acto 4)
import '../piezas/moto_rieles.js';

export default {
  luz: {
    base: 'interior_calido',
    grado: { exposicion: 1.08, saturacion: 1.16, contraste: 1.12, vineta: 0.28, resplandor: 0.68 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 5.4, fondo: 13.0, alto: 3.9, sombra: true,
    pared: { tipo: 'tierra', color: '#6e523a', metros: 2.2 },
    suelo: { tipo: 'tierra', color: '#4f3a28', metros: 2.2 },
    techo: { tipo: 'tablones', color: '#5c3c24', metros: 2.0 },
  },
  marcas: {
    preso: [-0.95, 0, -2.7],
    detective: [0.95, 0, -2.8],
  },
  piezas: [
    ['moto_rieles', { en: [0.15, 0, -3.5], color: '#dc2626', escala: 0.95, id: 'moto' }],
    ['lampara', { en: [0, 3.85, -2.4], tipo: 'techo', alto: 0.65, color: '#f2c230', luz: true, colorLuz: '#ffe2a8', fuerza: 2.1 }],
    ['lampara', { en: [0, 3.85, -5.2], tipo: 'techo', alto: 0.65, color: '#f2c230', luz: true, colorLuz: '#ffe2a8', fuerza: 1.8 }],
    ['monitor_pared', { en: [0, 2.55, -6.35], ancho: 2.8, alto: 1.15, pantalla: 'texto', texto: 'TÚNEL · 1,5 KM', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#ffe2a8', fuerza: 1.3 }],
    ['caja', { en: [-1.85, 0, -4.6], tam: 0.72, tipo: 'madera' }],
    ['saco', { en: [1.85, 0, -4.7], alto: 0.75, color: '#a3875a' }],
  ],
  banco: { centro: [0, 1.4, -3.6], amplitud: 9 },
};
