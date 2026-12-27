// Escena 5: Primer plano cómico del cable chispeando con cartel «¡MOVETE!» que enseguida vuelve a «Zzz...».
import '../piezas/mioclonias.js';

export default {
  luz: { base: 'interior_frio', ambiente: { cielo: [0.12, 0.16, 0.28], suelo: [0.09, 0.12, 0.2] }, grado: { saturacion: 1.22, contraste: 1.1 } },
  sala: {
    ancho: 10,
    fondo: 9.0,
    alto: 4.6,
    pared: '#0f172a',
    suelo: { tipo: 'baldosa', color: '#17233b' },
    techo: '#090f1d',
  },
  marcas: {
    cerebroCorto: [-0.95, 0, 0.2],
  },
  piezas: [
    ['cable_nervio', { en: [0, -0.2, 0.0], largo: 4.6 }],
    ['chispa_viajera', { en: [0.55, 0.95, 0.15], escalaBase: 1.15, id: 'chispaCorto' }],
    ['cartel_orden', { en: [0.0, 2.25, -1.2], modo: 'movete', ancho: 2.35, alto: 1.2, id: 'cartelMovete' }],
    ['cartel_orden', { en: [0.0, 2.25, -1.25], modo: 'zzz', ancho: 2.35, alto: 1.2, id: 'cartelZzz' }],
  ],
};
