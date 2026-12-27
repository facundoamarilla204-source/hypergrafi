// Piezas 3D cel-shaded para Video 43 · «¿Qué pasaría si todos los humanos saltaran a la vez?»
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

// 1 · Planeta Tierra 3D cel-shaded con continentes verdes, nubes y gafas de sol opcionales
registrar(
  'planeta_tierra',
  { mundo: 'actual', desc: 'Planeta Tierra 3D cel-shaded con continentes y gafas opcionales.', op: { radio: 1.65, gafas: false } },
  (o) => {
    const p = new Pieza('planeta_tierra');
    const r = o.radio;
    // Esfera océano
    p.esfera({ radio: r, en: [0, r, 0], color: '#2563eb' });
    // Continentes verdes cel-shaded
    p.esfera({ radio: r * 0.48, en: [-r * 0.42, r * 1.18, r * 0.62], color: '#22c55e' });
    p.esfera({ radio: r * 0.36, en: [-r * 0.22, r * 0.72, r * 0.78], color: '#16a34a' });
    p.esfera({ radio: r * 0.46, en: [r * 0.52, r * 1.24, r * 0.55], color: '#22c55e' });
    p.esfera({ radio: r * 0.38, en: [r * 0.46, r * 0.78, r * 0.72], color: '#16a34a' });
    p.esfera({ radio: r * 0.34, en: [0.0, r * 1.56, r * 0.42], color: '#4ade80' });
    // Casquetes polares blancos
    p.esfera({ radio: r * 0.32, en: [0, r * 1.88, 0], color: '#f8fafc' });
    // Nubes flotando alrededor
    p.esfera({ radio: r * 0.16, en: [-r * 0.78, r * 1.38, r * 0.75], color: '#ffffff' });
    p.esfera({ radio: r * 0.14, en: [r * 0.82, r * 1.05, r * 0.72], color: '#ffffff' });

    if (o.gafas) {
      // Gafas de sol negras relajadas en el frente (+Z)
      p.caja({ tam: [r * 0.52, r * 0.28, r * 0.1], en: [-r * 0.32, r * 1.14, r * 0.98], color: '#0f172a' });
      p.caja({ tam: [r * 0.52, r * 0.28, r * 0.1], en: [r * 0.32, r * 1.14, r * 0.98], color: '#0f172a' });
      p.caja({ tam: [r * 0.24, r * 0.08, r * 0.09], en: [0, r * 1.18, r * 0.99], color: '#0f172a' });
      // Sonrisa tranquila debajo
      p.caja({ tam: [r * 0.36, r * 0.07, r * 0.08], en: [0, r * 0.82, r * 0.98], color: '#0f172a' });
    }
    p.luz({ en: [0, r * 1.3, r * 1.4], color: '#60a5fa', fuerza: 1.8, alcance: 10 });
    return p.fin();
  }
);

// 2 · Cartel gigante rojo «MITO ❌» / «¿TERREMOTO?»
registrar(
  'cartel_mito',
  { mundo: 'actual', desc: 'Cartel cómico MITO ❌ tachando el desastre.', op: { ancho: 2.7, alto: 1.25 } },
  (o) => {
    const p = new Pieza('cartel_mito');
    const t = texturaPropia('cartel-mito-43', null, [640, 280], (g, w, h) => {
      g.fillStyle = '#991b1b';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffffff';
      g.lineWidth = 18;
      g.strokeRect(12, 12, w - 24, h - 24);

      g.fillStyle = '#fef08a';
      g.font = '900 38px sans-serif';
      g.textAlign = 'center';
      g.fillText('¿TERREMOTO? ¿SIN ÓRBITA?', w / 2, 92);

      g.fillStyle = '#ffffff';
      g.font = '900 84px sans-serif';
      g.fillText('MITO ✕', w / 2, 206);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.16], en: [0, 0, 0], color: '#450a0a' });
    p.plano({ tam: [o.ancho * 0.95, o.alto * 0.92], en: [0, o.alto * 0.5, 0.1], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.85], color: '#ff2d44', fuerza: 2.4, alcance: 8 });
    return p.fin();
  }
);

