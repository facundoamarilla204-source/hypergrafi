// Plató 1: Esquina de Arroyo y Suipacha (Retiro, Buenos Aires) — base de portada (Acto 1) y cierre nocturno (Acto 7)
export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#1c3f87', medio: '#5485bf', horizonte: '#e8b382', disco: '#ffe0a8', tamDisco: 3.0, halo: 0.8 },
    grado: { exposicion: 1.02, saturacion: 1.12, contraste: 1.08, vineta: 0.26, resplandor: 0.6 },
  },
  cielo: { nubes: 7 },
  suelo: { tipo: 'adoquin', color: '#6b7280', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 28, base: -2, color: '#33466b', bruma: 0.4 },
  ],
  marcas: {
    ciudadano1: [-1.15, 0, -3.5],
    ciudadano2: [1.15, 0, -3.5],
    centro: [0, 0, -3.8],
  },
  piezas: [
    // Espacio conmemorativo con columnas rotas donde estaba la sede diplomática
    ['columna', { en: [-2.4, 0, -8.2], alto: 4.0, color: '#e6dfd3', rota: true }],
    ['columna', { en: [2.4, 0, -8.2], alto: 3.6, color: '#e6dfd3', rota: true }],
    ['edificio', { en: [-10, 0, -11], gira: 15, ancho: 8.5, fondo: 8, pisos: 4, color: '#d4c5ae' }],
    ['edificio', { en: [10, 0, -11], gira: -15, ancho: 8.5, fondo: 8, pisos: 4, color: '#c4b49e' }],
    ['tablon', { en: [0, 0, -5.6], texto: 'ARROYO 916', color: '#6b4226' }],
    ['estandarte', { en: [-3.2, 0, -6.5], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.2, 0, -6.5], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['farola', { en: [-2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
