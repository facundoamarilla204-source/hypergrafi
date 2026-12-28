// Plató 1: Calle Pasteur 633 (Once, Buenos Aires) — base de portada (Acto 1) y cierre nocturno (Acto 7)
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
    // Edificio institucional en calle Pasteur + columnas rotas simbólicas
    ['edificio', { en: [0, 0, -13], ancho: 13, fondo: 8, pisos: 4, altoPiso: 3.2, color: '#cbd5e1', ventana: '#334155', encendidas: 0.35, colorLuz: '#ffe29c' }],
    ['columna', { en: [-2.8, 0, -8.5], alto: 4.0, color: '#e2dcd0', rota: true }],
    ['columna', { en: [2.8, 0, -8.5], alto: 4.0, color: '#e2dcd0', rota: true }],
    ['edificio', { en: [-11, 0, -11], gira: 15, ancho: 8, fondo: 8, pisos: 4, color: '#b8a99a' }],
    ['edificio', { en: [11, 0, -11], gira: -15, ancho: 8, fondo: 8, pisos: 4, color: '#a89a8c' }],
    ['tablon', { en: [0, 0, -5.8], texto: 'PASTEUR 633', color: '#6b4226' }],
    ['farola', { en: [-2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [2.8, 0, -2.4], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 13 },
};