// 3 · Mapa estilizado con una sola mancha urbana iluminada («8.000 MILLONES JUNTOS»)
registrar(
  'mapa_ciudad',
  { mundo: 'actual', desc: 'Mapa 3D con una única ciudad brillante donde caben 8.000 millones.', op: { ancho: 3.1, alto: 1.55 } },
  (o) => {
    const p = new Pieza('mapa_ciudad');
    const t = texturaPropia('mapa-ciudad-43', null, [640, 320], (g, w, h) => {
      g.fillStyle = '#0c1e38';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 16;
      g.strokeRect(12, 12, w - 24, h - 24);

      // Silueta continente
      g.fillStyle = '#166534';
      g.beginPath();
      g.ellipse(w / 2, h * 0.55, 220, 96, 0, 0, Math.PI * 2);
      g.fill();

      // Única mancha urbana brillante
      g.fillStyle = '#facc15';
      g.beginPath();
      g.arc(w * 0.53, h * 0.52, 42, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#ffffff';
      g.lineWidth = 8;
      g.stroke();

      g.fillStyle = '#ffffff';
      g.font = '900 40px sans-serif';
      g.textAlign = 'center';
      g.fillText('8.000 MILLONES EN 1 CIUDAD', w / 2, 74);

      g.fillStyle = '#fef08a';
      g.font = '800 30px sans-serif';
      g.fillText('BUENOS AIRES / LOS ÁNGELES', w / 2, 274);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.16], en: [0, 0, 0], color: '#0f172a' });
    p.plano({ tam: [o.ancho * 0.95, o.alto * 0.92], en: [0, o.alto * 0.5, 0.1], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.9], color: '#facc15', fuerza: 2.2, alcance: 8 });
    return p.fin();
  }
);

// 4 · Átomo microscópico 3D + cartel «0,000000000001 cm»
registrar(
  'atomo_micro',
  { mundo: 'actual', desc: 'Átomo 3D luminoso con cartel 0,000000000001 cm.', op: {} },
  () => {
    const p = new Pieza('atomo_micro');
    // Núcleo central
    p.esfera({ radio: 0.34, en: [0, 1.35, 0], color: '#ef4444', emite: '#ff3b4f', fuerza: 2.2 });
    p.esfera({ radio: 0.22, en: [0.22, 1.5, 0.14], color: '#38bdf8', emite: '#38bdf8', fuerza: 1.8 });
    p.esfera({ radio: 0.22, en: [-0.22, 1.22, 0.14], color: '#38bdf8', emite: '#38bdf8', fuerza: 1.8 });
    // Electrones orbitando
    p.esfera({ radio: 0.13, en: [-1.15, 1.85, 0.2], color: '#facc15', emite: '#fde047', fuerza: 2.6 });
    p.esfera({ radio: 0.13, en: [1.18, 0.92, 0.25], color: '#facc15', emite: '#fde047', fuerza: 2.6 });
    p.esfera({ radio: 0.13, en: [0.15, 2.35, 0.15], color: '#22c55e', emite: '#4ade80', fuerza: 2.6 });

    // Cartel de medida abajo
    const t = texturaPropia('atomo-medida-43', null, [640, 200], (g, w, h) => {
      g.fillStyle = '#091529';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 14;
      g.strokeRect(10, 10, w - 20, h - 20);
      g.fillStyle = '#facc15';
      g.font = '900 50px sans-serif';
      g.textAlign = 'center';
      g.fillText('0,000000000001 cm', w / 2, 102);
      g.fillStyle = '#bae6fd';
      g.font = '800 28px sans-serif';
      g.fillText('1/100 DE UN SOLO ÁTOMO', w / 2, 158);
    });
    p.caja({ tam: [3.2, 0.98, 0.14], en: [0, 0.0, 0.2], color: '#0f172a' });
    p.plano({ tam: [3.05, 0.9], en: [0, 0.49, 0.29], textura: t, color: '#ffffff' });
    p.luz({ en: [0, 1.4, 0.9], color: '#38bdf8', fuerza: 2.4, alcance: 8 });
    return p.fin();
  }
);

