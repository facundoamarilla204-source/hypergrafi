import React from "react";
import { BLUEPRINT_COLORS, BLUEPRINT_FONTS } from "../../../theme/tokens";

export type FaceDotPoint = {
  x: number;
  y: number;
  depthMm?: string;
  revealOrder: number; // 0..1
};

// Perfil humano limpio mirando hacia la izquierda (hacia el teléfono)
// Coordenadas locales centradas en (0, 0), ancho ~260, alto ~380
const FACE_PROFILE_PATH =
  "M 52 -162 C 12 -166 -28 -154 -52 -124 C -68 -104 -74 -76 -72 -52 L -70 -36 C -80 -22 -98 2 -106 18 C -110 26 -104 34 -92 36 L -74 39 C -74 48 -78 56 -84 62 C -76 68 -72 74 -74 82 C -80 88 -78 96 -70 100 C -74 114 -68 134 -50 144 C -32 154 -8 152 14 146 L 26 184";

const TOPOGRAPHIC_LINES = [
  // Curva topográfica 1 (cercana al perfil)
  "M 62 -144 C 24 -146 -12 -136 -34 -108 C -48 -88 -52 -64 -50 -40 C -58 -24 -70 -4 -76 14 C -74 26 -58 32 -52 44 C -54 64 -52 84 -48 106 C -42 126 -24 136 8 132",
  // Curva topográfica 2 (pómulo / órbita)
  "M 76 -120 C 42 -122 12 -110 -8 -84 C -22 -64 -26 -38 -24 -12 C -28 10 -32 34 -26 62 C -20 92 -4 114 26 116",
  // Curva topográfica 3 (sien / mandíbula)
  "M 92 -90 C 64 -92 38 -78 22 -52 C 8 -28 6 4 12 38 C 18 70 36 94 64 98",
  // Contorno de órbita ocular
  "M -56 -48 C -40 -58 -18 -54 -14 -40 C -18 -26 -40 -24 -56 -34",
  // Contorno de pómulo
  "M -56 14 C -36 18 -14 10 4 -6",
  // Contorno comisura / mentón
  "M -68 74 C -46 78 -26 72 -12 60",
  // Contorno posterior cráneo
  "M 52 -162 C 102 -156 130 -106 128 -36 C 126 34 102 96 70 142 L 72 184",
];

// Puntos 3D precisos distribuidos sobre la topografía facial
export const FACE_DOTS: FaceDotPoint[] = [
  { x: -52, y: -124, revealOrder: 0.05 },
  { x: -64, y: -96, revealOrder: 0.1 },
  { x: -72, y: -66, depthMm: "Z: 21.4mm", revealOrder: 0.14 },
  { x: -70, y: -38, revealOrder: 0.18 },
  { x: -88, y: -10, revealOrder: 0.22 },
  { x: -104, y: 20, depthMm: "Z: 14.2mm", revealOrder: 0.26 },
  { x: -80, y: 38, revealOrder: 0.3 },
  { x: -78, y: 64, revealOrder: 0.34 },
  { x: -74, y: 92, revealOrder: 0.38 },
  { x: -58, y: 134, depthMm: "Z: 28.5mm", revealOrder: 0.42 },
  { x: -34, y: -108, revealOrder: 0.46 },
  { x: -46, y: -76, revealOrder: 0.5 },
  { x: -48, y: -42, revealOrder: 0.54 },
  { x: -62, y: -6, revealOrder: 0.58 },
  { x: -54, y: 36, revealOrder: 0.62 },
  { x: -50, y: 78, revealOrder: 0.66 },
  { x: -34, y: 118, revealOrder: 0.7 },
  { x: -10, y: -86, revealOrder: 0.74 },
  { x: -20, y: -44, revealOrder: 0.78 },
  { x: -24, y: -4, revealOrder: 0.81 },
  { x: -24, y: 40, revealOrder: 0.84 },
  { x: -12, y: 84, revealOrder: 0.87 },
  { x: 18, y: -58, revealOrder: 0.9 },
  { x: 12, y: -12, revealOrder: 0.92 },
  { x: 14, y: 36, revealOrder: 0.95 },
  { x: 34, y: 76, revealOrder: 0.98 },
];

