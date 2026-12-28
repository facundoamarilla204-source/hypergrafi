// Plató 6: Escenario institucional diurno explicando la Ley de Acefalía (salto por el Congreso)
export default {
  luz: {
    base: 'dia',
    cielo: { arriba: '#2468c8', medio: '#5da4eb', horizonte: '#d6eafc', disco: '#fff4d2', tamDisco: 2.5, halo: 0.4 },
    grado: { exposicion: 1.02, saturacion: 1.14, contraste: 1.06, vineta: 0.16, resplandor: 0.5 },
  },
  cielo: { nubes: 9 },
  suelo: { tipo: 'baldosa', color: '#cfd6e3', metros: 2.6 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 22, base: -2, color: '#6b8cc2', bruma: 0.45 },
  ],
  marcas: {
    senado: [-1.15, 0, -3.5],
    diputados: [0.0, 0, -3.9],
    asamblea: [1.15, 0, -3.5],
  },
  piezas: [
    ['pizarra', { en: [0, 0, -5.8], ancho: 2.6, alto: 1.4, texto: 'LEY DE ACEFALIA', pie: true, marco: '#1e3a6e' }],
    ['balanza', { en: [0, 0.76, -2.8], alto: 0.85, color: '#d8961a', inclina: 0, oro: true }],
    ['escritorio', { en: [0, 0, -2.8], ancho: 1.3, fondo: 0.7, color: '#8f5a30' }],
    ['estandarte', { en: [-3.0, 0, -6.4], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.0, 0, -6.4], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['obelisco', { en: [0, 0, -18], alto: 12, color: '#ece5d3' }],
  ],
  banco: { centro: [0, 1.4, -4], amplitud: 12 },
};
