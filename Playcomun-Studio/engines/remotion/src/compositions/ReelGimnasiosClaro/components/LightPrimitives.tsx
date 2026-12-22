import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_BODY, FONT_DISPLAY } from "../../../design-system/tokens";

export const LIGHT_PALETTE = {
  bg: "#FFFFFF",
  canvas: "#F9F8FD",
  surface: "#F5F3FF",
  primary: "#7C3AED",
  secondary: "#A78BFA",
  ink: "#111111",
  muted: "#4B5563",
  mutedLight: "#6B7280",
  border: "#E9E5F5",
  borderStrong: "#DDD6FE",
  dangerBg: "#FEF2F2",
  dangerBorder: "#FCA5A5",
  dangerText: "#B91C1C",
  shadowSoft: "0 20px 50px rgba(124, 58, 237, 0.10), 0 4px 16px rgba(17, 17, 17, 0.04)",
  shadowCard: "0 14px 36px rgba(124, 58, 237, 0.08), 0 2px 10px rgba(17, 17, 17, 0.03)",
} as const;

// ============================================================================
// LightPlaycomunBackdrop — Modo claro editorial (#FFFFFF / #F5F3FF + grilla tenue)
// ============================================================================
export const LightPlaycomunBackdrop: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 82% 16%, rgba(167, 139, 250, 0.16) 0%, rgba(255, 255, 255, 0) 48%), radial-gradient(circle at 18% 82%, rgba(124, 58, 237, 0.09) 0%, rgba(255, 255, 255, 0) 46%), #FFFFFF",
        overflow: "hidden",
      }}
    >
      {/* Grilla tenue editorial */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(124, 58, 237, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(124, 58, 237, 0.055) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {/* Marco arquitectónico lateral */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 56,
          right: 56,
          borderLeft: "1px solid rgba(124, 58, 237, 0.10)",
          borderRight: "1px solid rgba(124, 58, 237, 0.10)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// TopPill — Cápsula superior #F5F3FF con borde #E9E5F5 / #7C3AED y texto #111111
// ============================================================================
export interface TopPillProps {
  label: string;
  accent?: boolean;
  delayFrames?: number;
}

export const TopPill: React.FC<TopPillProps> = ({
  label,
  accent = false,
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

  return (
    <div
      style={{
        position: "absolute",
        top: 152,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [-16, 0])}px) scale(${interpolate(
          pop,
          [0, 1],
          [0.93, 1]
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
          backgroundColor: accent ? LIGHT_PALETTE.primary : LIGHT_PALETTE.surface,
          border: `1.5px solid ${accent ? LIGHT_PALETTE.primary : LIGHT_PALETTE.borderStrong}`,
          boxShadow: LIGHT_PALETTE.shadowCard,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: accent ? "#FFFFFF" : LIGHT_PALETTE.primary,
          }}
        />
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: 23,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: accent ? "#FFFFFF" : LIGHT_PALETTE.ink,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// MetricCounter — Contador numérico con spring y ease-out
// ============================================================================
export interface MetricCounterProps {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  durationFrames?: number;
  delayFrames?: number;
  fontSize?: number;
}

export const MetricCounter: React.FC<MetricCounterProps> = ({
  from = 0,
  to,
  prefix = "",
  suffix = "",
  durationFrames = 44,
  delayFrames = 4,
  fontSize = 124,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delayFrames);

  const progress = interpolate(local, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const settle = spring({
    frame: Math.max(0, local - durationFrames + 6),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const currentVal = Math.round(from + (to - from) * progress);
  const formatted = currentVal.toLocaleString("es-AR");

  return (
    <div
      style={{
        fontFamily: FONT_DISPLAY,
        fontWeight: 800,
        fontSize,
        lineHeight: 1,
        letterSpacing: "-0.04em",
        fontVariantNumeric: "tabular-nums",
        color: LIGHT_PALETTE.ink,
        transform: `scale(${1 + Math.sin(settle * Math.PI) * 0.045})`,
      }}
    >
      <span style={{ color: LIGHT_PALETTE.primary }}>{prefix}</span>
      {formatted}
      {suffix ? (
        <span style={{ color: LIGHT_PALETTE.primary, marginLeft: 8 }}>{suffix}</span>
      ) : null}
    </div>
  );
};

// ============================================================================
// DashedConnector — Línea punteada en #7C3AED / #A78BFA con draw-on SVG
// ============================================================================
export interface DashedConnectorProps {
  d: string;
  width: number;
  height: number;
  pathLength?: number;
  delayFrames?: number;
  durationFrames?: number;
  endDot?: { cx: number; cy: number };
}

export const DashedConnector: React.FC<DashedConnectorProps> = ({
  d,
  width,
  height,
  pathLength = 180,
  delayFrames = 0,
  durationFrames = 24,
  endDot,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delayFrames);

  const progress = interpolate(local, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const dotScale = interpolate(progress, [0.82, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: "visible" }}
    >
      {/* Trazo guía punteado */}
      <path
        d={d}
        fill="none"
        stroke={LIGHT_PALETTE.secondary}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray="8 10"
        opacity={0.45}
      />
      {/* Draw-on activo en #7C3AED */}
      <path
        d={d}
        fill="none"
        stroke={LIGHT_PALETTE.primary}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={pathLength * (1 - progress)}
      />
      {endDot && (
        <circle
          cx={endDot.cx}
          cy={endDot.cy}
          r={8 * dotScale}
          fill={LIGHT_PALETTE.primary}
        />
      )}
    </svg>
  );
};

// ============================================================================
// PanelCardFrame — Vista de panel de gestión en #FFFFFF / #F5F3FF con bordes #E9E5F5
// ============================================================================
export interface PanelCardFrameProps {
  title: string;
  subtitle?: string;
  badge?: string;
  delayFrames?: number;
  children: React.ReactNode;
}

export const PanelCardFrame: React.FC<PanelCardFrameProps> = ({
  title,
  subtitle,
  badge,
  delayFrames = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 18, stiffness: 190, mass: 0.8 },
  });

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 26,
        backgroundColor: LIGHT_PALETTE.bg,
        border: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
        boxShadow: LIGHT_PALETTE.shadowSoft,
        overflow: "hidden",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [34, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [0.97, 1]
        )})`,
      }}
    >
      <div
        style={{
          padding: "20px 28px",
          backgroundColor: LIGHT_PALETTE.surface,
          borderBottom: `1.5px solid ${LIGHT_PALETTE.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 800,
              fontSize: 26,
              color: LIGHT_PALETTE.ink,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 500,
                fontSize: 19,
                color: LIGHT_PALETTE.mutedLight,
                marginTop: 2,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>
        {badge ? (
          <span
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: LIGHT_PALETTE.bg,
              border: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
              fontFamily: FONT_DISPLAY,
              fontWeight: 700,
              fontSize: 17,
              letterSpacing: "0.06em",
              color: LIGHT_PALETTE.primary,
              textTransform: "uppercase",
            }}
          >
            {badge}
          </span>
        ) : null}
      </div>
      <div style={{ padding: 26 }}>{children}</div>
    </div>
  );
};

// ============================================================================
// PhoneCardFrame — Marco de celular limpio #FFFFFF + borde #E9E5F5 + sombra #7C3AED/10
// ============================================================================
export interface PhoneCardFrameProps {
  width?: number;
  height?: number;
  delayFrames?: number;
  headerTitle?: string;
  headerStatus?: string;
  staticMode?: boolean;
  children: React.ReactNode;
}

export const PhoneCardFrame: React.FC<PhoneCardFrameProps> = ({
  width = 760,
  height = 1000,
  delayFrames = 0,
  headerTitle = "Sistema propio",
  headerStatus = "EN VIVO",
  staticMode = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - delayFrames),
        fps,
        config: { damping: 18, stiffness: 180, mass: 0.85 },
      });

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 48,
        padding: 14,
        backgroundColor: LIGHT_PALETTE.bg,
        border: `2px solid ${LIGHT_PALETTE.borderStrong}`,
        boxShadow: LIGHT_PALETTE.shadowSoft,
        opacity: enter,
        transform: staticMode
          ? "none"
          : `translateY(${interpolate(enter, [0, 1], [44, 0])}px) scale(${interpolate(
              enter,
              [0, 1],
              [0.96, 1]
            )})`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 36,
          backgroundColor: LIGHT_PALETTE.canvas,
          border: `1.5px solid ${LIGHT_PALETTE.border}`,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header del celular */}
        <div
          style={{
            padding: "20px 28px",
            backgroundColor: LIGHT_PALETTE.bg,
            borderBottom: `1.5px solid ${LIGHT_PALETTE.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 800,
              fontSize: 23,
              color: LIGHT_PALETTE.ink,
            }}
          >
            {headerTitle}
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 16px",
              borderRadius: 999,
              backgroundColor: LIGHT_PALETTE.surface,
              border: `1.5px solid ${LIGHT_PALETTE.borderStrong}`,
              fontFamily: FONT_DISPLAY,
              fontWeight: 700,
              fontSize: 16,
              letterSpacing: "0.06em",
              color: LIGHT_PALETTE.primary,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: LIGHT_PALETTE.primary,
              }}
            />
            {headerStatus}
          </span>
        </div>

        {/* Viewport interno */}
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

// ============================================================================
// BrandHeaderLight — Logotipo oficial PlayComun arriba a la izquierda (opcional)
// ============================================================================
export const BrandHeaderLight: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 72,
      left: 84,
      right: 84,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      zIndex: 35,
    }}
  >
    <Img
      src={staticFile("logos/logo.png")}
      style={{ height: 48, width: "auto", display: "block" }}
    />
    <span
      style={{
        fontFamily: FONT_BODY,
        fontWeight: 600,
        fontSize: 21,
        color: LIGHT_PALETTE.mutedLight,
      }}
    >
      playcomun.com
    </span>
  </div>
);
