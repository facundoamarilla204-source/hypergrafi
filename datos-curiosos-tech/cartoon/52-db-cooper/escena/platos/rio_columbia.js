// Plató 5: Orilla del río Columbia en 1980 (Acto 6 — Brian Ingram encuentra los $5.800)
export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#205bb5', medio: '#6cb2eb', horizonte: '#f5c78c', disco: '#ffe5a3', tamDisco: 3.0, halo: 0.8 },
    grado: { exposicion: 1.04, saturacion: 1.16, contraste: 1.06, vineta: 0.2, resplandor: 0.6 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'tierra', color: '#c7a474', metros: 3.0 },
  fondos: [
    { tipo: 'colinas', distancia: 200, alto: 36, base: -3, color: '#3e6b52', bruma: 0.4 },
    { tipo: 'bosque', distancia: 110, alto: 18, base: -1, color: '#2b5940', bruma: 0.3 },
  ],
  marcas: {
    nino: [-0.55, 0, -3.1],
    agente: [0.92, 0, -3.35],
  },
  piezas: [
    ['rio', { en: [0, 0.02, -7.8], largo: 46, ancho: 6.2, color: '#2f8fd8', orilla: '#c7a474', velocidad: 0.25 }],
    ['fajos', { en: [0.15, 0.02, -3.3], n: 6, tam: 0.34, color: '#6dbf6a' }],
    ['billete', { en: [-0.12, 0.05, -2.95], ancho: 0.65, color: '#7ccf7a', valor: '20', tumbado: true }],
    ['juncos', { en: [-2.6, 0, -5.0], alto: 1.35, n: 8, color: '#4d9642' }],
    ['juncos', { en: [2.7, 0, -5.1], alto: 1.35, n: 8, color: '#4d9642' }],
    ['roca', { en: [-2.2, 0, -3.8], tam: 0.85, color: '#8f96a3', musgo: true }],
    ['arbol', { dispersa: { n: 12, zona: [-22, -20, 22, -11], semilla: 9, libre: [[0, -14, 5]], separa: 4, escala: [0.9, 1.4] }, tipo: 'pino', color: '#2c7347', tronco: '#6e472b' }],
  ],
  banco: { centro: [0, 1.3, -4.0], amplitud: 13 },
};
