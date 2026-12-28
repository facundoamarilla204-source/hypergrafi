// Plató 1: Mirador/Terminal 1 frente a la pista de Charles de Gaulle (base de portada + Acto 1 y Acto 7)
import '../piezas/avion.js';

export default {
  luz: {
    base: 'dorado',
    cielo: { arriba: '#1d4ea8', medio: '#64a6e6', horizonte: '#f5be82', disco: '#ffe5a3', tamDisco: 3.3, halo: 0.85 },
    grado: { exposicion: 1.03, saturacion: 1.15, contraste: 1.08, vineta: 0.24, resplandor: 0.65 },
  },
  cielo: { nubes: 7 },
  suelo: { tipo: 'baldosa', color: '#cbd5e1', metros: 2.8 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 22, base: -2, color: '#3b5480', bruma: 0.4 },
  ],
  marcas: {
    mehran: [0, 0, -3.5],
    pasajero: [1.55, 0, -3.2],
  },
  piezas: [
    // El famoso banco rojo de la Terminal 1
    ['sofa', { en: [0, 0, -4.4], ancho: 2.3, color: '#dc2626', cojines: 3, patas: '#1e293b' }],
    // Pertenencias ordenadas al lado del banco
    ['fardo', { en: [-1.75, 0, -4.3], n: 3, color: '#64748b' }],
    ['papelera', { en: [1.85, 0, -4.4], color: '#475569' }],
    // Avión comercial despegando al fondo sobre la pista
    ['avion_comercial', { en: [-1.5, 4.4, -15.5], gira: [0, 12, 14], largo: 9.5, color: '#f8fafc', cola: '#1e3a6e', id: 'avion' }],
    // Cartel de terminal y farolas
    ['tablon', { en: [-2.4, 0, -5.8], gira: 20, texto: 'CDG TERMINAL 1', color: '#1e3a6e' }],
    ['farola', { en: [-3.0, 0, -2.5], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
    ['farola', { en: [3.0, 0, -2.5], luz: true, color: '#1b2233', colorLuz: '#ffd58a' }],
  ],
  banco: { centro: [0, 1.5, -4.5], amplitud: 13 },
};
