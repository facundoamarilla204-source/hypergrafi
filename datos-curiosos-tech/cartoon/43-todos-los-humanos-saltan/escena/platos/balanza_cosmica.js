// Escena 5: Balanza cómica gigante — Tierra enorme con gafas de sol vs. humanos intentando moverla.
import '../piezas/salto.js';

export default {
  luz: { base: 'dorado', grado: { saturacion: 1.18, contraste: 1.06 } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'baldosa', color: '#334155' } },
  marcas: {
    humanoBalanza: [1.55, 0, 1.35],
  },
  piezas: [
    ['balanza_tierra', { en: [0, 0, -0.4], id: 'balanzaTierra' }],
    ['planeta_tierra', { en: [-1.55, 1.05, -0.4], radio: 1.08, gafas: true, id: 'tierraGafas' }],
  ],
};
