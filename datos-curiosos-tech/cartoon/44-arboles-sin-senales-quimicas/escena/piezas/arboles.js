// Piezas 3D cel-shaded para Video 44 · «¿Y si los árboles dejaran de avisarse?»
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

// 1 · Árbol urbano estilizado (estado: 'sano' | 'atacado' | 'seco')
registrar(
  'arbol_urbano',
  { mundo: 'naturaleza', desc: 'Árbol urbano cel-shaded (sano, atacado o seco).', op: { escalaBase: 1, estado: 'sano' } },
  (o) => {
    const p = new Pieza('arbol_urbano');
    const s = o.escalaBase;
    const colores = {
      sano: ['#16a34a', '#22c55e', '#4ade80'],
      atacado: ['#a16207', '#ca8a04', '#dc2626'],
      seco: ['#78350f', '#92400e', '#b45309'],
    }[o.estado] || ['#16a34a', '#22c55e', '#4ade80'];

    // Tronco robusto
    p.cilindro({ radio: 0.28 * s, radio2: 0.2 * s, alto: 2.1 * s, en: [0, 0, 0], color: '#6b4226' });
    // Copa frondosa de 4 esferas cel-shaded
    p.esfera({ radio: 1.05 * s, en: [0, 2.55 * s, 0], color: colores[0] });
    p.esfera({ radio: 0.82 * s, en: [-0.72 * s, 2.25 * s, 0.25 * s], color: colores[1] });
    p.esfera({ radio: 0.82 * s, en: [0.72 * s, 2.25 * s, 0.2 * s], color: colores[1] });
    p.esfera({ radio: 0.68 * s, en: [0, 3.2 * s, 0.15 * s], color: colores[2] });

    if (o.estado === 'atacado') {
      // Bichitos/plaga rojos brillando en la copa
      [[-0.5, 2.6, 0.85], [0.45, 2.9, 0.78], [0.1, 2.15, 0.95]].forEach(([x, y, z]) => {
        p.esfera({ radio: 0.11 * s, en: [x * s, y * s, z * s], color: '#ef4444', emite: '#ff2d44', fuerza: 2.0 });
      });
    }
    return p.fin();
  }
);

// 2 · Cartel 3D de ondas químicas tachadas («SIN SEÑAL QUÍMICA ✕»)
registrar(
  'ondas_tachadas',
  { mundo: 'actual', desc: 'Cartel 3D con ondas químicas verdes tachadas por una cruz roja.', op: { ancho: 1.85, alto: 1.45, tachado: true } },
  (o) => {
    const p = new Pieza('ondas_tachadas');
    const t = texturaPropia(`ondas-quim-44-${o.tachado ? 'x' : 'ok'}`, null, [512, 400], (g, w, h) => {
      g.fillStyle = '#0c1c2e';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = o.tachado ? '#ef4444' : '#34d399';
      g.lineWidth = 16;
      g.strokeRect(12, 12, w - 24, h - 24);

      // Ondas químicas verdes emanando del centro
      const cx = w / 2, cy = h * 0.56;
      g.strokeStyle = '#34d399';
      g.lineWidth = 18;
      g.lineCap = 'round';
      [55, 105, 155].forEach((r) => {
        g.beginPath();
        g.arc(cx, cy, r, Math.PI * 1.18, Math.PI * 1.82);
        g.stroke();
      });
      g.fillStyle = '#4ade80';
      g.beginPath();
      g.arc(cx, cy + 8, 20, 0, Math.PI * 2);
      g.fill();

      if (o.tachado) {
        // Cruz roja grande encima
        g.strokeStyle = '#ff2d44';
        g.lineWidth = 28;
        g.beginPath();
        g.moveTo(105, 65);
        g.lineTo(w - 105, h - 105);
        g.moveTo(w - 105, 65);
        g.lineTo(105, h - 105);
        g.stroke();
      }

      g.fillStyle = o.tachado ? '#dc2626' : '#059669';
      g.fillRect(34, h - 86, w - 68, 56);
      g.fillStyle = '#ffffff';
      g.font = '900 32px sans-serif';
      g.textAlign = 'center';
      g.fillText(o.tachado ? 'SIN SEÑAL QUÍMICA' : 'RED DE ALERTA ACTIVA', w / 2, h - 48);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.14], en: [0, 0, 0], color: '#0f172a' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.92], en: [0, o.alto * 0.5, 0.09], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.85], color: o.tachado ? '#ff3b4f' : '#34d399', fuerza: 2.2, alcance: 8 });
    return p.fin();
  }
);

// 3 · Red subterránea brillante de raíces comunicando árboles
registrar(
  'red_subterranea',
  { mundo: 'naturaleza', desc: 'Raíces luminosas horizontales conectando dos árboles.', op: { largo: 4.8 } },
  (o) => {
    const p = new Pieza('red_subterranea');
    p.caja({ tam: [o.largo, 0.14, 0.18], en: [0, 0.12, 0.3], color: '#22c55e', emite: '#34d399', fuerza: 2.0 });
    [-1.6, -0.6, 0.6, 1.6].forEach((x) => {
      p.esfera({ radio: 0.12, en: [x, 0.18, 0.35], color: '#4ade80', emite: '#4ade80', fuerza: 2.5 });
    });
    return p.fin();
  }
);

// 4 · Cartel de sequía / calor extremo «42°C • SIN SOMBRA»
registrar(
  'cartel_sequia',
  { mundo: 'actual', desc: 'Cartel de alerta térmica 42°C SIN SOMBRA.', op: { ancho: 2.6, alto: 1.25 } },
  (o) => {
    const p = new Pieza('cartel_sequia');
    const t = texturaPropia('cartel-sequia-44', null, [580, 280], (g, w, h) => {
      g.fillStyle = '#451a03';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#f97316';
      g.lineWidth = 18;
      g.strokeRect(12, 12, w - 24, h - 24);
      g.fillStyle = '#fef08a';
      g.font = '900 72px sans-serif';
      g.textAlign = 'center';
      g.fillText('42°C ☀', w / 2, 126);
      g.fillStyle = '#fed7aa';
      g.font = '900 38px sans-serif';
      g.fillText('SEQUÍA • MENOS SOMBRA', w / 2, 212);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.14], en: [0, 0, 0], color: '#271308' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.92], en: [0, o.alto * 0.5, 0.09], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.85], color: '#f97316', fuerza: 2.4, alcance: 9 });
    return p.fin();
  }
);

// 5 · Cartel de mantenimiento disparado «MANTENIMIENTO ↑↑»
registrar(
  'cartel_mantenimiento',
  { mundo: 'actual', desc: 'Cartel de aire seco y mantenimiento disparado.', op: { ancho: 2.8, alto: 1.25 } },
  (o) => {
    const p = new Pieza('cartel_mantenimiento');
    const t = texturaPropia('cartel-mant-44', null, [620, 280], (g, w, h) => {
      g.fillStyle = '#1e293b';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#f59e0b';
      g.lineWidth = 16;
      g.strokeRect(12, 12, w - 24, h - 24);
      g.fillStyle = '#facc15';
      g.font = '900 44px sans-serif';
      g.textAlign = 'center';
      g.fillText('MANTENIMIENTO ↑↑', w / 2, 120);
      g.fillStyle = '#e2e8f0';
      g.font = '800 32px sans-serif';
      g.fillText('AIRE MÁS SECO EN LA CIUDAD', w / 2, 202);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.14], en: [0, 0, 0], color: '#0f172a' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.92], en: [0, o.alto * 0.5, 0.09], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.85], color: '#f59e0b', fuerza: 2.0, alcance: 8 });
    return p.fin();
  }
);
