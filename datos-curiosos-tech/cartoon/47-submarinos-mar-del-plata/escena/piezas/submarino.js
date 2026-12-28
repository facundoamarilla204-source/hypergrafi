// Pieza 3D cel-shaded: submarino alemán U-Boat (casco gris acero, cubierta, torreta, cañón y periscopio)
import { Pieza, registrar } from '../motor/src/motor.js';

registrar(
  'submarino_aleman',
  {
    mundo: 'actual',
    desc: 'Submarino alemán U-Boat cel-shaded con casco, cubierta, torreta, cañón de proa y periscopio.',
    op: { largo: 9.5, color: '#475569', codigo: 'U-530' },
  },
  (o) => {
    const p = new Pieza('submarino_aleman');
    const s = o.largo / 9.5;
    // Casco principal elevado sobre la línea de flotación para verse sobre el muelle
    p.caja({ tam: [7.8 * s, 1.35 * s, 1.8 * s], en: [0, 0.7 * s, 0], color: o.color });
    p.esfera({ radio: 1.0 * s, en: [3.8 * s, 0.65 * s, 0], color: o.color });
    p.esfera({ radio: 0.92 * s, en: [-3.8 * s, 0.65 * s, 0], color: o.color });
    // Franja de cubierta oscura
    p.caja({ tam: [7.0 * s, 0.2 * s, 1.35 * s], en: [0, 1.42 * s, 0], color: '#1e293b' });
    // Torreta central escalonada (vela de U-Boat)
    p.caja({ tam: [2.35 * s, 1.55 * s, 1.1 * s], en: [0.15 * s, 2.2 * s, 0], color: '#334155' });
    p.caja({ tam: [1.55 * s, 0.35 * s, 0.95 * s], en: [0.35 * s, 3.05 * s, 0], color: '#1e293b' });
    // Bandas amarillas/doradas de identificación naval en la torreta (sin texto blanco liso)
    p.caja({ tam: [2.42 * s, 0.18 * s, 1.16 * s], en: [0.15 * s, 2.35 * s, 0], color: '#f2c230' });
    // Cañón de cubierta en proa
    p.cilindro({ radio: 0.14 * s, alto: 0.45 * s, en: [2.4 * s, 1.65 * s, 0], color: '#1e293b' });
    p.caja({ tam: [1.1 * s, 0.12 * s, 0.12 * s], en: [2.95 * s, 1.85 * s, 0], color: '#1e293b' });
    // Periscopio y mástil de radio
    p.cilindro({ radio: 0.065 * s, alto: 1.25 * s, en: [0.55 * s, 3.35 * s, 0], color: '#0f172a' });
    p.caja({ tam: [0.42 * s, 0.12 * s, 0.12 * s], en: [0.75 * s, 4.55 * s, 0], color: '#0f172a' });
    p.cilindro({ radio: 0.04 * s, alto: 0.95 * s, en: [-0.25 * s, 3.25 * s, 0], color: '#0f172a' });

    return p.fin();
  }
);
