// Escena 4: Vereda y plaza donde la plaga avanza en cadena de árbol en árbol.
import '../piezas/arboles.js';

export default {
  luz: { base: 'atardecer', sol: { az: 45, el: 16 }, grado: { saturacion: 1.15 } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'adoquin', color: '#64748b' } },
  fondos: [
    { tipo: 'ciudad', distancia: 220, alto: 85, base: -3, luces: true, encendidas: 0.35 },
  ],
  marcas: {
    vecinoVereda: [0.0, 0, 1.4],
  },
  piezas: [
    ['carretera', { en: [0, 0.02, -4.5], largo: 55, ancho: 6.5 }],
    ['arbol_urbano', { en: [-2.1, 0, -1.0], escalaBase: 0.92, estado: 'atacado' }],
    ['arbol_urbano', { en: [0.0, 0, -1.3], escalaBase: 0.96, estado: 'atacado' }],
    ['arbol_urbano', { en: [2.1, 0, -1.0], escalaBase: 0.92, estado: 'atacado' }],
    ['farola', { en: [-3.5, 0, -0.5], luz: true, fuerza: 1.8, alcance: 10 }],
    ['edificio', { en: [-11.5, 0, -10], ancho: 10, pisos: 6, semilla: 3 }],
    ['edificio', { en: [11.5, 0, -10], ancho: 10, pisos: 6, semilla: 7 }],
  ],
};
