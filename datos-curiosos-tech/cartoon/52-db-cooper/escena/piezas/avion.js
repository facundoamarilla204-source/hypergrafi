// Pieza 3D cel-shaded: avión comercial Boeing 727 estilizado (fuselaje blanco, franja y cola roja Northwest Orient)
import { Pieza, registrar } from '../motor/src/motor.js';

registrar(
  'avion_comercial',
  {
    mundo: 'actual',
    desc: 'Avión comercial cel-shaded con fuselaje, alas, estabilizadores y cola pintada.',
    op: { largo: 9.0, color: '#f8fafc', cola: '#dc2626', franja: '#dc2626' },
  },
  (o) => {
    const p = new Pieza('avion_comercial');
    const s = o.largo / 9.0;
    p.caja({ tam: [6.8 * s, 1.05 * s, 1.15 * s], en: [0, 0, 0], color: o.color });
    p.esfera({ radio: 0.72 * s, en: [3.35 * s, -0.05 * s, 0], color: o.color });
    p.esfera({ radio: 0.56 * s, en: [-3.4 * s, 0.05 * s, 0], color: o.color });
    p.caja({ tam: [6.4 * s, 0.16 * s, 1.2 * s], en: [0, 0.05 * s, 0], color: o.franja });
    p.caja({ tam: [0.85 * s, 0.34 * s, 0.92 * s], en: [2.75 * s, 0.28 * s, 0], color: '#1e293b' });
    p.caja({ tam: [1.85 * s, 0.16 * s, 7.2 * s], en: [0.2 * s, -0.18 * s, 0], color: '#e2e8f0' });
    p.cilindro({ radio: 0.28 * s, alto: 0.95 * s, en: [0.45 * s, -0.45 * s, 1.75 * s], gira: [0, 0, 90], color: '#475569' });
    p.cilindro({ radio: 0.28 * s, alto: 0.95 * s, en: [0.45 * s, -0.45 * s, -1.75 * s], gira: [0, 0, 90], color: '#475569' });
    p.caja({ tam: [1.35 * s, 1.65 * s, 0.18 * s], en: [-2.85 * s, 1.15 * s, 0], color: o.cola });
    p.caja({ tam: [0.95 * s, 0.12 * s, 2.8 * s], en: [-2.95 * s, 0.15 * s, 0], color: '#cbd5e1' });
    return p.fin();
  }
);
