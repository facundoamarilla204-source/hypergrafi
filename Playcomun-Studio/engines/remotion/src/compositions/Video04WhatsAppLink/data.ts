export { VIDEO04_WA_CAPTIONS } from "./captions";

export const VIDEO04_WA_FPS = 30;
export const VIDEO04_WA_TOTAL_FRAMES = 1590; // 53.00 s @ 30 fps (voiceover 51.36 s + cierre limpio)

/**
 * Tiempos exactos de las 6 escenas sincronizados con assets/audio/video04-voiceover.mp3
 * (ElevenLabs · voz htFfPSZGJwjBv1CL0aMD · eleven_v4_turbo).
 */
export const VIDEO04_WA_SCENES = {
  scene01Hook: { from: 0, duration: 177 }, // 0:00.0 – 0:05.90 ("Si todavía le decís... estás perdiendo ventas.")
  scene02Promise: { from: 177, duration: 198 }, // 0:05.90 – 0:12.50 ("Hoy la gente quiere... en diez segundos.")
  scene03BaseLink: { from: 375, duration: 414 }, // 0:12.50 – 0:26.30 ("Solo necesitás escribir... empieza con 549.")
  scene04CustomMessage: { from: 789, duration: 290 }, // 0:26.30 – 0:35.97 ("Y si querés... por %20.")
  scene05WhereToUse: { from: 1079, duration: 153 }, // 0:35.97 – 0:41.07 ("Ese link lo podés poner... QR en tu local.")
  scene06ResultOutro: { from: 1232, duration: 358 }, // 0:41.07 – 0:53.00 ("Al tocarlo... + BrandOutro")
} as const;

export const WA_EXAMPLE = {
  base: "wa.me/",
  countryCode: "549",
  countryLabel: "Argentina",
  phoneRaw: "11-2345-6789",
  phoneClean: "1123456789",
  queryParam: "?text=",
  encodedMsg: "Hola%20quiero%20info",
  decodedMsg: "Hola quiero info",
} as const;

export interface PlacementItem {
  id: string;
  title: string;
  subtitle: string;
  triggerFrame: number;
}

export const WA_PLACEMENTS: PlacementItem[] = [
  {
    id: "ig-bio",
    title: "Bio de Instagram",
    subtitle: "Link directo en tu perfil",
    triggerFrame: 34, // ~37.1s ("en la bio de Instagram")
  },
  {
    id: "web-cta",
    title: "Botón en tu web",
    subtitle: "Un clic desde tu landing",
    triggerFrame: 70, // ~38.3s ("en un botón de tu web")
  },
  {
    id: "local-qr",
    title: "QR en tu local",
    subtitle: "Escanean y te escriben",
    triggerFrame: 106, // ~39.5s ("o en un QR en tu local")
  },
];