// 5 · Balanza cómica gigante: Tierra enorme a la izquierda vs. montañita diminuta a la derecha
registrar(
  'balanza_tierra',
  { mundo: 'actual', desc: 'Balanza cómica inclinada a favor de la Tierra.', op: {} },
  () => {
    const p = new Pieza('balanza_tierra');
    // Pedestal central dorado
    p.caja({ tam: [1.2, 0.28, 0.9], en: [0, 0, 0], color: '#d97706' });
    p.cilindro({ radio: 0.16, alto: 2.1, en: [0, 0.25, 0], color: '#f59e0b' });
    // Barra inclinada fuertemente hacia la izquierda (-X abajo, +X arriba)
    p.caja({ tam: [3.8, 0.16, 0.22], en: [0, 2.0, 0], rot: [0, 0, 20], color: '#facc15' });
    // Platillo izquierdo bajo (para la Tierra)
    p.cilindro({ radio: 0.95, radio2: 0.75, alto: 0.14, en: [-1.55, 0.95, 0], color: '#eab308' });
    // Platillo derecho alto (para la montañita de humanos)
    p.cilindro({ radio: 0.65, radio2: 0.5, alto: 0.14, en: [1.55, 2.45, 0], color: '#eab308' });
    // Mini-montañita de stickmans en el platillo derecho
    p.esfera({ radio: 0.14, en: [1.45, 2.72, 0.05], color: '#ffffff' });
    p.esfera({ radio: 0.14, en: [1.66, 2.72, -0.05], color: '#ffffff' });
    p.esfera({ radio: 0.13, en: [1.55, 2.94, 0.0], color: '#ffffff' });
    p.caja({ tam: [0.46, 0.18, 0.3], en: [1.55, 2.58, 0], color: '#ef4444' });
    return p.fin();
  }
);

// 6 · Cartel verde menta «TIERRA INTACTA ✅»
registrar(
  'cartel_intacta',
  { mundo: 'actual', desc: 'Cartel verde menta TIERRA INTACTA.', op: { ancho: 2.6, alto: 1.1 } },
  (o) => {
    const p = new Pieza('cartel_intacta');
    const t = texturaPropia('cartel-intacta-43', null, [580, 240], (g, w, h) => {
      g.fillStyle = '#064e3b';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#34d399';
      g.lineWidth = 16;
      g.strokeRect(12, 12, w - 24, h - 24);

      g.strokeStyle = '#34d399';
      g.lineWidth = 22;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(64, 124);
      g.lineTo(106, 166);
      g.lineTo(176, 80);
      g.stroke();

      g.fillStyle = '#ecfdf5';
      g.font = '900 46px sans-serif';
      g.textAlign = 'left';
      g.fillText('TIERRA', 212, 108);
      g.fillStyle = '#34d399';
      g.font = '900 48px sans-serif';
      g.fillText('INTACTA', 212, 168);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.14], en: [0, 0, 0], color: '#064e3b' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.92], en: [0, o.alto * 0.5, 0.09], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.85], color: '#34d399', fuerza: 2.2, alcance: 8 });
    return p.fin();
  }
);

// 7 · Colectivo cartoon en la parada para el remate cómico de volver a casa
registrar(
  'colectivo_fila',
  { mundo: 'actual', desc: 'Colectivo urbano cel-shaded esperando en la parada.', op: {} },
  () => {
    const p = new Pieza('colectivo_fila');
    // Carrocería
    p.caja({ tam: [4.8, 2.05, 1.85], en: [0, 0.45, 0], color: '#2563eb' });
    // Franja amarilla
    p.caja({ tam: [4.84, 0.45, 1.88], en: [0, 1.05, 0], color: '#facc15' });
    // Ventanas claras
    [-1.4, -0.3, 0.8, 1.8].forEach((x) => {
      p.caja({ tam: [0.82, 0.72, 1.9], en: [x, 1.62, 0], color: '#bae6fd' });
    });
    // Ruedas
    [[-1.45, 0.92], [1.45, 0.92], [-1.45, -0.92], [1.45, -0.92]].forEach(([x, z]) => {
      p.esfera({ radio: 0.36, en: [x, 0.36, z], color: '#111827' });
    });
    // Cartel LED frontal «LLENO»
    const t = texturaPropia('bus-lleno-43', null, [256, 120], (g, w, h) => {
      g.fillStyle = '#0f172a';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#ef4444';
      g.font = '900 58px sans-serif';
      g.textAlign = 'center';
      g.fillText('LLENO', w / 2, 82);
    });
    p.plano({ tam: [1.1, 0.44], en: [0.1, 2.25, 0.95], textura: t, color: '#ffffff' });
    return p.fin();
  }
);
