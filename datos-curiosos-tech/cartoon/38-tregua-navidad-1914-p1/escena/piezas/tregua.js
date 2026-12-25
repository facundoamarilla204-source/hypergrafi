// Piezas 3D cel-shaded para «La Tregua de Navidad de 1914 (Parte 1)»
import { Pieza, registrar } from '../motor/src/motor.js';

// 1 · Muro de trinchera (tablones de madera + sacos de arena + nieve en el borde)
registrar(
  'trinchera_muro',
  { mundo: 'comun', desc: 'Parapeto de trinchera con tablones, sacos de arena y nieve.', op: { largo: 12, alto: 1.25 } },
  (o) => {
    const p = new Pieza('trinchera_muro');
    // Tablones traseros
    p.caja({ tam: [o.largo, o.alto, 0.28], en: [0, 0, 0], color: '#5c402c' });
    // Postes verticales
    const nPostes = Math.max(3, Math.floor(o.largo / 2.0));
    for (let i = 0; i <= nPostes; i++) {
      const x = -o.largo / 2 + (i / nPostes) * o.largo;
      p.caja({ tam: [0.16, o.alto + 0.14, 0.34], en: [x, 0, 0], color: '#473020' });
    }
    // Sacos de arena arriba
    const nSacos = Math.max(4, Math.floor(o.largo / 0.85));
    for (let i = 0; i < nSacos; i++) {
      const x = -o.largo / 2 + 0.45 + i * (o.largo / nSacos);
      p.caja({
        tam: [0.76, 0.24, 0.42],
        en: [x, o.alto - 0.02, 0.04],
        gira: [0, (i % 2 === 0 ? 4 : -4), 0],
        color: i % 2 === 0 ? '#8c7a5b' : '#7d6c50',
      });
    }
    // Capa de nieve en la cima
    p.caja({ tam: [o.largo + 0.1, 0.11, 0.46], en: [0, o.alto + 0.2, 0.04], color: '#e6effa' });
    return p.fin();
  }
);

// 2 · Caballo de frisa con alambre de púas
registrar(
  'alambre_puas',
  { mundo: 'comun', desc: 'Barrera de madera en X con alambre de púas.', op: { largo: 3.2 } },
  (o) => {
    const p = new Pieza('alambre_puas');
    // Travesaño horizontal
    p.cilindro({ radio: 0.06, alto: o.largo, en: [0, 0.55, 0], gira: [0, 0, 90], centro: true, color: '#4f3828' });
    // Cruces de madera en extremos y centro
    for (const x of [-o.largo * 0.42, 0, o.largo * 0.42]) {
      p.caja({ tam: [0.09, 1.25, 0.09], en: [x, 0.55, 0], gira: [38, 0, 0], centro: true, color: '#5c402c' });
      p.caja({ tam: [0.09, 1.25, 0.09], en: [x, 0.55, 0], gira: [-38, 0, 0], centro: true, color: '#5c402c' });
    }
    // Espirales oscuras de alambre
    for (let i = 0; i < 6; i++) {
      const x = -o.largo * 0.44 + (i / 5) * (o.largo * 0.88);
      p.cilindro({
        radio: 0.34,
        radio2: 0.34,
        alto: 0.05,
        en: [x, 0.58, 0],
        gira: [0, 0, 90],
        centro: true,
        color: '#252936',
        lados: 10,
      });
    }
    return p.fin();
  }
);

// 3 · Arbolito improvisado de trinchera con velitas cálidas doradas
registrar(
  'arbolito_vela',
  { mundo: 'comun', desc: 'Arbolito navideño pequeño de trinchera con velas cálidas.', op: { alto: 1.05, luz: true } },
  (o) => {
    const p = new Pieza('arbolito_vela');
    const s = o.alto / 1.05;
    p.cilindro({ radio: 0.07 * s, alto: 0.22 * s, en: [0, 0, 0], color: '#5c3820' });
    p.cilindro({ radio: 0.42 * s, radio2: 0.08 * s, alto: 0.48 * s, en: [0, 0.18 * s, 0], color: '#1e6e3a', lados: 9 });
    p.cilindro({ radio: 0.3 * s, radio2: 0.02 * s, alto: 0.45 * s, en: [0, 0.54 * s, 0], color: '#268448', lados: 9 });
    // Velitas cálidas doradas brillando
    const velas = [
      [-0.24 * s, 0.35 * s, 0.2 * s],
      [0.24 * s, 0.4 * s, 0.18 * s],
      [0, 0.72 * s, 0.18 * s],
      [0, 1.02 * s, 0],
    ];
    for (const [vx, vy, vz] of velas) {
      p.cilindro({ radio: 0.026 * s, alto: 0.1 * s, en: [vx, vy - 0.04 * s, vz], color: '#fff6dc' });
      p.esfera({ radio: 0.045 * s, en: [vx, vy + 0.08 * s, vz], color: '#ffe58f', emite: '#fbbf24', fuerza: 2.3 });
    }
    if (o.luz) {
      p.luz({ en: [0, 0.65 * s, 0.45 * s], color: '#fbbf24', fuerza: 2.4, alcance: 6.5, parpadea: true });
    }
    return p.fin();
  }
);

// 4 · Rifle apoyado contra la pared de la trinchera
registrar(
  'rifle_apoyado',
  { mundo: 'comun', desc: 'Rifle antiguo apoyado verticalmente.', op: { inclina: 14 } },
  (o) => {
    const p = new Pieza('rifle_apoyado');
    const g = p.parte('cuerpo', { en: [0, 0, 0], gira: [0, 0, o.inclina] });
    // Culata de madera
    g.caja({ tam: [0.09, 0.55, 0.06], en: [0, 0, 0], color: '#7a4b2a' });
    // Cuerpo y cañón metálico
    g.caja({ tam: [0.06, 0.45, 0.05], en: [0, 0.52, 0], color: '#6b3e22' });
    g.cilindro({ radio: 0.022, alto: 0.65, en: [0, 0.85, 0], color: '#394052' });
    return p.fin();
  }
);

// 5 · Luna llena luminosa en el cielo nocturno
registrar(
  'luna_llena',
  { mundo: 'comun', desc: 'Luna llena brillante en lo alto del cielo.', op: { radio: 2.2 } },
  (o) => {
    const p = new Pieza('luna_llena');
    p.esfera({
      radio: o.radio,
      en: [0, 0, 0],
      color: '#edf4ff',
      emite: '#dce9ff',
      fuerza: 1.75,
      tinta: false,
      sombra: false,
    });
    return p.fin();
  }
);
