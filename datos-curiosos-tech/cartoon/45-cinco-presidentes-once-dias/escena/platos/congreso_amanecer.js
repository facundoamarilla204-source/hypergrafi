// Plató 5: Explanada del Congreso al amanecer del 1 de enero de 2002 (quinto mandatario: Eduardo Duhalde)
export default {
  luz: {
    base: 'amanecer',
    cielo: { arriba: '#386cc9', medio: '#9ec5f0', horizonte: '#ffe3b3', disco: '#fff4cc', tamDisco: 3.2, halo: 0.85 },
    grado: { exposicion: 1.05, saturacion: 1.14, contraste: 1.06, vineta: 0.2, resplandor: 0.7 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'adoquin', color: '#838b9c', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 24, base: -2, color: '#5c78a8', bruma: 0.4 },
  ],
  marcas: {
    duhalde: [0, 0, -3.5],
    ciudadano1: [-1.35, 0, -2.5],
    ciudadano2: [1.35, 0, -2.5],
  },
  piezas: [
    // Congreso clásico al fondo
    ['templo', { en: [0, 0, -14], ancho: 11, fondo: 10, alto: 5.5, columnas: 6, color: '#ede7da', tejado: '#2f6e5c' }],
    ['estandarte', { en: [-3.2, 0, -6.5], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.2, 0, -6.5], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['farola', { en: [-2.8, 0, -2.2], luz: true, color: '#1b2233', colorLuz: '#ffd996' }],
    ['farola', { en: [2.8, 0, -2.2], luz: true, color: '#1b2233', colorLuz: '#ffd996' }],
    ['tablon', { en: [2.4, 0, -5.2], gira: -20, texto: '1 ENE 2002', color: '#7a4b2a' }],
  ],
  banco: { centro: [0, 1.4, -4], amplitud: 12 },
};
