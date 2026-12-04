import React from "react";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * 1. Pin de ubicación amigable y redondeado con halo opcional latiendo.
 */
export const LocationPinSvg: React.FC<{
  color?: string;
  size?: number;
  pulseScale?: number;
  pulseOpacity?: number;
}> = ({
  color = FRIENDLY_COLORS.skyBlue,
  size = 110,
  pulseScale = 0,
  pulseOpacity = 0,
}) => (
  <svg
    width={size}
    height={size * 1.2}
    viewBox="0 0 100 120"
    fill="none"
    style={{ overflow: "visible" }}
  >
    {/* Ondas de pulso en la base */}
    {pulseOpacity > 0.02 ? (
      <>
        <ellipse
          cx={50}
          cy={104}
          rx={24 * pulseScale}
          ry={10 * pulseScale}
          fill={color}
          opacity={pulseOpacity * 0.35}
        />
        <ellipse
          cx={50}
          cy={104}
          rx={36 * pulseScale}
          ry={15 * pulseScale}
          stroke={color}
          strokeWidth={4}
          opacity={pulseOpacity * 0.65}
        />
      </>
    ) : null}

    {/* Sombra suave */}
    <ellipse cx={50} cy={104} rx={18} ry={6.5} fill="rgba(15, 23, 42, 0.24)" />

    {/* Cuerpo del pin */}
    <path
      d="M 50 10 C 26 10 10 27 10 50 C 10 74 36 93 47 102 C 48.8 103.5 51.2 103.5 53 102 C 64 93 90 74 90 50 C 90 27 74 10 50 10 Z"
      fill={color}
      stroke="#1E293B"
      strokeWidth={6}
      strokeLinejoin="round"
    />

    {/* Brillo sutil */}
    <path
      d="M 24 44 C 25 32 33 23 44 21"
      stroke="rgba(255,255,255,0.45)"
      strokeWidth={5.5}
      strokeLinecap="round"
    />

    {/* Círculo interior blanco */}
    <circle
      cx={50}
      cy={48}
      r={17}
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth={5}
    />
  </svg>
);

/**
 * 2. Satélite ilustrado amigable (formas redondeadas con paneles solares azules).
 */
export const FriendlySatelliteSvg: React.FC<{
  size?: number;
  tiltDeg?: number;
  accentColor?: string;
}> = ({ size = 180, tiltDeg = 0, accentColor = FRIENDLY_COLORS.yellow }) => (
  <svg
    width={size}
    height={size * 0.72}
    viewBox="0 0 220 158"
    fill="none"
    style={{ overflow: "visible" }}
  >
    <g transform={`rotate(${tiltDeg}, 110, 79)`}>
      {/* Conector horizontal paneles */}
      <rect
        x={38}
        y={65}
        width={144}
        height={16}
        rx={8}
        fill="#94A3B8"
        stroke="#1E293B"
        strokeWidth={5}
      />

      {/* Panel solar izquierdo */}
      <rect
        x={10}
        y={42}
        width={62}
        height={62}
        rx={14}
        fill={FRIENDLY_COLORS.skyBlue}
        stroke="#1E293B"
        strokeWidth={5.5}
      />
      <line x1={41} y1={44} x2={41} y2={102} stroke="#1E293B" strokeWidth={3.5} />
      <line x1={12} y1={73} x2={70} y2={73} stroke="#1E293B" strokeWidth={3.5} />
      <rect x={18} y={50} width={16} height={14} rx={4} fill="rgba(255,255,255,0.3)" />

      {/* Panel solar derecho */}
      <rect
        x={148}
        y={42}
        width={62}
        height={62}
        rx={14}
        fill={FRIENDLY_COLORS.skyBlue}
        stroke="#1E293B"
        strokeWidth={5.5}
      />
      <line x1={179} y1={44} x2={179} y2={102} stroke="#1E293B" strokeWidth={3.5} />
      <line x1={150} y1={73} x2={208} y2={73} stroke="#1E293B" strokeWidth={3.5} />
      <rect x={156} y={50} width={16} height={14} rx={4} fill="rgba(255,255,255,0.3)" />

      {/* Antena superior */}
      <line x1={110} y1={16} x2={110} y2={38} stroke="#1E293B" strokeWidth={5.5} strokeLinecap="round" />
      <circle cx={110} cy={14} r={9} fill={FRIENDLY_COLORS.coral} stroke="#1E293B" strokeWidth={4.5} />

      {/* Cuerpo central redondeado */}
      <rect
        x={76}
        y={34}
        width={68}
        height={78}
        rx={22}
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth={6}
      />

      {/* Franja superior de color */}
      <rect
        x={86}
        y={46}
        width={48}
        height={24}
        rx={10}
        fill={accentColor}
        stroke="#1E293B"
        strokeWidth={4}
      />

      {/* Lucecitas amigables en el cuerpo */}
      <circle cx={98} cy={88} r={6} fill={FRIENDLY_COLORS.mint} />
      <circle cx={116} cy={88} r={6} fill={FRIENDLY_COLORS.coral} />

      {/* Plato transmisor inferior */}
      <path
        d="M 88 112 Q 110 134 132 112 Z"
        fill="#E2E8F0"
        stroke="#1E293B"
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <circle cx={110} cy={128} r={6} fill={FRIENDLY_COLORS.yellow} stroke="#1E293B" strokeWidth={3.5} />
    </g>
  </svg>
);

