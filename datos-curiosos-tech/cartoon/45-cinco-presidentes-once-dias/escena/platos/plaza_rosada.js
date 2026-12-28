// Plató 1: Plaza de Mayo y Casa Rosada al atardecer dramático (diciembre 2001) + base de portada
export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#1d4ea8', medio: '#5fa4e6', horizonte: '#f5b878', disco: '#ffe5a3', tamDisco: 3.4, halo: 0.9 },
    grado: { exposicion: 1.03, saturacion: 1.16, contraste: 1.08, vineta: 0.24, resplandor: 0.65 },
  },
  cielo: { nubes: 7 },
  suelo: { tipo: 'adoquin', color: '#70798c', metros: 3.2 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 28, base: -2, color: '#2b4070', bruma: 0.35 },
  ],
  marcas: {
    pres1: [-1.4, 0, -3.5],
    pres2: [-0.7, 0, -4.3],
    pres3: [0.0, 0, -4.8],
    pres4: [0.7, 0, -4.3],
    pres5: [1.4, 0, -3.5],
    centro: [0, 0, -2.5],
  },
  piezas: [
    // Casa Rosada al fondo (edificio terracota rosado + columnas clásicas)
    ['edificio', { en: [0, 0, -14], ancho: 18, fondo: 8, pisos: 3, altoPiso: 3.2, color: '#d47c7a', ventana: '#2c3d63', encendidas: 0.55, colorLuz: '#ffe29c', portal: true }],
    ['columna', { en: [-3.4, 0, -9.8], alto: 4.2, color: '#f2e8da' }],
    ['columna', { en: [3.4, 0, -9.8], alto: 4.2, color: '#f2e8da' }],
    // Estandartes celeste y dorado
    ['estandarte', { en: [-3.8, 0, -7.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.8, 0, -7.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    // Sillón presidencial en el centro de la plaza como símbolo de la crisis
    ['trono', { en: [0, 0, -6.2], alto: 2.3, ancho: 1.1, color: '#8f1d2c', oro: '#f2c230', tarima: true }],
    // Farolas porteñas
    ['farola', { en: [-3.0, 0, -2.0], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [3.0, 0, -2.0], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    // Tablón de fecha a un costado
    ['tablon', { en: [-2.7, 0, -5.0], gira: 22, texto: 'DIC 2001', color: '#7a4b2a' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 14 },
};
