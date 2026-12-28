// Plató: Balcón alto al atardecer mirando la ciudad (Escena 6, cuidado y no gráfico)
import '../piezas/gato.js';

export default {
  luz: 'atardecer',
  cielo: { nubes: 7 },
  suelo: false,
  fondos: [
    { tipo: 'ciudad', distancia: 260, alto: 90, base: -22, luces: true, encendidas: 0.5 },
  ],
  piezas: [
    ['balcon_alto', { en: [0, 0, 0], ancho: 5.0 }],
    ['gato_cartoon', { en: [0, 0.25, -0.35], gira: 165, color: '#f28c28', panza: '#fff3dc', escala: 1.05, id: 'gatoBalcon' }],
    ['maceta', { en: [-1.8, 0.25, -0.4], alto: 1.0 }],
    ['rascacielos', { en: [-14, -18, -28], pisos: 14, encendidas: 0.45, semilla: 2 }],
    ['rascacielos', { en: [14, -18, -30], pisos: 16, encendidas: 0.45, semilla: 5 }],
  ],
};
