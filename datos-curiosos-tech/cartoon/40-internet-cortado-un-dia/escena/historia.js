// Video 40 · «¿Qué pasaría si se corta internet 24 horas?» — 8 escenas 3D anim-cartoon (56 s)
import { crearCorto } from './motor/src/motor.js';
import { rampa } from './ayudas.js';
import livingWifi from './platos/living_wifi.js';
import callePanico from './platos/calle_panico.js';
import superCaja from './platos/super_caja.js';
import aeropuertoTorre from './platos/aeropuerto_torre.js';
import bolsaCaos from './platos/bolsa_caos.js';
import veredaNoche from './platos/vereda_noche.js';
import amanecerVuelta from './platos/amanecer_vuelta.js';

crearCorto({
  duracion: 56,
  palabras: './palabras.json',
  subtitulos: false,
  platos: {
    livingWifi,
    callePanico,
    superCaja,
    aeropuertoTorre,
    bolsaCaos,
    veredaNoche,
    amanecerVuelta,
  },
  reparto: {
    prota: {
      ancho: 0.92,
      altura: 1.72,
      ropa: { color: '#2563eb', color2: '#facc15', patron: 'franjas', cinturon: '#1e293b' },
      pelo: 'pincho',
      colorPelo: '#2b1f16',
      cejas: 'normal',
    },
    vecina: {
      ancho: 0.88,
      altura: 1.66,
      ropa: { color: '#ec4899', color2: '#fef08a', patron: 'puntos' },
      pelo: 'coleta',
      colorPelo: '#4a2c18',
      pestanas: true,
      cejas: 'normal',
    },
    oficinista: {
      ancho: 0.94,
      altura: 1.75,
      ropa: { color: '#334155', color2: '#e2e8f0', patron: 'traje', corbata: '#ef4444' },
      gafas: 'cuadradas',
      pelo: 'corto',
      colorPelo: '#1e293b',
      cejas: 'gruesas',
    },
    cajeroSuper: {
      ancho: 0.92,
      altura: 1.72,
      ropa: { color: '#16a34a', color2: '#ffffff', patron: 'delantal' },
      sombrero: 'visera',
      colorPelo: '#3b2618',
      cejas: 'normal',
    },
    operador1: {
      ancho: 0.92,
      altura: 1.72,
      ropa: { color: '#0284c7', color2: '#e0f2fe', patron: 'botones', cinturon: '#0f172a' },
      sombrero: 'auriculares',
      gafas: 'redondas',
      cejas: 'gruesas',
    },
    operador2: {
      ancho: 0.9,
      altura: 1.68,
      ropa: { color: '#0ea5e9', color2: '#f8fafc', patron: 'botones', cinturon: '#0f172a' },
      sombrero: 'auriculares',
      cejas: 'normal',
    },
    amigo: {
      ancho: 0.94,
      altura: 1.74,
      ropa: { color: '#f97316', color2: '#fff7ed', patron: 'chaleco' },
      sombrero: 'gorra',
      colorPelo: '#3b2618',
      cejas: 'normal',
    },
  },
  planos: [
    // 1 · (0–7 s) Living: mira el celu sin WiFi, se fastidia y golpea/reinicia el router
    {
      plato: 'livingWifi',
      de: 0,
      camara: [
        { pos: [0.25, 1.55, 4.35], mira: [0.25, 1.25, -1.1], focal: 28 },
        { t: 3.1, pos: [1.0, 1.45, 2.3], mira: [1.25, 1.05, -1.1], focal: 36, mov: 'rafaga', dur: 0.65 },
      ],
      sacudidas: [{ t: 4.3, fuerza: 1.3 }, { t: 5.3, fuerza: 1.1 }],
      actores: {
        prota: {
          en: 'sillonPos',
          mira: 'der',
          pose: 'sostener',
          objeto: 'telefono',
          expresion: 'sorpresa',
          acciones: [
            { t: 1.6, expresion: 'enfado', pose: 'rascar' },
            { t: 2.8, anda: [0.75, 0, -0.85], dur: 1.1, expresion: 'enfado', objeto: null },
            { t: 4.1, pose: 'empujar', expresion: 'grito', salta: 0.25 },
            { t: 5.2, pose: 'empujar', expresion: 'enfado', tiembla: true, dur: 1.2 },
          ],
        },
      },
      efectos: [
        { tipo: 'interrogacion', en: 'prota', de: 0.5, a: 1.8 },
        { tipo: 'enfado', en: 'prota', de: 2.1, a: 6.5 },
        { tipo: 'chispas', en: [1.55, 1.0, -1.1], de: 4.2, a: 5.8 },
      ],
      alFotograma(t, { piezas }) {
        const wifi = piezas.wifiRoto;
        if (wifi) {
          wifi.position.y = 2.35 + Math.sin(t * 5.2) * 0.1;
          wifi.rotation.z = Math.sin(t * 7.5) * 0.05;
        }
        const router = piezas.routerRojo;
        if (router && t > 4.1 && t < 5.9) {
          router.rotation.z = Math.sin(t * 42) * 0.14;
        } else if (router) {
          router.rotation.z = 0;
        }
      },
    },

    // 2 · (7–14 s) Zoom-out a la calle llena de stickmans buscando señal + apps apagándose en cadena
    {
      plato: 'callePanico',
      de: 7,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.6, 3.6], mira: [0, 1.75, -1.2], focal: 34 },
        { t: 8.6, pos: [0, 2.35, 6.4], mira: [0, 1.75, -1.5], focal: 28, mov: 'suave', dur: 4.2 },
      ],
      actores: {
        prota: {
          en: 'protaCalle',
          mira: 'der',
          pose: 'arriba',
          objeto: 'telefono',
          expresion: 'miedo',
          acciones: [
            { t: 9.0, expresion: 'grito', salta: 0.35 },
            { t: 11.2, mira: 'izq', expresion: 'nervioso', tiembla: true, dur: 2.0 },
          ],
        },
        vecina: {
          en: 'vecinaCalle',
          mira: 'der',
          pose: 'arriba',
          objeto: 'telefono',
          expresion: 'sorpresa',
          acciones: [
            { t: 9.5, expresion: 'llorando', pose: 'taparse' },
          ],
        },
        oficinista: {
          en: 'oficCalle',
          mira: 'izq',
          pose: 'arriba',
          objeto: 'telefono',
          expresion: 'nervioso',
          acciones: [
            { t: 10.2, expresion: 'grito', salta: 0.3 },
          ],
        },
      },
      efectos: [
        { tipo: 'sudor', en: 'prota', de: 7.4, a: 13.5 },
        { tipo: 'exclamacion', en: 'vecina', de: 8.2, a: 11.0 },
        { tipo: 'interrogacion', en: 'oficinista', de: 7.5, a: 10.5 },
        { tipo: 'humo', en: [-1.95, 2.75, -1.4], de: 8.2, a: 9.8 },
        { tipo: 'humo', en: [-0.65, 3.15, -1.6], de: 9.4, a: 11.0 },
        { tipo: 'humo', en: [0.68, 3.1, -1.5], de: 10.5, a: 12.2 },
        { tipo: 'humo', en: [1.98, 2.7, -1.3], de: 11.6, a: 13.5 },
      ],
      alFotograma(t, { piezas }) {
        const apps = [
          { ref: piezas.app1, y0: 2.75, dropAt: 8.2 },
          { ref: piezas.app2, y0: 3.15, dropAt: 9.4 },
          { ref: piezas.app3, y0: 3.1, dropAt: 10.5 },
          { ref: piezas.app4, y0: 2.7, dropAt: 11.6 },
        ];
        for (const a of apps) {
          if (!a.ref) continue;
          const k = rampa(t, a.dropAt, a.dropAt + 0.9);
          a.ref.position.y = a.y0 - k * 1.15 + Math.sin(t * 4.5 + a.dropAt) * 0.06 * (1 - k);
          a.ref.rotation.z = k * 0.42;
          const sc = 1 - k * 0.35;
          a.ref.scale.set(sc, sc, sc);
        }
      },
    },

    // 3 · (14–21 s) Supermercado: fila gigante de changuitos, posnet echando humo con ERROR DE RED y cajero sudando
    {
      plato: 'superCaja',
      de: 14,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [-1.6, 1.9, 5.2], mira: [0.35, 1.35, -0.6], focal: 32 },
        { t: 16.5, pos: [0.1, 1.65, 2.8], mira: [0.85, 1.45, -0.65], focal: 38, mov: 'suave', dur: 3.6 },
      ],
      actores: {
        cajeroSuper: {
          en: 'cajeroPos',
          mira: 'izq',
          pose: 'taparse',
          expresion: 'nervioso',
          acciones: [
            { t: 16.0, pose: 'encoger', expresion: 'miedo', tiembla: true, dur: 4.5 },
          ],
        },
        prota: {
          en: 'protaFila',
          mira: 'der',
          pose: 'ofrecer',
          objeto: 'billete',
          expresion: 'sorpresa',
          acciones: [
            { t: 16.5, pose: 'senalar', expresion: 'enfado', objeto: 'telefono' },
          ],
        },
        vecina: {
          en: 'cliente1Pos',
          mira: 'der',
          pose: 'jarras',
          expresion: 'enfado',
        },
        amigo: {
          en: 'cliente2Pos',
          mira: 'der',
          pose: 'rascar',
          expresion: 'aburrido',
        },
      },
      efectos: [
        { tipo: 'humo', en: [0.95, 1.25, -0.25], de: 14.3, a: 20.8 },
        { tipo: 'chispas', en: [0.95, 1.25, -0.25], de: 15.0, a: 20.5 },
        { tipo: 'sudor', en: 'cajeroSuper', de: 14.4, a: 20.8 },
        { tipo: 'exclamacion', en: 'prota', de: 16.2, a: 19.2 },
      ],
    },

    // 4 · (21–28 s) Aeropuerto: torre de control con operadores en pánico, radares en rojo y avión frenado en pista
    {
      plato: 'aeropuertoTorre',
      de: 21,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.95, 5.8], mira: [0, 1.55, -0.8], focal: 26 },
        { t: 24.4, pos: [0.3, 2.45, 3.8], mira: [-0.4, 1.55, -7.5], focal: 26, mov: 'suave', dur: 3.0 },
      ],
      sacudidas: [{ t: 22.2, fuerza: 1.0 }],
      actores: {
        operador1: {
          en: 'op1Pos',
          mira: 'der',
          pose: 'taparse',
          expresion: 'grito',
          acciones: [
            { t: 23.0, pose: 'arriba', expresion: 'miedo', salta: 0.3 },
          ],
        },
        operador2: {
          en: 'op2Pos',
          mira: 'izq',
          pose: 'senalar',
          expresion: 'nervioso',
          acciones: [
            { t: 23.4, pose: 'taparse', expresion: 'grito', tiembla: true, dur: 3.8 },
          ],
        },
      },
      efectos: [
        { tipo: 'sudor', en: 'operador1', de: 21.3, a: 27.6 },
        { tipo: 'exclamacion', en: 'operador2', de: 21.5, a: 26.5 },
        { tipo: 'onda', en: [-1.35, 2.15, -0.3], de: 21.6, a: 27.5 },
        { tipo: 'polvo', en: [-0.5, 0.2, -7.8], de: 24.4, a: 26.8 },
      ],
    },

    // 5 · (28–35 s) Oficina financiera a oscuras: -$1.000.000.000 en rojo, stickmans corriendo y papeles volando
    {
      plato: 'bolsaCaos',
      de: 28,
      transicion: { tipo: 'barrido', dur: 0.35 },
      camara: [
        { pos: [0, 1.95, 5.2], mira: [0, 1.75, -2.5], focal: 30 },
        { t: 30.2, pos: [0.3, 1.85, 3.9], mira: [0, 2.15, -4.6], focal: 34, mov: 'suave', dur: 4.0 },
      ],
      sacudidas: [{ t: 28.6, fuerza: 1.4 }, { t: 31.8, fuerza: 1.2 }],
      actores: {
        oficinista: {
          en: 'trader1',
          mira: 'der',
          pose: 'arriba',
          expresion: 'grito',
          acciones: [
            { t: 28.5, anda: [2.2, 0, 1.4], dur: 2.2, expresion: 'grito' },
            { t: 31.2, anda: [-2.0, 0, 0.9], dur: 2.4, expresion: 'miedo' },
          ],
        },
        amigo: {
          en: 'trader2',
          mira: 'izq',
          pose: 'taparse',
          expresion: 'miedo',
          acciones: [
            { t: 28.8, anda: [-1.8, 0, 2.1], dur: 2.4, expresion: 'grito' },
            { t: 31.8, anda: [1.8, 0, 1.1], dur: 2.2, expresion: 'nervioso' },
          ],
        },
        prota: {
          en: 'trader3',
          mira: 'der',
          pose: 'taparse',
          expresion: 'sorpresa',
          acciones: [
            { t: 29.8, salta: 0.35, expresion: 'miedo', tiembla: true, dur: 4.5 },
          ],
        },
      },
      efectos: [
        { tipo: 'billetes', en: [0, 2.4, -0.5], de: 28.2, a: 34.8 },
        { tipo: 'sudor', en: 'oficinista', de: 28.3, a: 34.8 },
        { tipo: 'exclamacion', en: 'prota', de: 28.8, a: 33.8 },
      ],
    },

    // 6 · (35–42 s) Noche cálida con faroles amarillos: gente afuera en círculo charlando y riéndose sin celulares
    {
      plato: 'veredaNoche',
      de: 35,
      transicion: { tipo: 'fundido', dur: 0.55 },
      camara: [
        { pos: [0, 1.7, 5.4], mira: [0, 1.15, -0.15], focal: 30 },
        { t: 37.0, pos: [0.25, 1.65, 4.6], mira: [0, 1.18, -0.2], focal: 34, mov: 'suave', dur: 4.4 },
      ],
      actores: {
        prota: {
          en: 'circulo1',
          mira: 'der',
          pose: 'saludar',
          expresion: 'risa',
          acciones: [
            { t: 38.0, pose: 'celebrar', expresion: 'contento' },
          ],
        },
        vecina: {
          en: 'circulo2',
          mira: 'der',
          pose: 'contento' === 'contento' ? 'jarras' : 'saludar',
          expresion: 'risa',
          acciones: [
            { t: 37.5, pose: 'saludar', expresion: 'risa' },
          ],
        },
        oficinista: {
          en: 'circulo3',
          mira: 'izq',
          pose: 'saludar',
          expresion: 'contento',
          acciones: [
            { t: 38.6, pose: 'celebrar', expresion: 'risa' },
          ],
        },
        amigo: {
          en: 'circulo4',
          mira: 'izq',
          pose: 'jarras',
          expresion: 'risa',
          acciones: [
            { t: 37.2, salta: 0.2, expresion: 'risa' },
          ],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 1.8, -0.2], de: 35.6, a: 41.8 },
        { tipo: 'notas', en: 'vecina', de: 36.4, a: 40.5 },
      ],
    },

    // 7 · (42–49 s) Amanecer: lluvia de notificaciones desde el cielo + protagonista aliviado abrazando su router verde
    {
      plato: 'amanecerVuelta',
      de: 42,
      transicion: { tipo: 'fundido', dur: 0.5 },
      camara: [
        { pos: [0, 1.75, 4.2], mira: [0, 1.35, 0.1], focal: 34 },
        { t: 44.2, pos: [0.15, 1.55, 3.0], mira: [0.15, 1.25, 0.2], focal: 38, mov: 'suave', dur: 4.0 },
      ],
      actores: {
        prota: {
          en: 'protaAmanecer',
          mira: 'der',
          pose: 'celebrar',
          expresion: 'contento',
          acciones: [
            { t: 43.2, anda: [-0.08, 0, 0.35], dur: 1.2, expresion: 'risa' },
            { t: 44.6, pose: 'abrir', expresion: 'risa', salta: 0.25 },
            { t: 46.2, pose: 'sostener', expresion: 'contento' },
          ],
        },
      },
      efectos: [
        { tipo: 'corazones', en: 'prota', de: 44.5, a: 48.8 },
        { tipo: 'brillos', en: [0.65, 1.2, 0.25], de: 42.3, a: 48.9 },
        { tipo: 'onda', en: [0.65, 1.35, 0.25], de: 42.6, a: 48.9 },
      ],
      alFotograma(t, { piezas }) {
        const notifs = [
          { ref: piezas.notif1, y0: 4.3, phase: 0.0 },
          { ref: piezas.notif2, y0: 4.6, phase: 0.5 },
          { ref: piezas.notif3, y0: 4.4, phase: 1.0 },
          { ref: piezas.notif4, y0: 4.8, phase: 1.4 },
          { ref: piezas.notif5, y0: 5.0, phase: 0.8 },
          { ref: piezas.notif6, y0: 4.9, phase: 1.8 },
        ];
        const dt = Math.max(0, t - 42);
        for (const n of notifs) {
          if (!n.ref) continue;
          const ciclo = ((dt * 1.15 + n.phase) % 2.4) / 2.4;
          n.ref.position.y = n.y0 - ciclo * 3.1;
          n.ref.rotation.z = Math.sin(dt * 4 + n.phase * 3) * 0.12;
        }
      },
    },

    // 8 · (49–56 s) Cierre: primer plano hero del router brillando en verde sobre el fondo cartoon del amanecer
    {
      plato: 'amanecerVuelta',
      de: 49,
      camara: [
        { pos: [0.65, 1.45, 2.55], mira: [0.65, 1.18, 0.25], focal: 42 },
        { t: 50.0, pos: [0.65, 1.5, 2.15], mira: [0.65, 1.2, 0.25], focal: 44, mov: 'suave', dur: 5.5 },
      ],
      actores: {},
      efectos: [
        { tipo: 'onda', en: [0.65, 1.35, 0.25], de: 49.1, a: 55.9 },
        { tipo: 'brillos', en: [0.65, 1.3, 0.25], de: 49.1, a: 55.9 },
      ],
      alFotograma(t, { piezas }) {
        const router = piezas.routerVerde;
        if (router) {
          const p = 1 + Math.sin(t * 5) * 0.04;
          router.scale.set(p, p, p);
        }
      },
    },
  ],
});
