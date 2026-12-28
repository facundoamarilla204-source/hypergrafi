// Plató: Zona gris/apagada de distracción y piloto automático (Escena 4)
export default {
  luz: 'interior_frio',
  sala: {
    ancho: 8.5,
    fondo: 7.0,
    alto: 3.8,
    pared: '#475569',
    suelo: 'hormigon',
    techo: '#334155',
    zocalo: '#94a3b8',
    zocaloAlto: 0.16,
  },
  marcas: {
    distraido: [0, 0, 0.85],
  },
  piezas: [
    ['sofa', { en: [0, 0, -0.5], ancho: 2.2, color: '#64748b' }],
    ['televisor', { en: [-2.0, 0, -3.1], gira: 22, pantalla: 'tabla', acento: '#94a3b8', luz: true, fuerza: 1.4 }],
    ['papelera', { en: [1.8, 0, -0.2], papeles: 5 }],
    ['caja', { en: [-1.8, 0, 0.2], tam: 0.65, tipo: 'carton' }],
    ['caja', { en: [2.0, 0, -1.6], tam: 0.72, tipo: 'carton' }],
    ['reloj_pared', { en: [0, 2.7, -3.45], hora: 10.1 }],
  ],
};
