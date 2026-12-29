// Pieza 3D cel-shaded: paracaídas desplegado con silueta descendiendo en la tormenta
import { Pieza, registrar } from '../motor/src/motor.js';

registrar(
  'paracaidas_salto',
  {
    mundo: 'actual',
    desc: 'Paracaídas abierto con líneas y silueta oscura para el salto nocturno de D. B. Cooper.',
    op: { color: '#f6f1e4', franja: '#dc2626', escala: 1.0 },
  },
  (o) => {
    const p = new Pieza('paracaidas_salto');
    const s = o.escala;
    // Cúpula principal
    p.esfera({ radio: 1.35 * s, en: [0, 2.2 * s, 0], color: o.color });
    p.caja({ tam: [2.75 * s, 0.28 * s, 2.75 * s], en: [0, 1.55 * s, 0], color: o.franja });
    // Cuerdas laterales
    p.cilindro({ radio: 0.03 * s, alto: 1.7 * s, en: [-0.7 * s, 0.75 * s, 0], gira: [0, 0, -20], color: '#cbd5e1' });
    p.cilindro({ radio: 0.03 * s, alto: 1.7 * s, en: [0.7 * s, 0.75 * s, 0], gira: [0, 0, 20], color: '#cbd5e1' });
    // Silueta del paracaidista
    p.esfera({ radio: 0.24 * s, en: [0, 0.15 * s, 0], color: '#f8fafc' });
    p.caja({ tam: [0.46 * s, 0.72 * s, 0.28 * s], en: [0, -0.35 * s, 0], color: '#1e293b' });
    // Maletín / bolso atado
    p.caja({ tam: [0.36 * s, 0.28 * s, 0.22 * s], en: [0.28 * s, -0.42 * s, 0.14 * s], color: '#4a3020' });
    return p.fin();
  }
);