type TopographicFaceSvgProps = {
  x: number;
  y: number;
  scale?: number;
  strokeColor?: string;
  meshColor?: string;
  dotColor?: string;
  revealProgress?: number; // 0..1 controla visibilidad de contorno
  dotsProgress?: number; // 0..1 controla encendido de puntos 3D
  showMesh?: boolean;
  showDepthCallouts?: boolean;
};

export const TopographicFaceSvg: React.FC<TopographicFaceSvgProps> = ({
  x,
  y,
  scale = 1,
  strokeColor = BLUEPRINT_COLORS.inkDark,
  meshColor = "#94A3B8",
  dotColor = BLUEPRINT_COLORS.orange,
  revealProgress = 1,
  dotsProgress = 0,
  showMesh = true,
  showDepthCallouts = false,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={revealProgress}>
      {/* Malla topográfica 3D con grosor reforzado para móvil */}
      {showMesh ? (
        <g fill="none" stroke={meshColor} strokeWidth={2.3} strokeLinecap="round">
          {TOPOGRAPHIC_LINES.map((d, idx) => (
            <path key={idx} d={d} strokeDasharray={idx < 3 ? undefined : "5 5"} />
          ))}
          {/* Líneas transversales de relieve */}
          <line x1={-66} y1={-90} x2={46} y2={-90} strokeDasharray="3 5" opacity={0.62} />
          <line x1={-70} y1={-40} x2={68} y2={-40} strokeDasharray="3 5" opacity={0.62} />
          <line x1={-98} y1={20} x2={72} y2={20} strokeDasharray="3 5" opacity={0.62} />
          <line x1={-72} y1={82} x2={64} y2={82} strokeDasharray="3 5" opacity={0.62} />
        </g>
      ) : null}

      {/* Perfil facial principal limpio */}
      <path
        d={FACE_PROFILE_PATH}
        fill="none"
        stroke={strokeColor}
        strokeWidth={3.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Puntos infrarrojos 3D proyectados */}
      {dotsProgress > 0
        ? FACE_DOTS.map((pt, idx) => {
            const active = dotsProgress >= pt.revealOrder;
            if (!active) return null;
            return <circle key={idx} cx={pt.x} cy={pt.y} r={4.6} fill={dotColor} />;
          })
        : null}

      {/* 3 cotas de profundidad ordenadas a la derecha con líneas guía rectas sin pisar puntos */}
      {showDepthCallouts && dotsProgress > 0.25 ? (
        <g>
          {[
            { ptX: -72, ptY: -66, labelY: -102, text: "Z: 21.4mm", minDots: 0.2 },
            { ptX: -104, ptY: 20, labelY: 10, text: "Z: 14.2mm", minDots: 0.35 },
            { ptX: -58, ptY: 134, labelY: 122, text: "Z: 28.5mm", minDots: 0.5 },
          ].map((c, idx) => {
            if (dotsProgress < c.minDots) return null;
            const colX = 112;
            return (
              <g key={idx}>
                {/* Línea guía recta hasta la columna derecha sin tapar el rostro */}
                <polyline
                  points={`${c.ptX},${c.ptY} ${colX - 18},${c.labelY + 15} ${colX},${c.labelY + 15}`}
                  fill="none"
                  stroke={dotColor}
                  strokeWidth={1.8}
                  strokeDasharray="4 4"
                />
                <circle cx={c.ptX} cy={c.ptY} r={6} fill="none" stroke={dotColor} strokeWidth={2} />
                <rect
                  x={colX}
                  y={c.labelY}
                  width={132}
                  height={32}
                  rx={6}
                  fill={BLUEPRINT_COLORS.surfaceLight}
                  stroke={BLUEPRINT_COLORS.inkDark}
                  strokeWidth={1.5}
                />
                <text
                  x={colX + 10}
                  y={c.labelY + 21}
                  fill={BLUEPRINT_COLORS.inkDark}
                  fontFamily={BLUEPRINT_FONTS.mono}
                  fontSize={16}
                  fontWeight={700}
                >
                  {c.text}
                </text>
              </g>
            );
          })}
        </g>
      ) : null}
    </g>
  );
};

