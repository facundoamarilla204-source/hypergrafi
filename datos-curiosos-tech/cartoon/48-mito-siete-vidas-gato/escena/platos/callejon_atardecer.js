// Plató: Callejón de barrio al atardecer dorado (Escenas 1, 2, 7 y Portada)
import '../piezas/gato.js';

export default {
  luz: 'dorado',
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'adoquin', color: '#8f847c' } },
  fondos: [
    { tipo: 'ciudad', distancia: 280, alto: 68, base: -3 },
  ],
  marcas: {
    gatoCentro: [0, 0, 0.8],
    gatoMuro: [0, 1.94, -1.8],
  },
  piezas: [
    ['muro_callejon', { en: [0, 0, -2.0], largo: 11, alto: 1.8, id: 'muro' }],
    ['gato_cartoon', { en: 'gatoCentro', color: '#f28c28', panza: '#fff3dc', escala: 1.15, id: 'gato' }],
    ['gato_cartoon', { en: [0, 0, 0.8], color: '#f28c28', panza: '#fff3dc', escala: 1.35, guiño: true, id: 'gatoGuino' }],
    ['farola', { en: [-3.2, 0, -1.2], alto: 4.2, luz: true, fuerza: 1.6, alcance: 9 }],
    ['farola', { en: [3.2, 0, -1.2], alto: 4.2, gira: 180, luz: true, fuerza: 1.6, alcance: 9 }],
    ['contenedor', { en: [-3.1, 0, -0.4], gira: 14, color: '#2b7a5b' }],
    ['caja', { en: [2.7, 0, -0.5], tam: 0.8, tipo: 'madera' }],
    ['edificio', { en: [-8.5, 0, -9.5], ancho: 10, pisos: 4, color: '#d99b66', semilla: 2 }],
    ['edificio', { en: [8.5, 0, -9.5], ancho: 10, pisos: 4, color: '#c87d55', semilla: 5 }],
  ],
};
