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

export const RAYOS_PALETTE = {
  skyTop: "#090D1E",
  skyMid: "#142042",
  skyHorizon: "#1E3A5F",
  cloudDark: "#1B2540",
  cloudMid: "#2B3A61",
  cloudLight: "#475987",
  ink: "#0D0A12",
  electricYellow: "#FACC15",
  electricYellowSoft: "#FEF08A",
  electricCyan: "#22D3EE",
  electricCyanSoft: "#A5F3FC",
  whiteCore: "#FFFDF5",
  dangerRed: "#EF4444",
  groundDark: "#182235",
  roadDark: "#1E293B",
  mutedWord: "rgba(255, 253, 245, 0.52)",
} as const;

export type ComicBadgeProps = {
  text: string;
  accentColor?: string;
  textColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const ComicBadge: React.FC<ComicBadgeProps> = ({
  text,
  accentColor = RAYOS_PALETTE.electricYellow,
  textColor = RAYOS_PALETTE.ink,
  top = 1560,
  appearAtFrame = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < appearAtFrame) return null;

  const pop = spring({
    frame: frame - appearAtFrame,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.6 },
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
          backgroundColor: accentColor,
          color: textColor,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 44,
          fontWeight: 900,
          padding: "14px 40px",
          borderRadius: 999,
          border: `6px solid ${RAYOS_PALETTE.ink}`,
          boxShadow: `0 10px 0 ${RAYOS_PALETTE.ink}, 0 18px 34px rgba(0, 0, 0, 0.55)`,
          transform: `scale(${interpolate(pop, [0, 1], [0.45, 1])})`,
          opacity: pop,
          letterSpacing: "0.02em",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export type StickmanPose =
  | "lookUpShock"
  | "pointUp"
  | "amazed"
  | "wave"
  | "brace";

type StickmanProps = {
  x: number;
  y: number;
  scale?: number;
  pose?: StickmanPose;
  shirtColor?: string;
  flipX?: boolean;
  frame?: number;
};

/**
 * Personaje estilo anim-cartoon: cabeza blanca grande con tinta negra gruesa,
 * cara súper expresiva (ojos, cejas, boca) y cuerpo tubular cel-shaded.
 */
export const CartoonStickman: React.FC<StickmanProps> = ({
  x,
  y,
  scale = 1,
  pose = "lookUpShock",
  shirtColor = "#F97316",
  flipX = false,
  frame = 0,
}) => {
  const bob = Math.sin(frame * 0.14) * 4;
  const armWave = Math.sin(frame * 0.24) * 14;
  const sweatY = (frame % 36) * 0.8;

  const isShock = pose === "lookUpShock" || pose === "brace";
  const isPoint = pose === "pointUp";
  const isWave = pose === "wave";
  const isAmazed = pose === "amazed";

  return (
    <g
      transform={`translate(${x}, ${y + bob}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Sombra en el suelo */}
      <ellipse cx={0} cy={132} rx={52} ry={14} fill="rgba(9, 13, 30, 0.55)" />

      {/* Piernas */}
      <path
        d="M -18 68 L -28 124 M 18 68 L 28 124"
        stroke={RAYOS_PALETTE.ink}
        strokeWidth={14}
        strokeLinecap="round"
      />
      {/* Zapatos cartoon */}
      <ellipse
        cx={-34}
        cy={126}
        rx={18}
        ry={9}
        fill="#1E293B"
        stroke={RAYOS_PALETTE.ink}
        strokeWidth={6}
      />
      <ellipse
        cx={34}
        cy={126}
        rx={18}
        ry={9}
        fill="#1E293B"
        stroke={RAYOS_PALETTE.ink}
        strokeWidth={6}
      />

      {/* Torso cel-shaded */}
      <rect
        x={-30}
        y={-8}
        width={60}
        height={84}
        rx={26}
        fill={shirtColor}
        stroke={RAYOS_PALETTE.ink}
        strokeWidth={8}
      />
      {/* Sombra lateral del torso */}
      <path
        d="M 10 -4 C 24 -4 26 8 26 20 L 26 54 C 26 68 18 72 8 72 L 8 -4 Z"
        fill="rgba(13, 10, 18, 0.22)"
      />

      {/* Brazos según pose */}
      {isShock ? (
        <>
          <path
            d="M -28 14 Q -62 -8 -54 -44"
            fill="none"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d="M 28 14 Q 62 -8 54 -44"
            fill="none"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={12}
            strokeLinecap="round"
          />
        </>
      ) : isPoint ? (
        <>
          <path
            d="M -28 16 Q -52 38 -40 58"
            fill="none"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d={`M 28 12 Q 56 -32 ${46 + armWave * 0.2} -82`}
            fill="none"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={12}
            strokeLinecap="round"
          />
        </>
      ) : isWave ? (
        <>
          <path
            d="M -28 16 Q -50 42 -36 62"
            fill="none"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d={`M 28 12 Q 66 -18 ${62 + armWave * 0.5} -66`}
            fill="none"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={12}
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M -28 14 Q -58 26 -48 -14"
            fill="none"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d="M 28 14 Q 58 26 48 -14"
            fill="none"
            stroke={RAYOS_PALETTE.ink}
            strokeWidth={12}
            strokeLinecap="round"
          />
        </>
      )}

      {/* Cabeza blanca redonda anim-cartoon */}
      <g transform={isShock || isPoint || isAmazed ? "rotate(-10 0 -58)" : ""}>
        <circle
          cx={0}
          cy={-60}
          r={48}
          fill={RAYOS_PALETTE.whiteCore}
          stroke={RAYOS_PALETTE.ink}
          strokeWidth={9}
        />
        {/* Sombra cel-shading en cabeza */}
        <path
          d="M 24 -98 A 48 48 0 0 1 24 -22 A 38 44 0 0 0 24 -98 Z"
          fill="rgba(30, 58, 138, 0.16)"
        />

        {/* Ojos mirando hacia arriba o al frente */}
        {isShock ? (
          <>
            <circle cx={-16} cy={-68} r={8} fill={RAYOS_PALETTE.ink} />
            <circle cx={14} cy={-68} r={8} fill={RAYOS_PALETTE.ink} />
            <circle cx={-14} cy={-71} r={2.8} fill="#FFFFFF" />
            <circle cx={16} cy={-71} r={2.8} fill="#FFFFFF" />
            {/* Cejas levantadas */}
            <path
              d="M -28 -86 Q -16 -96 -6 -85 M 4 -85 Q 16 -96 26 -86"
              fill="none"
              stroke={RAYOS_PALETTE.ink}
              strokeWidth={5.5}
              strokeLinecap="round"
            />
            {/* Boca abierta de asombro */}
            <ellipse
              cx={-1}
              cy={-40}
              rx={12}
              ry={14}
              fill={RAYOS_PALETTE.ink}
            />
            <ellipse cx={-1} cy={-33} rx={6} ry={4} fill="#F43F5E" />
            {/* Gota de sudor cartoon */}
            <path
              d={`M 36 ${-86 + sweatY * 0.4} Q 44 ${-74 + sweatY * 0.4} 36 ${-68 + sweatY * 0.4} Q 28 ${-74 + sweatY * 0.4} 36 ${-86 + sweatY * 0.4} Z`}
              fill={RAYOS_PALETTE.electricCyan}
              stroke={RAYOS_PALETTE.ink}
              strokeWidth={3.5}
            />
          </>
        ) : isWave ? (
          <>
            <circle cx={-15} cy={-64} r={6.5} fill={RAYOS_PALETTE.ink} />
            <circle cx={15} cy={-64} r={6.5} fill={RAYOS_PALETTE.ink} />
            <path
              d="M -18 -42 Q 0 -24 18 -42"
              fill="none"
              stroke={RAYOS_PALETTE.ink}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <ellipse cx={-26} cy={-50} rx={8} ry={4} fill="rgba(244, 63, 94, 0.35)" />
            <ellipse cx={26} cy={-50} rx={8} ry={4} fill="rgba(244, 63, 94, 0.35)" />
          </>
        ) : (
          <>
            <circle cx={-15} cy={-70} r={7} fill={RAYOS_PALETTE.ink} />
            <circle cx={15} cy={-70} r={7} fill={RAYOS_PALETTE.ink} />
            <circle cx={-13} cy={-72} r={2.5} fill="#FFFFFF" />
            <circle cx={17} cy={-72} r={2.5} fill="#FFFFFF" />
            <path
              d="M -26 -86 L -6 -82 M 6 -82 L 26 -86"
              fill="none"
              stroke={RAYOS_PALETTE.ink}
              strokeWidth={5}
              strokeLinecap="round"
            />
            <ellipse cx={0} cy={-42} rx={10} ry={9} fill={RAYOS_PALETTE.ink} />
          </>
        )}
      </g>
    </g>
  );
};

/** Nubes de tormenta cel-shaded en la parte superior */
export const StormClouds: React.FC<{
  frame: number;
  flashIntensity?: number;
  yOffset?: number;
}> = ({ frame, flashIntensity = 0, yOffset = 0 }) => {
  const drift = Math.sin(frame * 0.025) * 18;
  const underglow =
    flashIntensity > 0.05
      ? `rgba(34, 211, 238, ${Math.min(0.85, flashIntensity * 0.75)})`
      : "rgba(34, 211, 238, 0.14)";

  return (
    <g transform={`translate(${drift}, ${yOffset})`}>
      {/* Capa trasera oscura */}
      <path
        d="M -80 340 Q 40 240 190 295 Q 320 190 500 265 Q 690 175 880 265 Q 1030 210 1180 330 L 1180 -60 L -80 -60 Z"
        fill={RAYOS_PALETTE.cloudDark}
        stroke={RAYOS_PALETTE.ink}
        strokeWidth={10}
      />
      {/* Capa media con brillo eléctrico inferior */}
      <path
        d="M -60 410 Q 90 325 250 375 Q 410 295 575 365 Q 750 285 920 365 Q 1040 330 1160 400 L 1160 120 L -60 120 Z"
        fill={RAYOS_PALETTE.cloudMid}
        stroke={RAYOS_PALETTE.ink}
        strokeWidth={10}
      />
      {/* Borde iluminado por la tormenta */}
      <path
        d="M 40 385 Q 240 340 420 372 Q 610 335 790 370 Q 940 345 1040 380"
        fill="none"
        stroke={underglow}
        strokeWidth={14}
        strokeLinecap="round"
      />
    </g>
  );
};

/** Lluvia diagonal estilizada cartoon */
export const CartoonRain: React.FC<{
  frame: number;
  count?: number;
  opacity?: number;
}> = ({ frame, count = 34, opacity = 0.45 }) => {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, i) => {
        const seedX = (i * 173) % 1240;
        const speed = 26 + (i % 5) * 7;
        const y = ((frame * speed + i * 197) % 2100) - 100;
        const x = seedX - y * 0.14;
        const len = 34 + (i % 3) * 16;
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x - len * 0.14}
            y2={y + len}
            stroke={RAYOS_PALETTE.electricCyanSoft}
            strokeWidth={i % 3 === 0 ? 4 : 2.5}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

/** Rayo cel-shaded con borde de tinta negra, brillo cian/amarillo y núcleo blanco */
export const CartoonLightningBolt: React.FC<{
  points: string;
  progress?: number; // 0..1
  thickness?: number;
  color?: string;
  glowColor?: string;
  opacity?: number;
}> = ({
  points,
  progress = 1,
  thickness = 18,
  color = RAYOS_PALETTE.electricYellow,
  glowColor = RAYOS_PALETTE.electricCyan,
  opacity = 1,
}) => {
  const pathLength = 2400;
  const dashOffset = pathLength * (1 - Math.max(0, Math.min(1, progress)));

  return (
    <g opacity={opacity}>
      {/* Halo exterior eléctrico */}
      <polyline
        points={points}
        fill="none"
        stroke={glowColor}
        strokeWidth={thickness * 2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
        opacity={0.34}
      />
      {/* Tinta negra cartoon */}
      <polyline
        points={points}
        fill="none"
        stroke={RAYOS_PALETTE.ink}
        strokeWidth={thickness + 12}
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
      />
      {/* Cuerpo principal del rayo */}
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={thickness}
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
      />
      {/* Núcleo incandescente blanco */}
      <polyline
        points={points}
        fill="none"
        stroke={RAYOS_PALETTE.whiteCore}
        strokeWidth={Math.max(4, thickness * 0.42)}
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
      />
    </g>
  );
};

type StormCartoonStageProps = {
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  badge?: ComicBadgeProps;
  flashIntensity?: number;
  children: React.ReactNode;
};

/**
 * Envoltorio de escena Full-Bleed 1080×1920 estilo anim-cartoon + embedded-captions
 * en el tercio superior (zona segura Reels/TikTok).
 */
export const StormCartoonStage: React.FC<StormCartoonStageProps> = ({
  durationInFrames,
  subtitles = [],
  transitionIn = "cut",
  badge,
  flashIntensity = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 245, mass: 0.68 },
  });

  let enterTransform = "";
  if (transitionIn === "zoom") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [1.07, 1])})`;
  } else if (transitionIn === "zoomOut") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [0.94, 1])})`;
  } else if (transitionIn === "slideLeft") {
    enterTransform = `translateX(${interpolate(enter, [0, 1], [75, 0])}px)`;
  }

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 4, durationInFrames],
    [1, 0.92],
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
        config: { damping: 15, stiffness: 260, mass: 0.58 },
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: RAYOS_PALETTE.skyTop,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: enterTransform }}>
        {children}
      </AbsoluteFill>

      {/* Flash controlado de relámpago */}
      {flashIntensity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#E0F2FE",
            opacity: Math.min(0.62, flashIntensity),
            pointerEvents: "none",
            zIndex: 20,
          }}
        />
      ) : null}

      {/* Degradado superior e inferior para legibilidad de subtítulos */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(9, 13, 30, 0.86) 0%, rgba(9, 13, 30, 0.42) 22%, rgba(9, 13, 30, 0) 38%, rgba(9, 13, 30, 0) 80%, rgba(9, 13, 30, 0.58) 100%)",
          pointerEvents: "none",
          zIndex: 22,
        }}
      />

      {/* Subtítulos flotantes (embedded-captions) en tercio superior */}
      {activeChunk ? (
        <div
          style={{
            position: "absolute",
            top: 156,
            left: 52,
            right: 52,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px 16px",
            zIndex: 30,
            transform: `scale(${interpolate(chunkPop, [0, 1], [0.92, 1])}) translateY(${interpolate(chunkPop, [0, 1], [12, 0])}px)`,
            opacity: chunkPop,
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive = frame >= word.s && frame <= word.e;
            const isPast = frame > word.e;
            const color = isActive
              ? RAYOS_PALETTE.electricYellow
              : word.highlight
                ? RAYOS_PALETTE.electricCyan
                : isPast
                  ? RAYOS_PALETTE.whiteCore
                  : RAYOS_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 56,
                  fontWeight: 900,
                  lineHeight: 1.14,
                  color,
                  WebkitTextStroke: `3.5px ${RAYOS_PALETTE.ink}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 6px 0 ${RAYOS_PALETTE.ink}, 0 12px 24px rgba(0, 0, 0, 0.72)`,
                  transform: isActive ? "scale(1.1)" : "scale(1)",
                  display: "inline-block",
                }}
              >
                {word.w}
              </span>
            );
          })}
        </div>
      ) : null}

      {badge ? <ComicBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
