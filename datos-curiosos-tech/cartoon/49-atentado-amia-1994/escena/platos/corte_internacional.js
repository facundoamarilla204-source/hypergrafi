// Plató 6: Corte institucional y sentencia internacional (2024–2025: Corte IDH y juicio en ausencia) (Acto 6)
export default {
  luz: {
    base: 'dia',
    cielo: { arriba: '#2465c4', medio: '#5fa3eb', horizonte: '#d6eafc', disco: '#fff4d2', tamDisco: 2.5, halo: 0.4 },
    grado: { exposicion: 1.02, saturacion: 1.14, contraste: 1.06, vineta: 0.16, resplandor: 0.5 },
  },
  cielo: { nubes: 8 },
  suelo: { tipo: 'baldosa', color: '#cfd6e3', metros: 2.6 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 22, base: -2, color: '#6b8cc2', bruma: 0.45 },
  ],
  marcas: {
    juez1: [-1.15, 0, -3.5],
    juez2: [0, 0, -3.8],
    juez3: [1.15, 0, -3.5],
  },
  piezas: [
    ['templo', { en: [0, 0, -14], ancho: 11, fondo: 10, alto: 5.5, columnas: 6, color: '#ede7da', tejado: '#1e3a6e' }],
    ['escritorio', { en: [0, 0, -2.7], ancho: 1.4, fondo: 0.7, color: '#784a29' }],
    ['balanza', { en: [0, 0.75, -2.7], alto: 0.85, color: '#d8961a', inclina: 0, oro: true }],
    ['tablon', { en: [2.4, 0, -5.2], gira: -20, texto: '2024 - 2025', color: '#6b4226' }],
    ['estandarte', { en: [-3.0, 0, -6.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.0, 0, -6.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
  ],
  banco: { centro: [0, 1.4, -4.5], amplitud: 12 },
};
