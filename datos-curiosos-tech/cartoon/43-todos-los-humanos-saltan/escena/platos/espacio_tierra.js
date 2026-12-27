// Escenas 1, 2, 6 y 8: Espacio estrellado con el planeta Tierra 3D gigante, cartel MITO y cartel TIERRA INTACTA.
import '../piezas/salto.js';

export default {
  luz: { base: 'noche', cielo: { estrellas: 1.0 }, grado: { saturacion: 1.2, resplandor: 0.28 } },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'hormigon', color: '#050814' } },
  marcas: {
    polo1: [-0.45, 3.25, 0.2],
    polo2: [0.0, 3.3, 0.3],
    polo3: [0.45, 3.25, 0.2],
  },
  piezas: [
    ['planeta_tierra', { en: [0, 0.1, 0], radio: 1.62, id: 'tierraEspacio' }],
    ['cartel_mito', { en: [0, 3.2, 0.8], ancho: 2.65, alto: 1.2, id: 'cartelMito' }],
    ['cartel_intacta', { en: [0, 3.7, 0.4], ancho: 2.55, alto: 1.08, id: 'cartelIntacta' }],
  ],
};
