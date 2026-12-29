// Video 53 · «Frank Abagnale Jr. — La verdadera estafa detrás de Atrápame si puedes» — 7 actos 3D (49 s)
import { crearCorto } from './motor/src/motor.js';
import escenarioMito from './platos/escenario_mito.js';
import bancoCheques from './platos/banco_cheques.js';
import cineDisfraces from './platos/cine_disfraces.js';
import archivoJudicial from './platos/archivo_judicial.js';
import celdaPrision from './platos/celda_prision.js';
import conferenciaFbi from './platos/conferencia_fbi.js';

const reparto = {
  frankPiloto: {
    altura: 1.78,
    ancho: 0.88,
    ropa: { color: '#1e3a6e', color2: '#f2c230', patron: 'botones', cuello: '#f8fafc', corbata: '#0f172a' },
    sombrero: 'policia',
    gafas: 'sol',
  },
  frankMedico: {
    altura: 1.78,
    ancho: 0.88,
    ropa: { color: '#f8fafc', color2: '#2fa866', patron: 'delantal', cuello: '#38a1e8' },
    pelo: 'tupe',
    colorPelo: '#5c3c24',
  },
  frankAbogado: {
    altura: 1.78,
    ancho: 0.88,
    ropa: { color: '#334155', color2: '#f8fafc', patron: 'traje', cuello: '#f8fafc', corbata: '#c95b3c' },
    pelo: 'tupe',
    colorPelo: '#5c3c24',
  },
  frankPreso: {
    altura: 1.78,
    ancho: 0.88,
    ropa: { color: '#475569', color2: '#e2e8f0', patron: 'franjas' },
    pelo: 'corto',
    colorPelo: '#5c3c24',
  },
  frankConsultor: {
    altura: 1.78,
    ancho: 0.90,
    ropa: { color: '#1e293b', color2: '#f2c230', patron: 'traje', cuello: '#f8fafc', corbata: '#dc2626' },
    pelo: 'corto',
    colorPelo: '#cbd5e1',
  },
  cajera: {
    altura: 1.68,
    ancho: 0.85,
    ropa: { color: '#38a1e8', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'coleta',
    colorPelo: '#3b281c',
    pestanas: true,
  },
  investigador: {
    altura: 1.78,
    ancho: 0.90,
    ropa: { color: '#7c4a2d', color2: '#f6f1e4', patron: 'chaleco', cuello: '#f6f1e4' },
    pelo: 'corto',
    colorPelo: '#475569',
    gafas: 'redondas',
  },
  agente: {
    altura: 1.80,
    ancho: 0.92,
    ropa: { color: '#1e3a6e', color2: '#e2e8f0', patron: 'traje', cuello: '#f8fafc', corbata: '#0f172a' },
    sombrero: 'sombrero',
    cejas: 'gruesas',
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    escenarioMito,
    bancoCheques,
    cineDisfraces,
    archivoJudicial,
    celdaPrision,
    conferenciaFbi,
  },
  reparto,
  planos: [
    // Acto 1 · (0–7 s) Gancho: Frank vestido de piloto Pan Am con fajos y avión despegando (base de portada)
    {
      plato: 'escenarioMito',
      de: 0,
      camara: [
        { pos: [0, 1.9, 2.0], mira: [0, 1.55, -5.0], focal: 28 },
        { t: 2.0, pos: [0.18, 1.95, 1.15], mira: [0, 1.6, -5.2], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        frankPiloto: { en: 'frank', mira: 'frente', pose: 'sostener', expresion: 'pillo', objeto: 'billete' },
      },
      efectos: [],
      alFotograma(t, { piezas }) {
        if (piezas.avion) {
          const k = Math.max(0, Math.min(1, t / 6.5));
          piezas.avion.position.x = -3.8 + k * 7.6;
          piezas.avion.position.y = 3.8 + k * 1.4;
        }
      },
    },

    // Acto 2 · (7–14 s) Contexto: 1980, publica sus memorias sobre US$ 2.5 millones en cheques falsos
    {
      plato: 'bancoCheques',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.55], mira: [0.1, 1.5, -4.2], focal: 28 },
        { t: 9.2, pos: [-0.2, 1.85, 0.95], mira: [0.1, 1.5, -4.2], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        frankPiloto: { en: 'frank', mira: 'der', pose: 'sostener', expresion: 'pillo', objeto: 'billete' },
        cajera: { en: 'cajera', mira: 'izq', pose: 'alto', expresion: 'sorpresa' },
      },
      efectos: [{ tipo: 'exclamacion', sobre: 'cajera', de: 8.5, hasta: 12.0 }],
    },

    // Acto 3 · (14–21 s) Primera pista: piloto, médico, abogado, profesor y la película de Spielberg
    {
      plato: 'cineDisfraces',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 2.2], mira: [0, 1.55, -4.2], focal: 27 },
        { t: 16.2, pos: [0.18, 1.82, 1.5], mira: [0, 1.55, -4.2], focal: 29, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        frankPiloto: { en: 'piloto', mira: 'frente', pose: 'jarras', expresion: 'orgulloso', objeto: 'maletin' },
        frankMedico: { en: 'medico', mira: 'frente', pose: 'sostener', expresion: 'pillo', objeto: 'pergamino' },
        frankAbogado: { en: 'abogado', mira: 'frente', pose: 'senalar', expresion: 'orgulloso', objeto: 'pergamino' },
      },
      efectos: [],
    },

    // Acto 4 · (21–28 s) Re-gancho: al cruzar fechas en archivos judiciales y carcelarios, las cuentas no cierran
    {
      plato: 'archivoJudicial',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.45], mira: [0, 1.55, -4.0], focal: 28 },
        { t: 23.2, pos: [0.2, 1.82, 0.85], mira: [0, 1.55, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        investigador: { en: 'investigador', mira: 'frente', pose: 'pensar', expresion: 'pensativo', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'investigador', de: 22.8, hasta: 27.2 }],
    },

    // Acto 5 · (28–35 s) Revelación: en 2020 Alan Logan prueba que estaba preso y sus cheques reales sumaron < $1.500
    {
      plato: 'celdaPrision',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.7], mira: [0.1, 1.5, -4.0], focal: 28 },
        { t: 30.2, pos: [-0.18, 1.8, 1.05], mira: [0.1, 1.5, -4.0], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        frankPreso: { en: 'frankPreso', mira: 'frente', pose: 'encoger', expresion: 'triste' },
        investigador: { en: 'investigador', mira: 'izq', pose: 'senalar', expresion: 'serio', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'exclamacion', sobre: 'investigador', de: 29.5, hasta: 33.5 }],
    },

    // Acto 6 · (35–42 s) Giro final: nunca trabajó para el FBI; su gran estafa fue vender su propia historia
    {
      plato: 'conferenciaFbi',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.75], mira: [0.15, 1.55, -4.2], focal: 28 },
        { t: 37.2, pos: [0.22, 1.85, 1.15], mira: [0.15, 1.55, -4.2], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        frankConsultor: { en: 'frank', mira: 'frente', pose: 'senalar', expresion: 'pillo', objeto: 'pergamino' },
        agente: { en: 'agente', mira: 'izq', pose: 'alto', expresion: 'serio' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'agente', de: 36.5, hasta: 40.8 }],
    },

    // Acto 7 · (42–49 s) Cierre: consultor millonario con un mito + pregunta final al público
    {
      plato: 'conferenciaFbi',
      de: 42,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.25, 1.85, 1.55], mira: [-0.25, 1.55, -4.0], focal: 28 },
        { t: 44.2, pos: [-0.1, 1.88, 0.95], mira: [-0.25, 1.58, -4.1], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        frankConsultor: { en: 'frank', mira: 'frente', pose: 'jarras', expresion: 'orgulloso', objeto: 'billete' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'frankConsultor', de: 44.5, hasta: 48.2 }],
    },
  ],
});
