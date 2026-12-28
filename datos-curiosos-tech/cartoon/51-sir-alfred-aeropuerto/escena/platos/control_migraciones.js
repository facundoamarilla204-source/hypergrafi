// Plató 3: Control de migraciones en penumbra — limbo migratorio sin papeles válidos (Acto 3)
export default {
  luz: 'interior_frio',
  cielo: { nubes: 0 },
  sala: {
    ancho: 8.5, fondo: 12, alto: 5.2, sombra: true,
    pared: { tipo: 'hormigon', color: '#334155', metros: 2.6 },
    suelo: { tipo: 'baldosa', color: '#475569', metros: 2.2 },
    techo: { tipo: 'enlucido', color: '#1e293b', metros: 2.5 },
    zocalo: { tipo: 'hormigon', color: '#1e293b', metros: 1.2 }, zocaloAlto: 0.6,
  },
  marcas: {
    mehran: [-0.95, 0, -3.4],
    oficial: [0.95, 0, -3.6],
  },
  piezas: [
    ['escritorio', { en: [0.95, 0, -2.7], ancho: 1.8, fondo: 0.85, color: '#475569' }],
    ['lampara_flexo', { en: [0.35, 0.75, -2.55], color: '#38a1e8', luz: true, colorLuz: '#bae6fd', fuerza: 2.0 }],
    ['monitor_pared', { en: [0, 2.55, -5.8], ancho: 2.7, alto: 1.35, pantalla: 'texto', texto: 'SIN PAPELES', acento: '#ef4444', fondo: '#0b1529', luz: true, colorLuz: '#fca5a5', fuerza: 1.4 }],
    ['senal', { en: [-2.3, 0, -4.5], tipo: 'prohibido', alto: 2.3 }],
    ['archivador', { en: [2.8, 0, -5.0], color: '#64748b' }],
  ],
  banco: { centro: [0, 1.4, -3.6], amplitud: 10 },
};
