// Escena 7: Remate cómico — 8.000 millones de personas en una fila infinita esperando el colectivo para volver a casa.
import '../piezas/salto.js';

export default {
  luz: 'atardecer',
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'adoquin', color: '#64748b' } },
  fondos: [
    { tipo: 'ciudad', distancia: 220, alto: 85, base: -3, luces: true, encendidas: 0.45 },
  ],
  marcas: {
    fila1: [-1.2, 0, 1.2],
    fila2: [-0.2, 0, 1.15],
    fila3: [0.85, 0, 1.25],
  },
  piezas: [
    ['carretera', { en: [0, 0.02, -2.5], largo: 55, ancho: 7.5 }],
    ['colectivo_fila', { en: [0.0, 0, -2.4], id: 'colectivoFila' }],
    ['senal', { en: [-2.4, 0, 0.2], tipo: 'cartel', texto: 'PARADA' }],
    ['farola', { en: [3.2, 0, -0.5], gira: 180, luz: true, fuerza: 2.2, alcance: 10 }],
    ['edificio', { en: [-11, 0, -10], ancho: 10, pisos: 6, encendidas: 0.5, semilla: 3 }],
    ['edificio', { en: [11, 0, -10], ancho: 10, pisos: 6, encendidas: 0.5, semilla: 6 }],
  ],
  multitudes: {
    filaInfinita: {
      tipo: 'grupo',
      en: [0, 0, 3.6],
      n: 20,
      zona: [8.0, 4.5],
      accion: 'mira',
      semilla: 14,
    },
  },
};
