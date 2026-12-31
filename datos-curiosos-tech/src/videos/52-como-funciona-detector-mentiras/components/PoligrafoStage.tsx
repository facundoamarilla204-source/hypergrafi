import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { SubtitleChunk } from "../script";

export const POLY_PALETTE = {
  bgRoom: "#0B1020",
  bgWallTop: "#131C31",
  bgWallBot: "#0B1120",
  lampWarm: "#FDE047",
  lampAmber: "#F59E0B",
  tableSteel: "#334155",
  tableDark: "#1E293B",
  paperCream: "#FEFCE8",
  paperGrid: "#CBD5E1",
  cyan: "#38BDF8",
  cyanBright: "#7DD3FC",
  mint: "#34D399",
  yellow: "#FACC15",
  goldWord: "#FFD23F",
  coral: "#FB7185",
  alertRed: "#EF4444",
  white: "#FFFDF7",
  ink: "#0B0D14",
  mutedWord: "rgba(255, 253, 247, 0.56)",
} as const;

export const PolySvgDefs: React.FC<{ prefix?: string }> = ({ prefix = "poly" }) => (
  <defs>
    <linearGradient id={`${prefix}-wall-grad`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#090E1C" />
      <stop offset="55%" stopColor="#162138" />
      <stop offset="100%" stopColor="#0D1526" />
    </linearGradient>

    <linearGradient id={`${prefix}-lamp-cone`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.44" />
      <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </linearGradient>

    <radialGradient id={`${prefix}-red-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#EF4444" stopOpacity="0.55" />
      <stop offset="60%" stopColor="#EF4444" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
    </radialGradient>

    <radialGradient id={`${prefix}-cyan-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
      <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.12" />
      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
    </radialGradient>

    <filter id={`${prefix}-soft-glow`} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="10" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

/**
 * Sala de interrogatorio 2.5D en perspectiva con contornos negros cel-shaded,
 * lámpara cenital cálida oscilando suavemente y espejo espía frío al fondo.
 */
export const InterrogationRoomBackdrop: React.FC<{
  prefix?: string;
  frame?: number;
  lampTint?: "warm" | "red" | "cool";
  showTable?: boolean;
}> = ({ prefix = "poly", frame = 0, lampTint = "warm", showTable = true }) => {
  const sway = Math.sin(frame * 0.045) * 3.5;

  return (
    <g>
      {/* Paredes de la sala */}
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#${prefix}-wall-grad)`} />

      {/* Líneas de perspectiva de esquinas de la habitación */}
      <line x1={120} y1={0} x2={120} y2={1320} stroke={POLY_PALETTE.ink} strokeWidth={8} opacity={0.65} />
      <line x1={960} y1={0} x2={960} y2={1320} stroke={POLY_PALETTE.ink} strokeWidth={8} opacity={0.65} />

      {/* Espejo espía de interrogatorio en el fondo */}
      <rect
        x={195}
        y={520}
        width={690}
        height={350}
        rx={18}
        fill="#0F1C33"
        stroke={POLY_PALETTE.ink}
        strokeWidth={10}
      />
      <rect
        x={215}
        y={540}
        width={650}
        height={310}
        rx={10}
        fill="#162844"
        stroke="#334155"
        strokeWidth={4}
      />
      {/* Reflejos diagonales en el vidrio */}
      <polygon points="270,542 380,542 260,848 218,848" fill="#7DD3FC" opacity={0.08} />
      <polygon points="440,542 495,542 375,848 330,848" fill="#7DD3FC" opacity={0.06} />

      {/* Piso en perspectiva */}
      <polygon
        points="0,1320 1080,1320 1080,1920 0,1920"
        fill="#0A0F1D"
        stroke={POLY_PALETTE.ink}
        strokeWidth={10}
      />

      {/* Lámpara cenital colgante con haz cálido/frío */}
      <g transform={`translate(540, 0) rotate(${sway})`}>
        {/* Haz de luz cónico */}
        <polygon
          points="-70,455 70,455 560,1750 -560,1750"
          fill={
            lampTint === "red"
              ? "rgba(239, 68, 68, 0.2)"
              : lampTint === "cool"
                ? "rgba(56, 189, 248, 0.2)"
                : `url(#${prefix}-lamp-cone)`
          }
        />
        {/* Cable */}
        <rect x={-6} y={0} width={12} height={385} fill={POLY_PALETTE.ink} />
        {/* Pantalla metálica */}
        <path
          d="M -98 462 L -56 382 L 56 382 L 98 462 Z"
          fill="#334155"
          stroke={POLY_PALETTE.ink}
          strokeWidth={10}
          strokeLinejoin="round"
        />
        {/* Foco encendido */}
        <ellipse
          cx={0}
          cy={464}
          rx={44}
          ry={16}
          fill={
            lampTint === "red"
              ? "#FCA5A5"
              : lampTint === "cool"
                ? "#BAE6FD"
                : "#FEF08A"
          }
          stroke={POLY_PALETTE.ink}
          strokeWidth={6}
        />
      </g>

      {/* Mesa metálica pesada de interrogatorio en primer plano */}
      {showTable ? (
        <g>
          <polygon
            points="40,1360 1040,1360 1080,1520 0,1520"
            fill={POLY_PALETTE.tableSteel}
            stroke={POLY_PALETTE.ink}
            strokeWidth={11}
            strokeLinejoin="round"
          />
          <rect
            x={0}
            y={1520}
            width={1080}
            height={400}
            fill={POLY_PALETTE.tableDark}
            stroke={POLY_PALETTE.ink}
            strokeWidth={10}
          />
        </g>
      ) : null}
    </g>
  );
};

export type PolyChartMode = "calm" | "spike" | "flat";

/**
 * Gráfico de papel de polígrafo con trazos de tinta animados y aguja mecánica.
 */
export const PolygraphPaperChart: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  mode?: PolyChartMode;
  frame?: number;
  accentColor?: string;
}> = ({
  x,
  y,
  width = 760,
  height = 250,
  mode = "calm",
  frame = 0,
  accentColor,
}) => {
  const strokeColor =
    accentColor ??
    (mode === "spike"
      ? POLY_PALETTE.alertRed
      : mode === "flat"
        ? POLY_PALETTE.cyan
        : POLY_PALETTE.mint);

  const pts: string[] = [];
  const steps = 42;
  const usableW = width - 110;
  let lastY = height / 2;

  for (let i = 0; i <= steps; i++) {
    const px = 28 + (usableW * i) / steps;
    const t = i * 0.42 + frame * 0.16;
    let dy = 0;
    if (mode === "calm") {
      dy = Math.sin(t * 1.1) * 16 + Math.sin(t * 2.3) * 6;
    } else if (mode === "flat") {
      dy = Math.sin(t * 0.8) * 5;
    } else {
      // Picos altos irregulares de nervios / mentira
      dy =
        Math.sin(t * 3.4) * 68 +
        Math.cos(t * 7.1) * 32 +
        Math.sin(t * 1.7) * 20;
    }
    const py = Math.max(26, Math.min(height - 26, height / 2 + dy));
    lastY = py;
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  const tipX = 28 + usableW;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Carcasa del polígrafo */}
      <rect
        x={-20}
        y={-20}
        width={width + 40}
        height={height + 40}
        rx={28}
        fill="#1E293B"
        stroke={POLY_PALETTE.ink}
        strokeWidth={11}
      />
      {/* Hoja de papel milimetrado */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={14}
        fill={POLY_PALETTE.paperCream}
        stroke={POLY_PALETTE.ink}
        strokeWidth={7}
      />
      {/* Cuadrícula vertical y horizontal */}
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line
          key={`v-${i}`}
          x1={(width * i) / 8}
          y1={4}
          x2={(width * i) / 8}
          y2={height - 4}
          stroke={POLY_PALETTE.paperGrid}
          strokeWidth={2}
        />
      ))}
      {[1, 2, 3].map((i) => (
        <line
          key={`h-${i}`}
          x1={4}
          y1={(height * i) / 4}
          x2={width - 4}
          y2={(height * i) / 4}
          stroke={POLY_PALETTE.paperGrid}
          strokeWidth={2}
        />
      ))}

      {/* Trazo de tinta animado */}
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke={strokeColor}
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Brazo metálico de la aguja escribiendo en tiempo real */}
      <line
        x1={width - 18}
        y1={height / 2}
        x2={tipX}
        y2={lastY}
        stroke="#475569"
        strokeWidth={12}
        strokeLinecap="round"
      />
      <line
        x1={width - 18}
        y1={height / 2}
        x2={tipX}
        y2={lastY}
        stroke={POLY_PALETTE.ink}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle
        cx={width - 18}
        cy={height / 2}
        r={18}
        fill="#94A3B8"
        stroke={POLY_PALETTE.ink}
        strokeWidth={6}
      />
      <circle cx={tipX} cy={lastY} r={10} fill={strokeColor} stroke={POLY_PALETTE.ink} strokeWidth={4} />
    </g>
  );
};

