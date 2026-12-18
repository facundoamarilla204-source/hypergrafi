export { VIDEO03_CAPTIONS } from "./captions";

export const VIDEO03_FPS = 30;
export const VIDEO03_TOTAL_FRAMES = 1500; // 50.00 s @ 30 fps (voiceover 47.20 s + cierre limpio)

/**
 * Tiempos de las 6 escenas sincronizados con los timestamps reales de
 * assets/audio/tutorial03-voiceover.mp3 (ElevenLabs · voz htFfPSZGJwjBv1CL0aMD).
 */
export const VIDEO03_SCENES = {
  scene01Hook: { from: 0, duration: 231 }, // 0:00.0 – 0:07.7
  scene02OpenDevTools: { from: 231, duration: 189 }, // 0:07.7 – 0:14.0
  scene03ToggleDeviceMode: { from: 420, duration: 228 }, // 0:14.0 – 0:21.6
  scene04TestScreenSizes: { from: 648, duration: 210 }, // 0:21.6 – 0:28.6
  scene05ThreeKeyChecks: { from: 858, duration: 300 }, // 0:28.6 – 0:38.6
  scene06Outro: { from: 1158, duration: 342 }, // 0:38.6 – 0:50.0
} as const;

export const DEMO_URL = "https://playcomun.com";
export const DEMO_HERO_IMG = "images/hero-landing.png";

export const DEVICE_PRESETS = [
  { name: "Responsive", width: 390, height: 844 },
  { name: "iPhone 14 Pro", width: 390, height: 844 },
  { name: "Pixel 7", width: 412, height: 915 },
  { name: "iPhone SE", width: 375, height: 667 },
] as const;

export type DevicePresetName = (typeof DEVICE_PRESETS)[number]["name"];

export interface MobileCheckItem {
  step: string;
  title: string;
  description: string;
  badge: string;
}

export const MOBILE_CHECKLIST: MobileCheckItem[] = [
  {
    step: "01",
    title: "Textos legibles",
    description: "Que no se corten ni queden diminutos al leer desde el celular.",
    badge: "16px+ claro",
  },
  {
    step: "02",
    title: "Botones cómodos",
    description: "Fáciles de tocar con el dedo pulgar, sin errores ni amontonamientos.",
    badge: "Área táctil OK",
  },
  {
    step: "03",
    title: "Sin scroll horizontal",
    description: "Que la página encaje exacta en el ancho y no se mueva de costado.",
    badge: "0px desborde",
  },
];
