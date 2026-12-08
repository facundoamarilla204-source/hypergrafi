import { BRAND_COLORS } from "../../../theme/brand";

/**
 * Sistema unificado de iluminación y volúmenes 3D estilizados
 * para Paola Avila Propiedades — Video 03.
 * Luz principal: superior-izquierda (45°).
 */
export const ISO_PALETTE = {
  // Superficies arquitectónicas marfil / piedra cálida
  topLight: "#FFFFFF",
  leftFace: "#F6F1E8",
  rightFace: "#E7DFD2",
  deepShade: "#D6CCBC",
  plinthLeft: "#EDE6DA",
  plinthRight: "#DDD4C4",

  // Acento Rojo Inmobiliaria con volumen 3D
  redTop: "#F0382F",
  redLeft: BRAND_COLORS.red, // #E2231A
  redRight: "#B31912",
  redTint: "#FDECEB",
  redGlow: "rgba(226, 35, 26, 0.14)",

  // Grafito arquitectónico con volumen 3D
  graphiteTop: "#383634",
  graphiteLeft: "#262523",
  graphiteRight: "#161514",
  graphiteStroke: BRAND_COLORS.graphite, // #1E1E1E
  graphiteMuted: BRAND_COLORS.graphiteMuted, // #5A5753

  // Vidrios cálidos y sombras proyectadas
  glassLight: "#FFF7F5",
  glassMid: "#F8DFDC",
  shadowSoft: "rgba(30, 30, 30, 0.08)",
  shadowCard: "0 18px 42px rgba(30, 30, 30, 0.075)",
} as const;
