// Piezas 3D cel-shaded para Video 42 · «¿Por qué ocurren los espasmos al dormir?»
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

// 1 · Cartel luminoso cian «MIOCLONÍAS DEL SUEÑO»
registrar(
  'cartel_mioclonias',
  { mundo: 'actual', desc: 'Cartel cian brillante MIOCLONÍAS DEL SUEÑO.', op: { ancho: 3.3, alto: 1.35 } },
  (o) => {
    const p = new Pieza('cartel_mioclonias');
    const t = texturaPropia('cartel-mioclonias-42', null, [680, 280], (g, w, h) => {
      g.fillStyle = '#09192b';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 16;
      g.strokeRect(12, 12, w - 24, h - 24);

      g.fillStyle = '#38bdf8';
      g.font = '900 48px sans-serif';
      g.textAlign = 'center';
      g.fillText('MIOCLONÍAS DEL SUEÑO', w / 2, 124);

      g.fillStyle = '#bae6fd';
      g.font = '800 30px sans-serif';
      g.fillText('SISTEMA DE DESCANSO ACTIVO', w / 2, 202);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.16], en: [0, 0, 0], color: '#0c223a' });
    p.plano({ tam: [o.ancho * 0.95, o.alto * 0.92], en: [0, o.alto * 0.5, 0.1], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.9], color: '#38bdf8', fuerza: 2.3, alcance: 8 });
    return p.fin();
  }
);

// 2 · Tablero con 3 palancas grandes (BRAZOS, PIERNAS, CUERPO -> OFF)
registrar(
  'tablero_palancas',
  { mundo: 'actual', desc: 'Tablero de palancas BRAZOS, PIERNAS y CUERPO.', op: {} },
  () => {
    const p = new Pieza('tablero_palancas');
    // Consola base
    p.caja({ tam: [3.2, 1.35, 0.75], en: [0, 0, 0], color: '#1e293b' });
    // Panel frontal con etiquetas
    const t = texturaPropia('tablero-palancas-42', null, [640, 260], (g, w, h) => {
      g.fillStyle = '#0f172a';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 12;
      g.strokeRect(10, 10, w - 20, h - 20);
      const labels = ['BRAZOS', 'PIERNAS', 'CUERPO'];
      labels.forEach((lbl, idx) => {
        const cx = (w / 3) * (idx + 0.5);
        g.fillStyle = '#e2e8f0';
        g.font = '900 34px sans-serif';
        g.textAlign = 'center';
        g.fillText(lbl, cx, 86);
        g.fillStyle = '#1e293b';
        g.fillRect(cx - 72, 120, 144, 62);
        g.strokeStyle = '#38bdf8';
        g.lineWidth = 6;
        g.strokeRect(cx - 72, 120, 144, 62);
        g.fillStyle = '#38bdf8';
        g.font = '900 36px sans-serif';
        g.fillText('OFF', cx, 164);
      });
    });
    p.plano({ tam: [3.0, 1.18], en: [0, 0.68, 0.39], textura: t, color: '#ffffff' });

    // 3 palancas arriba del tablero
    [-0.95, 0, 0.95].forEach((x, idx) => {
      p.caja({ tam: [0.32, 0.14, 0.36], en: [x, 1.35, 0], color: '#334155' });
      p.cilindro({ radio: 0.045, alto: 0.65, en: [x, 1.4, 0], color: '#94a3b8' });
      p.esfera({ radio: 0.13, en: [x, 2.05, 0], color: idx === 1 ? '#facc15' : '#38bdf8', emite: idx === 1 ? '#facc15' : '#38bdf8', fuerza: 1.8 });
    });
    p.luz({ en: [0, 1.8, 0.85], color: '#38bdf8', fuerza: 2.0, alcance: 8 });
    return p.fin();
  }
);

