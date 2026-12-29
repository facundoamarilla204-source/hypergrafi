// Video 55 · «La fuga de Joaquín “El Chapo” Guzmán del penal del Altiplano (2015)» — 7 actos 3D (49 s)
import { crearCorto } from './motor/src/motor.js';
import tunelMoto from './platos/tunel_moto.js';
import celdaAltiplano from './platos/celda_altiplano.js';
import duchaHueco from './platos/ducha_hueco.js';
import casaEnObra from './platos/casa_en_obra.js';
import salaMonitores from './platos/sala_monitores.js';
import extradicionCierre from './platos/extradicion_cierre.js';

const reparto = {
  preso: {
    altura: 1.70,
    ancho: 0.90,
    ropa: { color: '#9a7b56', color2: '#e2d9c8', patron: 'traje' },
    pelo: 'corto',
    colorPelo: '#1e1b18',
    bigote: 'grande',
    colorBarba: '#1e1b18',
  },
  guardia: {
    altura: 1.80,
    ancho: 0.94,
    ropa: { color: '#1e3a6e', color2: '#f2c230', patron: 'botones', cinturon: '#0f172a' },
    sombrero: 'policia',
    cejas: 'gruesas',
  },
  guardia2: {
    altura: 1.78,
    ancho: 0.92,
    ropa: { color: '#1e3a6e', color2: '#cbd5e1', patron: 'botones', cinturon: '#0f172a' },
    sombrero: 'policia',
  },
  detective: {
    altura: 1.80,
    ancho: 0.92,
    ropa: { color: '#334155', color2: '#f8fafc', patron: 'traje', cuello: '#f8fafc', corbata: '#0f172a' },
    sombrero: 'sombrero',
    cejas: 'gruesas',
  },
  ingeniero: {
    altura: 1.76,
    ancho: 0.88,
    ropa: { color: '#475569', color2: '#f2c230', patron: 'chaleco' },
    pelo: 'corto',
    colorPelo: '#3b281c',
  },
  supervisor: {
    altura: 1.80,
    ancho: 0.94,
    ropa: { color: '#1e293b', color2: '#dc2626', patron: 'traje', cuello: '#f8fafc', corbata: '#dc2626' },
    pelo: 'corto',
    colorPelo: '#64748b',
    cejas: 'gruesas',
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    tunelMoto,
    celdaAltiplano,
    duchaHueco,
    casaEnObra,
    salaMonitores,
    extradicionCierre,
  },
  reparto,
  planos: [
    // Acto 1 · (0–7 s) Gancho: túnel subterráneo iluminado con la moto sobre rieles (base de portada)
    {
      plato: 'tunelMoto',
      de: 0,
      camara: [
        { pos: [0, 1.75, 1.4], mira: [0, 1.35, -4.0], focal: 28 },
        { t: 2.0, pos: [0.16, 1.78, 0.75], mira: [0, 1.35, -4.2], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        preso: { en: 'preso', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'lupa' },
      },
      efectos: [],
      alFotograma(t, { piezas }) {
        if (piezas.moto) {
          const k = Math.max(0, Math.min(1, t / 6.5));
          piezas.moto.position.z = -4.2 + k * 1.4;
        }
      },
    },

    // Acto 2 · (7–14 s) Contexto: noche del 11 de julio de 2015, 20:52 — celda vigilada del Altiplano
    {
      plato: 'celdaAltiplano',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.82, 1.55], mira: [0, 1.5, -4.0], focal: 28 },
        { t: 9.2, pos: [-0.2, 1.85, 0.95], mira: [0, 1.5, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        preso: { en: 'preso', mira: 'der', pose: 'pensar', expresion: 'neutro' },
      },
      efectos: [],
    },

    // Acto 3 · (14–21 s) Primera pista: punto ciego de la ducha y hueco exacto de 50x50 cm en el piso
    {
      plato: 'duchaHueco',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.75, 1.5], mira: [0, 1.15, -3.5], focal: 28 },
        { t: 16.2, pos: [0.18, 1.72, 0.9], mira: [0, 1.1, -3.4], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        guardia: { en: 'guardia', mira: 'der', pose: 'senalar', expresion: 'sorpresa' },
        guardia2: { en: 'guardia2', mira: 'izq', pose: 'alto', expresion: 'asustado' },
      },
      efectos: [{ tipo: 'exclamacion', sobre: 'guardia', de: 15.2, hasta: 19.5 }],
    },

    // Acto 4 · (21–28 s) Re-gancho: túnel de 1,5 km, luz eléctrica, ventilación y moto sobre rieles
    {
      plato: 'tunelMoto',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0.15, 1.72, 1.45], mira: [0, 1.3, -4.0], focal: 28 },
        { t: 23.2, pos: [-0.15, 1.75, 0.8], mira: [0, 1.3, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        detective: { en: 'detective', mira: 'izq', pose: 'pensar', expresion: 'sorpresa', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'detective', de: 23.0, hasta: 27.2 }],
      alFotograma(t, { piezas }) {
        if (piezas.moto) {
          const k = Math.max(0, Math.min(1, (t - 21) / 6.5));
          piezas.moto.position.z = -5.0 + k * 2.2;
        }
      },
    },

    // Acto 5 · (28–35 s) Revelación: casa en obra a 1,5 km y planos exactos del penal
    {
      plato: 'casaEnObra',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.82, 1.65], mira: [0, 1.45, -4.0], focal: 28 },
        { t: 30.2, pos: [-0.18, 1.85, 1.05], mira: [0, 1.45, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        detective: { en: 'detective', mira: 'der', pose: 'senalar', expresion: 'serio', objeto: 'lupa' },
        ingeniero: { en: 'ingeniero', mira: 'izq', pose: 'pensar', expresion: 'pensativo', objeto: 'pergamino' },
      },
      efectos: [{ tipo: 'exclamacion', sobre: 'detective', de: 29.5, hasta: 33.5 }],
    },

    // Acto 6 · (35–42 s) Giro final: casi 30 minutos para dar alerta roja y complicidad interna
    {
      plato: 'salaMonitores',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.82, 1.65], mira: [0, 1.5, -4.2], focal: 28 },
        { t: 37.2, pos: [0.2, 1.84, 1.05], mira: [0, 1.5, -4.2], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        guardia: { en: 'guardia', mira: 'der', pose: 'encoger', expresion: 'asustado' },
        supervisor: { en: 'supervisor', mira: 'izq', pose: 'senalar', expresion: 'enfado' },
      },
      efectos: [{ tipo: 'enfado', sobre: 'supervisor', de: 36.2, hasta: 40.5 }],
    },

    // Acto 7 · (42–49 s) Cierre: recaptura en enero de 2016 y extradición a EE. UU.
    {
      plato: 'extradicionCierre',
      de: 42,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 2.25], mira: [0, 1.5, -4.4], focal: 27 },
        { t: 44.2, pos: [0.15, 1.88, 1.6], mira: [0, 1.52, -4.4], focal: 29, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        preso: { en: 'preso', mira: 'frente', pose: 'encoger', expresion: 'serio' },
        guardia: { en: 'guardia', mira: 'der', pose: 'jarras', expresion: 'serio' },
        detective: { en: 'detective', mira: 'izq', pose: 'pensar', expresion: 'pensativo', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'detective', de: 44.2, hasta: 48.2 }],
    },
  ],
});
