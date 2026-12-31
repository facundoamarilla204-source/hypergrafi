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

export const WD40_PALETTE = {
  bgGraphite: "#0F172A",
  bgPetrol: "#132238",
  bgSurface: "rgba(15, 23, 42, 0.88)",
  gridLine: "rgba(148, 163, 184, 0.065)",
  gridAccent: "rgba(56, 189, 248, 0.14)",
  steelLight: "#E2E8F0",
  steelMid: "#94A3B8",
  steelDark: "#475569",
  steelDeep: "#1E293B",
  steelStroke: "#334155",
  rustBright: "#F97316",
  rustCore: "#EA580C",
  rustDeep: "#9A3412",
  rustCrust: "#7C2D12",
  fluidBright: "#7DD3FC",
  fluidCore: "#38BDF8",
  fluidDeep: "#0284C7",
  waterDark: "#1D4ED8",
  waterDeep: "#1E3A8A",
  mint: "#10B981",
  mintBright: "#34D399",
  amber: "#F59E0B",
  danger: "#EF4444",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  mutedWord: "rgba(248, 250, 252, 0.44)",
} as const;

export type TechBadgeProps = {
  text: string;
  sublabel?: string;
  accentColor?: string;
  top?: number;
  appearAtFrame?: number;
};

/**
 * Etiqueta técnica editorial minimalista (sin estilo cartoon).
 */
