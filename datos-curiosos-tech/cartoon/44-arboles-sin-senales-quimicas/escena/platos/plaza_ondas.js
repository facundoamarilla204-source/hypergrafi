// Escenas 1 y 7: Plaza urbana con stickman preocupado junto a un árbol con ondas químicas tachadas (también base de portada).
import '../piezas/arboles.js';

export default {
  luz: 'dia',
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'hierba', color: '#4d9a4a' } },
  fondos: [
    { tipo: 'ciudad', distancia: 220, alto: 85, base: -3, luces: false },
  ],
  marcas: {
    protaPlaza: [-1.05, 0, 0.75],
  },
  piezas: [
    ['arbol_urbano', { en: [0.85, 0, -0.5], escalaBase: 1.05, estado: 'sano', id: 'arbolPrincipal' }],
    ['arbol_urbano', { en: [-3.4, 0, -2.5], escalaBase: 0.92, estado: 'sano' }],
    ['arbol_urbano', { en: [3.8, 0, -2.8], escalaBase: 0.95, estado: 'sano' }],
    ['ondas_tachadas', { en: [0.55, 2.55, 0.85], ancho: 1.85, alto: 1.38, tachado: true, id: 'ondasTachadas' }],
    ['banco_calle', { en: [-1.9, 0, -1.6], gira: 18 }],
    ['farola', { en: [2.8, 0, -1.4], gira: 180, luz: false }],
    ['edificio', { en: [-12, 0, -11], ancho: 10, pisos: 6, semilla: 2 }],
    ['edificio', { en: [12, 0, -11], ancho: 10, pisos: 6, semilla: 5 }],
  ],
};
