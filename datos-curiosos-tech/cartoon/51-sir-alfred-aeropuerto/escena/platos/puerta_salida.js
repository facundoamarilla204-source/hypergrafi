// Plató 4: Puerta de salida abierta vs. el banco rojo — el giro psicológico (Acto 5)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9.0, fondo: 12, alto: 5.4, sombra: true,
    pared: { tipo: 'enlucido', color: '#e6dfd3', metros: 2.5 },
    suelo: { tipo: 'baldosa', color: '#cbd5e1', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#f4f0e8', metros: 2.5 },
    zocalo: { tipo: 'madera', color: '#64748b', metros: 1.2 }, zocaloAlto: 0.6,
    huecos: [{ pared: 'fondo', x: 1.2, y: 0, ancho: 1.2, alto: 2.2 }],
  },
  marcas: {
    mehran: [-0.85, 0, -3.5],
    abogado: [0.95, 0, -3.5],
  },
  piezas: [
    ['sofa', { en: [-1.6, 0, -4.6], gira: 18, ancho: 1.9, color: '#dc2626', cojines: 2, patas: '#1e293b' }],
    ['puerta_oficina', { en: [1.2, 0, -5.9], color: '#38a1e8', abierta: 55 }],
    ['senal', { en: [2.4, 0, -5.2], tipo: 'cartel', texto: 'SALIDA' }],
    ['planta', { en: [-3.2, 0, -5.2], alto: 1.2, color: '#2fa866', maceta: '#475569' }],
  ],
  banco: { centro: [0, 1.4, -3.8], amplitud: 10 },
};
