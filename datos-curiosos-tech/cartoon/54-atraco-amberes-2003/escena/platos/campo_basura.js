// Plató 5: Terreno junto a la autopista en Bélgica (Acto 5 — Las bolsas de basura y el sándwich de salame)
import '../piezas/sandwich.js';

export default {
  luz: {
    base: 'dia',
    cielo: { arriba: '#2b6cb0', medio: '#74c0f4', horizonte: '#e2effa', disco: '#fff3c4', tamDisco: 2.6, halo: 0.65 },
    grado: { exposicion: 1.04, saturacion: 1.15, contraste: 1.06, vineta: 0.18, resplandor: 0.5 },
  },
  cielo: { nubes: 9 },
  suelo: { tipo: 'hierba', color: '#4d9642', metros: 3.2 },
  fondos: [
    { tipo: 'bosque', distancia: 110, alto: 20, base: -1, color: '#2b5940', bruma: 0.35 },
  ],
  marcas: {
    granjero: [-0.85, 0, -3.2],
    detective: [0.85, 0, -3.2],
  },
  piezas: [
    ['carretera', { en: [0, 0.02, -9.5], largo: 60, ancho: 6.5, color: '#475569', aceras: false }],
    ['saco', { en: [-0.45, 0, -3.9], alto: 0.72, color: '#334155', tumbado: true }],
    ['saco', { en: [0.55, 0, -4.0], alto: 0.78, color: '#1e293b', tumbado: false }],
    ['sandwich_salame', { en: [0.05, 0.02, -2.8], escala: 1.15 }],
    ['contrato', { en: [-0.45, 0.04, -2.75], ancho: 0.45, tumbado: true }],
    ['arbol', { dispersa: { n: 12, zona: [-22, -20, 22, -13], semilla: 11, libre: [[0, -15, 5]], separa: 4, escala: [0.9, 1.4] }, tipo: 'redondo', color: '#3f8f3a', tronco: '#6e472b' }],
  ],
  banco: { centro: [0, 1.35, -3.8], amplitud: 13 },
};