export const TechCalloutBadge: React.FC<TechBadgeProps> = ({
  text,
  sublabel,
  accentColor = WD40_PALETTE.fluidCore,
  top = 1575,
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
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: `2px solid ${accentColor}`,
          boxShadow: `0 16px 36px rgba(2, 6, 23, 0.6), 0 0 24px ${accentColor}30`,
          borderRadius: 20,
          padding: sublabel ? "16px 38px" : "16px 40px",
          transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
          opacity: enter,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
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
              fontSize: 40,
              fontWeight: 800,
              color: WD40_PALETTE.textPrimary,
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
              fontSize: 26,
              fontWeight: 700,
              color: WD40_PALETTE.textSecondary,
              letterSpacing: "0.04em",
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

/**
 * Definiciones SVG compartidas de gradientes metálicos, óxido y líquido cian.
 */
export const TechnicalSvgDefs: React.FC<{ prefix?: string }> = ({
  prefix = "wd",
}) => (
  <defs>
    <linearGradient id={`${prefix}-bg`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0B1220" />
      <stop offset="48%" stopColor="#0F172A" />
      <stop offset="100%" stopColor="#122136" />
    </linearGradient>

    <radialGradient id={`${prefix}-spot`} cx="50%" cy="54%" r="48%">
      <stop offset="0%" stopColor="rgba(56, 189, 248, 0.12)" />
      <stop offset="55%" stopColor="rgba(30, 41, 59, 0.06)" />
      <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
    </radialGradient>

    <linearGradient id={`${prefix}-steel-h`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#475569" />
      <stop offset="22%" stopColor="#94A3B8" />
      <stop offset="46%" stopColor="#E2E8F0" />
      <stop offset="72%" stopColor="#94A3B8" />
      <stop offset="100%" stopColor="#334155" />
    </linearGradient>

    <linearGradient id={`${prefix}-steel-v`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#CBD5E1" />
      <stop offset="45%" stopColor="#94A3B8" />
      <stop offset="100%" stopColor="#475569" />
    </linearGradient>

    <linearGradient id={`${prefix}-nut-cut`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#64748B" />
      <stop offset="50%" stopColor="#475569" />
      <stop offset="100%" stopColor="#1E293B" />
    </linearGradient>

    <linearGradient id={`${prefix}-rust`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#F97316" />
      <stop offset="50%" stopColor="#EA580C" />
      <stop offset="100%" stopColor="#9A3412" />
    </linearGradient>

    <linearGradient id={`${prefix}-fluid`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.92" />
      <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.82" />
      <stop offset="100%" stopColor="#0284C7" stopOpacity="0.9" />
    </linearGradient>

    <linearGradient id={`${prefix}-mint`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#059669" />
      <stop offset="50%" stopColor="#34D399" />
      <stop offset="100%" stopColor="#10B981" />
    </linearGradient>

    <pattern
      id={`${prefix}-hatch`}
      width="16"
      height="16"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(45)"
    >
      <line
        x1="0"
        y1="0"
        x2="0"
        y2="16"
        stroke="rgba(226, 232, 240, 0.14)"
        strokeWidth="3"
      />
    </pattern>

    <filter id={`${prefix}-glow-cyan`} x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

/**
 * Grilla técnica sutil + marcas de esquina estilo plano editorial moderno.
 */
export const TechnicalGridBackdrop: React.FC<{ prefix?: string }> = ({
  prefix = "wd",
}) => {
  const vLines = Array.from({ length: 19 }, (_, i) => (i + 1) * 54);
  const hLines = Array.from({ length: 35 }, (_, i) => (i + 1) * 54);

  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#${prefix}-bg)`} />
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#${prefix}-spot)`} />
      {vLines.map((x) => (
        <line
          key={`vl-${x}`}
          x1={x}
          y1={0}
          x2={x}
          y2={1920}
          stroke={WD40_PALETTE.gridLine}
          strokeWidth={1}
        />
      ))}
      {hLines.map((y) => (
        <line
          key={`hl-${y}`}
          x1={0}
          y1={y}
          x2={1080}
          y2={y}
          stroke={WD40_PALETTE.gridLine}
          strokeWidth={1}
        />
      ))}
      {/* Marcas de encuadre editorial */}
      <g stroke="rgba(148, 163, 184, 0.22)" strokeWidth={2} fill="none">
        <path d="M 48 84 L 48 56 L 76 56" />
        <path d="M 1032 84 L 1032 56 L 1004 56" />
        <path d="M 48 1836 L 48 1864 L 76 1864" />
        <path d="M 1032 1836 L 1032 1864 L 1004 1864" />
      </g>
    </g>
  );
};

export type TechnicalStageProps = {
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "cut" | "zoom" | "zoomOut" | "slideLeft";
  badge?: TechBadgeProps;
  sectionTag?: string;
  children: React.ReactNode;
};

/**
 * Envoltorio Full-Bleed 1080×1920 técnico/editorial minimalista con
 * subtítulos flotantes en tercio superior (embedded-captions).
 */
export const TechnicalStage: React.FC<TechnicalStageProps> = ({
  durationInFrames,
  subtitles = [],
  transitionIn = "cut",
  badge,
  sectionTag,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 210, mass: 0.72 },
  });

  let enterTransform = "";
  if (transitionIn === "zoom") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [1.06, 1])})`;
  } else if (transitionIn === "zoomOut") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [0.95, 1])})`;
  } else if (transitionIn === "slideLeft") {
    enterTransform = `translateX(${interpolate(enter, [0, 1], [54, 0])}px)`;
  }

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 4, durationInFrames],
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
        config: { damping: 16, stiffness: 250, mass: 0.56 },
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: WD40_PALETTE.bgGraphite,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: enterTransform }}>{children}</AbsoluteFill>

      {/* Degradado sutil en zona superior e inferior para contraste editorial */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 18, 32, 0.88) 0%, rgba(11, 18, 32, 0.44) 22%, rgba(11, 18, 32, 0) 36%, rgba(11, 18, 32, 0) 80%, rgba(11, 18, 32, 0.56) 100%)",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      {/* Etiqueta de sección minimalista superior */}
      {sectionTag ? (
        <div
          style={{
            position: "absolute",
            top: 86,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            zIndex: 24,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: WD40_PALETTE.fluidBright,
              backgroundColor: "rgba(15, 23, 42, 0.72)",
              border: "1.5px solid rgba(56, 189, 248, 0.34)",
              padding: "6px 22px",
              borderRadius: 999,
            }}
          >
            {sectionTag}
          </div>
        </div>
      ) : null}

      {/* Subtítulos flotantes (embedded-captions) en tercio superior */}
      {activeChunk ? (
        <div
          style={{
            position: "absolute",
            top: 158,
            left: 58,
            right: 58,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px 14px",
            zIndex: 30,
            transform: `translateY(${interpolate(chunkPop, [0, 1], [10, 0])}px)`,
            opacity: chunkPop,
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive = frame >= word.s && frame <= word.e;
            const isPast = frame > word.e;
            const color = isActive
              ? WD40_PALETTE.fluidBright
              : word.highlight
                ? WD40_PALETTE.rustBright
                : isPast
                  ? WD40_PALETTE.textPrimary
                  : WD40_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 54,
                  fontWeight: 800,
                  lineHeight: 1.16,
                  color,
                  textShadow: isActive
                    ? "0 4px 20px rgba(56, 189, 248, 0.45), 0 4px 12px rgba(2, 6, 23, 0.92)"
                    : "0 4px 14px rgba(2, 6, 23, 0.92)",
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

/**
 * Helper geométrico: dibuja un corte transversal limpio de tornillo + tuerca
 * con control independiente de óxido (0..1) e infiltración de líquido penetrante (0..1).
 */
export const CutawayBoltThreads: React.FC<{
  prefix?: string;
  rustLevel?: number;
  fluidProgress?: number; // 0 = nada, 1 = llegó hasta el último hilo
  waterDisplace?: number; // 0 = agua atrapada, 1 = agua desplazada hacia afuera
  showWater?: boolean;
  cleanSheen?: number; // 0..1 película brillante protectora
}> = ({
  prefix = "wd",
  rustLevel = 1,
  fluidProgress = 0,
  waterDisplace = 0,
  showWater = false,
  cleanSheen = 0,
}) => {
  // 6 pares de dientes de rosca (izquierda y derecha)
  const threadYs = [770, 865, 960, 1055, 1150, 1245];
  const nutTop = 720;
  const nutBottom = 1320;

  return (
    <g>
      {/* Placa base metálica seccionada */}
      <rect
        x={120}
        y={1320}
        width={840}
        height={110}
        rx={8}
        fill="#1E293B"
        stroke="#475569"
        strokeWidth={3}
      />
      <rect
        x={120}
        y={1320}
        width={840}
        height={110}
        rx={8}
        fill={`url(#${prefix}-hatch)`}
      />

      {/* Paredes seccionadas de la tuerca (izquierda y derecha) */}
      <path
        d={`M 185 ${nutTop} L 372 ${nutTop} L 372 ${nutBottom} L 185 ${nutBottom} Q 170 ${nutBottom} 170 ${nutBottom - 16} L 170 ${nutTop + 16} Q 170 ${nutTop} 185 ${nutTop} Z`}
        fill={`url(#${prefix}-nut-cut)`}
        stroke="#64748B"
        strokeWidth={3}
      />
      <path
        d={`M 185 ${nutTop} L 372 ${nutTop} L 372 ${nutBottom} L 185 ${nutBottom} Z`}
        fill={`url(#${prefix}-hatch)`}
      />

      <path
        d={`M 708 ${nutTop} L 895 ${nutTop} Q 910 ${nutTop} 910 ${nutTop + 16} L 910 ${nutBottom - 16} Q 910 ${nutBottom} 895 ${nutBottom} L 708 ${nutBottom} Z`}
        fill={`url(#${prefix}-nut-cut)`}
        stroke="#64748B"
        strokeWidth={3}
      />
      <path
        d={`M 708 ${nutTop} L 895 ${nutTop} L 895 ${nutBottom} L 708 ${nutBottom} Z`}
        fill={`url(#${prefix}-hatch)`}
      />

      {/* Cavidad oscura interior donde encajan los dientes */}
      <rect x={372} y={nutTop} width={336} height={nutBottom - nutTop} fill="#090F1D" />

      {/* Cabeza hexagonal del tornillo (arriba) */}
      <rect
        x={330}
        y={565}
        width={420}
        height={118}
        rx={16}
        fill={`url(#${prefix}-steel-h)`}
        stroke="#CBD5E1"
        strokeWidth={3}
      />
      {/* Aristas de facetas de la cabeza hexagonal */}
      <line x1={435} y1={568} x2={435} y2={680} stroke="#475569" strokeWidth={2.5} opacity={0.65} />
      <line x1={645} y1={568} x2={645} y2={680} stroke="#475569" strokeWidth={2.5} opacity={0.65} />
      {/* Cuello liso del tornillo */}
      <rect
        x={424}
        y={683}
        width={232}
        height={55}
        fill={`url(#${prefix}-steel-h)`}
        stroke="#64748B"
        strokeWidth={2}
      />

      {/* Núcleo central del vástago del tornillo */}
      <rect
        x={436}
        y={720}
        width={208}
        height={675}
        fill={`url(#${prefix}-steel-h)`}
        stroke="#64748B"
        strokeWidth={2}
      />
      {/* Punta biselada inferior del tornillo */}
      <polygon
        points="436,1395 644,1395 612,1440 468,1440"
        fill={`url(#${prefix}-steel-h)`}
        stroke="#64748B"
        strokeWidth={2}
      />

      {/* Dientes de rosca + capas de óxido + infiltración de líquido cian hilo por hilo */}
      {threadYs.map((ty, idx) => {
        const threadFrac = idx / (threadYs.length - 1);
        const localFluid = Math.max(
          0,
          Math.min(1, (fluidProgress - threadFrac * 0.72) / 0.28)
        );
        const localRust = Math.max(0, rustLevel * (1 - localFluid * 0.78));

        return (
          <g key={`thread-${idx}`}>
            {/* Diente izquierdo del tornillo */}
            <polygon
              points={`436,${ty - 24} 388,${ty} 436,${ty + 24}`}
              fill={`url(#${prefix}-steel-v)`}
              stroke="#94A3B8"
              strokeWidth={2}
            />
            {/* Diente derecho del tornillo */}
            <polygon
              points={`644,${ty - 24} 692,${ty} 644,${ty + 24}`}
              fill={`url(#${prefix}-steel-v)`}
              stroke="#94A3B8"
              strokeWidth={2}
            />

            {/* Diente interno de la tuerca (encastrado entre hilos) */}
            <polygon
              points={`372,${ty + 18} 418,${ty + 44} 372,${ty + 70}`}
              fill="#475569"
              stroke="#64748B"
              strokeWidth={2}
            />
            <polygon
              points={`708,${ty + 18} 662,${ty + 44} 708,${ty + 70}`}
              fill="#475569"
              stroke="#64748B"
              strokeWidth={2}
            />

            {/* Óxido naranja cobre rellenando las micro-holguras */}
            {localRust > 0.04 ? (
              <g opacity={localRust}>
                <polygon
                  points={`372,${ty - 26} 436,${ty - 24} 388,${ty} 436,${ty + 24} 372,${ty + 18}`}
                  fill={`url(#${prefix}-rust)`}
                  opacity={0.88}
                />
                <polygon
                  points={`708,${ty - 26} 644,${ty - 24} 692,${ty} 644,${ty + 24} 708,${ty + 18}`}
                  fill={`url(#${prefix}-rust)`}
                  opacity={0.88}
                />
                {/* Partículas granulares de óxido */}
                <circle cx={392} cy={ty - 14} r={5.5} fill={WD40_PALETTE.rustBright} />
                <circle cx={408} cy={ty + 14} r={4.5} fill={WD40_PALETTE.rustDeep} />
                <circle cx={686} cy={ty - 12} r={5.5} fill={WD40_PALETTE.rustBright} />
                <circle cx={672} cy={ty + 15} r={4.5} fill={WD40_PALETTE.rustDeep} />
              </g>
            ) : null}

            {/* Líquido penetrante cian iluminando el canal de rosca */}
            {localFluid > 0.02 ? (
              <g opacity={localFluid}>
                <path
                  d={`M 374 ${ty - 24} L 434 ${ty - 22} L 389 ${ty} L 434 ${ty + 22} L 374 ${ty + 20}`}
                  fill="none"
                  stroke={WD40_PALETTE.fluidCore}
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter={`url(#${prefix}-glow-cyan)`}
                  opacity={0.85}
                />
                <path
                  d={`M 706 ${ty - 24} L 646 ${ty - 22} L 691 ${ty} L 646 ${ty + 22} L 706 ${ty + 20}`}
                  fill="none"
                  stroke={WD40_PALETTE.fluidCore}
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter={`url(#${prefix}-glow-cyan)`}
                  opacity={0.85}
                />
                {/* Línea brillante central de baja tensión superficial */}
                <path
                  d={`M 380 ${ty - 18} L 392 ${ty} L 424 ${ty + 18}`}
                  fill="none"
                  stroke={WD40_PALETTE.fluidBright}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
                <path
                  d={`M 700 ${ty - 18} L 688 ${ty} L 656 ${ty + 18}`}
                  fill="none"
                  stroke={WD40_PALETTE.fluidBright}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
              </g>
            ) : null}

            {/* Gotas de agua atrapada desplazándose hacia afuera (Escena 5) */}
            {showWater ? (
              <g>
                <circle
                  cx={392 - waterDisplace * 145}
                  cy={ty + 4 - waterDisplace * 28}
                  r={8.5}
                  fill={WD40_PALETTE.waterDark}
                  stroke="#93C5FD"
                  strokeWidth={1.8}
                  opacity={Math.max(0, 1 - waterDisplace * 0.65)}
                />
                <circle
                  cx={688 + waterDisplace * 145}
                  cy={ty + 4 - waterDisplace * 28}
                  r={8.5}
                  fill={WD40_PALETTE.waterDark}
                  stroke="#93C5FD"
                  strokeWidth={1.8}
                  opacity={Math.max(0, 1 - waterDisplace * 0.65)}
                />
              </g>
            ) : null}
          </g>
        );
      })}

      {/* Película fina protectora brillante sobre las superficies metálicas */}
      {cleanSheen > 0.02 ? (
        <g opacity={cleanSheen * 0.72}>
          <rect
            x={436}
            y={720}
            width={10}
            height={660}
            fill={WD40_PALETTE.fluidBright}
            filter={`url(#${prefix}-glow-cyan)`}
          />
          <rect
            x={634}
            y={720}
            width={10}
            height={660}
            fill={WD40_PALETTE.fluidBright}
            filter={`url(#${prefix}-glow-cyan)`}
          />
        </g>
      ) : null}
    </g>
  );
};
