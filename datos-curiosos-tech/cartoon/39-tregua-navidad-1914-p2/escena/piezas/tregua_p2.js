// Piezas 3D cel-shaded para «La Tregua de Navidad de 1914 (Parte 2)» — continuidad exacta con Parte 1
import { Pieza, registrar } from '../motor/src/motor.js';

registrar(
  'trinchera_muro',
  { mundo: 'comun', desc: 'Parapeto de trinchera con tablones, sacos de arena y nieve.', op: { largo: 12, alto: 1.25 } },
  (o) => {
    const p = new Pieza('trinchera_muro');
    p.caja({ tam: [o.largo, o.alto, 0.28], en: [0, 0, 0], color: '#5c402c' });
    const nPostes = Math.max(3, Math.floor(o.largo / 2.0));
    for (let i = 0; i <= nPostes; i++) {
      const x = -o.largo / 2 + (i / nPostes) * o.largo;
      p.caja({ tam: [0.16, o.alto + 0.14, 0.34], en: [x, 0, 0], color: '#473020' });
    }
    const nSacos = Math.max(4, Math.floor(o.largo / 0.85));
    for (let i = 0; i < nSacos; i++) {
      const x = -o.largo / 2 + 0.45 + i * (o.largo / nSacos);
      p.caja({
        tam: [0.76, 0.24, 0.42],
        en: [x, o.alto - 0.02, 0.04],
        gira: [0, i % 2 === 0 ? 4 : -4, 0],
        color: i % 2 === 0 ? '#8c7a5b' : '#7d6c50',
      });
    }
    p.caja({ tam: [o.largo + 0.1, 0.11, 0.46], en: [0, o.alto + 0.2, 0.04], color: '#e6effa' });
    return p.fin();
  }
);

registrar(
  'arbolito_vela',
  { mundo: 'comun', desc: 'Arbolito navideño pequeño de trinchera con velas cálidas.', op: { alto: 1.05, luz: true } },
  (o) => {
    const p = new Pieza('arbolito_vela');
    const s = o.alto / 1.05;
    p.cilindro({ radio: 0.07 * s, alto: 0.22 * s, en: [0, 0, 0], color: '#5c3820' });
    p.cilindro({ radio: 0.42 * s, radio2: 0.08 * s, alto: 0.48 * s, en: [0, 0.18 * s, 0], color: '#1e6e3a', lados: 9 });
    p.cilindro({ radio: 0.3 * s, radio2: 0.02 * s, alto: 0.45 * s, en: [0, 0.54 * s, 0], color: '#268448', lados: 9 });
    const velas = [
      [-0.24 * s, 0.35 * s, 0.2 * s],
      [0.24 * s, 0.4 * s, 0.18 * s],
      [0, 0.72 * s, 0.18 * s],
      [0, 1.02 * s, 0],
    ];
    for (const [vx, vy, vz] of velas) {
      p.cilindro({ radio: 0.026 * s, alto: 0.1 * s, en: [vx, vy - 0.04 * s, vz], color: '#fff6dc' });
      p.esfera({ radio: 0.045 * s, en: [vx, vy + 0.08 * s, vz], color: '#ffe58f', emite: '#fbbf24', fuerza: 2.2 });
    }
    if (o.luz) {
      p.luz({ en: [0, 0.65 * s, 0.45 * s], color: '#fbbf24', fuerza: 2.2, alcance: 6.5, parpadea: true });
    }
    return p.fin();
  }
);

registrar(
  'luna_llena',
  { mundo: 'comun', desc: 'Luna llena brillante en lo alto del cielo.', op: { radio: 2.6 } },
  (o) => {
    const p = new Pieza('luna_llena');
    p.esfera({ radio: o.radio, en: [0, 0, 0], color: '#edf4ff', emite: '#dce9ff', fuerza: 1.75, tinta: false, sombra: false });
    return p.fin();
  }
);

// Pelota de cuero marrón vintage de 1914 (costuras oscuras)
registrar(
  'pelota_cuero',
  { mundo: 'comun', desc: 'Pelota de fútbol de cuero marrón vintage.', op: { radio: 0.24 } },
  (o) => {
    const p = new Pieza('pelota_cuero');
    const r = o.radio;
    p.esfera({ radio: r, en: [0, r, 0], color: '#8c4f2b' });
    // Franjas de costura vintage
    p.cilindro({ radio: r * 1.01, radio2: r * 1.01, alto: r * 0.16, en: [0, r, 0], centro: true, color: '#5c3118', lados: 16 });
    p.cilindro({ radio: r * 1.01, radio2: r * 1.01, alto: r * 0.14, en: [0, r, 0], gira: [0, 0, 90], centro: true, color: '#5c3118', lados: 16 });
    return p.fin();
  }
);

// Casco en la nieve usado como poste de arco improvisado
registrar(
  'casco_arco',
  { mundo: 'comun', desc: 'Casco militar apoyado en la nieve como poste de arco.', op: { color: '#586270' } },
  (o) => {
    const p = new Pieza('casco_arco');
    p.esfera({ radio: 0.26, media: true, en: [0, 0.04, 0], color: o.color });
    p.cilindro({ radio: 0.33, radio2: 0.33, alto: 0.05, en: [0, 0.02, 0], color: o.color, lados: 16 });
    return p.fin();
  }
);

// Vela encendida solitaria en la nieve (Escena 7)
registrar(
  'vela_nieve',
  { mundo: 'comun', desc: 'Pequeña vela encendida en la nieve con brillo dorado cálido.', op: { alto: 0.34 } },
  (o) => {
    const p = new Pieza('vela_nieve');
    p.cilindro({ radio: 0.075, alto: o.alto, en: [0, 0, 0], color: '#fff5d6', lados: 14 });
    p.cilindro({ radio: 0.015, alto: 0.05, en: [0, o.alto, 0], color: '#2b2227' });
    p.esfera({ radio: 0.065, en: [0, o.alto + 0.09, 0], color: '#ffe58f', emite: '#fbbf24', fuerza: 2.5 });
    p.luz({ en: [0, o.alto + 0.2, 0.25], color: '#fbbf24', fuerza: 2.8, alcance: 5.5, parpadea: true });
    return p.fin();
  }
);
