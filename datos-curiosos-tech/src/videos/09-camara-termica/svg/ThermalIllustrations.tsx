import React from "react";
import { FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * Silueta amigable de personaje para el visor de cámara térmica (Escena 1).
 * Cuando `thermal` es true, brilla en tonos coral (#FF6B4A) y amarillo (#FBBF24).
 */
export const ThermalCharacterSvg: React.FC<{
  width?: number;
  thermal?: boolean;
}> = ({ width = 260, thermal = false }) => {
  const height = Math.round(width * 1.32);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 260 344"
      fill="none"
      style={{ overflow: "visible" }}
    >
      <defs>
        <radialGradient id="thermalBodyGrad" cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor={FRIENDLY_COLORS.yellow} />
          <stop offset="58%" stopColor={FRIENDLY_COLORS.coral} />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
        <radialGradient id="thermalHeadGrad" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="48%" stopColor={FRIENDLY_COLORS.yellow} />
          <stop offset="100%" stopColor={FRIENDLY_COLORS.coral} />
        </radialGradient>
      </defs>

      {/* Halo térmico suave cuando está dentro del visor */}
      {thermal ? (
        <ellipse
          cx={130}
          cy={186}
          rx={106}
          ry={136}
          fill={FRIENDLY_COLORS.coral}
          opacity={0.22}
        />
      ) : null}

      {/* Cuerpo y brazos redondeados */}
      <path
        d="M 58 292 C 58 214 82 170 130 170 C 178 170 202 214 202 292 C 202 310 188 322 170 322 H 90 C 72 322 58 310 58 292 Z"
        fill={thermal ? "url(#thermalBodyGrad)" : "#0F172A"}
        stroke={thermal ? "#FFF9F0" : "#334155"}
        strokeWidth={6}
        strokeLinejoin="round"
      />

      {/* Brazo izquierdo saludando suave */}
      <path
        d="M 66 205 C 38 192 26 168 38 148 C 48 132 70 144 82 176"
        fill={thermal ? FRIENDLY_COLORS.coral : "#0F172A"}
        stroke={thermal ? "#FFF9F0" : "#334155"}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Brazo derecho */}
      <path
        d="M 194 205 C 218 220 226 248 210 264 C 198 276 184 264 180 242"
        fill={thermal ? FRIENDLY_COLORS.coral : "#0F172A"}
        stroke={thermal ? "#FFF9F0" : "#334155"}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Centro cálido del pecho (solo en modo térmico) */}
      {thermal ? (
        <ellipse
          cx={130}
          cy={236}
          rx={38}
          ry={44}
          fill={FRIENDLY_COLORS.yellow}
          opacity={0.65}
        />
      ) : null}

      {/* Cabeza redondeada */}
      <circle
        cx={130}
        cy={102}
        r={58}
        fill={thermal ? "url(#thermalHeadGrad)" : "#0F172A"}
        stroke={thermal ? "#FFF9F0" : "#334155"}
        strokeWidth={6}
      />

      {/* Ojos y sonrisa amigables */}
      <circle
        cx={110}
        cy={98}
        r={6.5}
        fill={thermal ? "#7C2D12" : "#334155"}
      />
      <circle
        cx={150}
        cy={98}
        r={6.5}
        fill={thermal ? "#7C2D12" : "#334155"}
      />
      <path
        d="M 114 120 Q 130 134 146 120"
        stroke={thermal ? "#7C2D12" : "#334155"}
        strokeWidth={5.5}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};

/**
 * Cubito de hielo amigable para Escena 2 (-5 °C)
 */
