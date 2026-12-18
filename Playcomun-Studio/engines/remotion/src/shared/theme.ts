import { Easing } from "remotion";

export const TUTORIAL_COLORS = {
  primary: "#7C3AED",
  primaryLight: "#A78BFA",
  lavender: "#F5F3FF",
  border: "#E9E5F5",
  text: "#111111",
  textMuted: "#52525B",
  white: "#FFFFFF",
  // Google PageSpeed Insights authentic UI colors
  googleBlue: "#1A73E8",
  googleBlueDark: "#1557B0",
  googleGrayBg: "#F8F9FA",
  googleBorder: "#DADCE0",
  googleText: "#202124",
  googleMuted: "#5F6368",
  scoreGood: "#0CCE6B",
  scoreGoodBg: "#E6FAF0",
  scoreAverage: "#FFA400",
  scoreAverageBg: "#FFF5E0",
  scorePoor: "#FF4E42",
  scorePoorBg: "#FFECEB",
} as const;

export const TUTORIAL_FONTS = {
  display: '"Plus Jakarta Sans", sans-serif',
  body: '"Work Sans", sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
} as const;

export const REELS_SAFE_ZONES = {
  top: 130,
  bottom: 350,
  left: 64,
  right: 112,
  captionBottom: 230,
} as const;

export const MOTION_EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
} as const;

export const MOTION_SPRING = {
  smooth: { damping: 24, stiffness: 180, mass: 0.9 },
  snappy: { damping: 20, stiffness: 260, mass: 0.8 },
  gentle: { damping: 28, stiffness: 140, mass: 1 },
} as const;

export const getScoreColor = (score: number): { main: string; bg: string; label: string } => {
  if (score >= 90) {
    return {
      main: TUTORIAL_COLORS.scoreGood,
      bg: TUTORIAL_COLORS.scoreGoodBg,
      label: "Bueno",
    };
  }
  if (score >= 50) {
    return {
      main: TUTORIAL_COLORS.scoreAverage,
      bg: TUTORIAL_COLORS.scoreAverageBg,
      label: "Mejorable",
    };
  }
  return {
    main: TUTORIAL_COLORS.scorePoor,
    bg: TUTORIAL_COLORS.scorePoorBg,
    label: "Lento",
  };
};
