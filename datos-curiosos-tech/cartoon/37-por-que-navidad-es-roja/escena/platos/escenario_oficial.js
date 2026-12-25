// Escena 6: Escenario nocturno con foco cálido en el Papá Noel rojo oficial.
import '../piezas/navidad.js';

export default {
  luz: 'noche',
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'adoquin', color: '#2b3248' } },
  fondos: [
    { tipo: 'ciudad', distancia: 300, alto: 75, base: -4, luces: true, encendidas: 0.5 },
  ],
  marcas: {
    santaRojo: [0, 0, 1.3],
    fondoVerde: [-1.8, 0, -1.6],
    fondoAzul: [0, 0, -2.1],
    fondoVioleta: [1.8, 0, -1.6],
  },
  piezas: [
    ['tarima', { en: [0, 0, 1.3], ancho: 3.4, fondo: 2.4, alto: 0.25, color: '#5c2a30', faldon: '#d91e2a' }],
    ['arbol_navidad', { en: [-3.4, 0, -2.8], alto: 3.8 }],
    ['arbol_navidad', { en: [3.4, 0, -2.8], alto: 3.8 }],
    ['lampara', { tipo: 'pie', en: [-2.1, 0, 1.8], color: '#ffd23f', luz: true, fuerza: 2.4, alcance: 8 }],
    ['lampara', { tipo: 'pie', en: [2.1, 0, 1.8], color: '#ffd23f', luz: true, fuerza: 2.4, alcance: 8 }],
    ['banderines', { en: [0, 4.4, -0.8], largo: 8, n: 11, caida: 0.6, colores: ['#e01e2b', '#ffd23f', '#ffffff'] }],
  ],
};
