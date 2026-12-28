// Piezas 3D cel-shaded para «¿Por qué recordás mejor lo viejo que lo reciente?»
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

// 1 · Caja brillante dorada de recuerdo antiguo ("1985" o "1980")
registrar(
  'caja_recuerdo',
  { mundo: 'comun', desc: 'Caja dorada brillante de recuerdo antiguo con etiqueta de año.', op: { texto: '1985', tam: 1.0, luz: true } },
  (o) => {
    const p = new Pieza('caja_recuerdo');
    const s = o.tam;
    const tLabel = texturaPropia(`caja-recuerdo-${o.texto}`, null, 256, (g, w, h) => {
      g.fillStyle = '#fff5d6';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#0d0a12';
      g.lineWidth = 10;
      g.strokeRect(10, 10, w - 20, h - 20);
      g.fillStyle = '#b45309';
      g.font = '900 84px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(o.texto, w / 2, h / 2 + 4);
    });
    // Cuerpo de caja dorada cálida
    p.caja({ tam: [1.1 * s, 0.85 * s, 0.85 * s], en: [0, 0, 0], color: '#eab308' });
    // Tapa ligeramente más ancha
    p.caja({ tam: [1.18 * s, 0.16 * s, 0.92 * s], en: [0, 0.8 * s, 0], color: '#fbbf24' });
    // Etiqueta frontal nítida
    p.plano({ tam: [0.8 * s, 0.42 * s], en: [0, 0.42 * s, 0.44 * s], textura: tLabel, color: '#ffffff' });
    if (o.luz) {
      p.luz({ en: [0, 0.9 * s, 0.9 * s], color: '#fbbf24', fuerza: 2.0, alcance: 6 });
    }
    return p.fin();
  }
);

// 2 · Disco de vinilo retro brillante sobre soporte (Escena 3)
registrar(
  'vinilo_retro',
  { mundo: 'comun', desc: 'Disco de vinilo clásico gigante en soporte dorado.', op: { radio: 0.72 } },
  (o) => {
    const p = new Pieza('vinilo_retro');
    const r = o.radio;
    p.cilindro({ radio: r, alto: 0.06, en: [0, r + 0.12, 0], gira: [90, 0, 0], centro: true, color: '#1e202c', lados: 24 });
    p.cilindro({ radio: r * 0.36, alto: 0.08, en: [0, r + 0.12, 0], gira: [90, 0, 0], centro: true, color: '#fbbf24', lados: 20 });
    p.cilindro({ radio: r * 0.08, alto: 0.1, en: [0, r + 0.12, 0], gira: [90, 0, 0], centro: true, color: '#0d0a12', lados: 12 });
    p.caja({ tam: [0.6, 0.14, 0.3], en: [0, 0, 0], color: '#8a5a33' });
    return p.fin();
  }
);

// 3 · Autopista neuronal dorada luminosa (Escena 3)
registrar(
  'autopista_neuronal',
  { mundo: 'comun', desc: 'Autopista luminosa dorada con bordes brillantes.', op: { largo: 26, ancho: 3.4 } },
  (o) => {
    const p = new Pieza('autopista_neuronal');
    p.caja({ tam: [o.ancho, 0.08, o.largo], en: [0, 0, 0], color: '#2b2440' });
    // Bordes luminosos dorados
    p.caja({ tam: [0.16, 0.14, o.largo], en: [-o.ancho / 2, 0.04, 0], color: '#fde68a', emite: '#fbbf24', fuerza: 2.0 });
    p.caja({ tam: [0.16, 0.14, o.largo], en: [o.ancho / 2, 0.04, 0], color: '#fde68a', emite: '#fbbf24', fuerza: 2.0 });
    // Rayas centrales doradas
    for (let z = -o.largo / 2 + 1.5; z < o.largo / 2 - 1; z += 2.6) {
      p.caja({ tam: [0.14, 0.11, 1.2], en: [0, 0.03, z], color: '#fff3c4', emite: '#fbbf24', fuerza: 1.8 });
    }
    return p.fin();
  }
);

