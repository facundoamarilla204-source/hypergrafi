export { VIDEO02_CAPTIONS } from "./captions";

export const VIDEO02_FPS = 30;
export const VIDEO02_TOTAL_FRAMES = 1680; // 56.00 s @ 30 fps (voiceover 53.92 s + cierre limpio)

/**
 * Tiempos de las 6 escenas sincronizados con los timestamps reales de
 * assets/audio/tutorial02-voiceover.mp3 (ElevenLabs eleven_v4_turbo).
 */
export const VIDEO02_SCENES = {
  scene01Hook: { from: 0, duration: 223 }, // 0:00.0 – 0:07.4
  scene02EnterSquoosh: { from: 223, duration: 381 }, // 0:07.4 – 0:20.1
  scene03SelectWebP: { from: 604, duration: 232 }, // 0:20.1 – 0:27.9
  scene04CompareBeforeAfter: { from: 836, duration: 159 }, // 0:27.9 – 0:33.2
  scene05ResultsAndDownload: { from: 995, duration: 417 }, // 0:33.2 – 0:47.1
  scene06Outro: { from: 1412, duration: 268 }, // 0:47.1 – 0:56.0
} as const;

export const SQUOOSH_URL = "https://squoosh.app/";
export const DEMO_SITE_URL = "https://tuweb.com";
export const DEMO_PHOTO_SRC = "images/hero-landing.png";

export const DEMO_FILE = {
  originalName: "portada-web.jpg",
  originalSizeMb: 3.2,
  originalSizeLabel: "3.2 MB",
  originalFormat: "JPG",
  originalLoadTime: "4.8 s",
  optimizedName: "portada-web.webp",
  optimizedSizeKb: 140,
  optimizedSizeLabel: "140 KB",
  optimizedFormat: "WebP",
  optimizedQuality: 75,
  optimizedLoadTime: "0.2 s",
  reductionPercent: 96,
  reductionLabel: "-96%",
} as const;

export const SQUOOSH_FORMATS = ["MozJPEG", "WebP", "AVIF", "OxiPNG"] as const;
export type SquooshFormat = (typeof SQUOOSH_FORMATS)[number];
