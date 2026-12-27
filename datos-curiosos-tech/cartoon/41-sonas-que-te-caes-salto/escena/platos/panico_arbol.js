// Escena 4: Alarma roja gigante «¡NOS CAEMOS!» + recuerdo rápido de un ancestro stickman resbalando de una rama.
import '../piezas/sueno.js';

export default {
  luz: { base: 'atardecer', sol: { az: 40, el: 18 }, grado: { saturacion: 1.2, contraste: 1.08 } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'hierba', color: '#2b6e35' } },
  fondos: [
    { tipo: 'bosque', distancia: 180, alto: 55, base: -3 },
  ],
  marcas: {
    cerebroPanico: [-0.85, 0, 1.3],
    ancestroRama: [3.5, 2.55, -2.9],
  },
  piezas: [
    ['alarma_caida', { en: [-0.85, 2.3, -0.3], ancho: 2.45, alto: 1.1, id: 'alarmaCaida' }],
    ['rama_ancestro', { en: [3.5, 0, -1.2], id: 'ramaAncestro' }],
  ],
};