export type PolyStickmanMood = "nervous" | "calm" | "panic" | "cool" | "doubt";

/**
 * Stickman de interrogatorio súper expresivo con contornos negros gruesos,
 * sensores conectados, gotas de sudor, gafas oscuras o expresión de duda.
 */
export const PolyStickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: PolyStickmanMood;
  wired?: boolean;
  noseGrow?: number; // 0..1 para mentiroso frío
  frame?: number;
}> = ({
  x,
  y,
  scale = 1,
  mood = "nervous",
  wired = true,
  noseGrow = 0,
  frame = 0,
}) => {
  const breathe = Math.sin(frame * (mood === "panic" ? 0.28 : 0.1)) * (mood === "panic" ? 6 : 3);
  const jitter = mood === "panic" ? Math.sin(frame * 1.1) * 5 : mood === "nervous" ? Math.sin(frame * 0.65) * 2 : 0;
  const sweatFall = (frame * 3.2) % 45;

  return (
    <g transform={`translate(${x + jitter}, ${y + breathe}) scale(${scale})`}>
      {/* Respaldo de silla de interrogatorio */}
      <rect
        x={-98}
        y={15}
        width={196}
        height={210}
        rx={26}
        fill="#475569"
        stroke={POLY_PALETTE.ink}
        strokeWidth={11}
      />

      {/* Torso con camisa cel-shaded */}
      <path
        d="M -52 38 C -56 125 -46 190 -36 212 L 42 212 C 52 190 58 125 50 38 Z"
        fill={mood === "cool" ? "#1E293B" : "#E2E8F0"}
        stroke={POLY_PALETTE.ink}
        strokeWidth={12}
        strokeLinejoin="round"
      />
      {/* Corbata / detalle */}
      <polygon
        points="-10,42 10,42 14,148 0,172 -14,148"
        fill={mood === "cool" ? "#EF4444" : "#38BDF8"}
        stroke={POLY_PALETTE.ink}
        strokeWidth={6}
      />

      {/* Brazos apoyados o agarrándose la cara */}
      <path
        d={mood === "panic" ? "M -46 72 L -115 24 L -88 -12" : "M -46 72 L -96 155 L -42 192"}
        fill="none"
        stroke={POLY_PALETTE.ink}
        strokeWidth={22}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={
          mood === "doubt"
            ? "M 46 72 L 105 112 L 44 26"
            : mood === "panic"
              ? "M 46 72 L 115 24 L 88 -12"
              : "M 46 72 L 100 155 L 48 192"
        }
        fill="none"
        stroke={POLY_PALETTE.ink}
        strokeWidth={22}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cables de sensores del polígrafo si está conectado */}
      {wired ? (
        <g>
          {/* Brazalete de presión en brazo izquierdo */}
          <rect x={-96} y={96} width={44} height={46} rx={10} fill="#1D4ED8" stroke={POLY_PALETTE.ink} strokeWidth={7} />
          {/* Cables de colores saliendo hacia la máquina */}
          <path d="M -78 142 Q -145 215 -220 205" fill="none" stroke="#EF4444" strokeWidth={7} strokeLinecap="round" />
          <path d="M -22 102 Q 115 165 210 198" fill="none" stroke="#FACC15" strokeWidth={7} strokeLinecap="round" />
          <path d="M 50 186 Q 130 230 220 218" fill="none" stroke="#38BDF8" strokeWidth={7} strokeLinecap="round" />
          {/* Sensor en el pecho */}
          <circle cx={-20} cy={96} r={13} fill="#FACC15" stroke={POLY_PALETTE.ink} strokeWidth={5} />
        </g>
      ) : null}

      {/* Cabeza stickman cel-shaded */}
      <g transform="translate(0, -52)">
        <circle cx={0} cy={0} r={88} fill={POLY_PALETTE.white} stroke={POLY_PALETTE.ink} strokeWidth={13} />
        <path d="M 50 -68 A 86 86 0 0 1 50 68 A 72 86 0 0 0 50 -68 Z" fill="#E2E8F0" />

        {/* Expresión: NERVIOUS */}
        {mood === "nervous" ? (
          <g>
            <circle cx={-28} cy={-10} r={24} fill="#FFFFFF" stroke={POLY_PALETTE.ink} strokeWidth={8} />
            <circle cx={-24} cy={-10} r={7} fill={POLY_PALETTE.ink} />
            <circle cx={30} cy={-10} r={26} fill="#FFFFFF" stroke={POLY_PALETTE.ink} strokeWidth={8} />
            <circle cx={34} cy={-10} r={7} fill={POLY_PALETTE.ink} />
            <path d="M -46 -42 L -12 -32" stroke={POLY_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
            <path d="M 48 -42 L 14 -32" stroke={POLY_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
            <path d="M -26 38 Q -8 24 8 38 T 36 38" fill="none" stroke={POLY_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
            {/* Gota de sudor */}
            <path
              d={`M 74 ${-45 + sweatFall} Q 90 ${-25 + sweatFall} 74 ${-10 + sweatFall} Q 58 ${-25 + sweatFall} 74 ${-45 + sweatFall} Z`}
              fill="#38BDF8"
              stroke={POLY_PALETTE.ink}
              strokeWidth={5}
            />
          </g>
        ) : null}

        {/* Expresión: CALM */}
        {mood === "calm" ? (
          <g>
            <circle cx={-26} cy={-8} r={12} fill={POLY_PALETTE.ink} />
            <circle cx={28} cy={-8} r={12} fill={POLY_PALETTE.ink} />
            <path d="M -24 28 Q 2 50 28 28" fill="none" stroke={POLY_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
          </g>
        ) : null}

        {/* Expresión: PANIC (Inocente sudando a mares) */}
        {mood === "panic" ? (
          <g>
            <circle cx={-28} cy={-12} r={28} fill="#FFFFFF" stroke={POLY_PALETTE.ink} strokeWidth={8} />
            <circle cx={-28} cy={-12} r={6} fill={POLY_PALETTE.ink} />
            <circle cx={30} cy={-12} r={32} fill="#FFFFFF" stroke={POLY_PALETTE.ink} strokeWidth={8} />
            <circle cx={30} cy={-12} r={6} fill={POLY_PALETTE.ink} />
            <ellipse cx={2} cy={42} rx={24} ry={22} fill="#EF4444" stroke={POLY_PALETTE.ink} strokeWidth={7} />
            {/* Múltiples gotas de sudor volando */}
            {[-98, -74, 82, 108].map((gx, gi) => (
              <path
                key={gi}
                d={`M ${gx} ${-48 + ((sweatFall + gi * 18) % 55)} Q ${gx + 14} ${-30 + ((sweatFall + gi * 18) % 55)} ${gx} ${-16 + ((sweatFall + gi * 18) % 55)} Q ${gx - 14} ${-30 + ((sweatFall + gi * 18) % 55)} ${gx} ${-48 + ((sweatFall + gi * 18) % 55)} Z`}
                fill="#38BDF8"
                stroke={POLY_PALETTE.ink}
                strokeWidth={5}
              />
            ))}
          </g>
        ) : null}

        {/* Expresión: COOL (Gafas oscuras, cara de piedra, nariz creciendo apenas) */}
        {mood === "cool" ? (
          <g>
            {/* Gafas oscuras */}
            <rect x={-64} y={-30} width={56} height={36} rx={10} fill="#0F172A" stroke={POLY_PALETTE.ink} strokeWidth={7} />
            <rect x={10} y={-30} width={56} height={36} rx={10} fill="#0F172A" stroke={POLY_PALETTE.ink} strokeWidth={7} />
            <line x1={-8} y1={-14} x2={10} y2={-14} stroke={POLY_PALETTE.ink} strokeWidth={8} />
            <line x1={-52} y1={-22} x2={-34} y2={-4} stroke="#38BDF8" strokeWidth={5} opacity={0.7} />
            <line x1={22} y1={-22} x2={40} y2={-4} stroke="#38BDF8" strokeWidth={5} opacity={0.7} />
            {/* Boca plana cara de piedra */}
            <line x1={-24} y1={38} x2={28} y2={38} stroke={POLY_PALETTE.ink} strokeWidth={9} strokeLinecap="round" />
            {/* Nariz que crece apenas al decir la mentira obvia */}
            {noseGrow > 0.02 ? (
              <path
                d={`M 2 4 L ${2 + 24 + noseGrow * 62} ${12 - noseGrow * 4} L 2 22 Z`}
                fill="#FDE68A"
                stroke={POLY_PALETTE.ink}
                strokeWidth={7}
                strokeLinejoin="round"
              />
            ) : null}
          </g>
        ) : null}

        {/* Expresión: DOUBT (Mirando a cámara dudando) */}
        {mood === "doubt" ? (
          <g>
            <circle cx={-26} cy={-8} r={14} fill={POLY_PALETTE.ink} />
            <circle cx={28} cy={-8} r={14} fill={POLY_PALETTE.ink} />
            {/* Una ceja arqueada y otra baja */}
            <path d="M -46 -32 Q -26 -48 -8 -30" fill="none" stroke={POLY_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
            <line x1={12} y1={-28} x2={48} y2={-28} stroke={POLY_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
            <path d="M -18 36 Q 8 28 28 38" fill="none" stroke={POLY_PALETTE.ink} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : null}
      </g>
    </g>
  );
};

export type PolyComicBadgeProps = {
  text: string;
  accentColor?: string;
  textColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const PolyComicBadge: React.FC<PolyComicBadgeProps> = ({
  text,
  accentColor = POLY_PALETTE.cyan,
  textColor = POLY_PALETTE.ink,
  top = 1555,
  appearAtFrame = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearAtFrame) return null;

  const pop = spring({
    frame: frame - appearAtFrame,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.65 },
  });
  const wobble = Math.sin((frame - appearAtFrame) * 0.1) * 1.1;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 28,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: accentColor,
          color: textColor,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 42,
          fontWeight: 900,
          padding: "16px 40px",
          borderRadius: 999,
          border: `6px solid ${POLY_PALETTE.ink}`,
          boxShadow: `0 10px 0 ${POLY_PALETTE.ink}, 0 18px 34px rgba(0,0,0,0.52)`,
          transform: `scale(${interpolate(pop, [0, 1], [0.45, 1])}) rotate(${wobble}deg)`,
          opacity: pop,
          letterSpacing: "0.015em",
        }}
      >
        {text}
      </div>
    </div>
  );
};

type PoligrafoStageProps = {
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  badge?: PolyComicBadgeProps;
  alertPulse?: boolean;
  children: React.ReactNode;
};

export const PoligrafoStage: React.FC<PoligrafoStageProps> = ({
  durationInFrames,
  subtitles = [],
  transitionIn = "cut",
  badge,
  alertPulse = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 245, mass: 0.7 },
  });

  let enterTransform = "";
  if (transitionIn === "zoom") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [1.08, 1])})`;
  } else if (transitionIn === "zoomOut") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [0.93, 1])})`;
  } else if (transitionIn === "slideLeft") {
    enterTransform = `translateX(${interpolate(enter, [0, 1], [90, 0])}px)`;
  }

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 5, durationInFrames],
    [1, 0.94],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeChunk =
    subtitles.length > 0
      ? subtitles.find((c) => frame >= c.from && frame < c.to) ??
        subtitles[subtitles.length - 1]
      : null;

  const chunkPop = activeChunk
    ? spring({
        frame: Math.max(0, frame - activeChunk.from),
        fps,
        config: { damping: 16, stiffness: 255, mass: 0.58 },
      })
    : 1;

  const pulseAlpha = alertPulse ? 0.14 + 0.08 * Math.sin(frame * 0.28) : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: POLY_PALETTE.bgRoom,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: enterTransform }}>{children}</AbsoluteFill>

      {alertPulse ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: `inset 0 0 185px rgba(239, 68, 68, ${pulseAlpha.toFixed(3)})`,
            pointerEvents: "none",
            zIndex: 18,
          }}
        />
      ) : null}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 16, 32, 0.88) 0%, rgba(11, 16, 32, 0.36) 22%, rgba(11, 16, 32, 0) 38%, rgba(11, 16, 32, 0) 80%, rgba(11, 16, 32, 0.54) 100%)",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      {/* Subtítulos flotantes en el tercio superior (embedded-captions) */}
      {activeChunk ? (
        <div
          style={{
            position: "absolute",
            top: 158,
            left: 54,
            right: 54,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px 16px",
            zIndex: 25,
            transform: `scale(${interpolate(chunkPop, [0, 1], [0.92, 1])}) translateY(${interpolate(chunkPop, [0, 1], [12, 0])}px)`,
            opacity: chunkPop,
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive = frame >= word.s && frame <= word.e;
            const isPast = frame > word.e;
            const color = isActive
              ? POLY_PALETTE.goldWord
              : word.highlight
                ? POLY_PALETTE.cyanBright
                : isPast
                  ? POLY_PALETTE.white
                  : POLY_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 56,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color,
                  WebkitTextStroke: `3px ${POLY_PALETTE.ink}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 6px 0 ${POLY_PALETTE.ink}, 0 12px 24px rgba(0,0,0,0.68)`,
                  transform: isActive ? "scale(1.09)" : "scale(1)",
                  display: "inline-block",
                }}
              >
                {word.w}
              </span>
            );
          })}
        </div>
      ) : null}

      {badge ? <PolyComicBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
