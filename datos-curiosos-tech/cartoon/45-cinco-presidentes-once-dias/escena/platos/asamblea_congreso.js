// Plató 4: Asamblea Legislativa / Congreso (Adolfo Rodríguez Saá y el default)
export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 10, fondo: 14, alto: 6, sombra: true,
    pared: { tipo: 'marmol', color: '#dfd6c7', metros: 2.6 },
    suelo: { tipo: 'madera', color: '#6e462c', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#ede7dc', metros: 2.5 },
    zocalo: { tipo: 'madera', color: '#4c2f1c', metros: 1.2 }, zocaloAlto: 0.7,
  },
  marcas: {
    saa: [0, 0, -4.1],
    dip1: [-1.45, 0, -3.1],
    dip2: [1.45, 0, -3.1],
  },
  piezas: [
    ['alfombra', { en: [0, 0.01, -3.6], ancho: 4.0, largo: 7.5, color: '#1e3a6e', borde: '#f2c230', motivo: '#14284d' }],
    ['mesa_reuniones', { en: [0, 0, -3.2], largo: 3.0, ancho: 1.0, color: '#784a29' }],
    ['monitor_pared', { en: [0, 2.55, -6.8], ancho: 2.8, alto: 1.45, pantalla: 'grafica', texto: 'DEFAULT', sube: false, acento: '#ef4444', fondo: '#14192e', luz: true, colorLuz: '#fca5a5', fuerza: 1.5 }],
    ['estandarte', { en: [-3.1, 0, -6.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [3.1, 0, -6.2], mastil: true, color: '#38a1e8', color2: '#f2c230', emblema: 'sol' }],
    ['columna', { en: [-4.2, 0, -5.0], alto: 5.5, color: '#ece6da' }],
    ['columna', { en: [4.2, 0, -5.0], alto: 5.5, color: '#ece6da' }],
  ],
  banco: { centro: [0, 1.5, -4], amplitud: 11 },
};
