// Plató 4: Casa a medio construir fuera del penal (Acto 5 — Planos exactos y obra subterránea)
export default {
  luz: {
    base: 'noche',
    cielo: { arriba: '#071326', medio: '#132a4f', horizonte: '#2c4c7c', disco: '#e2e8f0', tamDisco: 1.9, halo: 0.45, estrellas: 0.35 },
    grado: { exposicion: 1.12, saturacion: 1.15, contraste: 1.1, vineta: 0.26, resplandor: 0.65 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'tierra', color: '#6e5840', metros: 3.2 },
  fondos: [
    { tipo: 'montanas', distancia: 220, alto: 52, base: -3, color: '#1a2d4f', bruma: 0.45 },
  ],
  marcas: {
    detective: [-0.65, 0, -3.15],
    ingeniero: [0.9, 0, -3.25],
  },
  piezas: [
    ['caja', { en: [-1.7, 0, -4.3], tam: 0.9, tipo: 'madera' }],
    ['saco', { en: [1.65, 0, -4.2], alto: 0.82, color: '#c9ab78' }],
    ['escalera_mano', { en: [0.1, 0, -4.5], alto: 2.8, ancho: 0.55, inclina: 12, color: '#b98a55' }],
    ['mesa_simple', { en: [0.1, 0, -2.6], ancho: 1.2, fondo: 0.65, alto: 0.74, color: '#8a5a34' }],
    ['contrato', { en: [0.1, 0.76, -2.6], ancho: 0.6, tumbado: true }],
    ['cartel', { en: [-2.4, 0, -5.3], gira: 18, texto: 'CASA EN OBRA · 1,5 KM', fondo: '#1e3a6e', colorTexto: '#fff7e0', alto: 2.3 }],
    ['farola', { en: [-2.8, 0, -2.3], luz: true, color: '#1e293b', colorLuz: '#ffd9a0', fuerza: 2.7 }],
    ['farola', { en: [2.8, 0, -2.3], luz: true, color: '#1e293b', colorLuz: '#ffd9a0', fuerza: 2.7 }],
  ],
  banco: { centro: [0, 1.5, -3.8], amplitud: 12 },
};
