// Video 54 · «El atraco de Amberes (2003) — El sándwich que arruinó el golpe perfecto» — 7 actos 3D (49 s)
import { crearCorto } from './motor/src/motor.js';
import bovedaDiamantes from './platos/boveda_diamantes.js';
import camaraSeguridadCapas from './platos/camara_seguridad_capas.js';
import oficinaFachada from './platos/oficina_fachada.js';
import cajasVacias from './platos/cajas_vacias.js';
import campoBasura from './platos/campo_basura.js';
import laboratorioAdn from './platos/laboratorio_adn.js';

const reparto = {
  leonardo: {
    altura: 1.78,
    ancho: 0.90,
    ropa: { color: '#1e293b', color2: '#f8fafc', patron: 'traje', cuello: '#f8fafc', corbata: '#dc2626' },
    pelo: 'corto',
    colorPelo: '#3b281c',
    gafas: 'sol',
  },
  leonardoPreso: {
    altura: 1.78,
    ancho: 0.90,
    ropa: { color: '#475569', color2: '#e2e8f0', patron: 'franjas' },
    pelo: 'corto',
    colorPelo: '#3b281c',
  },
  complice: {
    altura: 1.76,
    ancho: 0.88,
    ropa: { color: '#0f172a', color2: '#64748b', patron: 'traje' },
    pelo: 'corto',
    colorPelo: '#1e1b18',
  },
  guardia: {
    altura: 1.80,
    ancho: 0.94,
    ropa: { color: '#1e3a6e', color2: '#f2c230', patron: 'botones', cinturon: '#0f172a' },
    sombrero: 'policia',
    cejas: 'gruesas',
  },
  granjero: {
    altura: 1.75,
    ancho: 0.90,
    ropa: { color: '#7c4a2d', color2: '#f6f1e4', patron: 'chaleco' },
    sombrero: 'boina',
    bigote: 'grande',
  },
  detective: {
    altura: 1.80,
    ancho: 0.92,
    ropa: { color: '#1e3a6e', color2: '#e2e8f0', patron: 'traje', cuello: '#f8fafc', corbata: '#0f172a' },
    sombrero: 'sombrero',
    cejas: 'gruesas',
  },
  forense: {
    altura: 1.74,
    ancho: 0.86,
    ropa: { color: '#f8fafc', color2: '#38a1e8', patron: 'delantal' },
    pelo: 'corto',
    colorPelo: '#475569',
    gafas: 'redondas',
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    bovedaDiamantes,
    camaraSeguridadCapas,
    oficinaFachada,
    cajasVacias,
    campoBasura,
    laboratorioAdn,
  },
  reparto,
  planos: [
    // Acto 1 · (0–7 s) Gancho: bóveda abierta, diamante gigante, lingotes y Leonardo con maletín (base de portada)
    {
      plato: 'bovedaDiamantes',
      de: 0,
      camara: [
        { pos: [0, 1.85, 1.9], mira: [0, 1.55, -4.6], focal: 28 },
        { t: 2.0, pos: [0.18, 1.9, 1.15], mira: [0, 1.58, -4.8], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        leonardo: { en: 'leonardo', mira: 'frente', pose: 'sostener', expresion: 'pillo', objeto: 'maletin' },
      },
      efectos: [],
    },

    // Acto 2 · (7–14 s) Contexto: febrero 2003, Amberes — 10 capas de seguridad, bóveda impenetrable
    {
      plato: 'camaraSeguridadCapas',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.7], mira: [0, 1.55, -4.4], focal: 28 },
        { t: 9.2, pos: [-0.2, 1.85, 1.05], mira: [0, 1.55, -4.4], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        guardia: { en: 'guardia', mira: 'frente', pose: 'jarras', expresion: 'orgulloso' },
      },
      efectos: [],
    },

    // Acto 3 · (14–21 s) Primera pista: Notarbartolo alquila oficina 2 años haciéndose pasar por comerciante
    {
      plato: 'oficinaFachada',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.82, 1.45], mira: [0, 1.55, -4.0], focal: 28 },
        { t: 16.2, pos: [0.2, 1.85, 0.85], mira: [0, 1.55, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        leonardo: { en: 'leonardo', mira: 'frente', pose: 'pensar', expresion: 'pillo', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'bombilla', sobre: 'leonardo', de: 16.0, hasta: 19.8 }],
    },

    // Acto 4 · (21–28 s) Re-gancho: vacían más de 100 cajas sin alarmas usando laca para el pelo
    {
      plato: 'cajasVacias',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.8], mira: [0, 1.5, -4.2], focal: 28 },
        { t: 23.2, pos: [-0.18, 1.82, 1.15], mira: [0, 1.5, -4.2], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        leonardo: { en: 'leonardo', mira: 'der', pose: 'senalar', expresion: 'pillo', objeto: 'maletin' },
        complice: { en: 'complice', mira: 'izq', pose: 'sostener', expresion: 'neutro', objeto: 'billete' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'leonardo', de: 24.2, hasta: 27.5 }],
    },

    // Acto 5 · (28–35 s) Revelación: bolsas de basura junto a la autopista y el sándwich de salame mordido
    {
      plato: 'campoBasura',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.65, 1.55], mira: [0, 1.15, -3.6], focal: 28 },
        { t: 30.2, pos: [0.18, 1.6, 0.95], mira: [0, 1.1, -3.4], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        granjero: { en: 'granjero', mira: 'der', pose: 'senalar', expresion: 'sorpresa' },
        detective: { en: 'detective', mira: 'izq', pose: 'pensar', expresion: 'sorpresa', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'exclamacion', sobre: 'granjero', de: 29.2, hasta: 33.2 }],
    },

    // Acto 6 · (35–42 s) Giro final: ADN de la saliva coincide con Notarbartolo -> 10 años de prisión
    {
      plato: 'laboratorioAdn',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.7], mira: [0.1, 1.5, -4.0], focal: 28 },
        { t: 37.2, pos: [-0.18, 1.8, 1.05], mira: [0.1, 1.5, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        leonardoPreso: { en: 'leonardoPreso', mira: 'frente', pose: 'encoger', expresion: 'triste' },
        forense: { en: 'forense', mira: 'izq', pose: 'senalar', expresion: 'serio', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'exclamacion', sobre: 'forense', de: 36.2, hasta: 40.5 }],
    },

    // Acto 7 · (42–49 s) Cierre: 20+ años después, los US$ 100 millones en diamantes siguen sin aparecer
    {
      plato: 'bovedaDiamantes',
      de: 42,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.75], mira: [0, 1.55, -4.6], focal: 28 },
        { t: 44.2, pos: [-0.15, 1.88, 1.15], mira: [0, 1.58, -4.7], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        detective: { en: 'detective', mira: 'frente', pose: 'encoger', expresion: 'pensativo', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'detective', de: 44.2, hasta: 48.2 }],
    },
  ],
});