/**
 * 3. Auriculares amigables para vestir al celular en la Escena 2 ("solo escucha").
 */
export const FriendlyHeadphonesSvg: React.FC<{
  width?: number;
}> = ({ width = 310 }) => (
  <svg
    width={width}
    height={width * 0.62}
    viewBox="0 0 320 198"
    fill="none"
    style={{ overflow: "visible" }}
  >
    {/* Vincha arqueada gruesa */}
    <path
      d="M 42 132 C 42 36 278 36 278 132"
      stroke="#1E293B"
      strokeWidth={24}
      strokeLinecap="round"
    />
    <path
      d="M 42 132 C 42 36 278 36 278 132"
      stroke={FRIENDLY_COLORS.coral}
      strokeWidth={12}
      strokeLinecap="round"
    />

    {/* Almohadilla izquierda */}
    <rect
      x={14}
      y={104}
      width={44}
      height={84}
      rx={22}
      fill={FRIENDLY_COLORS.coral}
      stroke="#1E293B"
      strokeWidth={6}
    />
    <rect
      x={46}
      y={114}
      width={18}
      height={64}
      rx={9}
      fill="#1E293B"
    />
    <rect x={24} y={120} width={8} height={30} rx={4} fill="rgba(255,255,255,0.4)" />

    {/* Almohadilla derecha */}
    <rect
      x={262}
      y={104}
      width={44}
      height={84}
      rx={22}
      fill={FRIENDLY_COLORS.coral}
      stroke="#1E293B"
      strokeWidth={6}
    />
    <rect
      x={256}
      y={114}
      width={18}
      height={64}
      rx={9}
      fill="#1E293B"
    />
    <rect x={288} y={120} width={8} height={30} rx={4} fill="rgba(255,255,255,0.4)" />
  </svg>
);

/**
 * 4. Burbuja de reloj atómico limpia para los satélites (Escena 3).
 */
export const AtomicClockBubble: React.FC<{
  timeText: string;
  accentColor?: string;
}> = ({ timeText, accentColor = FRIENDLY_COLORS.skyBlue }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 20px",
      borderRadius: 999,
      backgroundColor: "#FFFFFF",
      border: `4px solid ${accentColor}`,
      boxShadow: "0 10px 22px rgba(30, 41, 59, 0.12)",
      whiteSpace: "nowrap",
    }}
  >
    {/* Mini relojito SVG */}
    <svg width={28} height={28} viewBox="0 0 32 32" fill="none">
      <circle cx={16} cy={16} r={13} fill="#FEF3C7" stroke="#1E293B" strokeWidth={3} />
      <line x1={16} y1={16} x2={16} y2={9} stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
      <line x1={16} y1={16} x2={22} y2={18} stroke={FRIENDLY_COLORS.coral} strokeWidth={3} strokeLinecap="round" />
      <circle cx={16} cy={16} r={2.2} fill="#1E293B" />
    </svg>
    <span
      style={{
        fontFamily: BLUEPRINT_FONTS.sans,
        fontSize: 23,
        fontWeight: 900,
        color: FRIENDLY_COLORS.textNavy,
        letterSpacing: "0.02em",
      }}
    >
      {timeText}
    </span>
  </div>
);

/**
 * 5. Píldora tachada en rojo/coral (para "Sin Datos ❌" y "Sin Wi-Fi ❌").
 */
export const CrossedStatusPill: React.FC<{
  text: string;
  iconType: "signal" | "wifi";
}> = ({ text, iconType }) => (
  <div
    style={{
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: "16px 28px",
      borderRadius: 999,
      backgroundColor: "#283548",
      border: `4px solid ${FRIENDLY_COLORS.coral}`,
      boxShadow: "0 14px 28px rgba(15, 23, 42, 0.34)",
      whiteSpace: "nowrap",
    }}
  >
    {/* Ícono tachado */}
    <svg width={34} height={34} viewBox="0 0 36 36" fill="none">
      {iconType === "signal" ? (
        <>
          <rect x={4} y={22} width={6} height={10} rx={2.5} fill="#94A3B8" />
          <rect x={14} y={15} width={6} height={17} rx={2.5} fill="#94A3B8" />
          <rect x={24} y={8} width={6} height={24} rx={2.5} fill="#94A3B8" />
        </>
      ) : (
        <>
          <path d="M 5 14 Q 18 4 31 14" stroke="#94A3B8" strokeWidth={4} strokeLinecap="round" />
          <path d="M 10 21 Q 18 14 26 21" stroke="#94A3B8" strokeWidth={4} strokeLinecap="round" />
          <circle cx={18} cy={28} r={3.5} fill="#94A3B8" />
        </>
      )}
      <line x1={4} y1={4} x2={32} y2={32} stroke={FRIENDLY_COLORS.coral} strokeWidth={4.5} strokeLinecap="round" />
    </svg>

    <span
      style={{
        fontFamily: BLUEPRINT_FONTS.sans,
        fontSize: 30,
        fontWeight: 900,
        color: "#FFF9F0",
      }}
    >
      {text}
    </span>
  </div>
);
