import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";

export const BLUEPRINT_VIDEO = {
  width: 1080,
  height: 1920,
  fps: 60,
} as const;

export const SAFE_ZONES = {
  marginLeft: 84,
  marginRight: 110,
  headlineTop: 170,
  headlineBottom: 400,
  diagramTop: 430,
  diagramBottom: 1580,
  pillTop: 1580,
  pillBottom: 1700,
} as const;

// Paleta cálida "Friendly Everyday Explainer" (Duolingo / Google / educativo moderno)
export const FRIENDLY_COLORS = {
  // Fondos
  bgCream: "#FFF9F0",
  bgNight: "#1E293B",

  // Formas orgánicas sutiles de fondo
  blobCream1: "#FFEDD5", // durazno muy suave
  blobCream2: "#DBEAFE", // celeste pastel
  blobCream3: "#D1FAE5", // menta pastel
  blobNight1: "#273549",
  blobNight2: "#334155",

  // Superficies
  surfaceWhite: "#FFFFFF",
  surfaceNightCard: "#283548",
  borderSoft: "#E2E8F0",
  borderNight: "#3E4F69",

  // Textos
  textNavy: "#1E293B",
  textMuted: "#64748B",
  textCream: "#FFF9F0",
  textNightMuted: "#CBD5E1",

  // Acentos alegres y sólidos
  coral: "#FF6B4A",
  skyBlue: "#3B82F6",
  yellow: "#FBBF24",
  mint: "#10B981",

  // Tonos ilustración flat de personaje
  skinBase: "#FBD5B5",
  skinShadow: "#F3BD92",
  cheekBlush: "#FDA4AF",
  hairDark: "#334155",
} as const;

// Alias de compatibilidad para componentes compartidos
export const BLUEPRINT_COLORS = {
  bgLight: FRIENDLY_COLORS.bgCream,
  gridLight: FRIENDLY_COLORS.blobCream1,
  bgDark: FRIENDLY_COLORS.bgNight,
  gridDark: FRIENDLY_COLORS.blobNight1,
  surfaceLight: FRIENDLY_COLORS.surfaceWhite,
  borderLight: FRIENDLY_COLORS.borderSoft,
  surfaceDark: FRIENDLY_COLORS.surfaceNightCard,
  borderDark: FRIENDLY_COLORS.borderNight,
  inkDark: FRIENDLY_COLORS.textNavy,
  inkLight: FRIENDLY_COLORS.textCream,
  textSecondaryLight: FRIENDLY_COLORS.textMuted,
  textSecondaryDark: FRIENDLY_COLORS.textNightMuted,
  orange: FRIENDLY_COLORS.coral,
  orangeTint: "rgba(255, 107, 74, 0.16)",
  blue: FRIENDLY_COLORS.skyBlue,
  blueTint: "rgba(59, 130, 246, 0.14)",
  emerald: FRIENDLY_COLORS.mint,
  emeraldTint: "rgba(16, 185, 129, 0.15)",
  yellow: FRIENDLY_COLORS.yellow,
} as const;

export type FriendlyAccent = "coral" | "blue" | "yellow" | "mint";
export type BlueprintAccent = "orange" | "blue" | "emerald" | "yellow";
export type BlueprintMode = "light" | "dark";

export const ACCENT_HEX: Record<BlueprintAccent, string> = {
  orange: FRIENDLY_COLORS.coral,
  blue: FRIENDLY_COLORS.skyBlue,
  emerald: FRIENDLY_COLORS.mint,
  yellow: FRIENDLY_COLORS.yellow,
};

export const CARD_SHADOW_LIGHT = "0 18px 40px rgba(30, 41, 59, 0.08)";
export const CARD_SHADOW_DARK = "0 20px 44px rgba(15, 23, 42, 0.32)";

// Físicas amigables con rebote elástico y personalidad
export const FRIENDLY_SPRING = {
  pop: { damping: 12, stiffness: 160, mass: 0.7 },
  bouncy: { damping: 10, stiffness: 170, mass: 0.68 },
  snap: { damping: 14, stiffness: 190, mass: 0.75 },
  gentle: { damping: 18, stiffness: 120, mass: 0.9 },
} as const;

export const ENGINEERING_SPRING = {
  firm: FRIENDLY_SPRING.pop,
  snappy: FRIENDLY_SPRING.bouncy,
  mechanical: FRIENDLY_SPRING.snap,
  gentle: FRIENDLY_SPRING.gentle,
} as const;

const nunito = loadNunito("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

export const BLUEPRINT_FONTS = {
  sans: nunito.fontFamily,
  mono: nunito.fontFamily, // Cero fuentes monoespaciadas técnicas
} as const;
