// Plató 6: Puesto callejero de flores al atardecer (confirmación de identidad en su aniversario real)
export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#2158b8', medio: '#6caee8', horizonte: '#f7c98d', disco: '#ffebb5', tamDisco: 3.1, halo: 0.8 },
    grado: { exposicion: 1.03, saturacion: 1.18, contraste: 1.08, vineta: 0.22, resplandor: 0.65 },
  },
  cielo: { nubes: 7 },
  suelo: { tipo: 'adoquin', color: '#757d8f', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 22, base: -2, color: '#45608f', bruma: 0.35 },
  ],
  marcas: {
    klement: [-0.65, 0, -3.4],
    agente: [1.2, 0, -4.1],
  },
  piezas: [
    ['puesto', { en: [-1.1, 0, -5.2], gira: 15, color: '#2fa866', color2: '#f6f1e4', genero: 'fruta' }],
    ['planta', { en: [-2.4, 0, -4.6], alto: 1.2, color: '#2fa866', maceta: '#c95b3c', semilla: 2 }],
    ['planta', { en: [0.3, 0, -4.8], alto: 1.1, color: '#3ec478', maceta: '#c95b3c', semilla: 5 }],
    ['edificio', { en: [-8, 0, -11], gira: 15, ancho: 9, fondo: 8, pisos: 3, color: '#d9c5a3' }],
    ['edificio', { en: [8, 0, -11], gira: -15, ancho: 9, fondo: 8, pisos: 3, color: '#c9886b' }],
    ['farola', { en: [-2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['tablon', { en: [2.1, 0, -5.8], gira: -20, texto: 'ANIVERSARIO', color: '#7a4b2a' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 12 },
};
