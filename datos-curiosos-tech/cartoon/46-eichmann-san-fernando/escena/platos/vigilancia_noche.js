// Plató 5: Calle Garibaldi de noche (vigilancia del Mossad y captura del 11 de mayo de 1960)
export default {
  luz: {
    base: 'noche',
    cielo: { arriba: '#070e30', medio: '#16245e', horizonte: '#2f3f85', disco: '#f3f1ff', tamDisco: 2.4, halo: 0.5, estrellas: 0.9 },
    grado: { exposicion: 1.05, saturacion: 1.15, contraste: 1.1, vineta: 0.3, resplandor: 0.85 },
  },
  cielo: { nubes: 3 },
  suelo: { tipo: 'adoquin', color: '#4d5566', metros: 3.0 },
  fondos: [
    { tipo: 'pueblo', distancia: 120, alto: 18, base: -1, color: '#1b2654', bruma: 0.3 },
  ],
  marcas: {
    klement: [0, 0, -3.5],
    agente1: [-1.15, 0, -3.7],
    agente2: [1.15, 0, -3.7],
    esquina1: [-1.25, 0, -3.2],
    esquina2: [0.35, 0, -3.5],
  },
  piezas: [
    ['carretera', { en: [0, 0.01, -6.5], largo: 50, ancho: 6.2, color: '#323645', aceras: true }],
    ['coche', { en: [-0.2, 0, -6.2], color: '#263147', faros: true, luz: true, id: 'auto' }],
    ['casa', { en: [0, 0, -12.5], ancho: 6.0, fondo: 4.8, alto: 3.0, pisos: 1, color: '#b5a894', tejado: '#7a3b2e', luces: true }],
    ['farola', { en: [-2.4, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a', fuerza: 2.8 }],
    ['farola', { en: [2.4, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a', fuerza: 2.8 }],
    ['tablon', { en: [2.3, 0, -5.0], gira: -20, texto: '11 MAYO 1960', color: '#5c381f' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
