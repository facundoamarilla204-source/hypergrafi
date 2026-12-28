// Plató: Escenario cultural nocturno "7 VIDAS" vs "9 VIDAS" (Escena 3)
import '../piezas/gato.js';

export default {
  luz: 'noche',
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'baldosa', color: '#1b2036' } },
  fondos: [
    { tipo: 'ciudad', distancia: 300, alto: 75, base: -4, luces: true, encendidas: 0.5 },
  ],
  piezas: [
    ['cartel_vidas', { en: [-1.15, 0, -0.4], gira: 10, numero: '7', sub: 'ESPAÑOL / LATAM', fondo: '#1e3a8a', acento: '#fbbf24' }],
    ['cartel_vidas', { en: [1.15, 0, -0.4], gira: -10, numero: '9', sub: 'INGLÉS / ANGLO', fondo: '#581c87', acento: '#34d399' }],
    ['lampara', { tipo: 'pie', en: [-2.6, 0, 0.8], color: '#fbbf24', luz: true, fuerza: 2.2, alcance: 9 }],
    ['lampara', { tipo: 'pie', en: [2.6, 0, 0.8], color: '#34d399', luz: true, fuerza: 2.2, alcance: 9 }],
  ],
};
