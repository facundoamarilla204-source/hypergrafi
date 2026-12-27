// Escenas 7 y 8: Amanecer luminoso con lluvia de notificaciones 3D y el router brillando en verde.
import '../piezas/internet.js';

export default {
  luz: { base: 'dorado', grado: { saturacion: 1.18, resplandor: 0.28 } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'adoquin', color: '#7c8594' } },
  fondos: [
    { tipo: 'ciudad', distancia: 230, alto: 80, base: -3, luces: false },
  ],
  marcas: {
    protaAmanecer: [-0.8, 0, 0.5],
    routerAltar: [0.65, 0, 0.25],
  },
  piezas: [
    ['carretera', { en: [0, 0.02, -5.0], largo: 50, ancho: 6.5, aceras: true }],
    ['mesa', { en: [0.65, 0, 0.25], largo: 1.25, ancho: 0.8, alto: 0.78, color: '#9c6638' }],
    ['router_hero', { en: [0.65, 0.79, 0.25], escalaBase: 1.15, estado: 'verde', id: 'routerVerde' }],
    ['notificacion_burbuja', { en: [-1.9, 3.8, -0.8], tam: 0.62, texto: '99+', color: '#22c55e', id: 'notif1' }],
    ['notificacion_burbuja', { en: [-0.5, 4.3, -1.1], tam: 0.65, texto: '42', color: '#ec4899', id: 'notif2' }],
    ['notificacion_burbuja', { en: [0.95, 3.9, -0.9], tam: 0.62, texto: '99+', color: '#3b82f6', id: 'notif3' }],
    ['notificacion_burbuja', { en: [2.05, 4.4, -1.0], tam: 0.6, texto: '18', color: '#ef4444', id: 'notif4' }],
    ['notificacion_burbuja', { en: [-1.2, 5.1, -1.3], tam: 0.58, texto: '77', color: '#f59e0b', id: 'notif5' }],
    ['notificacion_burbuja', { en: [1.45, 5.0, -1.2], tam: 0.58, texto: '99+', color: '#22c55e', id: 'notif6' }],
    ['edificio', { en: [-11.5, 0, -10], ancho: 10, pisos: 6, color: '#f1dfc6', semilla: 1 }],
    ['edificio', { en: [11.5, 0, -10], ancho: 10, pisos: 6, color: '#e8d7c5', semilla: 4 }],
    ['farola', { en: [-3.4, 0, -1.4], luz: false }],
    ['farola', { en: [3.4, 0, -1.4], gira: 180, luz: false }],
    ['planta', { en: [-2.6, 0, 0.4], alto: 1.35, semilla: 5 }],
    ['planta', { en: [2.7, 0, 0.4], alto: 1.35, semilla: 8 }],
  ],
};
