// Plató 2: Azotea de la Casa Rosada al anochecer (20 de diciembre: salida y silla vacía del vicepresidente)
export default {
  luz: {
    base: 'noche',
    cielo: { arriba: '#091138', medio: '#192a6e', horizonte: '#3a4b99', disco: '#f3f1ff', tamDisco: 2.6, halo: 0.5, estrellas: 0.9 },
    grado: { exposicion: 1.04, saturacion: 1.15, contraste: 1.08, vineta: 0.28, resplandor: 0.85 },
  },
  cielo: { nubes: 4 },
  suelo: { tipo: 'hormigon', color: '#586175', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 120, alto: 30, base: -4, color: '#1d2b5c', bruma: 0.3 },
  ],
  marcas: {
    delarua: [-0.95, 0, -3.2],
    sillaVacia: [1.15, 0, -3.6],
  },
  piezas: [
    // Escritorio con renuncia y silla vacía del vicepresidente
    ['escritorio', { en: [-1.1, 0, -4.4], ancho: 1.7, fondo: 0.8, color: '#8f5932' }],
    ['lampara_flexo', { en: [-1.6, 0.75, -4.3], color: '#2b4f8c', luz: true, colorLuz: '#ffe2a8', fuerza: 2.2 }],
    ['silla_oficina', { en: [1.15, 0, -3.9], color: '#3b4a66', base: '#1c202c' }],
    // Dron/helicóptero simbólico en el cielo nocturno + farolas de azotea
    ['dron', { en: [0.3, 3.1, -6.2], escala: 2.4, color: '#e2e8f0', id: 'heli' }],
    ['farola', { en: [-3.2, 0, -2.5], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [3.2, 0, -2.5], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['tablon', { en: [1.3, 0, -5.6], gira: -15, texto: '20 DIC', color: '#7a4b2a' }],
    ['antena', { en: [-3.5, 0, -6.8], radio: 0.7, mastil: 1.5, color: '#cbd5e1' }],
  ],
  banco: { centro: [0, 1.5, -4], amplitud: 12 },
};
