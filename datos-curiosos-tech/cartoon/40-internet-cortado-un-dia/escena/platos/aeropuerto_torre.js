// Escena 4: Torre de control / pista de aeropuerto con radares en rojo y avión frenado en tierra.
import '../piezas/internet.js';

export default {
  luz: { base: 'atardecer', sol: { az: 45, el: 14 }, grado: { saturacion: 1.18, vineta: 0.25 } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'hormigon', color: '#475569' } },
  fondos: [
    { tipo: 'ciudad', distancia: 260, alto: 65, base: -3, luces: true, encendidas: 0.4 },
  ],
  marcas: {
    op1Pos: [-1.1, 0, 1.4],
    op2Pos: [1.1, 0, 1.3],
    pistaCentro: [0, 0, -7.5],
  },
  piezas: [
    ['carretera', { en: [0, 0.02, -7.5], largo: 60, ancho: 9.0, color: '#334155', aceras: false, raya: '#facc15' }],
    ['avion_pista', { en: [-0.6, 0, -7.8], gira: -12, escalaBase: 0.92, id: 'avionFrenado' }],
    ['escritorio', { en: [-1.15, 0, 0.15], ancho: 2.0, color: '#334155' }],
    ['escritorio', { en: [1.15, 0, 0.15], ancho: 2.0, color: '#334155' }],
    ['monitor_pared', { en: [-1.35, 1.55, -0.35], ancho: 2.1, alto: 1.25, pantalla: 'texto', texto: 'RADAR OFF', acento: '#ff2d44', fondo: '#1a060b', luz: true, colorLuz: '#ff2d44', fuerza: 2.4, id: 'radar1' }],
    ['monitor_pared', { en: [1.35, 1.55, -0.35], ancho: 2.1, alto: 1.25, pantalla: 'texto', texto: 'VUELOS: 0', acento: '#ff2d44', fondo: '#1a060b', luz: true, colorLuz: '#ff2d44', fuerza: 2.4, id: 'radar2' }],
    ['ordenador', { en: [-1.15, 0.75, 0.15], pantalla: 'texto', texto: 'NO GPS', acento: '#ff2d44', fondo: '#1c090e' }],
    ['ordenador', { en: [1.15, 0.75, 0.15], pantalla: 'texto', texto: 'ALERTA', acento: '#ff2d44', fondo: '#1c090e' }],
    ['antena', { en: [-5.5, 0, -3.0], radio: 1.0, mastil: 2.2 }],
    ['edificio', { en: [12.0, 0, -14.0], ancho: 12, pisos: 4, color: '#cbd5e1', encendidas: 0.35, semilla: 4 }],
  ],
};
