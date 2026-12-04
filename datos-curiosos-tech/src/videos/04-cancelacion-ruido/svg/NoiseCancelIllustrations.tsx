import React from "react";
import { FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * Helper matemático para generar un path SVG de onda sinusoidal limpia.
 */
export const buildSineWavePath = ({
  startX,
  endX,
  centerY,
  amplitude,
  cycles,
  phase = 0,
  invert = false,
  steps = 64,
}: {
  startX: number;
  endX: number;
  centerY: number;
  amplitude: number;
  cycles: number;
  phase?: number;
  invert?: boolean;
  steps?: number;
}): string => {
  const sign = invert ? 1 : -1; // -1 hace que sin(+) suba primero en SVG
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = startX + (endX - startX) * t;
    const angle = t * cycles * Math.PI * 2 + phase;
    const y = centerY + sign * Math.sin(angle) * amplitude;
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
};

/**
 * 1. Auriculares grandes redondeados para el personaje (Escena 1 y 5).
 */
export const BigHeadphonesOverlaySvg: React.FC<{
  width?: number;
  cupColor?: string;
}> = ({ width = 370, cupColor = FRIENDLY_COLORS.skyBlue }) => (
  <svg
    width={width}
    height={width * 0.72}
    viewBox="0 0 370 266"
    fill="none"
    style={{ overflow: "visible" }}
  >
    {/* Vincha gruesa redondeada */}
    <path
      d="M 46 164 C 46 28 324 28 324 164"
      stroke="#1E293B"
      strokeWidth={30}
      strokeLinecap="round"
    />
    <path
      d="M 46 164 C 46 28 324 28 324 164"
      stroke={cupColor}
      strokeWidth={15}
      strokeLinecap="round"
    />

    {/* Copa izquierda */}
    <rect
      x={12}
      y={128}
      width={56}
      height={110}
      rx={28}
      fill={cupColor}
      stroke="#1E293B"
      strokeWidth={6.5}
    />
    <rect x={54} y={140} width={20} height={86} rx={10} fill="#1E293B" />
    <rect x={24} y={146} width={10} height={38} rx={5} fill="rgba(255,255,255,0.4)" />

    {/* Copa derecha */}
    <rect
      x={302}
      y={128}
      width={56}
      height={110}
      rx={28}
      fill={cupColor}
      stroke="#1E293B"
      strokeWidth={6.5}
    />
    <rect x={296} y={140} width={20} height={86} rx={10} fill="#1E293B" />
    <rect x={336} y={146} width={10} height={38} rx={5} fill="rgba(255,255,255,0.4)" />
  </svg>
);

/**
 * 2. Ícono amigable de colectivo / motor ruidoso (Escena 1).
 */
export const BusNoiseIconSvg: React.FC<{ size?: number }> = ({ size = 112 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
    <circle cx={60} cy={60} r={54} fill="rgba(255, 107, 74, 0.2)" stroke={FRIENDLY_COLORS.coral} strokeWidth={4.5} />
    {/* Cuerpo del colectivo */}
    <rect x={24} y={32} width={72} height={48} rx={14} fill={FRIENDLY_COLORS.coral} stroke="#1E293B" strokeWidth={5} />
    {/* Ventanas */}
    <rect x={32} y={40} width={24} height={18} rx={5} fill="#FFF9F0" stroke="#1E293B" strokeWidth={3.5} />
    <rect x={62} y={40} width={26} height={18} rx={5} fill="#FFF9F0" stroke="#1E293B" strokeWidth={3.5} />
    {/* Faritos */}
    <circle cx={35} cy={69} r={4.5} fill={FRIENDLY_COLORS.yellow} />
    <circle cx={85} cy={69} r={4.5} fill={FRIENDLY_COLORS.yellow} />
    {/* Rueditas */}
    <rect x={32} y={78} width={14} height={12} rx={5} fill="#1E293B" />
    <rect x={74} y={78} width={14} height={12} rx={5} fill="#1E293B" />
  </svg>
);

/**
 * 3. Ícono de bocina / ruido caótico (Escena 1).
 */
export const HornNoiseIconSvg: React.FC<{ size?: number }> = ({ size = 104 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
    <circle cx={60} cy={60} r={52} fill="rgba(251, 191, 36, 0.18)" stroke={FRIENDLY_COLORS.yellow} strokeWidth={4.5} />
    {/* Megáfono/bocina */}
    <path
      d="M 28 52 L 50 52 L 76 34 V 86 L 50 68 L 28 68 Q 22 68 22 60 Q 22 52 28 52 Z"
      fill={FRIENDLY_COLORS.yellow}
      stroke="#1E293B"
      strokeWidth={5}
      strokeLinejoin="round"
    />
    {/* Ondas de ruido */}
    <path d="M 85 46 Q 94 60 85 74" stroke={FRIENDLY_COLORS.coral} strokeWidth={5.5} strokeLinecap="round" />
    <path d="M 95 38 Q 108 60 95 82" stroke={FRIENDLY_COLORS.coral} strokeWidth={5.5} strokeLinecap="round" />
  </svg>
);

/**
 * 4. Ícono de almohadilla / espuma (Aislamiento pasivo - Escena 2).
 */
export const FoamPadIconSvg: React.FC<{ size?: number }> = ({ size = 136 }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    {/* Almohadilla redondeada suave */}
    <rect
      x={24}
      y={22}
      width={92}
      height={96}
      rx={44}
      fill="#FDE68A"
      stroke="#1E293B"
      strokeWidth={6}
    />
    {/* Hueco interior de la almohadilla */}
    <rect
      x={48}
      y={46}
      width={44}
      height={48}
      rx={22}
      fill="#FFF9F0"
      stroke="#1E293B"
      strokeWidth={5}
    />
    {/* Textura suave de espuma */}
    <circle cx={38} cy={52} r={3.5} fill="#D97706" opacity={0.5} />
    <circle cx={102} cy={62} r={3.5} fill="#D97706" opacity={0.5} />
    <circle cx={40} cy={88} r={3.5} fill="#D97706" opacity={0.5} />
    <circle cx={98} cy={92} r={3.5} fill="#D97706" opacity={0.5} />
  </svg>
);

/**
 * 5. Ícono de auricular emitiendo onda azul (Cancelación activa - Escena 2).
 */
export const ActiveHeadphoneWaveIconSvg: React.FC<{
  size?: number;
  wavePhase?: number;
}> = ({ size = 136, wavePhase = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
    {/* Vincha y copa */}
    <path
      d="M 28 76 C 28 32 104 32 104 76"
      stroke="#1E293B"
      strokeWidth={12}
      strokeLinecap="round"
    />
    <rect
      x={18}
      y={68}
      width={26}
      height={44}
      rx={13}
      fill={FRIENDLY_COLORS.skyBlue}
      stroke="#1E293B"
      strokeWidth={5}
    />
    <rect
      x={88}
      y={68}
      width={26}
      height={44}
      rx={13}
      fill={FRIENDLY_COLORS.skyBlue}
      stroke="#1E293B"
      strokeWidth={5}
    />
    {/* Onda azul activa saliendo al centro */}
    <path
      d={buildSineWavePath({
        startX: 46,
        endX: 86,
        centerY: 90,
        amplitude: 12,
        cycles: 1.5,
        phase: wavePhase * Math.PI * 2,
        steps: 24,
      })}
      stroke={FRIENDLY_COLORS.skyBlue}
      strokeWidth={5.5}
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 6. Chip interno ANC amigable (Escenas 3 y 4).
 */
export const FriendlyChipSvg: React.FC<{
  size?: number;
  label?: string;
  glow?: number;
}> = ({ size = 124, label = "CHIP", glow = 0 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 130 130"
    fill="none"
    style={{ overflow: "visible" }}
  >
    {glow > 0.05 ? (
      <rect
        x={14}
        y={14}
        width={102}
        height={102}
        rx={28}
        fill={FRIENDLY_COLORS.skyBlue}
        opacity={glow * 0.28}
      />
    ) : null}

    {/* Patitas redondeadas */}
    {[38, 65, 92].map((pos) => (
      <g key={pos} stroke="#1E293B" strokeWidth={6} strokeLinecap="round">
        <line x1={pos} y1={12} x2={pos} y2={26} />
        <line x1={pos} y1={104} x2={pos} y2={118} />
        <line x1={12} y1={pos} x2={26} y2={pos} />
        <line x1={104} y1={pos} x2={118} y2={pos} />
      </g>
    ))}

    {/* Cuerpo del chip */}
    <rect
      x={24}
      y={24}
      width={82}
      height={82}
      rx={22}
      fill={FRIENDLY_COLORS.skyBlue}
      stroke="#1E293B"
      strokeWidth={6}
    />
    <rect
      x={36}
      y={36}
      width={58}
      height={58}
      rx={14}
      fill="#1E293B"
    />
    <text
      x={65}
      y={72}
      textAnchor="middle"
      fill="#FFF9F0"
      fontSize={19}
      fontWeight={900}
      fontFamily="Nunito, sans-serif"
    >
      {label}
    </text>
  </svg>
);
