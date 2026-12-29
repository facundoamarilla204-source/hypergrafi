// Plató 2: Corredor de máxima seguridad con 10 capas (Acto 2 — Febrero 2003, bóveda impenetrable)
export default {
  luz: {
    base: 'interior_frio',
    grado: { exposicion: 1.06, saturacion: 1.14, contraste: 1.1, vineta: 0.26, resplandor: 0.6 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.2, fondo: 11.0, alto: 4.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#475569', metros: 2.2 },
    suelo: { tipo: 'baldosa', color: '#334155', metros: 2.0 },
    techo: { tipo: 'hormigon', color: '#1e293b', metros: 2.0 },
  },
  marcas: {
    guardia: [-0.85, 0, -3.2],
  },
  piezas: [
    ['camara_acorazada', { en: [0.4, 0, -5.1], ancho: 5.0, alto: 4.0, abierta: 0, oro: false }],
    ['camara_seguridad', { en: [-2.4, 3.3, -5.3], inclinacion: 25, lado: 15 }],
    ['camara_seguridad', { en: [2.4, 3.3, -5.3], inclinacion: 25, lado: -15 }],
    ['monitor_pared', { en: [0, 3.15, -5.35], ancho: 3.2, alto: 1.2, pantalla: 'texto', texto: '10 CAPAS DE SEGURIDAD', acento: '#dc2626', fondo: '#0b1c36', luz: true, colorLuz: '#fca5a5', fuerza: 1.4 }],
    ['rack', { en: [-3.1, 0, -4.6], alto: 2.2, luz: true, colorLuz: '#38a1e8' }],
    ['lampara', { en: [0, 4.7, -3.0], tipo: 'techo', alto: 0.9, color: '#dc2626', luz: true, colorLuz: '#ffe2a8', fuerza: 1.9 }],
  ],
  banco: { centro: [0, 1.5, -3.6], amplitud: 10 },
};