// 4 · Estantería cerebral con carpetas nuevas en rojo tenue y cajas viejas doradas firmes (Escena 5)
registrar(
  'archivo_cerebral',
  { mundo: 'comun', desc: 'Estantería de memoria con cajas viejas doradas y carpetas nuevas rojas.', op: { ancho: 3.6 } },
  (o) => {
    const p = new Pieza('archivo_cerebral');
    // Marco oscuro de estantería
    p.caja({ tam: [o.ancho, 3.0, 0.45], en: [0, 0, -0.25], color: '#262b3d' });
    for (const y of [0.08, 1.0, 1.92, 2.85]) {
      p.caja({ tam: [o.ancho, 0.1, 0.65], en: [0, y, 0], color: '#3b4259' });
    }
    // Estantes inferiores y medios: cajas antiguas doradas brillantes (firmes)
    const oldXs = [-1.25, -0.42, 0.42, 1.25];
    for (const x of oldXs) {
      p.caja({ tam: [0.68, 0.62, 0.48], en: [x, 0.18, 0.02], color: '#eab308', emite: '#fbbf24', fuerza: 1.15 });
      p.caja({ tam: [0.68, 0.62, 0.48], en: [x, 1.1, 0.02], color: '#f59e0b', emite: '#fbbf24', fuerza: 1.15 });
    }
    // Estante superior: carpetas nuevas parpadeando en rojo tenue
    const rojoGrp = p.parte('nuevas', { en: [0, 2.02, 0.04] });
    for (const x of [-1.2, -0.4, 0.4, 1.2]) {
      rojoGrp.caja({ tam: [0.55, 0.64, 0.36], en: [x, 0, 0], color: '#991b1b', emite: '#ef4444', fuerza: 1.5 });
    }
    p.luz({ en: [0, 1.2, 1.2], color: '#fbbf24', fuerza: 2.0, alcance: 7 });
    p.anima((t, g) => {
      const n = g.userData.partes.nuevas;
      if (n) n.visible = Math.sin(t * 7.5) > -0.35;
    });
    return p.fin();
  }
);

// 5 · Foto vieja en marco con cinta adhesiva y tijera editándola (Escena 6)
registrar(
  'foto_recuerdo',
  { mundo: 'comun', desc: 'Foto vintage gigante con cinta adhesiva y tijeras cómic.', op: { ancho: 2.0, alto: 2.2 } },
  (o) => {
    const p = new Pieza('foto_recuerdo');
    const tFoto = texturaPropia('foto-recuerdo-1985', null, 512, (g, w, h) => {
      g.fillStyle = '#fff9ee';
      g.fillRect(0, 0, w, h);
      // Marco polaroid
      g.fillStyle = '#f5d799';
      g.fillRect(36, 36, w - 72, h - 140);
      // Sol cálido y auto clásico dibujado
      g.fillStyle = '#fbbf24';
      g.beginPath();
      g.arc(370, 120, 48, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#38bdf8';
      g.fillRect(36, 260, w - 72, 112);
      // Stickman feliz en la foto
      g.strokeStyle = '#0d0a12';
      g.lineWidth = 12;
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(210, 185, 42, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.beginPath();
      g.moveTo(210, 227);
      g.lineTo(210, 325);
      g.stroke();
      // Texto polaroid abajo
      g.fillStyle = '#3f2e1e';
      g.font = '900 42px sans-serif';
      g.textAlign = 'center';
      g.fillText('VERANO 1985', w / 2, h - 46);
    });
    // Soporte
    p.caja({ tam: [o.ancho + 0.14, o.alto + 0.14, 0.1], en: [0, 0.4, -0.06], color: '#5c402c' });
    p.plano({ tam: [o.ancho, o.alto], en: [0, 0.4 + o.alto / 2, 0.02], textura: tFoto, color: '#ffffff' });
    // Cinta adhesiva semitransparente amarilla en esquina superior
    p.caja({ tam: [0.55, 0.18, 0.04], en: [-0.65, 0.4 + o.alto - 0.1, 0.06], gira: [0, 0, -28], color: '#fde68a' });
    p.caja({ tam: [0.55, 0.18, 0.04], en: [0.68, 0.4 + o.alto - 0.15, 0.06], gira: [0, 0, 24], color: '#fde68a' });
    return p.fin();
  }
);
