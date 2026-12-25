// Piezas 3D cel-shaded navideñas para «¿Por qué la Navidad es roja?»
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

// 1 · Árbol de Navidad con esferas de colores, estrella brillante y regalos
registrar(
  'arbol_navidad',
  { mundo: 'comun', desc: 'Árbol de Navidad iluminado con esferas, estrella y regalos.', op: { alto: 3.6 } },
  (o) => {
    const p = new Pieza('arbol_navidad');
    const s = o.alto / 3.6;
    // Tronco
    p.cilindro({ radio: 0.22 * s, radio2: 0.18 * s, alto: 0.65 * s, en: [0, 0, 0], color: '#6b3e26' });
    // 3 niveles de copa cónica
    p.cilindro({ radio: 1.35 * s, radio2: 0.25 * s, alto: 1.35 * s, en: [0, 0.55 * s, 0], color: '#1f7a3d', lados: 10 });
    p.cilindro({ radio: 1.05 * s, radio2: 0.18 * s, alto: 1.2 * s, en: [0, 1.45 * s, 0], color: '#248c46', lados: 10 });
    p.cilindro({ radio: 0.72 * s, radio2: 0.02 * s, alto: 1.05 * s, en: [0, 2.3 * s, 0], color: '#2ba052', lados: 10 });
    // Estrella dorada arriba
    p.esfera({ radio: 0.22 * s, en: [0, 3.45 * s, 0], color: '#ffe066', emite: '#ffd23f', fuerza: 2.2 });
    // Esferas navideñas brillantes
    const colores = ['#e63946', '#ffd23f', '#38bdf8', '#ff6b4a', '#ffffff'];
    const anillos = [
      { y: 0.95 * s, r: 1.08 * s, n: 6 },
      { y: 1.8 * s, r: 0.78 * s, n: 5 },
      { y: 2.55 * s, r: 0.45 * s, n: 4 },
    ];
    let idx = 0;
    for (const a of anillos) {
      for (let i = 0; i < a.n; i++) {
        const ang = (i / a.n) * Math.PI * 2 + a.y;
        const c = colores[idx++ % colores.length];
        p.esfera({
          radio: 0.11 * s,
          en: [Math.cos(ang) * a.r, a.y, Math.sin(ang) * a.r],
          color: c,
          emite: c,
          fuerza: 1.5,
        });
      }
    }
    // Regalos al pie
    p.caja({ tam: [0.55 * s, 0.45 * s, 0.55 * s], en: [-0.85 * s, 0, 0.75 * s], gira: 18, color: '#e63946' });
    p.caja({ tam: [0.48 * s, 0.38 * s, 0.48 * s], en: [0.75 * s, 0, 0.8 * s], gira: -22, color: '#2b7de9' });
    p.caja({ tam: [0.42 * s, 0.52 * s, 0.42 * s], en: [0.15 * s, 0, 1.05 * s], gira: 8, color: '#f2c230' });
    p.luz({ en: [0, 2.2 * s, 1.2 * s], color: '#ffe29a', fuerza: 2.2, alcance: 9 });
    return p.fin();
  }
);

// 2 · Botella roja brillante gigante (estilo refresco clásico sin marcas registradas)
registrar(
  'botella_roja',
  { mundo: 'comun', desc: 'Botella roja brillante gigante de refresco.', op: { alto: 2.5 } },
  (o) => {
    const p = new Pieza('botella_roja');
    const s = o.alto / 2.5;
    // Cuerpo con torno clásico con cintura
    p.torno({
      perfil: [
        [0.0, 0.0],
        [0.44 * s, 0.0],
        [0.46 * s, 0.35 * s],
        [0.39 * s, 0.95 * s],
        [0.48 * s, 1.45 * s],
        [0.38 * s, 1.85 * s],
        [0.2 * s, 2.25 * s],
        [0.21 * s, 2.42 * s],
        [0.0, 2.42 * s],
      ],
      lados: 20,
      color: '#d91e2a',
    });
    // Etiqueta blanca envolvente
    p.cilindro({
      radio: 0.475 * s,
      radio2: 0.44 * s,
      alto: 0.5 * s,
      en: [0, 1.0 * s, 0],
      color: '#fff8f0',
      lados: 20,
    });
    // Tapa metálica
    p.cilindro({
      radio: 0.23 * s,
      radio2: 0.22 * s,
      alto: 0.14 * s,
      en: [0, 2.4 * s, 0],
      color: '#e5e7eb',
      lados: 16,
    });
    p.luz({ en: [0, 1.3 * s, 0.9 * s], color: '#ff6b6b', fuerza: 1.8, alcance: 7 });
    return p.fin();
  }
);

