// Pieza 3D cel-shaded: motocicleta adaptada sobre rieles de acero + hueco de túnel
import { Pieza, registrar } from '../motor/src/motor.js';

registrar(
  'moto_rieles',
  {
    mundo: 'actual',
    desc: 'Motocicleta montada sobre rieles metálicos dentro de un túnel subterráneo.',
    op: { color: '#dc2626', escala: 1.0 },
  },
  (o) => {
    const p = new Pieza('moto_rieles');
    const s = o.escala;
    // Rieles metálicos largos en el suelo
    p.caja({ tam: [0.12 * s, 0.08 * s, 8.0 * s], en: [-0.42 * s, 0.04 * s, 0], color: '#94a3b8' });
    p.caja({ tam: [0.12 * s, 0.08 * s, 8.0 * s], en: [0.42 * s, 0.04 * s, 0], color: '#94a3b8' });
    // Plataforma con ruedas sobre rieles
    p.caja({ tam: [1.05 * s, 0.14 * s, 2.0 * s], en: [0, 0.16 * s, 0], color: '#334155' });
    // Ruedas de la moto
    p.cilindro({ radio: 0.34 * s, alto: 0.18 * s, en: [0, 0.45 * s, 0.65 * s], gira: [0, 0, 90], color: '#0f172a' });
    p.cilindro({ radio: 0.34 * s, alto: 0.18 * s, en: [0, 0.45 * s, -0.65 * s], gira: [0, 0, 90], color: '#0f172a' });
    // Chasis y tanque rojo
    p.caja({ tam: [0.42 * s, 0.42 * s, 1.35 * s], en: [0, 0.72 * s, 0], color: o.color });
    // Asiento negro
    p.caja({ tam: [0.36 * s, 0.14 * s, 0.68 * s], en: [0, 0.96 * s, -0.22 * s], color: '#1e293b' });
    // Manubrio y faro frontal
    p.caja({ tam: [0.85 * s, 0.08 * s, 0.08 * s], en: [0, 1.15 * s, 0.45 * s], color: '#cbd5e1' });
    p.esfera({ radio: 0.16 * s, en: [0, 1.02 * s, 0.68 * s], color: '#ffe5a3' });
    return p.fin();
  }
);

registrar(
  'hueco_ducha',
  {
    mundo: 'actual',
    desc: 'Hueco cuadrado de 50x50 cm en el piso de la ducha con borde de hormigón roto.',
    op: { tam: 1.05 },
  },
  (o) => {
    const p = new Pieza('hueco_ducha');
    const s = o.tam;
    p.caja({ tam: [s * 1.25, 0.06, s * 1.25], en: [0, 0.03, 0], color: '#64748b' });
    p.caja({ tam: [s * 0.92, 0.08, s * 0.92], en: [0, 0.04, 0], color: '#050810' });
    return p.fin();
  }
);
