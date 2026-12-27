// Piezas 3D cel-shaded para Video 41 · «¿Por qué soñás que te caés y pegás un salto?»
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

// 1 · Cartel luminoso cian «SACUDIDA HÍPNICA» para la sala de control del cerebro
registrar(
  'cartel_hipnica',
  { mundo: 'actual', desc: 'Cartel cian brillante SACUDIDA HÍPNICA.', op: { ancho: 3.1, alto: 1.35 } },
  (o) => {
    const p = new Pieza('cartel_hipnica');
    const t = texturaPropia('cartel-hipnica-41', null, [640, 280], (g, w, h) => {
      g.fillStyle = '#09192b';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 16;
      g.strokeRect(12, 12, w - 24, h - 24);

      g.fillStyle = '#38bdf8';
      g.font = '900 54px sans-serif';
      g.textAlign = 'center';
      g.fillText('SACUDIDA HÍPNICA', w / 2, 122);

      g.fillStyle = '#bae6fd';
      g.font = '800 32px sans-serif';
      g.fillText('CEREBRO  ⚡  MÚSCULOS', w / 2, 200);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.16], en: [0, 0, 0], color: '#0c223a' });
    p.plano({ tam: [o.ancho * 0.95, o.alto * 0.92], en: [0, o.alto * 0.5, 0.1], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.9], color: '#38bdf8', fuerza: 2.3, alcance: 8 });
    return p.fin();
  }
);

// 2 · Medidor azul calmo: «RITMO CARDÍACO ↓ • MÚSCULOS OFF»
registrar(
  'medidor_cuerpo',
  { mundo: 'actual', desc: 'Panel vertical azul calmo de ritmo cardíaco bajando.', op: { ancho: 2.2, alto: 2.5 } },
  (o) => {
    const p = new Pieza('medidor_cuerpo');
    const t = texturaPropia('medidor-cuerpo-41', null, [512, 580], (g, w, h) => {
      g.fillStyle = '#0a1628';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 16;
      g.strokeRect(12, 12, w - 24, h - 24);

      g.fillStyle = '#7dd3fc';
      g.font = '900 38px sans-serif';
      g.textAlign = 'center';
      g.fillText('RITMO CARDÍACO ↓', w / 2, 82);

      // Onda ECG bajando suavemente
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 10;
      g.beginPath();
      g.moveTo(45, 210);
      g.lineTo(130, 210);
      g.lineTo(160, 145);
      g.lineTo(195, 265);
      g.lineTo(225, 210);
      g.lineTo(350, 210);
      g.lineTo(375, 185);
      g.lineTo(400, 228);
      g.lineTo(465, 210);
      g.stroke();

      // Barra de relajación muscular
      g.fillStyle = '#1e293b';
      g.fillRect(56, 330, w - 112, 54);
      g.fillStyle = '#38bdf8';
      g.fillRect(56, 330, (w - 112) * 0.25, 54);

      g.fillStyle = '#e0f2fe';
      g.font = '900 40px sans-serif';
      g.fillText('MÚSCULOS: OFF', w / 2, 470);
      g.fillStyle = '#94a3b8';
      g.font = '800 30px sans-serif';
      g.fillText('MODO SUEÑO PROFUNDO', w / 2, 526);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.16], en: [0, 0, 0], color: '#0f172a' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.94], en: [0, o.alto * 0.5, 0.1], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.9], color: '#38bdf8', fuerza: 2.0, alcance: 8 });
    return p.fin();
  }
);

