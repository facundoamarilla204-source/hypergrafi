// Plató 1: Calle Garibaldi en San Fernando (atardecer tranquilo de barrio) + base de portada
export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#1d4ea8', medio: '#64a6e6', horizonte: '#f5c284', disco: '#ffe8ad', tamDisco: 3.2, halo: 0.85 },
    grado: { exposicion: 1.03, saturacion: 1.15, contraste: 1.08, vineta: 0.24, resplandor: 0.65 },
  },
  cielo: { nubes: 7 },
  suelo: { tipo: 'adoquin', color: '#707787', metros: 3.0 },
  fondos: [
    { tipo: 'pueblo', distancia: 110, alto: 18, base: -1, color: '#465878', bruma: 0.35 },
  ],
  marcas: {
    klement: [0, 0, -3.6],
    vecino1: [-1.3, 0, -4.4],
    vecino2: [1.3, 0, -4.4],
  },
  piezas: [
    // Casa modesta de ladrillo/enlucido en calle Garibaldi
    ['casa', { en: [0, 0, -9.2], ancho: 6.2, fondo: 5.0, alto: 3.0, pisos: 1, color: '#e6d8bf', madera: '#6e4a2c', tejado: '#b8543d', luces: true }],
    ['casa', { en: [-7.2, 0, -9.8], ancho: 5.0, fondo: 4.5, alto: 2.8, pisos: 1, color: '#d6ccb8', tejado: '#9c4e3b', semilla: 2 }],
    ['casa', { en: [7.2, 0, -9.8], ancho: 5.0, fondo: 4.5, alto: 2.8, pisos: 1, color: '#dfd3be', tejado: '#a65740', semilla: 3 }],
    ['farola', { en: [-2.6, 0, -2.5], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [2.6, 0, -2.5], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['banco_calle', { en: [2.4, 0, -5.2], gira: -25, largo: 1.7, color: '#9c6638', metal: '#1d2433' }],
    ['tablon', { en: [-2.5, 0, -5.4], gira: 22, texto: 'SAN FERNANDO', color: '#7a4b2a' }],
    ['buzon', { en: [-1.8, 0, -3.2], color: '#d93829', texto: 'CORREO' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
