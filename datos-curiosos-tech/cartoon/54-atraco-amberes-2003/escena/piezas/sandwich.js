// Pieza 3D cel-shaded: sándwich de salame mordido (la pista que delató al atraco de Amberes)
import { Pieza, registrar } from '../motor/src/motor.js';

registrar(
  'sandwich_salame',
  {
    mundo: 'actual',
    desc: 'Sándwich de salame a medio comer en escala visible de atrezo.',
    op: { escala: 1.0 },
  },
  (o) => {
    const p = new Pieza('sandwich_salame');
    const s = o.escala;
    // Pan inferior
    p.caja({ tam: [0.68 * s, 0.14 * s, 0.42 * s], en: [0, 0.07 * s, 0], color: '#d9a45b' });
    // Lechuga y queso
    p.caja({ tam: [0.72 * s, 0.05 * s, 0.45 * s], en: [0, 0.16 * s, 0], color: '#4faa3c' });
    p.caja({ tam: [0.66 * s, 0.05 * s, 0.40 * s], en: [0, 0.21 * s, 0], color: '#f2c230' });
    // Rodajas de salame
    p.cilindro({ radio: 0.14 * s, alto: 0.05 * s, en: [-0.14 * s, 0.26 * s, 0], color: '#c83e3e' });
    p.cilindro({ radio: 0.14 * s, alto: 0.05 * s, en: [0.14 * s, 0.26 * s, 0.02 * s], color: '#b53030' });
    // Pan superior
    p.caja({ tam: [0.66 * s, 0.15 * s, 0.42 * s], en: [-0.03 * s, 0.36 * s, 0], gira: [0, 0, 4], color: '#e5b368' });
    return p.fin();
  }
);
