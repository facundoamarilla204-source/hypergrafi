import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: interFont } = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: monoFont } = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const COLORS = {
  bg: "#080B12",
  bgElevated: "#111624",
  bgCard: "#151B2B",
  bgCardSoft: "rgba(21, 27, 43, 0.85)",
  border: "rgba(255, 255, 255, 0.09)",
  borderOrange: "rgba(255, 122, 26, 0.38)",
  orange: "#FF7A1A",
  orangeLight: "#FF9B4E",
  orangeGlow: "rgba(255, 122, 26, 0.22)",
  emerald: "#10B981",
  emeraldBg: "rgba(16, 185, 129, 0.14)",
  red: "#EF4444",
  redBg: "rgba(239, 68, 68, 0.14)",
  white: "#F8FAFC",
  muted: "#94A3B8",
  subtle: "#64748B",
} as const;

export const SAFE_PADDING = {
  top: 130,
  bottom: 150,
  horizontal: 76,
} as const;
