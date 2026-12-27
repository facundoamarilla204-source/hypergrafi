// Piezas 3D cel-shaded para Video 40 · «¿Qué pasaría si se corta internet 24 horas?»
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

// 1 · Ícono WiFi flotante con cruz roja («SIN CONEXIÓN»)
registrar(
  'icono_wifi_roto',
  { mundo: 'actual', desc: 'Cartel 3D flotante de WiFi con cruz roja.', op: { ancho: 1.5, alto: 1.5 } },
  (o) => {
    const p = new Pieza('icono_wifi_roto');
    const t = texturaPropia('wifi-roto-40', null, [512, 512], (g, w, h) => {
      g.fillStyle = '#141824';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ff3b4f';
      g.lineWidth = 22;
      g.strokeRect(18, 18, w - 36, h - 36);

      // Arcos WiFi grises apagados
      const cx = w / 2;
      const cy = h * 0.68;
      g.strokeStyle = '#94a3b8';
      g.lineCap = 'round';
      g.lineWidth = 28;
      [155, 105, 55].forEach((r) => {
        g.beginPath();
        g.arc(cx, cy, r, Math.PI * 1.2, Math.PI * 1.8);
        g.stroke();
      });
      g.fillStyle = '#cbd5e1';
      g.beginPath();
      g.arc(cx, cy + 12, 22, 0, Math.PI * 2);
      g.fill();

      // Cruz roja grande encima
      g.strokeStyle = '#ff2d44';
      g.lineWidth = 34;
      g.beginPath();
      g.moveTo(110, 95);
      g.lineTo(w - 110, h - 135);
      g.moveTo(w - 110, 95);
      g.lineTo(110, h - 135);
      g.stroke();

      // Etiqueta inferior
      g.fillStyle = '#ff2d44';
      g.fillRect(42, h - 112, w - 84, 72);
      g.fillStyle = '#ffffff';
      g.font = '900 44px sans-serif';
      g.textAlign = 'center';
      g.fillText('SIN CONEXIÓN', w / 2, h - 62);
    });

    p.caja({ tam: [o.ancho, o.alto, 0.14], en: [0, 0, 0], color: '#141824' });
    p.plano({ tam: [o.ancho * 0.94, o.alto * 0.94], en: [0, o.alto * 0.5, 0.09], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 0.7], color: '#ff3b4f', fuerza: 1.8, alcance: 6 });
    return p.fin();
  }
);

// 2 · Router WiFi gigante protagonista (modo 'rojo' sin señal o 'verde' conectado)
registrar(
  'router_hero',
  { mundo: 'actual', desc: 'Router WiFi grande y expresivo con antenas y LEDs.', op: { escalaBase: 1, estado: 'rojo' } },
  (o) => {
    const p = new Pieza('router_hero');
    const s = o.escalaBase;
    const ledColor = o.estado === 'verde' ? '#22c55e' : '#ff2d44';
    const cuerpoColor = o.estado === 'verde' ? '#f8fafc' : '#e2e8f0';

    // Cuerpo del router
    p.caja({ tam: [0.9 * s, 0.22 * s, 0.55 * s], en: [0, 0, 0], color: cuerpoColor });
    // Franja frontal oscura
    p.caja({ tam: [0.82 * s, 0.12 * s, 0.04 * s], en: [0, 0.05 * s, 0.275 * s], color: '#1e293b' });
    // 4 LEDs brillantes
    [-0.26, -0.09, 0.09, 0.26].forEach((x, idx) => {
      p.esfera({
        radio: 0.038 * s,
        en: [x * s, 0.11 * s, 0.3 * s],
        color: ledColor,
        emite: ledColor,
        fuerza: idx === 0 ? 2.6 : 2.1,
      });
    });
    // Dos antenas gruesas
    p.cilindro({ radio: 0.035 * s, radio2: 0.025 * s, alto: 0.62 * s, en: [-0.34 * s, 0.2 * s, -0.18 * s], rot: [0, 0, 12], color: '#334155' });
    p.cilindro({ radio: 0.035 * s, radio2: 0.025 * s, alto: 0.62 * s, en: [0.34 * s, 0.2 * s, -0.18 * s], rot: [0, 0, -12], color: '#334155' });
    // Puntas brillantes de las antenas si está verde
    if (o.estado === 'verde') {
      p.esfera({ radio: 0.06 * s, en: [-0.4 * s, 0.82 * s, -0.18 * s], color: '#4ade80', emite: '#22c55e', fuerza: 2.5 });
      p.esfera({ radio: 0.06 * s, en: [0.4 * s, 0.82 * s, -0.18 * s], color: '#4ade80', emite: '#22c55e', fuerza: 2.5 });
    }
    p.luz({ en: [0, 0.45 * s, 0.65 * s], color: ledColor, fuerza: o.estado === 'verde' ? 2.8 : 2.0, alcance: 8 });
    return p.fin();
  }
);

