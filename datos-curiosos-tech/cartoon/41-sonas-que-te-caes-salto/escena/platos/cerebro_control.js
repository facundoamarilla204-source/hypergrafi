// Escena 2: Interior estilizado de la cabeza — cerebro-controlador en su escritorio con cartel cian SACUDIDA HÍPNICA.
import '../piezas/sueno.js';

export default {
  luz: { base: 'interior_frio', ambiente: { cielo: [0.1, 0.24, 0.36], suelo: [0.08, 0.16, 0.25] }, grado: { saturacion: 1.18, contraste: 1.08 } },
  sala: {
    ancho: 10,
    fondo: 9.5,
    alto: 4.6,
    pared: '#0f233b',
    suelo: { tipo: 'baldosa', color: '#162d47' },
    techo: '#0a1829',
  },
  marcas: {
    controladorPos: [0.0, 0, -0.35],
  },
  piezas: [
    ['cartel_hipnica', { en: [0, 2.35, -3.6], ancho: 3.1, alto: 1.35, id: 'cartelHipnica' }],
    ['escritorio', { en: [0, 0, 0.35], ancho: 2.3, color: '#1e3a5f' }],
    ['ordenador', { en: [-0.65, 0.75, 0.35], pantalla: 'grafica', acento: '#38bdf8', fondo: '#08182b', luz: true, colorLuz: '#38bdf8', fuerza: 1.6 }],
    ['ordenador', { en: [0.65, 0.75, 0.35], pantalla: 'codigo', acento: '#38bdf8', fondo: '#08182b', luz: true, colorLuz: '#38bdf8', fuerza: 1.6 }],
    ['rack', { en: [-3.2, 0, -2.2], gira: 22, colorLuz: '#38bdf8', color2: '#818cf8', luz: true, fuerza: 1.5 }],
    ['rack', { en: [3.2, 0, -2.2], gira: -22, colorLuz: '#38bdf8', color2: '#818cf8', luz: true, fuerza: 1.5 }],
  ],
};
