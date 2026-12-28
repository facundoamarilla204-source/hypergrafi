// Plató «plaza porteña» al atardecer dorado: adoquines, kiosco de diarios, farolas, edificios y el Obelisco al fondo.
export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#2b6fd4', medio: '#74c0f4', horizonte: '#ffe3a8', disco: '#fff3c4', tamDisco: 3.4, halo: 0.9 },
    grado: { exposicion: 1.04, saturacion: 1.18, contraste: 1.08, vineta: 0.22, resplandor: 0.7 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'adoquin', color: '#7b8494', metros: 3.2 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 28, base: -2, color: '#395588', bruma: 0.35 },
  ],
  marcas: {
    cronista: [-0.85, 0, -4.2],
    vecino: [0.85, 0, -4.2],
    procer: [0, 0, -6.2],
  },
  piezas: [
    // Obelisco al fondo como hito visual
    ['obelisco', { en: [0, 0, -16], alto: 12, color: '#ece5d3' }],
    // Edificios laterales para enmarcar la plaza
    ['edificio', { en: [-11, 0, -11], gira: 18, ancho: 10, fondo: 8, pisos: 4, color: '#d9c5a3', encendidas: 0.3 }],
    ['edificio', { en: [11, 0, -11], gira: -18, ancho: 10, fondo: 8, pisos: 4, color: '#c9886b', encendidas: 0.3 }],
    // Estandartes celeste y dorado
    ['estandarte', { en: [-3.0, 0, -7.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.0, 0, -7.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    // Kiosco de diarios, banco y farolas
    ['kiosco', { en: [-4.2, 0, -4.6], gira: 28, color: '#2b5f8f', toldo: '#38a1e8', texto: 'DIARIOS' }],
    ['banco_calle', { en: [3.2, 0, -4.5], gira: -25, largo: 1.8, color: '#a86f3e', metal: '#1d2433' }],
    ['farola', { en: [-2.8, 0, -2.0], luz: true, color: '#1d2433', colorLuz: '#ffd996' }],
    ['farola', { en: [2.8, 0, -2.0], luz: true, color: '#1d2433', colorLuz: '#ffd996' }],
    // Tablón de época a un costado para no tapar al prócer ni el Obelisco
    ['tablon', { en: [-2.2, 0, -5.8], gira: 18, texto: 'AÑO 1936', color: '#8f5a30' }],
  ],
  banco: { centro: [0, 1.2, -3.5], amplitud: 12 },
};
