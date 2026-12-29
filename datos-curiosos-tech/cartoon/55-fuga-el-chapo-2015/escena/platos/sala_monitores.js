// Plató 5: Sala de monitoreo del penal (Acto 6 — Demora de 30 minutos y complicidad interna)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.07, saturacion: 1.14, contraste: 1.1, vineta: 0.25, resplandor: 0.58 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.2, fondo: 11.0, alto: 4.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#334155', metros: 2.2 },
    suelo: { tipo: 'baldosa', color: '#1e293b', metros: 2.0 },
    techo: { tipo: 'hormigon', color: '#0f172a', metros: 2.0 },
  },
  marcas: {
    guardia: [-0.85, 0, -3.2],
    supervisor: [0.85, 0, -3.15],
  },
  piezas: [
    ['escritorio', { en: [0, 0, -2.35], ancho: 2.2, fondo: 0.8, alto: 0.76, color: '#475569', patas: '#1e293b' }],
    ['ordenador', { en: [-0.55, 0.76, -2.35], pantalla: 'tabla', texto: 'CAM 01', acento: '#dc2626', fondo: '#0b1c36', luz: true }],
    ['ordenador', { en: [0.55, 0.76, -2.35], pantalla: 'grafica', texto: 'ALERTA', acento: '#f2c230', fondo: '#0b1c36', luz: true }],
    ['monitor_pared', { en: [0, 2.75, -5.35], ancho: 3.3, alto: 1.35, pantalla: 'texto', texto: 'ALERTA ROJA · +30 MIN', acento: '#dc2626', fondo: '#0b1c36', luz: true, colorLuz: '#fca5a5', fuerza: 1.4 }],
    ['reloj_pared', { en: [2.6, 3.0, -5.35], radio: 0.36, hora: 21.35, anda: true, velocidad: 12 }],
    ['rack', { en: [-3.0, 0, -4.7], alto: 2.1, luz: true, colorLuz: '#38a1e8' }],
    ['lampara', { en: [0, 4.7, -3.0], tipo: 'techo', alto: 0.9, color: '#dc2626', luz: true, colorLuz: '#ffe2a8', fuerza: 1.9 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
