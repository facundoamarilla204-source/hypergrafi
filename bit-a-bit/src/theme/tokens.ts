import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
} as const;

export const THUMBNAIL_FRAMES = 30; // 0.5s @ 60fps para portada nítida en TikTok

export const IDE_COLORS = {
  bg: "#0D1117",
  surface: "#161B22",
  surfaceElevated: "#1C2128",
  border: "#30363D",
  borderSubtle: "#21262D",

  accent: "#38BDF8",
  accentGlow: "rgba(56, 189, 248, 0.16)",
  accentSoft: "rgba(56, 189, 248, 0.10)",
  accentBorder: "rgba(56, 189, 248, 0.42)",

  textPrimary: "#F0F6FC",
  textSecondary: "#8B949E",
  textMuted: "#6E7681",

  trafficRed: "#FF5F56",
  trafficYellow: "#FFBD2E",
  trafficGreen: "#27C93F",

  success: "#3FB950",
  warning: "#D29922",
  error: "#F85149",

  // Syntax highlighting
  synKeyword: "#FF7B72",
  synString: "#A5D6FF",
  synFunction: "#D2A8FF",
  synNumber: "#79C0FF",
  synComment: "#8B949E",
  synType: "#FFA657",
  synOperator: "#C9D1D9",
  synDefault: "#E6EDF3",
} as const;

export const IDE_SPRING = {
  snappy: { damping: 16, stiffness: 210, mass: 0.7 },
  smooth: { damping: 20, stiffness: 150, mass: 0.85 },
  gentle: { damping: 24, stiffness: 120, mass: 1 },
} as const;

const plusJakarta = loadPlusJakartaSans("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const jetbrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const IDE_FONTS = {
  ui: plusJakarta.fontFamily,
  mono: jetbrainsMono.fontFamily,
} as const;