// 3 · Chispa eléctrica brillante viajando por el cable
registrar(
  'chispa_viajera',
  { mundo: 'actual', desc: 'Chispa eléctrica amarilla/coral que viaja por el cable.', op: { escalaBase: 1 } },
  (o) => {
    const p = new Pieza('chispa_viajera');
    const s = o.escalaBase;
    p.esfera({ radio: 0.28 * s, en: [0, 0.28 * s, 0], color: '#facc15', emite: '#fde047', fuerza: 2.8 });
    p.caja({ tam: [0.16 * s, 0.72 * s, 0.16 * s], en: [0, 0.28 * s, 0], rot: [0, 0, 45], color: '#fb7185', emite: '#ff6b6b', fuerza: 2.6 });
    p.caja({ tam: [0.16 * s, 0.72 * s, 0.16 * s], en: [0, 0.28 * s, 0], rot: [0, 0, -45], color: '#facc15', emite: '#fde047', fuerza: 2.6 });
    p.luz({ en: [0, 0.35 * s, 0.4 * s], color: '#fde047', fuerza: 2.8, alcance: 7 });
    return p.fin();
  }
);

// 4 · Cable nervioso horizontal 3D
registrar(
  'cable_nervio',
  { mundo: 'actual', desc: 'Cable conductor 3D horizontal entre tablero y cuerpo.', op: { largo: 5.5 } },
  (o) => {
    const p = new Pieza('cable_nervio');
    p.caja({ tam: [o.largo, 0.16, 0.16], en: [0, 1.2, 0], color: '#334155' });
    // Anillos aislantes cian a lo largo del cable horizontal
    [-2.0, -0.7, 0.7, 2.0].forEach((x) => {
      p.caja({ tam: [0.18, 0.26, 0.26], en: [x, 1.15, 0], color: '#38bdf8', emite: '#38bdf8', fuerza: 1.5 });
    });
    return p.fin();
  }
);

// 5 · Cartel cómico de cortocircuito «¡MOVETE! ⚡» o «Zzz...»
registrar(
  'cartel_orden',
  { mundo: 'actual', desc: 'Cartel cómico ¡MOVETE! o Zzz... para el cortocircuito.', op: { modo: 'movete', ancho: 2.2, alto: 1.15 } },
  (o) => {
    const p = new Pieza('cartel_orden');
    const esMovete = o.modo === 'movete';
    const t = texturaPropia(`cartel-orden-42-${o.modo}`, null, [512, 260], (g, w, h) => {
      g.fillStyle = esMovete ? '#991b1b' : '#0f2744';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = esMovete ? '#facc15' : '#38bdf8';
      g.lineWidth = 18;
      g.strokeRect(12, 12, w - 24, h - 24);

      g.fillStyle = esMovete ? '#fef08a' : '#e0f2fe';
      g.font = '900 72px sans-serif';
      g.textAlign = 'center';
      g.fillText(esMovete ? '¡MOVETE!' : 'Zzz...', w / 2, 152);

      g.fillStyle = esMovete ? '#ffffff' : '#7dd3fc';
      g.font = '800 30px sans-serif';
      g.fillText(esMovete ? 'SEÑAL ACCIDENTAL' : 'LISTO, A DORMIR', w / 2, 214);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.14], en: [0, 0, 0], color: '#0f172a' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.92], en: [0, o.alto * 0.5, 0.09], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.8], color: esMovete ? '#facc15' : '#38bdf8', fuerza: 2.4, alcance: 8 });
    return p.fin();
  }
);

