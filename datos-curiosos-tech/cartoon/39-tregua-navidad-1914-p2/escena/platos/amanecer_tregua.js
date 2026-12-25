// Plató: Amanecer gris frío tras el fin de la tregua (Escenas 6 y 7)
import '../piezas/tregua_p2.js';

export default {
  luz: {
    base: 'amanecer',
    cielo: { arriba: [0.16, 0.21, 0.3], medio: [0.32, 0.37, 0.46], horizonte: [0.55, 0.57, 0.62] },
    niebla: { color: [0.42, 0.46, 0.54], cerca: 14, lejos: 85 },
  },
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'hierba', color: '#cfd9e6' } },
  fondos: [
    { tipo: 'montanas', distancia: 460, alto: 105, base: -6, color: '#3b4559' },
    { tipo: 'bosque', distancia: 220, alto: 36, base: -2, color: '#2b3447' },
  ],
  marcas: {
    pelotaFinal: [-0.32, 0, -0.4],
    velaFinal: [0.35, 0, -0.35],
  },
  piezas: [
    ['trinchera_muro', { en: [0, 0, -6.5], largo: 20, alto: 1.35 }],
    ['pelota_cuero', { en: 'pelotaFinal', radio: 0.28, id: 'pelotaSola' }],
    ['vela_nieve', { en: 'velaFinal', alto: 0.38, id: 'velaSola' }],
    ['casco_arco', { en: [-1.8, 0, -2.8], color: '#586270' }],
    ['casco_arco', { en: [1.8, 0, -2.8], color: '#9c7c4e' }],
    ['arbol', { tipo: 'pino', en: [-8.2, 0, -11], alto: 5.5, color: '#263a3e' }],
    ['arbol', { tipo: 'pino', en: [8.4, 0, -11.5], alto: 5.8, color: '#263a3e' }],
  ],
};
