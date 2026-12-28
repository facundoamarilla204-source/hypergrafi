// Plató: Callejón nocturno con faroles y ojos brillantes (Escenas 4 y 5)
import '../piezas/gato.js';

export default {
  luz: 'noche',
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'adoquin', color: '#383d4d' } },
  fondos: [
    { tipo: 'ciudad', distancia: 280, alto: 72, base: -3, luces: true, encendidas: 0.65 },
  ],
  piezas: [
    ['carretera', { en: [0, 0.02, 2.2], largo: 40, ancho: 5.5 }],
    ['muro_callejon', { en: [0, 0, -2.0], largo: 12, alto: 1.8 }],
    ['gato_cartoon', { en: [0, 1.94, -1.9], color: '#262936', panza: '#3a3f52', escala: 1.15, emiteOjos: true, id: 'gatoNoche' }],
    ['coche', { en: [-3.5, 0, 1.6], color: '#e01e2b', faros: true, luz: true, id: 'cocheAlerta' }],
    ['farola', { en: [-3.2, 0, -1.0], alto: 4.2, luz: true, fuerza: 2.4, alcance: 11 }],
    ['farola', { en: [3.2, 0, -1.0], alto: 4.2, gira: 180, luz: true, fuerza: 2.4, alcance: 11 }],
    ['edificio', { en: [-9.0, 0, -10], ancho: 10, pisos: 5, encendidas: 0.55, semilla: 3 }],
    ['edificio', { en: [9.0, 0, -10], ancho: 10, pisos: 5, encendidas: 0.55, semilla: 6 }],
  ],
};
