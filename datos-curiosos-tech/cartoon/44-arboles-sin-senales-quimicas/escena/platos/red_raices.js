// Escenas 2 y 3: Dos árboles vecinos con red química aérea + subterránea (activa en Escena 2, cortada en Escena 3).
import '../piezas/arboles.js';

export default {
  luz: 'dorado',
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'tierra', color: '#5c4028' } },
  fondos: [
    { tipo: 'ciudad', distancia: 230, alto: 80, base: -3, luces: false },
  ],
  marcas: {
    observador: [0.0, 0, 1.35],
  },
  piezas: [
    ['arbol_urbano', { en: [-1.75, 0, -0.6], escalaBase: 0.95, estado: 'atacado', id: 'arbolAtacado' }],
    ['arbol_urbano', { en: [1.75, 0, -0.6], escalaBase: 0.95, estado: 'sano', id: 'arbolVecino' }],
    ['red_subterranea', { en: [0, 0, -0.5], largo: 3.6, id: 'redRaices' }],
    ['ondas_tachadas', { en: [0, 2.7, -0.4], ancho: 2.1, alto: 1.45, tachado: false, id: 'ondasOk' }],
    ['ondas_tachadas', { en: [0, 2.7, -0.35], ancho: 2.1, alto: 1.45, tachado: true, id: 'ondasOff' }],
  ],
};