// 3 · Ícono 3D flotante de app apagándose con cruz roja
registrar(
  'icono_app_muerto',
  { mundo: 'actual', desc: 'Ícono 3D de app social apagándose con cruz roja.', op: { tam: 1.05, color: '#25d366', etiqueta: 'CHAT' } },
  (o) => {
    const p = new Pieza('icono_app_muerto');
    const t = texturaPropia(`app-muerto-${o.etiqueta}-${o.color}`, null, [256, 256], (g, w, h) => {
      g.fillStyle = o.color;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#111827';
      g.lineWidth = 16;
      g.strokeRect(8, 8, w - 16, h - 16);

      g.fillStyle = '#ffffff';
      g.font = '900 54px sans-serif';
      g.textAlign = 'center';
      g.fillText(o.etiqueta, w / 2, h * 0.56);

      // Cruz roja sobre el ícono
      g.strokeStyle = '#ef4444';
      g.lineWidth = 22;
      g.beginPath();
      g.moveTo(36, 36);
      g.lineTo(w - 36, h - 36);
      g.moveTo(w - 36, 36);
      g.lineTo(36, h - 36);
      g.stroke();
    });
    p.caja({ tam: [o.tam, o.tam, 0.18], en: [0, 0, 0], color: '#111827' });
    p.plano({ tam: [o.tam * 0.92, o.tam * 0.92], en: [0, o.tam * 0.5, 0.11], textura: t, color: '#ffffff' });
    return p.fin();
  }
);

// 4 · Góndola de supermercado llena de productos de colores
registrar(
  'gondola_super',
  { mundo: 'actual', desc: 'Góndola de supermercado con estantes y productos coloridos.', op: { ancho: 2.8, alto: 2.3 } },
  (o) => {
    const p = new Pieza('gondola_super');
    p.caja({ tam: [o.ancho, o.alto, 0.14], en: [0, 0, -0.35], color: '#e2e8f0' });
    const colores = ['#ef4444', '#f59e0b', '#3b82f6', '#22c55e', '#a855f7', '#ec4899'];
    [0.35, 0.92, 1.5, 2.02].forEach((y, fila) => {
      p.caja({ tam: [o.ancho, 0.08, 0.65], en: [0, y, 0], color: '#cbd5e1' });
      for (let i = 0; i < 6; i++) {
        const x = -o.ancho * 0.41 + i * (o.ancho * 0.165);
        const c = colores[(i + fila * 2) % colores.length];
        p.caja({ tam: [0.3, 0.34, 0.28], en: [x, y + 0.08, 0.06], color: c });
      }
    });
    return p.fin();
  }
);

// 5 · Caja de supermercado + posnet sacando humo con cartel rojo ERROR DE RED
registrar(
  'caja_super',
  { mundo: 'actual', desc: 'Mostrador de caja de supermercado con posnet en error rojo.', op: {} },
  () => {
    const p = new Pieza('caja_super');
    // Base mostrador
    p.caja({ tam: [2.6, 0.95, 1.05], en: [0, 0, 0], color: '#1d4ed8' });
    // Cinta transportadora oscura
    p.caja({ tam: [1.55, 0.08, 0.68], en: [-0.45, 0.95, 0], color: '#1e293b' });
    // Productos sobre la cinta
    p.caja({ tam: [0.24, 0.3, 0.2], en: [-0.85, 1.03, 0.05], color: '#facc15' });
    p.caja({ tam: [0.22, 0.26, 0.22], en: [-0.42, 1.03, -0.08], color: '#ef4444' });
    p.cilindro({ radio: 0.1, alto: 0.34, en: [-0.08, 1.03, 0.06], color: '#22c55e' });

    // Caja registradora
    p.caja({ tam: [0.52, 0.32, 0.45], en: [0.78, 0.95, -0.1], color: '#334155' });
    // Posnet en primer plano
    p.caja({ tam: [0.24, 0.18, 0.34], en: [0.38, 0.95, 0.25], color: '#0f172a' });
    p.caja({ tam: [0.18, 0.04, 0.16], en: [0.38, 1.13, 0.22], color: '#ff2d44', emite: '#ff2d44', fuerza: 2.4 });

    // Cartel rojo elevado ERROR DE RED sobre el posnet
    const texError = texturaPropia('posnet-error-red-40', null, [512, 220], (g, w, h) => {
      g.fillStyle = '#dc2626';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffffff';
      g.lineWidth = 14;
      g.strokeRect(12, 12, w - 24, h - 24);
      g.fillStyle = '#ffffff';
      g.font = '900 54px sans-serif';
      g.textAlign = 'center';
      g.fillText('ERROR DE RED', w / 2, 102);
      g.fillStyle = '#fef08a';
      g.font = '800 32px sans-serif';
      g.fillText('SIN TARJETAS · SIN PAGO', w / 2, 165);
    });
    p.cilindro({ radio: 0.04, alto: 1.0, en: [0.38, 0.95, 0.25], color: '#475569' });
    p.caja({ tam: [1.62, 0.74, 0.08], en: [0.38, 1.82, 0.22], color: '#7f1d1d' });
    p.plano({ tam: [1.55, 0.68], en: [0.38, 2.19, 0.28], textura: texError, color: '#ffffff' });
    p.luz({ en: [0.38, 2.0, 0.85], color: '#ff2d44', fuerza: 2.3, alcance: 7 });
    return p.fin();
  }
);

