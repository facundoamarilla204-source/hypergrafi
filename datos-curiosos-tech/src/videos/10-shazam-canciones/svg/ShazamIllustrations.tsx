import React from "react";
import { FRIENDLY_COLORS } from "../../../theme/tokens";

export type ConstellationPoint = {
  x: number;
  y: number;
  color: string;
  r: number;
};

// 6 puntos brillantes compartidos entre Escena 3 (picos), Escena 4 (constelación) y Escena 5 (match)
export const CONSTELLATION_PEAKS: readonly ConstellationPoint[] = [
  { x: 140, y: 260, color: FRIENDLY_COLORS.coral, r: 16 },
  { x: 265, y: 125, color: FRIENDLY_COLORS.skyBlue, r: 17 },
  { x: 390, y: 215, color: FRIENDLY_COLORS.coral, r: 16 },
  { x: 515, y: 95, color: FRIENDLY_COLORS.skyBlue, r: 18 },
  { x: 640, y: 245, color: FRIENDLY_COLORS.coral, r: 16 },
  { x: 750, y: 145, color: FRIENDLY_COLORS.skyBlue, r: 17 },
];

/**
 * Celular redondeado amigable con botón azul de escucha pulsante (Escena 1).
 */
export const ShazamPhoneSvg: React.FC<{
  width?: number;
  pulseScale?: number;
}> = ({ width = 290, pulseScale = 1 }) => {
  const height = Math.round(width * 1.72);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 290 500"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Cuerpo del teléfono */}
      <rect
        x={16}
        y={16}
        width={258}
        height={468}
        rx={48}
        fill="#0F172A"
        stroke="#FFF9F0"
        strokeWidth={6}
      />
      {/* Pantalla */}
      <rect
        x={30}
        y={32}
        width={230}
        height={436}
        rx={36}
        fill={FRIENDLY_COLORS.surfaceNightCard}
      />
      {/* Altavoz / notch suave */}
      <rect x={105} y={48} width={80} height={12} rx={6} fill="#0F172A" />

      {/* Anillo de pulso */}
      <circle
        cx={145}
        cy={235}
        r={84 * pulseScale}
        fill={FRIENDLY_COLORS.skyBlue}
        opacity={0.22}
      />
      {/* Botón azul de escucha */}
      <circle
        cx={145}
        cy={235}
        r={68}
        fill={FRIENDLY_COLORS.skyBlue}
        stroke="#FFF9F0"
        strokeWidth={6}
      />
      {/* Ícono de nota / onda en el centro */}
      <path
        d="M 116 238 C 122 216 142 216 145 235 C 148 254 168 254 174 232"
        stroke="#FFFFFF"
        strokeWidth={9}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={116} cy={238} r={7} fill="#FFFFFF" />
      <circle cx={174} cy={232} r={7} fill="#FFFFFF" />
    </svg>
  );
};

/**
 * Constelación SVG reutilizable (Escena 4 y Escena 5).
 */
export const ConstellationSvg: React.FC<{
  width?: number;
  height?: number;
  lineProgress?: number;
  strokeColor?: string;
  showPoints?: boolean;
}> = ({
  width = 860,
  height = 360,
  lineProgress = 1,
  strokeColor = FRIENDLY_COLORS.skyBlue,
  showPoints = true,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 880 360"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Líneas conectando los 6 picos */}
      {CONSTELLATION_PEAKS.slice(0, -1).map((pt, idx) => {
        const next = CONSTELLATION_PEAKS[idx + 1];
        const segStart = idx / (CONSTELLATION_PEAKS.length - 1);
        const segEnd = (idx + 1) / (CONSTELLATION_PEAKS.length - 1);
        const localT = Math.max(
          0,
          Math.min(1, (lineProgress - segStart) / (segEnd - segStart))
        );
        const x2 = pt.x + (next.x - pt.x) * localT;
        const y2 = pt.y + (next.y - pt.y) * localT;

        return localT > 0.01 ? (
          <line
            key={`edge-${idx}`}
            x1={pt.x}
            y1={pt.y}
            x2={x2}
            y2={y2}
            stroke={strokeColor}
            strokeWidth={7}
            strokeLinecap="round"
          />
        ) : null;
      })}

      {/* Conexión extra para cerrar figura geométrica */}
      {lineProgress > 0.85 ? (
        <line
          x1={CONSTELLATION_PEAKS[1].x}
          y1={CONSTELLATION_PEAKS[1].y}
          x2={CONSTELLATION_PEAKS[4].x}
          y2={CONSTELLATION_PEAKS[4].y}
          stroke={strokeColor}
          strokeWidth={4.5}
          strokeDasharray="10 10"
          opacity={0.55}
        />
      ) : null}

      {showPoints
        ? CONSTELLATION_PEAKS.map((pt, idx) => (
            <g key={`pt-${idx}`}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={pt.r + 9}
                fill={pt.color}
                opacity={0.22}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={pt.r}
                fill={pt.color}
                stroke="#FFFFFF"
                strokeWidth={5}
              />
            </g>
          ))
        : null}
    </svg>
  );
};
