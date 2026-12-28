// Piezas 3D cel-shaded para «¿De dónde salió el mito de las 7 vidas del gato?»
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

// 1 · Gato cartoon 3D cel-shaded súper expresivo (cabeza redonda, orejas, bigotes, cola y ojos)
registrar(
  'gato_cartoon',
  {
    mundo: 'comun',
    desc: 'Gato cartoon 3D expresivo con orejas puntiagudas, cola curva y ojos brillantes.',
    op: { color: '#f28c28', panza: '#fff3dc', escala: 1, emiteOjos: false, guiño: false },
  },
  (o) => {
    const p = new Pieza('gato_cartoon');
    const s = o.escala;
    const cuerpo = p.parte('cuerpo', { en: [0, 0, 0] });

    // Patas (4 cilindros ágiles)
    for (const [px, pz] of [[-0.18, 0.18], [0.18, 0.18], [-0.18, -0.18], [0.18, -0.18]]) {
      cuerpo.cilindro({ radio: 0.065 * s, alto: 0.34 * s, en: [px * s, 0, pz * s], color: o.color });
      cuerpo.esfera({ radio: 0.075 * s, en: [px * s, 0.05 * s, (pz + 0.04) * s], color: o.panza });
    }

    // Torso redondeado
    cuerpo.cilindro({ radio: 0.28 * s, radio2: 0.24 * s, alto: 0.56 * s, en: [0, 0.26 * s, 0], color: o.color, lados: 16 });
    cuerpo.esfera({ radio: 0.22 * s, en: [0, 0.52 * s, 0.14 * s], color: o.panza });

    // Cola curvada hacia arriba
    cuerpo.tubo({
      puntos: [
        [0, 0.38 * s, -0.24 * s],
        [0.14 * s, 0.62 * s, -0.45 * s],
        [0.32 * s, 0.95 * s, -0.38 * s],
        [0.24 * s, 1.18 * s, -0.22 * s],
      ],
      radio: 0.055 * s,
      color: o.color,
    });

    // Cabeza grande expresiva (estilo anim-cartoon)
    const cab = cuerpo.parte('cabeza', { en: [0, 0.98 * s, 0.08 * s] });
    cab.esfera({ radio: 0.36 * s, en: [0, 0, 0], color: o.color });
    // Hocico / mejillas claras
    cab.esfera({ radio: 0.16 * s, en: [0, -0.09 * s, 0.28 * s], color: o.panza });
    // Nariz rosa
    cab.esfera({ radio: 0.045 * s, en: [0, -0.02 * s, 0.38 * s], color: '#f472b6' });

    // Orejas puntiagudas con interior rosa
    cab.cilindro({ radio: 0.13 * s, radio2: 0.01 * s, alto: 0.28 * s, en: [-0.22 * s, 0.22 * s, 0], gira: [0, 0, 22], color: o.color, lados: 6 });
    cab.cilindro({ radio: 0.13 * s, radio2: 0.01 * s, alto: 0.28 * s, en: [0.22 * s, 0.22 * s, 0], gira: [0, 0, -22], color: o.color, lados: 6 });

    // Ojos grandes (brillantes en la noche si emiteOjos: true; entrecerrados si guiño: true)
    const ojoColor = o.emiteOjos ? '#fde047' : '#fbbf24';
    const ojoEmite = o.emiteOjos ? '#facc15' : undefined;
    const ojoFuerza = o.emiteOjos ? 2.4 : 0;
    if (o.guiño) {
      cab.caja({ tam: [0.16 * s, 0.035 * s, 0.05 * s], en: [-0.14 * s, 0.06 * s, 0.33 * s], color: '#0d0a12' });
      cab.caja({ tam: [0.16 * s, 0.035 * s, 0.05 * s], en: [0.14 * s, 0.06 * s, 0.33 * s], color: '#0d0a12' });
    } else {
      cab.esfera({ radio: 0.09 * s, en: [-0.14 * s, 0.06 * s, 0.3 * s], color: ojoColor, emite: ojoEmite, fuerza: ojoFuerza });
      cab.esfera({ radio: 0.09 * s, en: [0.14 * s, 0.06 * s, 0.3 * s], color: ojoColor, emite: ojoEmite, fuerza: ojoFuerza });
      cab.esfera({ radio: 0.045 * s, en: [-0.14 * s, 0.06 * s, 0.37 * s], color: '#0d0a12' });
      cab.esfera({ radio: 0.045 * s, en: [0.14 * s, 0.06 * s, 0.37 * s], color: '#0d0a12' });
    }

    // Bigotes oscuros a ambos lados
    for (const side of [-1, 1]) {
      cab.caja({ tam: [0.26 * s, 0.02 * s, 0.02 * s], en: [side * 0.28 * s, -0.05 * s, 0.32 * s], gira: [0, 0, side * 8], color: '#0d0a12' });
      cab.caja({ tam: [0.24 * s, 0.02 * s, 0.02 * s], en: [side * 0.28 * s, -0.11 * s, 0.32 * s], gira: [0, 0, -side * 8], color: '#0d0a12' });
    }

    return p.fin();
  }
);

