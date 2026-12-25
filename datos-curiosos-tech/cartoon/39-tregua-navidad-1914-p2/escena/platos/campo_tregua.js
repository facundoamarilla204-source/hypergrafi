// Plató: Campo nevado de la tregua en Nochebuena (Escenas 1–5)
import '../piezas/tregua_p2.js';

export default {
  luz: 'noche',
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'hierba', color: '#cfdced' } },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 110, base: -6, color: '#1b2640' },
    { tipo: 'bosque', distancia: 220, alto: 36, base: -2, color: '#141e33' },
  ],
  marcas: {
    encuentroBrit: [-0.82, 0, -1.2],
    encuentroAlem: [0.82, 0, -1.2],
    pelotaCentro: [0, 0, -0.7],
  },
  piezas: [
    ['luna_llena', { en: [0, 14, -46], radio: 2.8 }],
    ['trinchera_muro', { en: [0, 0, -6.2], largo: 20, alto: 1.35 }],
    ['arbolito_vela', { en: [-2.8, 1.35, -6.0], alto: 1.05, luz: true }],
    ['arbolito_vela', { en: [0.0, 1.35, -6.0], alto: 1.18, luz: true }],
    ['arbolito_vela', { en: [2.8, 1.35, -6.0], alto: 1.05, luz: true }],
    ['pelota_cuero', { en: 'pelotaCentro', radio: 0.24, id: 'pelota' }],
    ['casco_arco', { en: [-1.45, 0, -2.5], color: '#586270', id: 'arcoIzq' }],
    ['casco_arco', { en: [1.45, 0, -2.5], color: '#9c7c4e', id: 'arcoDer' }],
    ['farola', { en: [-4.2, 0, -3.4], alto: 3.4, luz: true, fuerza: 1.8, alcance: 9 }],
    ['farola', { en: [4.2, 0, -3.4], alto: 3.4, gira: 180, luz: true, fuerza: 1.8, alcance: 9 }],
    ['arbol', { tipo: 'pino', en: [-8.5, 0, -11], alto: 5.5, color: '#1b3a3a' }],
    ['arbol', { tipo: 'pino', en: [8.8, 0, -12], alto: 6.0, color: '#1b3a3a' }],
  ],
  multitudes: {
    soldadosBrit: {
      tipo: 'grupo',
      en: [-2.6, 0, -2.6],
      n: 9,
      zona: [4.2, 3.2],
      accion: 'vitorea',
      semilla: 3,
      base: {
        ropa: { color: '#9c7c4e', patron: 'botones', cinturon: '#4a3020' },
        sombrero: 'casco',
      },
      estado: { expresion: 'contento', pose: 'saludar' },
    },
    soldadosAlem: {
      tipo: 'grupo',
      en: [2.6, 0, -2.6],
      n: 9,
      zona: [4.2, 3.2],
      accion: 'vitorea',
      semilla: 7,
      base: {
        ropa: { color: '#586270', patron: 'botones', cinturon: '#1f232b' },
        sombrero: 'yelmo',
      },
      estado: { expresion: 'contento', pose: 'saludar' },
    },
  },
};
