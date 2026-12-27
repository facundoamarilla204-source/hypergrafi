// Escena 5: Verano pesado con sequía, árboles secos sin sombra y 42°C.
import '../piezas/arboles.js';

export default {
  luz: { base: 'dorado', sol: { az: 25, el: 28 }, grado: { saturacion: 1.24, contraste: 1.1 } },
  cielo: { nubes: 1 },
  suelo: { textura: { tipo: 'tierra', color: '#b48a54' } },
  fondos: [
    { tipo: 'ciudad', distancia: 220, alto: 85, base: -3, luces: false },
  ],
  marcas: {
    protaCalor: [-0.4, 0, 1.1],
  },
  piezas: [
    ['arbol_urbano', { en: [-1.85, 0, -0.8], escalaBase: 0.95, estado: 'seco' }],
    ['arbol_urbano', { en: [1.85, 0, -0.8], escalaBase: 0.95, estado: 'seco' }],
    ['cartel_sequia', { en: [0.0, 2.75, -1.0], ancho: 2.6, alto: 1.25, id: 'cartelSequia' }],
    ['banco_calle', { en: [1.3, 0, 0.8], gira: -22 }],
  ],
};
