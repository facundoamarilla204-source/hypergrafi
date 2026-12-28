// «La plaza del cronista»: plano de ejemplo (3 s) para Crónicas Arg.
import { crearCorto } from './motor/src/motor.js';
import plaza from './platos/plaza.js';

const reparto = {
  cronista: {
    altura: 1.78,
    ancho: 0.9,
    ropa: { color: '#334155', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    sombrero: 'sombrero',
    bigote: 'fino',
    colorPelo: '#3b281c',
  },
  vecino: {
    altura: 1.74,
    ancho: 0.95,
    ropa: { color: '#38a1e8', color2: '#f6f1e4', patron: 'franjas', cinturon: '#5b3a29' },
    sombrero: 'boina',
    barba: 'corta',
    colorBarba: '#3b281c',
  },
  procer: {
    altura: 1.82,
    ancho: 1.0,
    ropa: { color: '#1e3a6e', color2: '#74c0f4', patron: 'banda', cinturon: '#f2c230' },
    sombrero: 'chistera',
    barba: 'larga',
    colorBarba: '#4a3525',
  },
};

const actores = {
  cronista: { en: 'cronista', mira: 'der', pose: 'senalar', expresion: 'pillo', objeto: 'pergamino', habla: true },
  vecino: { en: 'vecino', mira: 'izq', pose: 'abrir', expresion: 'sorpresa', objeto: 'taza' },
  procer: { en: 'procer', mira: 'frente', pose: 'jarras', expresion: 'orgulloso' },
};

const efectos = [
  { tipo: 'exclamacion', actor: 'vecino', ancla: 'cabeza', t: 0.4, dur: 2.2, escala: 1.1 },
  { tipo: 'brillos', junto: 'procer', t: 0.2, dur: 2.5, escala: 1.2 },
];

const camara = { pos: [0, 1.75, 2.5], mira: [0, 1.35, -5.0], focal: 28, empuje: 0.4 };

crearCorto({
  duracion: 3,
  palabras: './palabras.json',
  platos: { plaza },
  reparto,
  subtitulos: { y: 0.70, tam: 0.039, color: '#fff7e0', borde: '#0b1c36', mayusculas: true },
  planos: [{ plato: 'plaza', de: 0, camara: [camara], actores, efectos }],
});