// 6 · Tarjeta 3D de disparador (Estrés / Poco sueño / Cafeína)
registrar(
  'tarjeta_42',
  { mundo: 'actual', desc: 'Tarjeta cartoon gigante para los 3 disparadores de mioclonías.', op: { tipo: 'estres', ancho: 2.1, alto: 2.3 } },
  (o) => {
    const p = new Pieza('tarjeta_42');
    const cfg = {
      estres: { bg: '#2e1065', border: '#facc15', title: 'ESTRÉS', sub: 'TENSIÓN ACUMULADA', accent: '#facc15' },
      sueno: { bg: '#1e1b4b', border: '#f97316', title: 'POCO SUEÑO', sub: '03:00 AM • 8%', accent: '#ef4444' },
      cafeina: { bg: '#271308', border: '#f59e0b', title: 'CAFEÍNA', sub: 'TARDE EN EL DÍA', accent: '#fb923c' },
    }[o.tipo] || { bg: '#1e293b', border: '#38bdf8', title: 'ALERTA', sub: '', accent: '#38bdf8' };

    const t = texturaPropia(`disp-42-${o.tipo}`, null, [512, 560], (g, w, h) => {
      g.fillStyle = cfg.bg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = cfg.border;
      g.lineWidth = 20;
      g.strokeRect(14, 14, w - 28, h - 28);

      g.fillStyle = 'rgba(255,255,255,0.1)';
      g.beginPath();
      g.arc(w / 2, 225, 130, 0, Math.PI * 2);
      g.fill();

      if (o.tipo === 'estres') {
        g.fillStyle = '#facc15';
        g.beginPath();
        g.moveTo(275, 110);
        g.lineTo(185, 235);
        g.lineTo(255, 235);
        g.lineTo(225, 345);
        g.lineTo(335, 210);
        g.lineTo(265, 210);
        g.closePath();
        g.fill();
      } else if (o.tipo === 'sueno') {
        // Reloj + batería baja
        g.strokeStyle = '#ffffff';
        g.lineWidth = 14;
        g.beginPath();
        g.arc(w / 2, 210, 82, 0, Math.PI * 2);
        g.stroke();
        g.beginPath();
        g.moveTo(w / 2, 210);
        g.lineTo(w / 2, 155);
        g.moveTo(w / 2, 210);
        g.lineTo(w / 2 + 48, 210);
        g.stroke();
        g.fillStyle = '#ef4444';
        g.fillRect(190, 315, 50, 30);
        g.strokeStyle = '#ffffff';
        g.lineWidth = 8;
        g.strokeRect(184, 310, 140, 40);
      } else {
        g.fillStyle = '#fef3c7';
        g.fillRect(175, 195, 145, 115);
        g.strokeStyle = '#fef3c7';
        g.lineWidth = 18;
        g.beginPath();
        g.arc(320, 248, 36, -Math.PI / 2, Math.PI / 2);
        g.stroke();
        g.fillStyle = '#78350f';
        g.fillRect(185, 205, 125, 24);
        g.strokeStyle = '#fb923c';
        g.lineWidth = 12;
        [210, 248, 286].forEach((x) => {
          g.beginPath();
          g.moveTo(x, 180);
          g.quadraticCurveTo(x - 16, 152, x + 6, 125);
          g.stroke();
        });
      }

      g.fillStyle = '#ffffff';
      g.font = '900 52px sans-serif';
      g.textAlign = 'center';
      g.fillText(cfg.title, w / 2, 435);

      g.fillStyle = cfg.accent;
      g.font = '800 30px sans-serif';
      g.fillText(cfg.sub, w / 2, 495);
    });

    p.caja({ tam: [o.ancho, o.alto, 0.16], en: [0, 0, 0], color: '#0f172a' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.94], en: [0, o.alto * 0.5, 0.1], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.9], color: cfg.border, fuerza: 2.2, alcance: 8 });
    return p.fin();
  }
);

// 7 · Tilde verde menta suave «TOTALMENTE NORMAL»
registrar(
  'tilde_normal',
  { mundo: 'actual', desc: 'Insignia verde menta TOTALMENTE NORMAL.', op: { ancho: 2.3, alto: 1.05 } },
  (o) => {
    const p = new Pieza('tilde_normal');
    const t = texturaPropia('tilde-normal-42', null, [560, 240], (g, w, h) => {
      g.fillStyle = '#064e3b';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#34d399';
      g.lineWidth = 16;
      g.strokeRect(12, 12, w - 24, h - 24);

      // Tilde verde brillante
      g.strokeStyle = '#34d399';
      g.lineWidth = 22;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(64, 125);
      g.lineTo(106, 168);
      g.lineTo(176, 82);
      g.stroke();

      g.fillStyle = '#ecfdf5';
      g.font = '900 42px sans-serif';
      g.textAlign = 'left';
      g.fillText('TOTALMENTE', 210, 108);
      g.fillStyle = '#34d399';
      g.font = '900 46px sans-serif';
      g.fillText('NORMAL', 210, 166);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.14], en: [0, 0, 0], color: '#064e3b' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.92], en: [0, o.alto * 0.5, 0.09], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.85], color: '#34d399', fuerza: 2.2, alcance: 8 });
    return p.fin();
  }
);

