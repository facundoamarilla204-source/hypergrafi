// Escena 5: Avenida nocturna iluminada con carteles del Papá Noel rojo multiplicándose.
import '../piezas/navidad.js';

export default {
  luz: 'noche',
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'adoquin', color: '#474c5c' } },
  fondos: [
    { tipo: 'ciudad', distancia: 260, alto: 85, base: -3, luces: true, encendidas: 0.75 },
  ],
  marcas: {
    cartelCentro: [0, 0, -1.2],
    avenida: [0, 0, 2.0],
  },
  piezas: [
    ['carretera', { en: [0, 0.02, -4], gira: 90, largo: 50, ancho: 7.5 }],
    ['cartel_santa', { en: [0, 0, -1.2], ancho: 2.6, alto: 3.2, postes: true, id: 'cartelPrincipal' }],
    ['cartel_santa', { en: [-4.6, 0, -5.5], gira: 22, ancho: 2.5, alto: 3.1, postes: true }],
    ['cartel_santa', { en: [4.6, 0, -5.5], gira: -22, ancho: 2.5, alto: 3.1, postes: true }],
    ['cartel_santa', { en: [-5.2, 0, -12.5], gira: 16, ancho: 2.8, alto: 3.4, postes: true }],
    ['cartel_santa', { en: [5.2, 0, -12.5], gira: -16, ancho: 2.8, alto: 3.4, postes: true }],
    ['farola', { en: [-3.8, 0, -2.5], luz: true, fuerza: 2.2, alcance: 11 }],
    ['farola', { en: [3.8, 0, -2.5], gira: 180, luz: true, fuerza: 2.2, alcance: 11 }],
    ['farola', { en: [-3.8, 0, -10.0], luz: true, fuerza: 2.0, alcance: 11 }],
    ['farola', { en: [3.8, 0, -10.0], gira: 180, luz: true, fuerza: 2.0, alcance: 11 }],
    ['edificio', { en: [-12.5, 0, -9], ancho: 10, pisos: 6, encendidas: 0.65, semilla: 2 }],
    ['edificio', { en: [12.5, 0, -9], ancho: 10, pisos: 6, encendidas: 0.65, semilla: 5 }],
    ['banderines', { en: [0, 5.2, -3.5], largo: 10, n: 13, caida: 0.7, colores: ['#e01e2b', '#ffd23f', '#ffffff', '#2ba052'] }],
  ],
  multitudes: {
    publico: {
      tipo: 'grupo',
      en: [0, 0, 3.8],
      n: 12,
      zona: [8, 3.5],
      accion: 'vitorea',
      semilla: 4,
    },
  },
};
