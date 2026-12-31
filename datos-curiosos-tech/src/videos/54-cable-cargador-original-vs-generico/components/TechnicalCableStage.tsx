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

export const CABLE_PALETTE = {
  bgGraphite: "#0F172A",
  bgPetrol: "#132238",
  bgCard: "rgba(15, 23, 42, 0.9)",
  gridLine: "rgba(148, 163, 184, 0.07)",
  slateLight: "#E2E8F0",
  slateMid: "#94A3B8",
  slateDark: "#475569",
  slateDeep: "#1E293B",
  copperBright: "#FDE68A",
  copperCore: "#F59E0B",
  copperDeep: "#B45309",
  cyan: "#38BDF8",
  cyanBright: "#7DD3FC",
  mint: "#10B981",
  mintBright: "#34D399",
  heatRed: "#EF4444",
  heatOrange: "#F97316",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  mutedWord: "rgba(248, 250, 252, 0.44)",
} as const;

export const CableSvgDefs: React.FC<{ prefix?: string }> = ({ prefix = "cab" }) => (
  <defs>
    <linearGradient id={`${prefix}-bg`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0B1220" />
      <stop offset="50%" stopColor="#0F172A" />
      <stop offset="100%" stopColor="#132238" />
    </linearGradient>

    <linearGradient id={`${prefix}-copper`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FDE68A" />
      <stop offset="45%" stopColor="#F59E0B" />
      <stop offset="100%" stopColor="#B45309" />
    </linearGradient>

    <linearGradient id={`${prefix}-cca`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#CBD5E1" />
      <stop offset="50%" stopColor="#94A3B8" />
      <stop offset="100%" stopColor="#64748B" />
    </linearGradient>

    <linearGradient id={`${prefix}-metal`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#94A3B8" />
      <stop offset="50%" stopColor="#F1F5F9" />
      <stop offset="100%" stopColor="#64748B" />
    </linearGradient>

    <linearGradient id={`${prefix}-jacket`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#475569" />
      <stop offset="50%" stopColor="#334155" />
      <stop offset="100%" stopColor="#1E293B" />
    </linearGradient>

    <radialGradient id={`${prefix}-cyan-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
      <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.08" />
      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
    </radialGradient>

    <radialGradient id={`${prefix}-heat-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#EF4444" stopOpacity="0.48" />
      <stop offset="55%" stopColor="#F97316" stopOpacity="0.18" />
      <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
    </radialGradient>

    <filter id={`${prefix}-glow-cyan`} x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id={`${prefix}-glow-red`} x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="10" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

export const TechnicalGridBackdrop: React.FC<{ prefix?: string }> = ({
  prefix = "cab",
}) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill={`url(#${prefix}-bg)`} />
    {Array.from({ length: 13 }, (_, i) => (
      <line
        key={`v-${i}`}
        x1={i * 90}
        y1={0}
        x2={i * 90}
        y2={1920}
        stroke={CABLE_PALETTE.gridLine}
        strokeWidth={1.5}
      />
    ))}
    {Array.from({ length: 22 }, (_, i) => (
      <line
        key={`h-${i}`}
        x1={0}
        y1={i * 90}
        x2={1080}
        y2={i * 90}
        stroke={CABLE_PALETTE.gridLine}
        strokeWidth={1.5}
      />
    ))}
  </g>
);

/**
 * Corte transversal técnico (cutaway) de un cable USB-C:
 * - variant="original": cobre grueso de alta sección, blindaje trenzado denso, flujo cian/mint.
 * - variant="generic": hilos finos CCA (núcleo aluminio), sin blindaje, pérdida térmica roja.
 */
export const CableCrossSection: React.FC<{
  x: number;
  y: number;
  scale?: number;
  variant: "original" | "generic";
  prefix?: string;
  flowPhase?: number;
}> = ({ x, y, scale = 1, variant, prefix = "cab", flowPhase = 0 }) => {
  const isOrig = variant === "original";
  const outerR = 175;
  const shieldR = 148;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Halo ambiental sutil */}
      <circle
        cx={0}
        cy={0}
        r={245}
        fill={isOrig ? `url(#${prefix}-cyan-glow)` : `url(#${prefix}-heat-glow)`}
      />

      {/* Funda aislante exterior PVC */}
      <circle
        cx={0}
        cy={0}
        r={outerR}
        fill={`url(#${prefix}-jacket)`}
        stroke={isOrig ? CABLE_PALETTE.cyan : CABLE_PALETTE.heatRed}
        strokeWidth={4}
      />

      {/* Malla metálica de blindaje (solo cable original) */}
      <circle
        cx={0}
        cy={0}
        r={shieldR}
        fill="#0F172A"
        stroke={isOrig ? "#CBD5E1" : "#334155"}
        strokeWidth={isOrig ? 12 : 4}
        strokeDasharray={isOrig ? "12 8" : "none"}
      />

      {/* Lámina de aluminio interna (original) */}
      {isOrig ? (
        <circle
          cx={0}
          cy={0}
          r={132}
          fill="none"
          stroke={CABLE_PALETTE.cyanBright}
          strokeWidth={3}
          opacity={0.7}
        />
      ) : null}

      {/* Conductores principales de energía (VBUS + GND) */}
      {isOrig ? (
        <g>
          {/* Haces de cobre grueso 20AWG */}
          {[
            { cx: -56, cy: -42, jacket: "#EF4444" },
            { cx: 56, cy: -42, jacket: "#334155" },
          ].map((wire, wi) => (
            <g key={wi} transform={`translate(${wire.cx}, ${wire.cy})`}>
              <circle cx={0} cy={0} r={48} fill={wire.jacket} stroke="#0F172A" strokeWidth={4} />
              <circle cx={0} cy={0} r={37} fill={`url(#${prefix}-copper)`} />
              {/* Filamentos densos de cobre */}
              {[
                [0, 0],
                [-16, -12],
                [16, -12],
                [-16, 12],
                [16, 12],
                [0, -21],
                [0, 21],
              ].map(([fx, fy], fi) => (
                <circle
                  key={fi}
                  cx={fx}
                  cy={fy}
                  r={7.5}
                  fill="#FDE68A"
                  stroke="#92400E"
                  strokeWidth={1.8}
                />
              ))}
            </g>
          ))}
          {/* Líneas de datos y CC (negociación) */}
          {[
            { cx: -46, cy: 56, color: CABLE_PALETTE.cyan },
            { cx: 0, cy: 68, color: CABLE_PALETTE.mint },
            { cx: 46, cy: 56, color: "#60A5FA" },
          ].map((d, di) => (
            <g key={di} transform={`translate(${d.cx}, ${d.cy})`}>
              <circle cx={0} cy={0} r={22} fill={d.color} stroke="#0F172A" strokeWidth={3} />
              <circle cx={0} cy={0} r={11} fill={`url(#${prefix}-copper)`} />
            </g>
          ))}
        </g>
      ) : (
        <g>
          {/* Hilos finos CCA (núcleo gris aluminio + baño cobre fino) */}
          {[
            { cx: -52, cy: -22, jacket: "#EF4444" },
            { cx: 52, cy: -22, jacket: "#475569" },
          ].map((wire, wi) => (
            <g key={wi} transform={`translate(${wire.cx}, ${wire.cy})`}>
              <circle cx={0} cy={0} r={32} fill={wire.jacket} stroke="#0F172A" strokeWidth={3} />
              <circle cx={0} cy={0} r={15} fill={`url(#${prefix}-cca)`} stroke="#F59E0B" strokeWidth={3} />
              {/* Espacio vacío sobrante dentro del cable barato */}
            </g>
          ))}
          <circle cx={-34} cy={54} r={15} fill="#64748B" />
          <circle cx={-34} cy={54} r={6} fill="#CBD5E1" />
          <circle cx={34} cy={54} r={15} fill="#64748B" />
          <circle cx={34} cy={54} r={6} fill="#CBD5E1" />
        </g>
      )}

      {/* Aro pulsante de energía / calor */}
      <circle
        cx={0}
        cy={0}
        r={outerR + 12 + (flowPhase % 1) * 18}
        fill="none"
        stroke={isOrig ? CABLE_PALETTE.mintBright : CABLE_PALETTE.heatRed}
        strokeWidth={3}
        opacity={0.55 * (1 - (flowPhase % 1))}
      />
    </g>
  );
};

export type TechCalloutProps = {
  text: string;
  sublabel?: string;
  accentColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const TechCalloutBadge: React.FC<TechCalloutProps> = ({
  text,
  sublabel,
  accentColor = CABLE_PALETTE.cyan,
  top = 1565,
  appearAtFrame = 16,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < appearAtFrame) return null;

  const enter = spring({
    frame: frame - appearAtFrame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.65 },
  });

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
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          backgroundColor: CABLE_PALETTE.bgCard,
          border: `2.5px solid ${accentColor}`,
          boxShadow: `0 16px 36px rgba(2, 6, 23, 0.65), 0 0 24px ${accentColor}30`,
          borderRadius: 20,
          padding: sublabel ? "16px 38px" : "16px 42px",
          transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
          opacity: enter,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: accentColor,
              boxShadow: `0 0 12px ${accentColor}`,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 800,
              color: CABLE_PALETTE.textPrimary,
              letterSpacing: "0.015em",
            }}
          >
            {text}
          </span>
        </div>
        {sublabel ? (
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 24,
              fontWeight: 700,
              color: CABLE_PALETTE.textSecondary,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {sublabel}
          </span>
        ) : null}
      </div>
    </div>
  );
};

type TechnicalCableStageProps = {
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  sectionTag?: string;
  badge?: TechCalloutProps;
  children: React.ReactNode;
};

export const TechnicalCableStage: React.FC<TechnicalCableStageProps> = ({
  durationInFrames,
  subtitles = [],
  transitionIn = "cut",
  sectionTag,
  badge,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 230, mass: 0.7 },
  });

  let enterTransform = "";
  if (transitionIn === "zoom") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [1.06, 1])})`;
  } else if (transitionIn === "zoomOut") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [0.94, 1])})`;
  } else if (transitionIn === "slideLeft") {
    enterTransform = `translateX(${interpolate(enter, [0, 1], [80, 0])}px)`;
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
        config: { damping: 18, stiffness: 250, mass: 0.6 },
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CABLE_PALETTE.bgGraphite,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: enterTransform }}>{children}</AbsoluteFill>

      {/* Degradado editorial superior/inferior */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 18, 32, 0.92) 0%, rgba(11, 18, 32, 0.45) 22%, rgba(11, 18, 32, 0) 38%, rgba(11, 18, 32, 0) 80%, rgba(11, 18, 32, 0.56) 100%)",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      {/* Etiqueta de sección técnica discreta arriba */}
      {sectionTag ? (
        <div
          style={{
            position: "absolute",
            top: 96,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            zIndex: 24,
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: CABLE_PALETTE.cyanBright,
              backgroundColor: "rgba(56, 189, 248, 0.12)",
              border: `1.5px solid rgba(56, 189, 248, 0.42)`,
              borderRadius: 999,
              padding: "6px 22px",
            }}
          >
            {sectionTag}
          </span>
        </div>
      ) : null}

      {/* Subtítulos editoriales flotantes en tercio superior (embedded-captions) */}
      {activeChunk ? (
        <div
          style={{
            position: "absolute",
            top: 168,
            left: 56,
            right: 56,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px 16px",
            zIndex: 25,
            transform: `scale(${interpolate(chunkPop, [0, 1], [0.94, 1])}) translateY(${interpolate(chunkPop, [0, 1], [10, 0])}px)`,
            opacity: chunkPop,
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive = frame >= word.s && frame <= word.e;
            const isPast = frame > word.e;
            const color = isActive
              ? CABLE_PALETTE.copperCore
              : word.highlight
                ? CABLE_PALETTE.cyanBright
                : isPast
                  ? CABLE_PALETTE.textPrimary
                  : CABLE_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 54,
                  fontWeight: 800,
                  lineHeight: 1.18,
                  color,
                  textShadow: "0 8px 24px rgba(2, 6, 23, 0.9)",
                  transform: isActive ? "scale(1.07)" : "scale(1)",
                  display: "inline-block",
                }}
              >
                {word.w}
              </span>
            );
          })}
        </div>
      ) : null}

      {badge ? <TechCalloutBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
