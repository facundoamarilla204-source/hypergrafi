// Plató 2: Interior de la Terminal 1 de Charles de Gaulle (Acto 2 y Acto 4 — vida cotidiana y el banco rojo)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 10, fondo: 13, alto: 5.8, sombra: true,
    pared: { tipo: 'hormigon', color: '#dce2eb', metros: 2.8 },
    suelo: { tipo: 'baldosa', color: '#cfd6e3', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#eef2f7', metros: 2.5 },
    zocalo: { tipo: 'hormigon', color: '#94a3b8', metros: 1.2 }, zocaloAlto: 0.55,
  },
  marcas: {
    mehran: [-0.25, 0, -3.5],
    empleada: [1.25, 0, -3.4],
    viajero: [-1.65, 0, -3.1],
  },
  piezas: [
    // Banco rojo icónico de Sir Alfred
    ['sofa', { en: [-0.25, 0, -4.4], ancho: 2.4, color: '#dc2626', cojines: 3, patas: '#1e293b' }],
    // Tablero gigante de vuelos en la pared del fondo
    ['monitor_pared', { en: [0, 2.75, -6.3], ancho: 3.1, alto: 1.45, pantalla: 'tabla', texto: 'PARIS CDG · T1', acento: '#f2c230', fondo: '#0b1c36', luz: true, colorLuz: '#93c5fd', fuerza: 1.4 }],
    ['maquina_vending', { en: [-3.4, 0, -5.5], color: '#1e3a6e', texto: 'CAFE' }],
    ['planta', { en: [3.2, 0, -5.2], alto: 1.3, color: '#2fa866', maceta: '#475569' }],
    ['fardo', { en: [-1.95, 0, -4.4], n: 3, color: '#52525b' }],
    ['columna', { en: [-4.2, 0, -4.5], alto: 5.5, color: '#cbd5e1' }],
    ['columna', { en: [4.2, 0, -4.5], alto: 5.5, color: '#cbd5e1' }],
  ],
  banco: { centro: [0, 1.5, -4.0], amplitud: 11 },
};