/**
 * Rostro frontal minimalista de ingeniería (para Escena 2: Iluminador IR).
 * Orientado de frente al sensor para que el cono de luz infrarroja bañe toda la cara.
 */
export const FrontalFaceSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  strokeColor?: string;
  accentColor?: string;
  revealProgress?: number;
}> = ({
  x,
  y,
  scale = 1,
  strokeColor = BLUEPRINT_COLORS.inkLight,
  accentColor = BLUEPRINT_COLORS.orange,
  revealProgress = 1,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={revealProgress}>
      {/* Retícula biométrica frontal muy sutil */}
      <g stroke={accentColor} strokeWidth={1.4} opacity={0.45} strokeDasharray="5 6">
        <line x1={0} y1={-155} x2={0} y2={155} />
        <line x1={-115} y1={-22} x2={115} y2={-22} />
        <line x1={-95} y1={42} x2={95} y2={42} />
      </g>

      {/* Contorno simétrico limpio de cabeza y mandíbula */}
      <path
        d="M -102 -36 C -104 -116 -58 -154 0 -154 C 58 -154 104 -116 102 -36 C 102 28 84 88 46 124 C 28 140 14 148 0 148 C -14 148 -28 140 -46 124 C -84 88 -102 28 -102 -36 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Orejas minimalistas */}
      <path
        d="M -102 -20 C -114 -18 -116 12 -100 26"
        fill="none"
        stroke={strokeColor}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <path
        d="M 102 -20 C 114 -18 116 12 100 26"
        fill="none"
        stroke={strokeColor}
        strokeWidth={2.6}
        strokeLinecap="round"
      />

      {/* Cejas */}
      <path
        d="M -66 -46 Q -42 -58 -18 -46"
        fill="none"
        stroke={strokeColor}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path
        d="M 18 -46 Q 42 -58 66 -46"
        fill="none"
        stroke={strokeColor}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Ojos limpios de trazo técnico */}
      <path
        d="M -62 -22 Q -42 -34 -22 -22 Q -42 -12 -62 -22 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <circle cx={-42} cy={-22} r={5} fill={strokeColor} />

      <path
        d="M 22 -22 Q 42 -34 62 -22 Q 42 -12 22 -22 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <circle cx={42} cy={-22} r={5} fill={strokeColor} />

      {/* Puente y base de la nariz */}
      <path
        d="M 0 -28 L 0 26 Q -10 38 -18 34 M 0 26 Q 10 38 18 34"
        fill="none"
        stroke={strokeColor}
        strokeWidth={2.6}
        strokeLinecap="round"
      />

      {/* Boca neutral limpia */}
      <path
        d="M -32 72 Q 0 84 32 72"
        fill="none"
        stroke={strokeColor}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path
        d="M -22 86 Q 0 92 22 86"
        fill="none"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.7}
      />

      {/* Puntos de referencia de detección IR en pómulos y frente */}
      {[
        { cx: -42, cy: -22 },
        { cx: 42, cy: -22 },
        { cx: 0, cy: 26 },
        { cx: -58, cy: 26 },
        { cx: 58, cy: 26 },
        { cx: 0, cy: 148 },
      ].map((pt, i) => (
        <circle key={i} cx={pt.cx} cy={pt.cy} r={4} fill={accentColor} />
      ))}
    </g>
  );
};