// 3 · Alarma roja gigante «¡NOS CAEMOS!»
registrar(
  'alarma_caida',
  { mundo: 'actual', desc: 'Sirena roja gigante y cartel ¡NOS CAEMOS!.', op: { ancho: 2.8, alto: 1.25 } },
  (o) => {
    const p = new Pieza('alarma_caida');
    const t = texturaPropia('alarma-caida-41', null, [640, 280], (g, w, h) => {
      g.fillStyle = '#991b1b';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#fef08a';
      g.lineWidth = 18;
      g.strokeRect(14, 14, w - 28, h - 28);

      g.fillStyle = '#ffffff';
      g.font = '900 66px sans-serif';
      g.textAlign = 'center';
      g.fillText('¡NOS CAEMOS!', w / 2, 134);

      g.fillStyle = '#fef08a';
      g.font = '900 34px sans-serif';
      g.fillText('ALERTA DE CAÍDA LIBRE', w / 2, 212);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.16], en: [0, 0, 0], color: '#450a0a' });
    p.plano({ tam: [o.ancho * 0.95, o.alto * 0.92], en: [0, o.alto * 0.5, 0.1], textura: t, color: '#ffffff' });
    // Baliza roja arriba
    p.cilindro({ radio: 0.24, radio2: 0.2, alto: 0.36, en: [0, o.alto, 0], color: '#ff2d44', emite: '#ff2d44', fuerza: 2.6 });
    p.luz({ en: [0, o.alto + 0.3, 0.8], color: '#ff2d44', fuerza: 2.8, alcance: 9 });
    return p.fin();
  }
);

// 4 · Árbol con rama alta para el recuerdo del ancestro resbalando
registrar(
  'rama_ancestro',
  { mundo: 'naturaleza', desc: 'Tronco grueso con rama horizontal para el recuerdo del ancestro.', op: {} },
  () => {
    const p = new Pieza('rama_ancestro');
    // Tronco
    p.cilindro({ radio: 0.55, radio2: 0.42, alto: 5.5, en: [-2.4, 0, -1.8], color: '#784421' });
    // Rama horizontal gruesa hacia +X
    p.cilindro({ radio: 0.24, radio2: 0.16, alto: 4.4, en: [-0.3, 2.55, -1.8], rot: [0, 0, 90], color: '#8a5229' });
    // Copas verdes cartoon
    p.esfera({ radio: 1.45, en: [-2.5, 5.2, -1.8], color: '#228b22' });
    p.esfera({ radio: 1.15, en: [-1.1, 4.7, -1.9], color: '#2ea043' });
    p.esfera({ radio: 1.05, en: [1.3, 3.7, -2.0], color: '#1f7a3d' });
    return p.fin();
  }
);

// 5 · Botón rojo gigante de EMERGENCIA sobre consola + rayo eléctrico
registrar(
  'boton_emergencia',
  { mundo: 'actual', desc: 'Consola con botón rojo gigante de EMERGENCIA.', op: {} },
  () => {
    const p = new Pieza('boton_emergencia');
    // Pedestal consola
    p.caja({ tam: [1.55, 1.05, 1.15], en: [0, 0, 0], color: '#1e293b' });
    // Marco amarillo peligro
    p.caja({ tam: [1.25, 0.14, 0.95], en: [0, 1.05, 0], color: '#facc15' });
    // Botón rojo gigante
    p.cilindro({ radio: 0.44, radio2: 0.44, alto: 0.32, en: [0, 1.18, 0], color: '#ef4444', emite: '#ff2d44', fuerza: 2.4 });
    // Cartel EMERGENCIA al frente
    const t = texturaPropia('btn-emergencia-41', null, [512, 180], (g, w, h) => {
      g.fillStyle = '#facc15';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#0f172a';
      g.lineWidth = 14;
      g.strokeRect(10, 10, w - 20, h - 20);
      g.fillStyle = '#0f172a';
      g.font = '900 58px sans-serif';
      g.textAlign = 'center';
      g.fillText('EMERGENCIA', w / 2, 114);
    });
    p.plano({ tam: [1.35, 0.48], en: [0, 0.56, 0.59], textura: t, color: '#ffffff' });
    p.luz({ en: [0, 1.65, 0.6], color: '#ff3b4f', fuerza: 2.6, alcance: 8 });
    return p.fin();
  }
);

