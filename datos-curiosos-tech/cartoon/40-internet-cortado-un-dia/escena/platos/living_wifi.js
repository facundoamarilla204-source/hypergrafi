// Escena 1: Living de día con sillón, router en alerta roja e ícono WiFi con cruz roja.
import '../piezas/internet.js';

export default {
  luz: 'interior_calido',
  sala: {
    ancho: 10,
    fondo: 9,
    alto: 4.5,
    pared: '#f5ead6',
    suelo: { tipo: 'tablones', color: '#c48d55' },
    techo: '#faf5eb',
    huecos: [{ muro: 'fondo', x: -2.4, y: 1.5, ancho: 2.0, alto: 1.7 }],
  },
  cielo: { nubes: 4 },
  marcas: {
    sillonPos: [-0.55, 0, -0.35],
    routerPos: [1.35, 0, -0.55],
    centro: [0.25, 0, 0.2],
  },
  piezas: [
    ['ventana', { en: [-2.4, 1.5, -4.5], ancho: 2.0, alto: 1.7, cortinas: '#3b82f6' }],
    ['sofa', { en: [-1.1, 0, -1.7], ancho: 2.6, color: '#2563eb' }],
    ['mesa', { en: [1.55, 0, -1.2], largo: 1.3, ancho: 0.75, alto: 0.72, color: '#8f5a30' }],
    ['router_hero', { en: [1.55, 0.73, -1.15], escalaBase: 0.95, estado: 'rojo', id: 'routerRojo' }],
    ['icono_wifi_roto', { en: [0.15, 2.35, -1.6], ancho: 1.45, alto: 1.45, id: 'wifiRoto' }],
    ['televisor', { en: [2.8, 1.45, -4.35], ancho: 2.0, pantalla: 'texto', texto: 'SIN SEÑAL', acento: '#ff3b4f', fondo: '#1a0a12', pie: false, luz: true, colorLuz: '#ff4d5a', fuerza: 1.6 }],
    ['estanteria', { en: [-4.1, 0, -3.5], gira: 25, ancho: 1.3, alto: 2.2, semilla: 3 }],
    ['planta', { en: [3.6, 0, -3.3], alto: 1.4, semilla: 2 }],
    ['lampara_flexo', { en: [-2.9, 0, -1.8], color: '#f59e0b', luz: true, fuerza: 1.8, alcance: 6 }],
  ],
};