// 2 · Muro de ladrillo de callejón de barrio
registrar(
  'muro_callejon',
  { mundo: 'comun', desc: 'Muro de ladrillo de barrio con remate de piedra.', op: { largo: 9, alto: 1.8 } },
  (o) => {
    const p = new Pieza('muro_callejon');
    p.caja({ tam: [o.largo, o.alto, 0.48], en: [0, 0, 0], textura: tex.ladrillo({ color: '#a84a38' }) });
    p.caja({ tam: [o.largo + 0.16, 0.14, 0.6], en: [0, o.alto, 0], color: '#cbd5e1' });
    return p.fin();
  }
);

// 3 · Balcón alto urbano (no gráfico, seguro y estilizado para Escena 6)
registrar(
  'balcon_alto',
  { mundo: 'comun', desc: 'Baranda de balcón alto urbano mirando a la ciudad.', op: { ancho: 4.8 } },
  (o) => {
    const p = new Pieza('balcon_alto');
    // Piso del balcón
    p.caja({ tam: [o.ancho, 0.25, 2.2], en: [0, 0, 0], color: '#94a3b8' });
    // Baranda metálica al frente (-Z)
    p.caja({ tam: [o.ancho, 0.08, 0.1], en: [0, 1.15, -1.0], color: '#1e293b' });
    for (let x = -o.ancho / 2 + 0.2; x <= o.ancho / 2 - 0.15; x += 0.38) {
      p.cilindro({ radio: 0.025, alto: 1.15, en: [x, 0.05, -1.0], color: '#334155' });
    }
    return p.fin();
  }
);

// 4 · Cartel cultural gigante ("7 VIDAS" vs "9 VIDAS")
registrar(
  'cartel_vidas',
  { mundo: 'comun', desc: 'Cartel luminoso cultural de 7 o 9 vidas.', op: { numero: '7', sub: 'ESPAÑOL / LATAM', fondo: '#1e3a8a', acento: '#fbbf24' } },
  (o) => {
    const p = new Pieza('cartel_vidas');
    const tCard = texturaPropia(`vidas-${o.numero}`, null, 512, (g, w, h) => {
      g.fillStyle = o.fondo;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = o.acento;
      g.lineWidth = 22;
      g.strokeRect(20, 20, w - 40, h - 40);
      g.fillStyle = o.acento;
      g.font = '900 220px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(o.numero, w / 2, h * 0.43);
      g.fillStyle = '#fff9f0';
      g.font = '900 56px sans-serif';
      g.fillText('VIDAS', w / 2, h * 0.72);
      g.fillStyle = '#cbd5e1';
      g.font = '800 30px sans-serif';
      g.fillText(o.sub, w / 2, h * 0.86);
    });
    p.caja({ tam: [1.9, 2.35, 0.14], en: [0, 0.5, -0.07], color: '#0d0a12' });
    p.plano({ tam: [1.78, 2.22], en: [0, 0.5 + 1.11, 0.02], textura: tCard, color: '#ffffff' });
    return p.fin();
  }
);