export const IceCubeSvg: React.FC<{ size?: number }> = ({ size = 136 }) => (
  <svg width={size} height={size} viewBox="0 0 136 136" fill="none">
    <rect
      x={20}
      y={22}
      width={96}
      height={92}
      rx={24}
      fill="#DBEAFE"
      stroke={FRIENDLY_COLORS.skyBlue}
      strokeWidth={6}
    />
    <rect
      x={32}
      y={34}
      width={72}
      height={68}
      rx={16}
      fill="#93C5FD"
      opacity={0.55}
    />
    {/* Brillos de hielo */}
    <path
      d="M 38 46 L 58 46 M 38 58 L 48 58"
      stroke="#FFFFFF"
      strokeWidth={6}
      strokeLinecap="round"
    />
    {/* Carita amigable */}
    <circle cx={54} cy={70} r={4.5} fill="#1E3A8A" />
    <circle cx={82} cy={70} r={4.5} fill="#1E3A8A" />
    <path
      d="M 60 82 Q 68 88 76 82"
      stroke="#1E3A8A"
      strokeWidth={4.5}
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

/**
 * Persona amigable para Escena 2 (36.5 °C)
 */
export const WarmPersonSvg: React.FC<{ size?: number }> = ({ size = 136 }) => (
  <svg width={size} height={size} viewBox="0 0 136 136" fill="none">
    {/* Cuerpo */}
    <path
      d="M 34 120 C 34 88 48 74 68 74 C 88 74 102 88 102 120 Z"
      fill={FRIENDLY_COLORS.coral}
      stroke={FRIENDLY_COLORS.textNavy}
      strokeWidth={5.5}
      strokeLinejoin="round"
    />
    {/* Cabeza */}
    <circle
      cx={68}
      cy={46}
      r={26}
      fill={FRIENDLY_COLORS.skinBase}
      stroke={FRIENDLY_COLORS.textNavy}
      strokeWidth={5.5}
    />
    {/* Pelo */}
    <path
      d="M 43 42 C 45 22 91 22 93 42 C 85 32 51 32 43 42 Z"
      fill={FRIENDLY_COLORS.hairDark}
    />
    {/* Ojos y sonrisa */}
    <circle cx={59} cy={47} r={3.5} fill={FRIENDLY_COLORS.textNavy} />
    <circle cx={77} cy={47} r={3.5} fill={FRIENDLY_COLORS.textNavy} />
    <path
      d="M 61 57 Q 68 63 75 57"
      stroke={FRIENDLY_COLORS.textNavy}
      strokeWidth={3.8}
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

/**
 * Taza de café humeante para Escena 2 (75 °C)
 */
export const HotCoffeeSvg: React.FC<{ size?: number; steamPhase?: number }> = ({
  size = 136,
  steamPhase = 0,
}) => {
  const sway = Math.sin(steamPhase) * 4;
  return (
    <svg width={size} height={size} viewBox="0 0 136 136" fill="none">
      {/* Vapor animado */}
      <path
        d={`M ${48 + sway} 36 C ${42 - sway} 26 ${54 + sway} 18 ${48 - sway} 10`}
        stroke={FRIENDLY_COLORS.coral}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.85}
      />
      <path
        d={`M ${68 - sway} 32 C ${62 + sway} 22 ${74 - sway} 14 ${68 + sway} 6`}
        stroke={FRIENDLY_COLORS.yellow}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.95}
      />
      <path
        d={`M ${88 + sway} 36 C ${82 - sway} 26 ${94 + sway} 18 ${88 - sway} 10`}
        stroke={FRIENDLY_COLORS.coral}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.85}
      />
      {/* Asa */}
      <path
        d="M 96 58 H 108 C 118 58 122 66 122 76 C 122 86 118 94 108 94 H 96"
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
      {/* Cuerpo de la taza */}
      <path
        d="M 30 48 H 98 V 92 C 98 110 84 120 64 120 C 44 120 30 110 30 92 V 48 Z"
        fill="#FFFFFF"
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Líquido caliente */}
      <ellipse
        cx={64}
        cy={50}
        rx={31}
        ry={8}
        fill={FRIENDLY_COLORS.coral}
        stroke={FRIENDLY_COLORS.textNavy}
        strokeWidth={4}
      />
      {/* Banda amarilla alegre */}
      <rect
        x={36}
        y={74}
        width={56}
        height={18}
        rx={8}
        fill={FRIENDLY_COLORS.yellow}
      />
    </svg>
  );
};

/**
 * Cámara común (luz visible) para Escena 3
 */
export const StandardCameraSvg: React.FC<{ size?: number }> = ({
  size = 110,
}) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none">
    <rect
      x={14}
      y={30}
      width={82}
      height={58}
      rx={18}
      fill="#FFFFFF"
      stroke={FRIENDLY_COLORS.textNavy}
      strokeWidth={5.5}
    />
    <path
      d="M 36 30 L 44 18 H 66 L 74 30"
      fill="#E2E8F0"
      stroke={FRIENDLY_COLORS.textNavy}
      strokeWidth={5.5}
      strokeLinejoin="round"
    />
    <circle
      cx={55}
      cy={59}
      r={18}
      fill={FRIENDLY_COLORS.skyBlue}
      stroke={FRIENDLY_COLORS.textNavy}
      strokeWidth={5}
    />
    <circle cx={55} cy={59} r={8} fill="#1E293B" />
    <circle cx={60} cy={54} r={3} fill="#FFFFFF" />
  </svg>
);

/**
 * Escáner / cámara térmica para Escena 3
 */
export const ThermalScannerSvg: React.FC<{ size?: number }> = ({
  size = 118,
}) => (
  <svg width={size} height={size} viewBox="0 0 118 118" fill="none">
    <rect
      x={14}
      y={26}
      width={90}
      height={64}
      rx={20}
      fill={FRIENDLY_COLORS.bgNight}
      stroke={FRIENDLY_COLORS.coral}
      strokeWidth={5.5}
    />
    <circle
      cx={59}
      cy={58}
      r={22}
      fill={FRIENDLY_COLORS.coral}
      stroke="#FFF9F0"
      strokeWidth={4.5}
    />
    <circle cx={59} cy={58} r={11} fill={FRIENDLY_COLORS.yellow} />
    <circle cx={90} cy={40} r={5} fill={FRIENDLY_COLORS.mint} />
  </svg>
);
