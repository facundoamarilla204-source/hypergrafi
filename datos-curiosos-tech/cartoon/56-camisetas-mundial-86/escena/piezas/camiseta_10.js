// Pieza 3D cel-shaded: camiseta azul brillante #10 del Mundial 86 + pelota de fútbol clásica
import { Pieza, registrar } from '../motor/src/motor.js';

registrar(
  'camiseta_10',
  {
    mundo: 'actual',
    desc: 'Camiseta azul de Argentina del Mundial 86 con dorsal plateado y escudo dorado sobre soporte.',
    op: { color: '#1d4ed8', detalle: '#e2e8f0', escala: 1.0 },
  },
  (o) => {
    const p = new Pieza('camiseta_10');
    const s = o.escala;
    // Pedestal y poste (caja/cilindro apoyan su base en y)
    p.cilindro({ radio: 0.28 * s, alto: 0.1 * s, en: [0, 0, 0], color: '#1e293b' });
    p.cilindro({ radio: 0.04 * s, alto: 1.15 * s, en: [0, 0.08 * s, 0], color: '#94a3b8' });
    // Torso de la camiseta azul brillosa (y: 1.15 -> 2.15)
    p.caja({ tam: [0.86 * s, 1.0 * s, 0.22 * s], en: [0, 1.15 * s, 0], color: o.color });
    // Mangas a la altura de los hombros
    p.caja({ tam: [0.34 * s, 0.34 * s, 0.20 * s], en: [-0.52 * s, 1.78 * s, 0], gira: [0, 0, 22], color: o.color });
    p.caja({ tam: [0.34 * s, 0.34 * s, 0.20 * s], en: [0.52 * s, 1.78 * s, 0], gira: [0, 0, -22], color: o.color });
    // Cuello en V blanco en el borde superior
    p.caja({ tam: [0.30 * s, 0.09 * s, 0.24 * s], en: [0, 2.10 * s, 0], color: '#f8fafc' });
    // Escudo AFA dorado en el pecho
    p.caja({ tam: [0.15 * s, 0.17 * s, 0.04 * s], en: [0.22 * s, 1.82 * s, 0.12 * s], color: '#f2c230' });
    // Número plateado "10" centrado en el torso
    p.caja({ tam: [0.09 * s, 0.36 * s, 0.04 * s], en: [-0.14 * s, 1.38 * s, 0.12 * s], color: o.detalle });
    p.caja({ tam: [0.22 * s, 0.36 * s, 0.04 * s], en: [0.10 * s, 1.38 * s, 0.12 * s], color: o.detalle });
    p.caja({ tam: [0.10 * s, 0.22 * s, 0.05 * s], en: [0.10 * s, 1.45 * s, 0.13 * s], color: o.color });
    return p.fin();
  }
);

registrar(
  'pelota_futbol',
  {
    mundo: 'actual',
    desc: 'Pelota de fútbol clásica blanca y negra (Azteca 86).',
    op: { radio: 0.24 },
  },
  (o) => {
    const p = new Pieza('pelota_futbol');
    const r = o.radio;
    p.esfera({ radio: r, en: [0, r, 0], color: '#f8fafc' });
    p.caja({ tam: [r * 0.65, r * 0.65, r * 1.92], en: [0, r * 0.68, 0], color: '#0f172a' });
    p.caja({ tam: [r * 1.92, r * 0.65, r * 0.65], en: [0, r * 0.68, 0], color: '#0f172a' });
    return p.fin();
  }
);
