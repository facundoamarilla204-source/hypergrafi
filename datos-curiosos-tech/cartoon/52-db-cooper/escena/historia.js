// Video 52 · «D. B. Cooper — El único secuestro aéreo sin resolver de EE. UU. (1971)» — 7 actos 3D (49 s)
import { crearCorto } from './motor/src/motor.js';
import pistaTormenta from './platos/pista_tormenta.js';
import aeropuertoPortland from './platos/aeropuerto_portland.js';
import cabinaAvion from './platos/cabina_avion.js';
import bosqueSalto from './platos/bosque_salto.js';
import rioColumbia from './platos/rio_columbia.js';
import oficinaFbi from './platos/oficina_fbi.js';

const reparto = {
  cooper: {
    altura: 1.80,
    ancho: 0.90,
    ropa: { color: '#1e293b', color2: '#f8fafc', patron: 'traje', cuello: '#f8fafc', corbata: '#0f172a' },
    pelo: 'corto',
    colorPelo: '#1e1b18',
    gafas: 'sol',
  },
  azafata: {
    altura: 1.68,
    ancho: 0.85,
    ropa: { color: '#dc2626', color2: '#f8fafc', patron: 'traje', cuello: '#f8fafc' },
    pelo: 'coleta',
    colorPelo: '#5c3c24',
    pestanas: true,
  },
  empleada: {
    altura: 1.68,
    ancho: 0.86,
    ropa: { color: '#1e3a6e', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    pelo: 'coleta',
    colorPelo: '#3b281c',
    pestanas: true,
  },
  periodista: {
    altura: 1.75,
    ancho: 0.88,
    ropa: { color: '#7c4a2d', color2: '#f6f1e4', patron: 'traje', cuello: '#f6f1e4' },
    sombrero: 'sombrero',
    pelo: 'corto',
    colorPelo: '#3b281c',
  },
  agente: {
    altura: 1.80,
    ancho: 0.94,
    ropa: { color: '#1e3a6e', color2: '#e2e8f0', patron: 'traje', cuello: '#f8fafc', corbata: '#1e293b' },
    sombrero: 'sombrero',
    cejas: 'gruesas',
  },
  agente2: {
    altura: 1.76,
    ancho: 0.90,
    ropa: { color: '#334155', color2: '#e2e8f0', patron: 'traje', cuello: '#f8fafc' },
    pelo: 'corto',
    colorPelo: '#475569',
  },
  nino: {
    altura: 1.24,
    ancho: 0.72,
    ropa: { color: '#38a1e8', color2: '#f2c230', patron: 'franjas' },
    pelo: 'tupe',
    colorPelo: '#8a5a33',
  },
};

crearCorto({
  duracion: 49,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    pistaTormenta,
    aeropuertoPortland,
    cabinaAvion,
    bosqueSalto,
    rioColumbia,
    oficinaFbi,
  },
  reparto,
  planos: [
    // Acto 1 · (0–7 s) Gancho: hombre de traje en la pista nocturna mientras el Boeing 727 asciende en la tormenta (base de portada)
    {
      plato: 'pistaTormenta',
      de: 0,
      camara: [
        { pos: [0, 1.9, 2.0], mira: [0, 1.6, -5.0], focal: 28 },
        { t: 2.0, pos: [0.18, 1.95, 1.1], mira: [0, 1.65, -5.2], focal: 30, mov: 'suave', dur: 4.5 },
      ],
      actores: {
        cooper: { en: 'cooper', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'maletin' },
      },
      efectos: [],
      alFotograma(t, { piezas }) {
        if (piezas.avion) {
          const k = Math.max(0, Math.min(1, t / 6.5));
          piezas.avion.position.x = -3.8 + k * 7.6;
          piezas.avion.position.y = 3.7 + k * 1.5;
        }
      },
    },

    // Acto 2 · (7–14 s) Contexto: 24 nov 1971, Portland — compra el pasaje como "Dan Cooper"
    {
      plato: 'aeropuertoPortland',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.85, 1.5], mira: [0.15, 1.5, -4.2], focal: 28 },
        { t: 9.2, pos: [-0.2, 1.85, 0.9], mira: [0.15, 1.5, -4.2], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        cooper: { en: 'cooper', mira: 'der', pose: 'sostener', expresion: 'neutro', objeto: 'maletin' },
        empleada: { en: 'empleada', mira: 'izq', pose: 'sostener', expresion: 'neutro', objeto: 'pergamino' },
        periodista: { en: 'periodista', mira: 'izq', pose: 'pensar', expresion: 'pensativo', objeto: 'pergamino' },
      },
      efectos: [],
    },

    // Acto 3 · (14–21 s) Primera pista: nota a la azafata en cabina, maletín abierto, $200.000 y 4 paracaídas
    {
      plato: 'cabinaAvion',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.72, 1.2], mira: [0, 1.4, -3.5], focal: 29 },
        { t: 16.5, pos: [0.22, 1.72, 0.65], mira: [0, 1.4, -3.5], focal: 31, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        cooper: { en: 'cooper', mira: 'der', pose: 'senalar', expresion: 'serio', objeto: 'pergamino' },
        azafata: { en: 'azafata', mira: 'izq', pose: 'alto', expresion: 'asustado' },
      },
      efectos: [{ tipo: 'exclamacion', sobre: 'azafata', de: 15.2, hasta: 18.0 }],
    },

    // Acto 4 · (21–28 s) Re-gancho: escala en Seattle, libera 36 pasajeros, recibe rescate y vuelve a despegar
    {
      plato: 'pistaTormenta',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-0.15, 1.85, 2.3], mira: [0, 1.5, -4.4], focal: 27 },
        { t: 23.2, pos: [0.15, 1.85, 1.65], mira: [0, 1.5, -4.4], focal: 28, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        cooper: { en: 'cooper', mira: 'frente', pose: 'sostener', expresion: 'serio', objeto: 'maletin' },
        agente: { en: 'agente', mira: 'izq', pose: 'pensar', expresion: 'serio', objeto: 'lupa' },
        azafata: { en: 'azafata', mira: 'der', pose: 'encoger', expresion: 'asustado' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'agente', de: 24.0, hasta: 27.5 }],
      alFotograma(t, { piezas }) {
        if (piezas.avion) {
          const k = Math.max(0, Math.min(1, (t - 21) / 6.5));
          piezas.avion.position.x = -3.2 + k * 6.8;
          piezas.avion.position.y = 4.0 + k * 1.1;
        }
      },
    },

    // Acto 5 · (28–35 s) Revelación: salto en tormenta sobre el bosque de Washington y búsqueda fallida del FBI
    {
      plato: 'bosqueSalto',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 2.2, 2.3], mira: [0, 2.3, -6.5], focal: 27 },
        { t: 30.2, pos: [0.25, 2.0, 1.5], mira: [0, 1.8, -5.5], focal: 29, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        agente: { en: 'agente', mira: 'izq', pose: 'senalar', expresion: 'serio', objeto: 'lupa' },
        agente2: { en: 'agente2', mira: 'der', pose: 'encoger', expresion: 'pensativo' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'agente2', de: 31.2, hasta: 34.4 }],
      alFotograma(t, { piezas }) {
        const k = Math.max(0, Math.min(1, (t - 28) / 6.8));
        if (piezas.avion_salto) {
          piezas.avion_salto.position.x = -5.5 + k * 11.0;
        }
        if (piezas.paracaidas) {
          piezas.paracaidas.position.y = 5.8 - k * 3.1;
          piezas.paracaidas.position.x = -0.3 + Math.sin(k * Math.PI * 2) * 0.45;
        }
      },
    },

    // Acto 6 · (35–42 s) Giro final: 1980, orilla del río Columbia — Brian Ingram desentierra $5.800 del rescate
    {
      plato: 'rioColumbia',
      de: 35,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.65, 1.5], mira: [0.1, 1.25, -4.0], focal: 28 },
        { t: 37.2, pos: [-0.22, 1.6, 0.9], mira: [0.1, 1.2, -3.8], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        nino: { en: 'nino', mira: 'der', pose: 'sostener', expresion: 'sorpresa', objeto: 'billete' },
        agente: { en: 'agente', mira: 'izq', pose: 'pensar', expresion: 'sorpresa', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'exclamacion', sobre: 'nino', de: 36.2, hasta: 39.2 }],
    },

    // Acto 7 · (42–49 s) Cierre: 2016, el FBI suspende el caso NORJAK — único secuestro aéreo sin resolver
    {
      plato: 'oficinaFbi',
      de: 42,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.8, 1.4], mira: [0, 1.55, -4.0], focal: 28 },
        { t: 44.2, pos: [0.15, 1.82, 0.85], mira: [0, 1.58, -4.2], focal: 30, mov: 'suave', dur: 4.3 },
      ],
      actores: {
        agente: { en: 'agente', mira: 'frente', pose: 'pensar', expresion: 'pensativo', objeto: 'lupa' },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'agente', de: 44.5, hasta: 48.2 }],
    },
  ],
});
