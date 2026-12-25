import { Easing } from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../design-system/tokens";

export const SEO_REEL_FPS = 30;
export const SEO_REEL_WIDTH = 1080;
export const SEO_REEL_HEIGHT = 1920;
export const SEO_REEL_TOTAL_FRAMES = 2350; // 78.33 s @ 30 fps (sincronizado con voiceover.mp3)

export const SEO_SCENE_TIMINGS = {
  hook: { from: 0, durationInFrames: 320 }, // 00.00 – 10.67 s
  hierarchy: { from: 320, durationInFrames: 487 }, // 10.67 – 26.90 s
  realText: { from: 807, durationInFrames: 351 }, // 26.90 – 38.60 s
  structuredData: { from: 1158, durationInFrames: 361 }, // 38.60 – 50.63 s
  techBase: { from: 1519, durationInFrames: 257 }, // 50.63 – 59.20 s
  coherenceOutro: { from: 1776, durationInFrames: 574 }, // 59.20 – 78.33 s
} as const;

export const SEO_COLORS = {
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
  dangerMuted: "#9F1239",
  dangerBg: "#FFF1F2",
  dangerBorder: "#FECDD3",
  shadowSoft: "0 18px 44px rgba(124, 58, 237, 0.08), 0 4px 14px rgba(17, 17, 17, 0.04)",
  shadowSubtle: "0 10px 28px rgba(17, 17, 17, 0.04)",
} as const;

export const SEO_FONTS = {
  display: FONT_DISPLAY,
  body: FONT_BODY,
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
} as const;

export const SEO_SAFE_ZONE = {
  top: 136,
  left: 64,
  right: 96,
  captionBottom: 236,
} as const;

export const SEO_EASE = {
  editorial: Easing.bezier(0.16, 1, 0.3, 1),
  smooth: Easing.bezier(0.22, 1, 0.36, 1),
} as const;

/**
 * Resortes críticamente amortiguados (sin rebotes bruscos, siguiendo estética editorial Playcomun).
 */
export const SEO_SPRING = {
  crisp: { damping: 26, stiffness: 210, mass: 0.9 },
  smooth: { damping: 30, stiffness: 170, mass: 1.0 },
  gentle: { damping: 34, stiffness: 140, mass: 1.0 },
} as const;
