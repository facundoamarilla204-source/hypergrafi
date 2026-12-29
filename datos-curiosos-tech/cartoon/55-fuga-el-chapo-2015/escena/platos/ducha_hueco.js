// Plató 3: Punto ciego de la ducha y hueco de 50x50 cm (Acto 3 — Los guardias descubren el agujero)
import '../piezas/moto_rieles.js';

export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.07, saturacion: 1.12, contraste: 1.1, vineta: 0.24, resplandor: 0.55 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 7.8, fondo: 10.0, alto: 4.5, sombra: true,
    pared: { tipo: 'baldosa', color: '#cbd5e1', metros: 1.6 },
    suelo: { tipo: 'baldosa', color: '#94a3b8', metros: 1.5 },
    techo: { tipo: 'hormigon', color: '#64748b', metros: 2.0 },
  },
  marcas: {
    guardia: [-0.95, 0, -3.15],
    guardia2: [1.0, 0, -3.15],
  },
  piezas: [
    ['hueco_ducha', { en: [0.0, 0.01, -3.1], tam: 1.1 }],
    ['escalera_mano', { en: [0.0, -0.5, -3.2], alto: 2.4, ancho: 0.45, inclina: 8, color: '#b98a55' }],
    ['monitor_pared', { en: [0, 2.9, -4.85], ancho: 3.0, alto: 1.2, pantalla: 'texto', texto: 'PUNTO CIEGO · 50x50 CM', acento: '#dc2626', fondo: '#0b1c36', luz: true, colorLuz: '#fca5a5', fuerza: 1.3 }],
    ['lampara', { en: [0, 4.4, -2.9], tipo: 'techo', alto: 0.85, color: '#38a1e8', luz: true, colorLuz: '#e2f1ff', fuerza: 1.9 }],
  ],
  banco: { centro: [0, 1.45, -3.4], amplitud: 9 },
};
