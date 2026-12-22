import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";

export const DARK_PALETTE = {
  bg: "#0D0B14",
  bgPure: "#111111",
  surfaceDark: "#171422",
  surfaceElevated: "#1E192E",
  surfaceLight: "#F5F3FF",
  primary: "#7C3AED",
  secondary: "#A78BFA",
  borderLight: "#E9E5F5",
  borderDark: "rgba(167, 139, 250, 0.24)",
  inkDark: "#111111",
  inkLight: "#FFFFFF",
  mutedLight: "#C4B5FD",
  mutedGray: "#9CA3AF",
  success: "#10B981",
  danger: "#EF4444",
} as const;

// ============================================================================
// DarkPlaycomunBackdrop — Fondo oscuro #0D0B14 + grilla sutil + radial glow
// ============================================================================
export interface DarkPlaycomunBackdropProps {
  glowY?: string;
  glowOpacity?: number;
}

export const DarkPlaycomunBackdrop: React.FC<DarkPlaycomunBackdropProps> = ({
  glowY = "46%",
  glowOpacity = 0.34,
}) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.06) * 0.05;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: DARK_PALETTE.bg,
        overflow: "hidden",
      }}
    >
      {/* Grilla arquitectónica sutil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(167, 139, 250, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(167, 139, 250, 0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {/* Radial glow violeta centrado detrás del elemento principal */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: glowY,
          width: 920,
          height: 920,
          transform: `translate(-50%, -50%) scale(${pulse})`,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(124, 58, 237, ${glowOpacity}) 0%, rgba(124, 58, 237, 0.12) 38%, rgba(13, 11, 20, 0) 70%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// TopPill — Cápsula superior con glow suave y cambio de estado por escena
// ============================================================================
export interface TopPillProps {
  label: string;
  variant?: "dark" | "light" | "primary";
  delayFrames?: number;
}

export const TopPill: React.FC<TopPillProps> = ({
  label,
  variant = "dark",
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delayFrames);

  const pop = spring({
    frame: local,
    fps,
    config: { damping: 18, stiffness: 240, mass: 0.7 },
  });

  const bg =
    variant === "light"
      ? DARK_PALETTE.surfaceLight
      : variant === "primary"
        ? DARK_PALETTE.primary
        : "rgba(23, 20, 34, 0.92)";

  const textColor =
    variant === "light" ? DARK_PALETTE.inkDark : DARK_PALETTE.inkLight;

  const dotColor =
    variant === "primary" ? DARK_PALETTE.surfaceLight : DARK_PALETTE.primary;

  return (
    <div
      style={{
        position: "absolute",
        top: 158,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [-18, 0])}px) scale(${interpolate(
          pop,
          [0, 1],
          [0.92, 1]
        )})`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 32px",
          borderRadius: 999,
          backgroundColor: bg,
          border: `1.5px solid ${
            variant === "light" ? DARK_PALETTE.borderLight : DARK_PALETTE.primary
          }`,
          boxShadow:
            "0 0 34px rgba(124, 58, 237, 0.38), 0 10px 28px rgba(0, 0, 0, 0.35)",
        }}
      >
        <span
          style={{
            width: 11,
            height: 11,
            borderRadius: "50%",
            backgroundColor: dotColor,
            boxShadow: `0 0 12px ${DARK_PALETTE.secondary}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: textColor,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// MetricCounter — Contador numérico acelerado con spring y ease-out al final
// ============================================================================
export interface MetricCounterProps {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  durationFrames?: number;
  delayFrames?: number;
  fontSize?: number;
  formatLocale?: boolean;
}

export const MetricCounter: React.FC<MetricCounterProps> = ({
  from = 0,
  to,
  prefix = "",
  suffix = "",
  durationFrames = 48,
  delayFrames = 4,
  fontSize = 128,
  formatLocale = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delayFrames);

  const progress = interpolate(local, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const settlePop = spring({
    frame: Math.max(0, local - durationFrames + 6),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const currentVal = Math.round(from + (to - from) * progress);
  const formatted = formatLocale
    ? currentVal.toLocaleString("es-AR")
    : String(currentVal);

  const bumpScale = 1 + Math.sin(settlePop * Math.PI) * 0.05;

  return (
    <div
      style={{
        fontFamily: FONT_DISPLAY,
        fontWeight: 800,
        fontSize,
        lineHeight: 1,
        letterSpacing: "-0.04em",
        fontVariantNumeric: "tabular-nums",
        color: DARK_PALETTE.inkLight,
        textShadow: "0 0 44px rgba(124, 58, 237, 0.55)",
        transform: `scale(${bumpScale})`,
      }}
    >
      <span style={{ color: DARK_PALETTE.secondary }}>{prefix}</span>
      {formatted}
      {suffix ? (
        <span style={{ color: DARK_PALETTE.secondary, marginLeft: 8 }}>
          {suffix}
        </span>
      ) : null}
    </div>
  );
};

// ============================================================================
// GlowConnector — Línea SVG con draw-on y pulso luminoso recorriendo el trazo
// ============================================================================
export interface GlowConnectorProps {
  d: string;
  width: number;
  height: number;
  pathLength?: number;
  delayFrames?: number;
  durationFrames?: number;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const GlowConnector: React.FC<GlowConnectorProps> = ({
  d,
  width,
  height,
  pathLength = 420,
  delayFrames = 0,
  durationFrames = 26,
  strokeWidth = 4,
  style,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delayFrames);

  const drawProgress = interpolate(local, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const pulseOffset = interpolate(
    (local - durationFrames) % 36,
    [0, 36],
    [pathLength, -80],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const showPulse = local >= durationFrames;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: "visible", ...style }}
    >
      <defs>
        <filter id="glow-line" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Trazo base */}
      <path
        d={d}
        fill="none"
        stroke={DARK_PALETTE.secondary}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={pathLength * (1 - drawProgress)}
        filter="url(#glow-line)"
      />

      {/* Pulso luminoso */}
      {showPulse && (
        <path
          d={d}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={strokeWidth + 2}
          strokeLinecap="round"
          strokeDasharray={`52 ${pathLength}`}
          strokeDashoffset={pulseOffset}
          filter="url(#glow-line)"
          opacity={0.92}
        />
      )}
    </svg>
  );
};

// ============================================================================
// PhoneGlowFrame — Marco de celular con borde/halo #7C3AED
// ============================================================================
export interface PhoneGlowFrameProps {
  width?: number;
  height?: number;
  delayFrames?: number;
  headerTitle?: string;
  headerStatus?: string;
  children: React.ReactNode;
  staticMode?: boolean;
}

export const PhoneGlowFrame: React.FC<PhoneGlowFrameProps> = ({
  width = 660,
  height = 980,
  delayFrames = 0,
  headerTitle = "Sistema propio",
  headerStatus = "EN VIVO",
  children,
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - delayFrames),
        fps,
        config: { damping: 18, stiffness: 170, mass: 0.85 },
      });

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 52,
        padding: 14,
        backgroundColor: "#141020",
        border: `2.5px solid ${DARK_PALETTE.primary}`,
        boxShadow:
          "0 0 70px rgba(124, 58, 237, 0.36), 0 28px 64px rgba(0, 0, 0, 0.62)",
        opacity: enter,
        transform: staticMode
          ? "none"
          : `translateY(${interpolate(enter, [0, 1], [48, 0])}px) scale(${interpolate(
              enter,
              [0, 1],
              [0.95, 1]
            )})`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 40,
          backgroundColor: "#0F0C18",
          border: `1px solid ${DARK_PALETTE.borderDark}`,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Dynamic island + status */}
        <div
          style={{
            padding: "18px 28px 14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `1px solid ${DARK_PALETTE.borderDark}`,
            backgroundColor: "#161224",
          }}
        >
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 700,
              fontSize: 22,
              color: DARK_PALETTE.inkLight,
            }}
          >
            {headerTitle}
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(124, 58, 237, 0.22)",
              border: `1px solid ${DARK_PALETTE.primary}`,
              fontFamily: FONT_BODY,
              fontWeight: 600,
              fontSize: 16,
              letterSpacing: "0.06em",
              color: DARK_PALETTE.surfaceLight,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: DARK_PALETTE.secondary,
              }}
            />
            {headerStatus}
          </span>
        </div>

        {/* Contenido interno */}
        <div
          style={{
            flex: 1,
            padding: 26,
            overflow: "hidden",
            position: "relative",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