// 6 · Rayo eléctrico gigante amarillo/coral disparado hacia el cuerpo
registrar(
  'rayo_descarga',
  { mundo: 'actual', desc: 'Rayo eléctrico cartoon amarillo-coral.', op: { escalaBase: 1 } },
  (o) => {
    const p = new Pieza('rayo_descarga');
    const s = o.escalaBase;
    p.caja({ tam: [0.24 * s, 1.15 * s, 0.16 * s], en: [-0.18 * s, 1.45 * s, 0], rot: [0, 0, -24], color: '#facc15', emite: '#fde047', fuerza: 2.6 });
    p.caja({ tam: [0.24 * s, 0.85 * s, 0.16 * s], en: [0.12 * s, 0.88 * s, 0], rot: [0, 0, 32], color: '#fb7185', emite: '#ff6b6b', fuerza: 2.6 });
    p.caja({ tam: [0.22 * s, 1.1 * s, 0.16 * s], en: [-0.08 * s, 0.25 * s, 0], rot: [0, 0, -20], color: '#facc15', emite: '#fde047', fuerza: 2.6 });
    p.luz({ en: [0, 1.0 * s, 0.6 * s], color: '#fde047', fuerza: 2.5, alcance: 8 });
    return p.fin();
  }
);

// 7 · Tarjeta 3D de disparador (Cansancio / Estrés / Cafeína)
registrar(
  'tarjeta_disparador',
  { mundo: 'actual', desc: 'Tarjeta cartoon gigante para los 3 disparadores.', op: { tipo: 'cansancio', ancho: 2.2, alto: 2.4 } },
  (o) => {
    const p = new Pieza('tarjeta_disparador');
    const cfg = {
      cansancio: { bg: '#1e1b4b', border: '#f97316', title: 'CANSANCIO', sub: 'BATERÍA 5%', icon: '🪫', accent: '#ef4444' },
      estres: { bg: '#2e1065', border: '#facc15', title: 'ESTRÉS', sub: 'MENTE AL LÍMITE', icon: '⚡', accent: '#facc15' },
      cafeina: { bg: '#271308', border: '#f59e0b', title: 'CAFEÍNA', sub: 'ANTES DE DORMIR', icon: '☕', accent: '#fb923c' },
    }[o.tipo] || { bg: '#1e293b', border: '#38bdf8', title: 'ALERTA', sub: '', icon: '⚡', accent: '#38bdf8' };

    const t = texturaPropia(`disparador-41-${o.tipo}`, null, [512, 560], (g, w, h) => {
      g.fillStyle = cfg.bg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = cfg.border;
      g.lineWidth = 20;
      g.strokeRect(14, 14, w - 28, h - 28);

      // Círculo central para el ícono dibujado limpio
      g.fillStyle = 'rgba(255,255,255,0.1)';
      g.beginPath();
      g.arc(w / 2, 225, 130, 0, Math.PI * 2);
      g.fill();

      if (o.tipo === 'cansancio') {
        // Batería roja casi vacía
        g.strokeStyle = '#ffffff';
        g.lineWidth = 16;
        g.strokeRect(150, 175, 190, 100);
        g.fillStyle = '#ffffff';
        g.fillRect(344, 200, 22, 50);
        g.fillStyle = '#ef4444';
        g.fillRect(166, 191, 38, 68);
      } else if (o.tipo === 'estres') {
        // Rayo amarillo grande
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
      } else {
        // Taza de café humeante
        g.fillStyle = '#fef3c7';
        g.fillRect(175, 195, 145, 115);
        g.strokeStyle = '#fef3c7';
        g.lineWidth = 18;
        g.beginPath();
        g.arc(320, 248, 36, -Math.PI / 2, Math.PI / 2);
        g.stroke();
        g.fillStyle = '#78350f';
        g.fillRect(185, 205, 125, 24);
        // Vapor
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
      g.font = '900 56px sans-serif';
      g.textAlign = 'center';
      g.fillText(cfg.title, w / 2, 435);

      g.fillStyle = cfg.accent;
      g.font = '800 32px sans-serif';
      g.fillText(cfg.sub, w / 2, 495);
    });

    p.caja({ tam: [o.ancho, o.alto, 0.16], en: [0, 0, 0], color: '#0f172a' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.94], en: [0, o.alto * 0.5, 0.1], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.9], color: cfg.border, fuerza: 2.2, alcance: 8 });
    return p.fin();
  }
);
