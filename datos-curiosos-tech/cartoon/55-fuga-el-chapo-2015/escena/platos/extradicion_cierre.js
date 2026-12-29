// Plató 6: Recaptura en enero de 2016 y extradición (Acto 7 — Cierre)
export default {
  luz: {
    base: 'noche',
    cielo: { arriba: '#071326', medio: '#132a4f', horizonte: '#2c4c7c', disco: '#e2e8f0', tamDisco: 1.8, halo: 0.45, estrellas: 0.35 },
    grado: { exposicion: 1.12, saturacion: 1.16, contraste: 1.12, vineta: 0.28, resplandor: 0.68 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'hormigon', color: '#475569', metros: 3.0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 22, base: -2, color: '#1b2e4d', bruma: 0.42, luces: true, encendidas: 0.4 },
  ],
  marcas: {
    preso: [0.0, 0, -3.3],
    guardia: [-1.1, 0, -3.4],
    detective: [1.1, 0, -3.4],
  },
  piezas: [
    ['coche', { en: [3.6, 0, -7.2], gira: 165, color: '#1e293b', techo: 'sirena', faros: true, luz: true }],
    ['cartel', { en: [-2.4, 0, -5.5], gira: 18, texto: 'ENE 2016 · RECAPTURA', fondo: '#dc2626', colorTexto: '#fff7e0', alto: 2.3 }],
    ['farola', { en: [-2.9, 0, -2.2], luz: true, color: '#1e293b', colorLuz: '#ffd9a0', fuerza: 2.8 }],
    ['farola', { en: [2.9, 0, -2.2], luz: true, color: '#1e293b', colorLuz: '#ffd9a0', fuerza: 2.8 }],
  ],
  banco: { centro: [0, 1.5, -4.0], amplitud: 12 },
};