function dibujarSantaCartel(g, w, h, { titulo, subtitulo, fondo, marco, vintage = false }) {
  g.fillStyle = fondo;
  g.fillRect(0, 0, w, h);

  // Marco decorativo
  g.strokeStyle = marco;
  g.lineWidth = 18;
  g.strokeRect(20, 20, w - 40, h - 40);

  // Encabezado
  g.fillStyle = vintage ? '#2b1f16' : '#fff8ec';
  g.font = '900 56px sans-serif';
  g.textAlign = 'center';
  g.fillText(titulo, w / 2, 102);

  if (subtitulo) {
    g.fillStyle = vintage ? '#8c2d19' : '#ffd23f';
    g.font = '800 32px sans-serif';
    g.fillText(subtitulo, w / 2, 148);
  }

  // Halo detrás de Santa
  const cx = w / 2;
  const cy = h * 0.56;
  g.beginPath();
  g.arc(cx, cy, 145, 0, Math.PI * 2);
  g.fillStyle = vintage ? '#efe1c2' : 'rgba(255, 226, 138, 0.25)';
  g.fill();

  // Cuerpo rojo brillante de Santa
  g.fillStyle = '#e01e2b';
  g.strokeStyle = '#111118';
  g.lineWidth = 10;
  g.beginPath();
  g.roundRect(cx - 95, cy + 20, 190, 190, 42);
  g.fill();
  g.stroke();

  // Cinturón negro con hebilla dorada
  g.fillStyle = '#14141c';
  g.fillRect(cx - 95, cy + 118, 190, 32);
  g.fillStyle = '#f6c32c';
  g.fillRect(cx - 28, cy + 112, 56, 44);
  g.fillStyle = '#14141c';
  g.fillRect(cx - 12, cy + 124, 24, 20);

  // Cabeza blanca cartoon
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(cx, cy - 45, 76, 0, Math.PI * 2);
  g.fill();
  g.stroke();

  // Barba blanca mullida
  g.fillStyle = '#f8f9fc';
  g.beginPath();
  g.arc(cx, cy + 12, 68, 0, Math.PI);
  g.fill();
  g.stroke();

  // Gorro rojo con pompón
  g.fillStyle = '#e01e2b';
  g.beginPath();
  g.moveTo(cx - 72, cy - 86);
  g.lineTo(cx + 10, cy - 178);
  g.lineTo(cx + 76, cy - 86);
  g.closePath();
  g.fill();
  g.stroke();

  // Borde blanco del gorro y pompón
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.roundRect(cx - 82, cy - 102, 164, 28, 14);
  g.fill();
  g.stroke();
  g.beginPath();
  g.arc(cx + 14, cy - 180, 20, 0, Math.PI * 2);
  g.fill();
  g.stroke();

  // Ojos alegres y sonrisa
  g.fillStyle = '#14141c';
  g.beginPath();
  g.arc(cx - 24, cy - 58, 9, 0, Math.PI * 2);
  g.arc(cx + 24, cy - 58, 9, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.arc(cx, cy - 28, 22, 0.1 * Math.PI, 0.9 * Math.PI);
  g.lineWidth = 7;
  g.stroke();
}

// 3 · Revista / portada vintage de 1880 con Santa ya vestido de rojo
registrar(
  'revista_1880',
  { mundo: 'comun', desc: 'Portada gigante de revista de 1880 con Papá Noel rojo.', op: { ancho: 1.7, alto: 2.3 } },
  (o) => {
    const p = new Pieza('revista_1880');
    const tPortada = texturaPropia('revista-santa-1880', null, 512, (g, w, h) => {
      dibujarSantaCartel(g, w, h, {
        titulo: 'EDICIÓN 1880',
        subtitulo: 'NAVIDAD ILUSTRADA',
        fondo: '#f2e4c4',
        marco: '#6b4226',
        vintage: true,
      });
    });
    // Atril de madera detrás
    p.caja({ tam: [o.ancho + 0.16, o.alto + 0.16, 0.12], en: [0, 0.35, -0.07], color: '#7a4b2a' });
    p.caja({ tam: [0.14, 0.6, 0.14], en: [-o.ancho * 0.35, 0, -0.07], color: '#5c361c' });
    p.caja({ tam: [0.14, 0.6, 0.14], en: [o.ancho * 0.35, 0, -0.07], color: '#5c361c' });
    // Portada impresa nítida (sin emisión blanca que la queme)
    p.plano({
      tam: [o.ancho, o.alto],
      en: [0, 0.35 + o.alto / 2, 0.02],
      textura: tPortada,
      color: '#ffffff',
    });
    return p.fin();
  }
);

// 4 · Caballete de ilustrador de 1931 con lienzo del Santa rojo
registrar(
  'caballete_1931',
  { mundo: 'comun', desc: 'Caballete de madera de 1931 con lienzo de Papá Noel.', op: { escalaLienzo: 1 } },
  (o) => {
    const p = new Pieza('caballete_1931');
    const s = o.escalaLienzo;
    const tLienzo = texturaPropia('lienzo-santa-1931', null, 512, (g, w, h) => {
      dibujarSantaCartel(g, w, h, {
        titulo: 'BOCETO 1931',
        subtitulo: 'ROJO BRILLANTE',
        fondo: '#1d2d50',
        marco: '#f2c230',
        vintage: false,
      });
    });
    // Patas del caballete (detrás del lienzo)
    p.caja({ tam: [0.1, 2.3, 0.1], en: [-0.55, 0, -0.02], gira: [0, 0, -10], color: '#8a5a33' });
    p.caja({ tam: [0.1, 2.3, 0.1], en: [0.55, 0, -0.02], gira: [0, 0, 10], color: '#8a5a33' });
    p.caja({ tam: [0.1, 2.2, 0.1], en: [0, 0, -0.68], gira: [-22, 0, 0], color: '#6b4226' });
    // Repisa
    p.caja({ tam: [1.45 * s, 0.08, 0.22], en: [0, 0.95, 0.14], color: '#a56c3a' });
    // Lienzo al frente de las patas
    p.caja({ tam: [1.26 * s, 1.56 * s, 0.06], en: [0, 1.0, 0.12], color: '#f5efe2' });
    p.plano({
      tam: [1.18 * s, 1.48 * s],
      en: [0, 1.0 + 0.78 * s, 0.17],
      textura: tLienzo,
      color: '#ffffff',
    });
    return p.fin();
  }
);

// 5 · Cartel gigante luminoso de calle con el Papá Noel oficial
registrar(
  'cartel_santa',
  { mundo: 'comun', desc: 'Cartel luminoso urbano del Papá Noel rojo oficial.', op: { ancho: 2.6, alto: 3.2, postes: true } },
  (o) => {
    const p = new Pieza('cartel_santa');
    const tCartel = texturaPropia('cartel-santa-oficial', null, 512, (g, w, h) => {
      dibujarSantaCartel(g, w, h, {
        titulo: '¡FELIZ NAVIDAD!',
        subtitulo: 'EDICIÓN ESPECIAL',
        fondo: '#132448',
        marco: '#ffd23f',
        vintage: false,
      });
    });
    const baseY = o.postes ? 1.5 : 0;
    if (o.postes) {
      p.cilindro({ radio: 0.12, alto: 1.8, en: [-o.ancho * 0.34, 0, 0], color: '#2f3545' });
      p.cilindro({ radio: 0.12, alto: 1.8, en: [o.ancho * 0.34, 0, 0], color: '#2f3545' });
    }
    p.caja({ tam: [o.ancho + 0.22, o.alto + 0.22, 0.18], en: [0, baseY, 0], color: '#f2c230' });
    p.plano({
      tam: [o.ancho, o.alto],
      en: [0, baseY + o.alto / 2 + 0.11, 0.11],
      textura: tCartel,
      color: '#ffffff',
    });
    // Pequeño foco arriba del cartel para que brille en la noche sin quemar la imagen
    p.luz({ en: [0, baseY + o.alto + 0.35, 1.4], color: '#fff2cc', fuerza: 1.4, alcance: 6 });
    return p.fin();
  }
);
