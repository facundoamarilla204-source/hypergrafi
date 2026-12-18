export { TUTORIAL01_CAPTIONS } from "./captions";

export const TUTORIAL01_FPS = 30;
export const TUTORIAL01_TOTAL_FRAMES = 2325; // 77.50 s @ 30 fps (voiceover 76.16 s + cierre limpio)

/**
 * Tiempos de escenas sincronizados con los timestamps reales de
 * assets/audio/tutorial01-voiceover.mp3 (ElevenLabs eleven_v4_turbo).
 */
export const TUTORIAL01_SCENES = {
  scene01Hook: { from: 0, duration: 194 }, // 0:00.0 – 0:06.5
  scene02EnterPageSpeed: { from: 194, duration: 281 }, // 0:06.5 – 0:15.8
  scene03RunningAnalysis: { from: 475, duration: 192 }, // 0:15.8 – 0:22.2
  scene04ResultsComparison: { from: 667, duration: 307 }, // 0:22.2 – 0:32.5
  scene05CoreMetrics: { from: 974, duration: 628 }, // 0:32.5 – 0:53.4
  scene06Diagnostics: { from: 1602, duration: 386 }, // 0:53.4 – 1:06.3
  scene07Outro: { from: 1988, duration: 337 }, // 1:06.3 – 1:17.5
} as const;

export const DEMO_URL = "https://playcomun.com";
export const PAGESPEED_URL = "https://pagespeed.web.dev/";

export const DEMO_METRICS = {
  desktop: {
    label: "Computadora",
    score: 96,
    lcp: "1.1 s",
    inp: "80 ms",
    cls: "0.02",
  },
  mobile: {
    label: "Celular",
    score: 74,
    lcp: "3.4 s",
    inp: "210 ms",
    cls: "0.14",
  },
} as const;

export interface DiagnosticItem {
  id: string;
  title: string;
  impact: string;
  severity: "high" | "medium";
}

export const DEMO_DIAGNOSTICS: DiagnosticItem[] = [
  {
    id: "hero-images",
    title: "Reducir el tamaño de las imágenes de portada",
    impact: "Ahorro estimado: ~1.2 s",
    severity: "high",
  },
  {
    id: "render-blocking",
    title: "Eliminar recursos que bloquean el renderizado inicial",
    impact: "Mejora directa en carga inicial",
    severity: "medium",
  },
  {
    id: "image-dimensions",
    title: "Definir ancho y alto en imágenes para evitar saltos visuales (CLS)",
    impact: "Estabilidad visual en celular",
    severity: "medium",
  },
];
