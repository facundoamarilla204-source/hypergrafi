// Escena 3: Cuerpo relajándose en azul calmo con medidor lateral «Ritmo cardíaco ↓ • Músculos OFF».
import '../piezas/sueno.js';

export default {
  luz: { base: 'interior_frio', ambiente: { cielo: [0.08, 0.18, 0.34], suelo: [0.06, 0.12, 0.24] }, grado: { saturacion: 1.15 } },
  sala: {
    ancho: 10,
    fondo: 9.5,
    alto: 4.6,
    pared: '#0b182e',
    suelo: { tipo: 'baldosa', color: '#10213d' },
    techo: '#071121',
  },
  marcas: {
    durmientePos: [-1.05, 0, 0.15],
  },
  piezas: [
    ['medidor_cuerpo', { en: [1.05, 0.45, -1.2], ancho: 2.0, alto: 2.35, id: 'medidorCuerpo' }],
    ['cama', { en: [-1.1, 0, -0.9], ancho: 1.4, largo: 2.0, color: '#1d4ed8', sabana: '#bfdbfe' }],
    ['rack', { en: [-3.4, 0, -2.8], gira: 20, colorLuz: '#38bdf8', color2: '#60a5fa', luz: true, fuerza: 1.4 }],
    ['rack', { en: [3.4, 0, -2.8], gira: -20, colorLuz: '#38bdf8', color2: '#60a5fa', luz: true, fuerza: 1.4 }],
  ],
};
