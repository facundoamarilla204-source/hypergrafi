// Escena 3: Interior de supermercado con fila gigante de changuitos y posnet sacando humo (ERROR DE RED).
import '../piezas/internet.js';

export default {
  luz: { base: 'interior_frio', grado: { saturacion: 1.15, contraste: 1.06 } },
  sala: {
    ancho: 12,
    fondo: 14,
    alto: 4.8,
    pared: '#e2e8f0',
    suelo: { tipo: 'baldosa', color: '#f1f5f9' },
    techo: '#f8fafc',
  },
  marcas: {
    cajeroPos: [1.4, 0, -1.4],
    protaFila: [-0.4, 0, 0.3],
    cliente1Pos: [-1.75, 0, 1.5],
    cliente2Pos: [-2.8, 0, 2.9],
  },
  piezas: [
    ['caja_super', { en: [0.65, 0, -0.5], gira: -15, id: 'cajaPrincipal' }],
    ['changuito', { en: [-1.15, 0, 0.45], gira: 18, id: 'chango1' }],
    ['changuito', { en: [-2.35, 0, 1.95], gira: 16, id: 'chango2' }],
    ['changuito', { en: [-3.3, 0, 3.4], gira: 12 }],
    ['gondola_super', { en: [-3.6, 0, -4.5], ancho: 3.0 }],
    ['gondola_super', { en: [0.1, 0, -4.5], ancho: 3.0 }],
    ['gondola_super', { en: [3.8, 0, -4.5], ancho: 3.0 }],
    ['cajero', { en: [4.2, 0, -1.8], gira: -25, texto: 'CAJERO', pantalla: 'texto', mensaje: 'ERROR', acento: '#ff2d44', luz: true }],
    ['maquina_vending', { en: [-4.7, 0, -1.6], gira: 25, texto: 'SUPER', semilla: 3 }],
  ],
};
