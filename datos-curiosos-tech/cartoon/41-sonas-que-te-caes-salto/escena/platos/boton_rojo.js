// Escena 5: El cerebro stickman golpea con ambos puños el botón rojo gigante EMERGENCIA y dispara rayos eléctricos.
import '../piezas/sueno.js';

export default {
  luz: { base: 'interior_frio', ambiente: { cielo: [0.24, 0.08, 0.12], suelo: [0.16, 0.05, 0.08] }, grado: { saturacion: 1.24, contraste: 1.15 } },
  sala: {
    ancho: 10,
    fondo: 9.5,
    alto: 4.6,
    pared: '#1b0d16',
    suelo: { tipo: 'baldosa', color: '#24121d' },
    techo: '#12080f',
  },
  marcas: {
    cerebroBtn: [-1.0, 0, 0.2],
  },
  piezas: [
    ['boton_emergencia', { en: [0.45, 0, 0.25], id: 'botonEmergencia' }],
    ['rayo_descarga', { en: [-1.55, 1.2, -0.5], escalaBase: 1.05, id: 'rayoIzq' }],
    ['rayo_descarga', { en: [1.55, 1.2, -0.5], escalaBase: 1.05, id: 'rayoDer' }],
    ['monitor_pared', { en: [-3.0, 2.0, -3.9], ancho: 2.1, alto: 1.2, pantalla: 'texto', texto: 'DESCARGA!', acento: '#facc15', fondo: '#1f0b12', luz: true, colorLuz: '#ff3b4f', fuerza: 2.0 }],
    ['monitor_pared', { en: [3.0, 2.0, -3.9], ancho: 2.1, alto: 1.2, pantalla: 'texto', texto: 'DESCARGA!', acento: '#facc15', fondo: '#1f0b12', luz: true, colorLuz: '#ff3b4f', fuerza: 2.0 }],
  ],
};
