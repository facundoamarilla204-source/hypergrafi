// Plató 5: Plaza de noche en homenaje y reclamo de justicia / libertad de prensa (Acto 6)
export default {
  luz: {
    base: 'noche',
    cielo: { arriba: '#070e30', medio: '#15235c', horizonte: '#2e3e82', disco: '#f3f1ff', tamDisco: 2.6, halo: 0.55, estrellas: 1 },
    grado: { exposicion: 1.04, saturacion: 1.15, contraste: 1.1, vineta: 0.3, resplandor: 0.85 },
  },
  cielo: { nubes: 4 },
  suelo: { tipo: 'adoquin', color: '#535c6e', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 130, alto: 26, base: -2, color: '#1b2654', bruma: 0.3 },
  ],
  marcas: {
    periodista1: [-1.1, 0, -3.5],
    periodista2: [0, 0, -3.8],
    periodista3: [1.1, 0, -3.5],
  },
  piezas: [
    ['obelisco', { en: [0, 0, -16], alto: 12, color: '#d8d2c3' }],
    ['tablon', { en: [0, 0, -5.6], texto: 'CABEZAS 1997', color: '#6b4226' }],
    ['estandarte', { en: [-2.8, 0, -6.4], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [2.8, 0, -6.4], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['farola', { en: [-2.5, 0, -2.3], luz: true, color: '#1b2233', colorLuz: '#ffd58a', fuerza: 2.8 }],
    ['farola', { en: [2.5, 0, -2.3], luz: true, color: '#1b2233', colorLuz: '#ffd58a', fuerza: 2.8 }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
