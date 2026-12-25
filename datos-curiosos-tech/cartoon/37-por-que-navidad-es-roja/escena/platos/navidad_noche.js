// Escena 1: Noche navideña con árbol iluminado y botella roja gigante.
import '../piezas/navidad.js';

export default {
  luz: 'noche',
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'hierba', color: '#dbe7f7' } },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 135, base: -6, color: '#2b3a67' },
    { tipo: 'pueblo', distancia: 220, alto: 42, base: -2, luces: true, encendidas: 0.7 },
  ],
  marcas: {
    prota: [-0.85, 0, 1.35],
    botella: [0.85, 0, 0.55],
    arbol: [-2.1, 0, -2.2],
  },
  piezas: [
    ['arbol_navidad', { en: 'arbol', alto: 4.1, id: 'arbol' }],
    ['botella_roja', { en: 'botella', alto: 2.65, id: 'botella' }],
    ['farola', { en: [3.2, 0, -2.5], luz: true, fuerza: 2.2, alcance: 11 }],
    ['casa', { en: [-6.8, 0, -7.2], gira: 26, luces: true, tejado: '#b53939', semilla: 2 }],
    ['casa', { en: [6.4, 0, -7.8], gira: -24, pisos: 2, luces: true, tejado: '#2b4f8c', semilla: 5 }],
    ['arbol', { tipo: 'pino', en: [3.8, 0, -5.8], alto: 4.4, color: '#1d6b3b' }],
    ['arbol', { tipo: 'pino', en: [-4.8, 0, -4.5], alto: 4.0, color: '#1d6b3b' }],
    ['valla', { en: [0, 0, -4.8], largo: 9, tipo: 'estacas', color: '#eef4ff' }],
  ],
};
