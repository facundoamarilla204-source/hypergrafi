import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  safeArea: {
    horizontal: 80,
    top: 120,
    bottom: 140,
  },
} as const;

export const PALETTE = {
  // Fondos atmosféricos
  bgAbyssBlue: "#081226",
  bgNightViolet: "#120924",
  bgObsidian: "#05050A",

  // Superficies & grilla
  surfaceDark: "rgba(8, 18, 38, 0.78)",
  surfaceBorder: "rgba(148, 163, 184, 0.18)",
  gridLine: "rgba(148, 163, 184, 0.065)",
  gridAccent: "rgba(6, 182, 212, 0.14)",

  // Tipografía & subtítulos cinéticos
  textMuted: "#94A3B8",
  textWhite: "#FFFFFF",
  subtitlePillBlue: "#2563EB",
  subtitlePillGlow: "rgba(37, 99, 235, 0.55)",

  // Paleta semántica Tech
  cyan: "#06B6D4", // Señales / ondas
  emerald: "#10B981", // Conexión / éxito
  amber: "#F59E0B", // Energía / procesamiento
  coral: "#F43F5E", // Bloqueos / errores
} as const;

export type SemanticTone = "cyan" | "emerald" | "amber" | "coral";

export const SEMANTIC_COLORS: Record<SemanticTone, string> = {
  cyan: PALETTE.cyan,
  emerald: PALETTE.emerald,
  amber: PALETTE.amber,
  coral: PALETTE.coral,
};

const jakarta = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const jetbrains = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: jakarta.fontFamily,
  mono: jetbrains.fontFamily,
} as const;

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
