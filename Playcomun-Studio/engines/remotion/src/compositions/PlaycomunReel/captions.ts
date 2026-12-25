export interface KaraokeWord {
  word: string;
  startSec: number;
  endSec: number;
}

export interface KaraokeLineGroup {
  id: string;
  startSec: number;
  endSec: number;
  lines: [KaraokeWord[], KaraokeWord[]];
}

const distributeLineWords = (
  lineText: string,
  startSec: number,
  endSec: number
): KaraokeWord[] => {
  const words = lineText.trim().split(/\s+/).filter(Boolean);
  const totalWeight = words.reduce((sum, w) => sum + Math.max(2, w.length), 0);
  const duration = Math.max(0.2, endSec - startSec);
  let cursor = startSec;

  return words.map((word, index) => {
    const share = Math.max(2, word.length) / totalWeight;
    const wordEnd = index === words.length - 1 ? endSec : cursor + duration * share;
    const item: KaraokeWord = {
      word,
      startSec: cursor,
      endSec: wordEnd,
    };
    cursor = wordEnd;
    return item;
  });
};

const buildTwoLineSegment = (
  id: string,
  startSec: number,
  endSec: number,
  line1: string,
  line2: string
): KaraokeLineGroup => {
  const w1 = line1.trim().length;
  const w2 = line2.trim().length;
  const splitRatio = w1 / Math.max(1, w1 + w2);
  const midSec = startSec + (endSec - startSec) * splitRatio;

  return {
    id,
    startSec,
    endSec,
    lines: [
      distributeLineWords(line1, startSec, midSec),
      distributeLineWords(line2, midSec, endSec),
    ],
  };
};

/**
 * Subtítulos karaoke sincronizados con las 6 escenas (máximo 2 líneas por placa).
 * Cuando se genere y apruebe la voz en off definitiva, estos timestamps pueden
 * ajustarse con alineación palabra por palabra sin modificar la estructura visual.
 */
export const PLAYCOMUN_REEL_CAPTIONS: KaraokeLineGroup[] = [
  buildTwoLineSegment(
    "c1-hook",
    0.15,
    2.9,
    "¿Tenés una idea?",
    "La convertimos en software."
  ),
  buildTwoLineSegment(
    "c2-webs",
    3.15,
    6.85,
    "Páginas web y tiendas",
    "listas para vender."
  ),
  buildTwoLineSegment(
    "c3-apps",
    7.15,
    10.85,
    "Apps web y portales",
    "con roles claros."
  ),
  buildTwoLineSegment(
    "c4-systems",
    11.15,
    14.85,
    "Sistemas a medida:",
    "socios, cuotas y turnos."
  ),
  buildTwoLineSegment(
    "c5-statement",
    15.1,
    17.38,
    "Menos planillas.",
    "Más control."
  ),
  buildTwoLineSegment(
    "c6-outro",
    17.6,
    19.85,
    "Escribinos por privado",
    "con tu rubro."
  ),
];

/**
 * Guion de locución en off (español argentino, voseo) adaptado exactamente
 * a lo que muestra el video y al ritmo de 20 segundos.
 */
export const VOICEOVER_SCRIPT_ES_AR = [
  {
    scene: "IdeaHook",
    range: "00–03 s",
    text: "¿Tenés una idea? La convertimos en una solución que funciona.",
  },
  {
    scene: "ServiceWebs",
    range: "03–07 s",
    text: "Páginas web, landings y tiendas online listas para vender.",
  },
  {
    scene: "ServiceApps",
    range: "07–11 s",
    text: "Aplicaciones web y portales de clientes con roles y permisos claros.",
  },
  {
    scene: "ServiceSystems",
    range: "11–15 s",
    text: "Sistemas de gestión a medida para socios, cuotas, turnos y asistencias.",
  },
  {
    scene: "EditorialStatement",
    range: "15–17.5 s",
    text: "Menos planillas. Más control.",
  },
  {
    scene: "BrandOutro",
    range: "17.5–20 s",
    text: "Mandanos un mensaje privado con tu rubro.",
  },
] as const;
