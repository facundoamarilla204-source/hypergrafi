// Escena 6: Noche tranquila y cálida en la vereda con faroles amarillos; gente charlando cara a cara sin celulares.
import '../piezas/internet.js';

export default {
  luz: { base: 'noche', cielo: { estrellas: 0.9 }, grado: { saturacion: 1.12, resplandor: 0.25 } },
  cielo: { nubes: 3 },
  suelo: { textura: { tipo: 'adoquin', color: '#4b5060' } },
  fondos: [
    { tipo: 'ciudad', distancia: 240, alto: 75, base: -3, luces: true, encendidas: 0.65 },
  ],
  marcas: {
    circulo1: [-1.05, 0, 0.3],
    circulo2: [-0.38, 0, -0.45],
    circulo3: [0.42, 0, -0.42],
    circulo4: [1.08, 0, 0.3],
  },
  piezas: [
    ['carretera', { en: [0, 0.02, -5.2], largo: 50, ancho: 6.5, aceras: true }],
    ['farola', { en: [-2.6, 0, -1.2], luz: true, colorLuz: '#ffd37a', fuerza: 3.0, alcance: 13 }],
    ['farola', { en: [2.6, 0, -1.2], gira: 180, luz: true, colorLuz: '#ffd37a', fuerza: 3.0, alcance: 13 }],
    ['farola', { en: [0, 0, -8.5], luz: true, colorLuz: '#ffd37a', fuerza: 2.2, alcance: 11 }],
    ['banco_calle', { en: [-2.4, 0, 1.5], gira: 28, color: '#b47b44' }],
    ['banco_calle', { en: [2.5, 0, 1.4], gira: -28, color: '#b47b44' }],
    ['edificio', { en: [-11.0, 0, -9.5], ancho: 10, pisos: 5, color: '#d4c3aa', encendidas: 0.72, colorLuz: '#ffe29a', semilla: 6 }],
    ['edificio', { en: [11.0, 0, -9.5], ancho: 10, pisos: 5, color: '#c8b9a6', encendidas: 0.7, colorLuz: '#ffe29a', semilla: 9 }],
    ['planta', { en: [-3.4, 0, 0.2], alto: 1.5, semilla: 4 }],
    ['planta', { en: [3.4, 0, 0.2], alto: 1.45, semilla: 7 }],
  ],
};
