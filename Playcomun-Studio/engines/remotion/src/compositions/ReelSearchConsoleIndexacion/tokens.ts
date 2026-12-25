import { Easing } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../design-system/tokens";

export const GSC_REEL_FPS = 30;
export const GSC_REEL_WIDTH = 1080;
export const GSC_REEL_HEIGHT = 1920;
export const GSC_REEL_TOTAL_FRAMES = 2465; // 82.17 s @ 30 fps (sincronizado con voiceover)

export const GSC_SCENE_TIMINGS = {
  hook: { from: 0, durationInFrames: 355 }, // 00.00 – 11.83 s
  domainVerify: { from: 355, durationInFrames: 449 }, // 11.83 – 26.80 s
  sitemap: { from: 804, durationInFrames: 352 }, // 26.80 – 38.53 s
  urlInspect: { from: 1156, durationInFrames: 369 }, // 38.53 – 50.83 s
  blockingCheck: { from: 1525, durationInFrames: 342 }, // 50.83 – 62.23 s
  followUpOutro: { from: 1867, durationInFrames: 598 }, // 62.23 – 82.17 s
} as const;

export const GSC_COLORS = {
  // Identidad Playcomun (encuadre editorial, titulares y acentos)
  bg: "#FFFFFF",
  surface: "#F5F3FF",
  surfaceSubtle: "#FAF9FE",
  border: "#E9E5F5",
  borderActive: "#C4B5FD",
  primary: "#7C3AED",
  secondary: "#A78BFA",
  ink: "#111111",
  inkMuted: "#52525B",
  inkSoft: "#71717A",

  // Neutros fieles a la UI real de Google Search Console (sin cajas violetas)
  gscBg: "#FFFFFF",
  gscChrome: "#F8F9FA",
  gscBorder: "#DADCE0",
  gscInk: "#202124",
  gscMuted: "#5F6368",
  gscBlue: "#1A73E8",
  gscBlueSoft: "#E8F0FE",
  gscGreen: "#137333",
  gscGreenSoft: "#E6F4EA",
  gscRed: "#C5221F",
  gscRedSoft: "#FCE8E6",

  shadowNeutral: "0 16px 40px rgba(17, 17, 17, 0.07), 0 2px 10px rgba(17, 17, 17, 0.04)",
} as const;

export const GSC_FONTS = {
  display: FONT_DISPLAY,
  body: FONT_BODY,
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
} as const;

export const GSC_SAFE_ZONE = {
  top: 136,
  left: 64,
  right: 96,
  captionBottom: 236,
} as const;

export const GSC_EASE = {
  editorial: Easing.bezier(0.16, 1, 0.3, 1),
  smooth: Easing.bezier(0.22, 1, 0.36, 1),
} as const;

export const GSC_SPRING = {
  crisp: { damping: 26, stiffness: 210, mass: 0.9 },
  smooth: { damping: 30, stiffness: 170, mass: 1.0 },
  gentle: { damping: 34, stiffness: 140, mass: 1.0 },
} as const;

/**
 * Slots explícitos para capturas reales de Google Search Console.
 * Cuando existan los PNG reales en `Playcomun-Studio/assets/images/gsc/`,
 * cambiar `available: true` para renderizar la captura original sin alterarla.
 */
export const GSC_CAPTURE_SLOTS = {
  domainVerify: {
    slotId: "TODO_REAL_GSC_CAPTURE_DOMAIN_DNS",
    assetPath: "images/gsc/01-propiedad-dns.png",
    available: false,
  },
  sitemaps: {
    slotId: "TODO_REAL_GSC_CAPTURE_SITEMAPS",
    assetPath: "images/gsc/02-sitemaps.png",
    available: false,
  },
  urlInspect: {
    slotId: "TODO_REAL_GSC_CAPTURE_URL_INSPECT",
    assetPath: "images/gsc/03-inspeccion-url.png",
    available: false,
  },
  blockingCheck: {
    slotId: "TODO_REAL_GSC_CAPTURE_BLOCKING",
    assetPath: "images/gsc/04-paginas-bloqueos.png",
    available: false,
  },
  pagesCoverage: {
    slotId: "TODO_REAL_GSC_CAPTURE_PAGES_COVERAGE",
    assetPath: "images/gsc/05-paginas-cobertura.png",
    available: false,
  },
} as const;