// 8 · Personaje stickman acostado horizontalmente en la cama bajo la manta (100% geometría 3D cel-shaded, sin cajas negras)
registrar(
  'durmiente_acostado',
  { mundo: 'actual', desc: 'Stickman acostado en la cama con cabeza en la almohada y cuerpo bajo la manta.', op: {} },
  () => {
    const p = new Pieza('durmiente_acostado');

    // Cabeza blanca redonda apoyada sobre la almohada a la izquierda (-X)
    p.esfera({ radio: 0.29, en: [-0.66, 0.72, 0.08], color: '#ffffff' });
    // Pelo pincho oscuro sobre la parte izquierda/superior de la cabeza (acostado)
    p.esfera({ radio: 0.14, en: [-0.88, 0.84, 0.08], color: '#2b1f16' });
    p.esfera({ radio: 0.13, en: [-0.78, 0.96, 0.08], color: '#2b1f16' });
    p.esfera({ radio: 0.12, en: [-0.62, 0.98, 0.08], color: '#2b1f16' });
    p.esfera({ radio: 0.11, en: [-0.49, 0.93, 0.08], color: '#2b1f16' });

    // Ojos cerrados durmiendo (2 trazos oscuros) y boquita abierta redonda en la cara (+Z)
    p.caja({ tam: [0.1, 0.032, 0.04], en: [-0.74, 0.73, 0.35], rot: [0, 0, -10], color: '#111827' });
    p.caja({ tam: [0.1, 0.032, 0.04], en: [-0.56, 0.73, 0.35], rot: [0, 0, 10], color: '#111827' });
    p.esfera({ radio: 0.042, en: [-0.65, 0.62, 0.35], color: '#991b1b' });

    // Cuello/hombro del pijama celeste asomando de la sábana doblada
    p.esfera({ radio: 0.22, en: [-0.34, 0.6, 0.08], color: '#38bdf8' });
    // Doblez blanco suave de la sábana sobre el pecho
    p.esfera({ radio: 0.24, en: [-0.14, 0.6, 0.08], color: '#e0f2fe' });
    p.esfera({ radio: 0.21, en: [-0.14, 0.58, -0.14], color: '#e0f2fe' });
    p.esfera({ radio: 0.21, en: [-0.14, 0.58, 0.28], color: '#e0f2fe' });

    // Bulto orgánico y suave del cuerpo acostado bajo la manta azul (sin bloques rectangulares)
    p.esfera({ radio: 0.27, en: [0.12, 0.6, 0.08], color: '#2563eb' });
    p.esfera({ radio: 0.26, en: [0.38, 0.59, 0.08], color: '#2563eb' });
    p.esfera({ radio: 0.24, en: [0.64, 0.57, 0.08], color: '#2563eb' });
    p.esfera({ radio: 0.2, en: [0.88, 0.56, 0.08], color: '#1d4ed8' });
    // Bultito de los pies al final de la manta (+X)
    p.esfera({ radio: 0.14, en: [0.96, 0.66, 0.14], color: '#2563eb' });
    p.esfera({ radio: 0.14, en: [0.96, 0.66, -0.02], color: '#1d4ed8' });

    // Brazo stickman apoyado sobre la manta
    p.caja({ tam: [0.36, 0.055, 0.055], en: [-0.04, 0.72, 0.34], rot: [0, 0, -14], color: '#1e1b2e' });
    p.esfera({ radio: 0.055, en: [0.14, 0.69, 0.34], color: '#ffffff' });

    return p.fin();
  }
);