// 6 · Changuito de supermercado lleno
registrar(
  'changuito',
  { mundo: 'actual', desc: 'Carrito de supermercado lleno de compras.', op: { color: '#94a3b8' } },
  (o) => {
    const p = new Pieza('changuito');
    // Ruedas
    [[-0.32, -0.22], [0.32, -0.22], [-0.32, 0.22], [0.32, 0.22]].forEach(([x, z]) => {
      p.esfera({ radio: 0.08, en: [x, 0.08, z], color: '#1e293b' });
    });
    // Base y canasta
    p.caja({ tam: [0.88, 0.06, 0.56], en: [0, 0.16, 0], color: o.color });
    p.caja({ tam: [0.84, 0.48, 0.54], en: [0, 0.42, 0], color: '#cbd5e1' });
    // Manija roja
    p.cilindro({ radio: 0.035, alto: 0.58, en: [-0.46, 0.96, 0], rot: [90, 0, 0], color: '#ef4444' });
    p.cilindro({ radio: 0.025, alto: 0.52, en: [-0.44, 0.44, -0.25], color: '#64748b' });
    p.cilindro({ radio: 0.025, alto: 0.52, en: [-0.44, 0.44, 0.25], color: '#64748b' });
    // Compras asomando arriba
    p.caja({ tam: [0.28, 0.32, 0.24], en: [-0.15, 0.86, 0.05], color: '#f59e0b' });
    p.caja({ tam: [0.26, 0.36, 0.22], en: [0.16, 0.86, -0.06], color: '#22c55e' });
    p.esfera({ radio: 0.16, en: [0.05, 0.94, 0.12], color: '#ef4444' });
    return p.fin();
  }
);

// 7 · Avión comercial frenado en la pista
registrar(
  'avion_pista',
  { mundo: 'actual', desc: 'Avión comercial cel-shaded frenado en la pista.', op: { escalaBase: 1 } },
  (o) => {
    const p = new Pieza('avion_pista');
    const s = o.escalaBase;
    // Fuselaje a lo largo de X
    p.cilindro({ radio: 0.95 * s, radio2: 0.82 * s, alto: 7.4 * s, en: [0, 1.65 * s, 0], rot: [0, 0, 90], color: '#f8fafc', lados: 16 });
    // Nariz redondeada (+X)
    p.esfera({ radio: 0.88 * s, en: [3.6 * s, 1.65 * s, 0], color: '#f8fafc' });
    // Ventana cabina oscura
    p.caja({ tam: [0.7 * s, 0.36 * s, 1.05 * s], en: [3.25 * s, 1.9 * s, 0], color: '#1e293b' });
    // Franja azul lateral
    p.caja({ tam: [6.4 * s, 0.26 * s, 1.72 * s], en: [0.1 * s, 1.58 * s, 0], color: '#2563eb' });
    // Alas principales
    p.caja({ tam: [1.85 * s, 0.18 * s, 8.6 * s], en: [0.4 * s, 1.35 * s, 0], color: '#e2e8f0' });
    // Turbinas bajo las alas
    p.cilindro({ radio: 0.34 * s, alto: 1.25 * s, en: [0.8 * s, 0.98 * s, 2.2 * s], rot: [0, 0, 90], color: '#475569' });
    p.cilindro({ radio: 0.34 * s, alto: 1.25 * s, en: [0.8 * s, 0.98 * s, -2.2 * s], rot: [0, 0, 90], color: '#475569' });
    // Cola vertical roja
    p.caja({ tam: [1.35 * s, 2.2 * s, 0.22 * s], en: [-3.1 * s, 2.0 * s, 0], color: '#dc2626' });
    // Tren de aterrizaje
    p.cilindro({ radio: 0.12 * s, alto: 0.95 * s, en: [2.4 * s, 0, 0], color: '#1e293b' });
    p.cilindro({ radio: 0.14 * s, alto: 0.95 * s, en: [-0.2 * s, 0, 1.1 * s], color: '#1e293b' });
    p.cilindro({ radio: 0.14 * s, alto: 0.95 * s, en: [-0.2 * s, 0, -1.1 * s], color: '#1e293b' });
    // Luz roja de alerta en la nariz
    p.esfera({ radio: 0.2 * s, en: [4.35 * s, 1.65 * s, 0], color: '#ff2d44', emite: '#ff2d44', fuerza: 2.5 });
    return p.fin();
  }
);

