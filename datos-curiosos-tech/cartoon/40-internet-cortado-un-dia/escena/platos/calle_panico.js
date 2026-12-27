// Escena 2: Calle de ciudad llena de stickmans mirando al cielo buscando señal + apps muriendo.
import '../piezas/internet.js';

export default {
  luz: 'dia',
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'adoquin', color: '#6b7280' } },
  fondos: [
    { tipo: 'ciudad', distancia: 220, alto: 95, base: -3, luces: false },
  ],
  marcas: {
    protaCalle: [0, 0, 0.6],
    vecinaCalle: [-1.7, 0, -0.3],
    oficCalle: [1.7, 0, -0.4],
  },
  piezas: [
    ['carretera', { en: [0, 0.02, -3.5], gira: 90, largo: 55, ancho: 7.5 }],
    ['paso_cebra', { en: [0, 0.04, 1.2], gira: 90, ancho: 6.4, largo: 3.4 }],
    ['edificio', { en: [-11.5, 0, -8], ancho: 10, pisos: 6, color: '#e5d5bc', semilla: 2 }],
    ['edificio', { en: [11.5, 0, -8], ancho: 10, pisos: 7, color: '#cbd5e1', semilla: 5 }],
    ['rascacielos', { en: [-10, 0, -24], pisos: 18, semilla: 3 }],
    ['rascacielos', { en: [10, 0, -26], pisos: 20, semilla: 7 }],
    ['semaforo', { en: [-3.8, 0, -2.0], estado: 'rojo' }],
    ['farola', { en: [3.8, 0, -2.5], gira: 180, luz: false }],
    ['farola', { en: [-3.8, 0, -10.0], luz: false }],
    ['icono_app_muerto', { en: [-1.95, 2.75, -1.4], tam: 0.92, color: '#22c55e', etiqueta: 'WA', id: 'app1' }],
    ['icono_app_muerto', { en: [-0.65, 3.15, -1.6], tam: 0.92, color: '#ec4899', etiqueta: 'IG', id: 'app2' }],
    ['icono_app_muerto', { en: [0.68, 3.1, -1.5], tam: 0.92, color: '#111827', etiqueta: 'TT', id: 'app3' }],
    ['icono_app_muerto', { en: [1.98, 2.7, -1.3], tam: 0.92, color: '#dc2626', etiqueta: 'YT', id: 'app4' }],
  ],
  multitudes: {
    peatones: {
      tipo: 'grupo',
      en: [0, 0, -5.5],
      n: 14,
      zona: [7.5, 7.0],
      accion: 'mira',
      semilla: 8,
    },
  },
};
