import { Easing } from "remotion";

export const PLAYCOMUN_REEL_FPS = 30;
export const PLAYCOMUN_REEL_WIDTH = 1080;
export const PLAYCOMUN_REEL_HEIGHT = 1920;
export const PLAYCOMUN_REEL_TOTAL_FRAMES = 600; // 20.0s @ 30 fps

export const SCENE_TIMINGS = {
  ideaHook: { from: 0, durationInFrames: 90 }, // 00.0 – 03.0 s
  serviceWebs: { from: 90, durationInFrames: 120 }, // 03.0 – 07.0 s
  serviceApps: { from: 210, durationInFrames: 120 }, // 07.0 – 11.0 s
  serviceSystems: { from: 330, durationInFrames: 120 }, // 11.0 – 15.0 s
  editorialStatement: { from: 450, durationInFrames: 75 }, // 15.0 – 17.5 s
  brandOutro: { from: 525, durationInFrames: 75 }, // 17.5 – 20.0 s
} as const;

export const REEL_COLORS = {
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
  success: "#15803D",
  successBg: "#F0FDF4",
  successBorder: "#BBF7D0",
  warning: "#B45309",
  warningBg: "#FFFBEB",
  warningBorder: "#FDE68A",
  shadowSoft: "0 18px 44px rgba(124, 58, 237, 0.08), 0 4px 14px rgba(17, 17, 17, 0.04)",
  shadowCard: "0 12px 30px rgba(124, 58, 237, 0.07), 0 2px 8px rgba(17, 17, 17, 0.03)",
} as const;

export const REEL_FONTS = {
  display: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  body: '"Work Sans", -apple-system, BlinkMacSystemFont, sans-serif',
} as const;

export const REEL_SAFE_ZONE = {
  top: 136,
  left: 64,
  right: 96,
  captionBottom: 248,
} as const;

export const REEL_EASE = {
  editorial: Easing.bezier(0.16, 1, 0.3, 1),
  smooth: Easing.bezier(0.22, 1, 0.36, 1),
} as const;

export const REEL_SPRING = {
  crisp: { damping: 22, stiffness: 220, mass: 0.8 },
  smooth: { damping: 24, stiffness: 170, mass: 0.9 },
  gentle: { damping: 28, stiffness: 140, mass: 1.0 },
} as const;

export const SERVICES_LIST = [
  {
    number: "01",
    title: "Páginas web y tiendas",
    short: "Institucional, landing y catálogo",
  },
  {
    number: "02",
    title: "Aplicaciones web",
    short: "Portales, usuarios y roles",
  },
  {
    number: "03",
    title: "Sistemas de gestión",
    short: "Socios, cuotas y turnos",
  },
] as const;