// 8 · Cartel financiero gigante -$1.000.000.000 cayendo en picada roja
registrar(
  'cartel_bolsa',
  { mundo: 'actual', desc: 'Pantalla gigante roja de desplome financiero.', op: { ancho: 3.4, alto: 1.8 } },
  (o) => {
    const p = new Pieza('cartel_bolsa');
    const t = texturaPropia('cartel-bolsa-crash-40', null, [640, 340], (g, w, h) => {
      g.fillStyle = '#14080d';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ff2d44';
      g.lineWidth = 14;
      g.strokeRect(10, 10, w - 20, h - 20);

      // Grilla de fondo roja tenue
      g.strokeStyle = 'rgba(255, 45, 68, 0.22)';
      g.lineWidth = 3;
      for (let y = 60; y < h - 40; y += 55) {
        g.beginPath();
        g.moveTo(24, y);
        g.lineTo(w - 24, y);
        g.stroke();
      }

      // Línea cayendo en picada
      g.strokeStyle = '#ff2d44';
      g.lineWidth = 16;
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(45, 90);
      g.lineTo(155, 118);
      g.lineTo(245, 95);
      g.lineTo(350, 195);
      g.lineTo(445, 175);
      g.lineTo(585, 295);
      g.stroke();

      // Texto -$1.000.000.000
      g.fillStyle = '#ff3b4f';
      g.font = '900 66px sans-serif';
      g.textAlign = 'center';
      g.fillText('-$1.000.000.000', w / 2, 92);

      g.fillStyle = '#fca5a5';
      g.font = '800 32px sans-serif';
      g.fillText('MERCADOS SIN CONEXIÓN', w / 2, 314);
    });
    p.caja({ tam: [o.ancho, o.alto, 0.16], en: [0, 0, 0], color: '#0f172a' });
    p.plano({ tam: [o.ancho * 0.95, o.alto * 0.94], en: [0, o.alto * 0.5, 0.1], textura: t, color: '#ffffff' });
    p.luz({ en: [0, o.alto * 0.5, 1.0], color: '#ff2d44', fuerza: 2.6, alcance: 9 });
    return p.fin();
  }
);

// 9 · Burbuja 3D de notificación lloviendo al amanecer
registrar(
  'notificacion_burbuja',
  { mundo: 'actual', desc: 'Burbuja flotante de notificación móvil con contador rojo.', op: { tam: 0.62, texto: '99+', color: '#22c55e' } },
  (o) => {
    const p = new Pieza('notificacion_burbuja');
    const t = texturaPropia(`notif-40-${o.texto}-${o.color}`, null, [256, 160], (g, w, h) => {
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#0f172a';
      g.lineWidth = 14;
      g.strokeRect(8, 8, w - 16, h - 16);

      g.fillStyle = o.color;
      g.fillRect(24, 34, 72, 92);
      g.fillStyle = '#0f172a';
      g.fillRect(114, 48, 110, 22);
      g.fillStyle = '#64748b';
      g.fillRect(114, 88, 82, 18);

      // Badge rojo 99+
      g.fillStyle = '#ef4444';
      g.beginPath();
      g.arc(w - 38, 38, 30, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = '900 24px sans-serif';
      g.textAlign = 'center';
      g.fillText(o.texto, w - 38, 46);
    });
    p.caja({ tam: [o.tam * 1.4, o.tam * 0.88, 0.1], en: [0, 0, 0], color: '#0f172a' });
    p.plano({ tam: [o.tam * 1.34, o.tam * 0.82], en: [0, o.tam * 0.44, 0.07], textura: t, color: '#ffffff' });
    return p.fin();
  }
);
