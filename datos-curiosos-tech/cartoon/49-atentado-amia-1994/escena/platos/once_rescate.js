// Plató 2: Barrio de Once, 18 de julio de 1994 — tareas de rescate y emergencia (Acto 2)
export default {
  luz: {
    base: 'amanecer',
    cielo: { arriba: '#2b4578', medio: '#7a8ea8', horizonte: '#d9b59c', disco: '#f5d9b5', tamDisco: 2.6, halo: 0.6 },
    grado: { exposicion: 1.0, saturacion: 1.08, contraste: 1.1, vineta: 0.25, resplandor: 0.6 },
  },
  cielo: { nubes: 9 },
  suelo: { tipo: 'hormigon', color: '#6d7380', metros: 3.2 },
  fondos: [
    { tipo: 'ciudad', distancia: 130, alto: 28, base: -2, color: '#475569', bruma: 0.45 },
  ],
  marcas: {
    rescatista1: [-1.0, 0, -3.3],
    rescatista2: [1.0, 0, -3.5],
  },
  piezas: [
    ['carretera', { en: [0, 0.01, -6.5], largo: 50, ancho: 6.4, color: '#454957', aceras: true }],
    ['furgoneta', { en: [0.2, 0, -6.2], color: '#f4f4f0', rotulo: 'EMERGENCIA', colorRotulo: '#dc2626', faros: true }],
    ['columna', { en: [-2.4, 0, -8.5], alto: 3.6, color: '#d6cfc2', rota: true }],
    ['columna', { en: [2.6, 0, -8.8], alto: 3.2, color: '#d6cfc2', rota: true }],
    ['tablon', { en: [-2.5, 0, -4.8], gira: 20, texto: '18 JUL 1994', color: '#6b4226' }],
    ['semaforo', { en: [2.7, 0, -4.2], estado: 'ambar' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
