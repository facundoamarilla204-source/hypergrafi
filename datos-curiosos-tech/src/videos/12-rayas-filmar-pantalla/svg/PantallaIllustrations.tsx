import React from "react";
import { FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * Monitor de computadora limpio y redondeado (Escena 1 y Escena 5).
 */
export const CleanMonitorSvg: React.FC<{
  width?: number;
  darkBorder?: boolean;
  showMoire?: boolean;
  moirePhase?: number;
}> = ({
  width = 520,
  darkBorder = false,
  showMoire = false,
  moirePhase = 0,
}) => {
  const height = Math.round(width * 0.76);
  const strokeColor = darkBorder ? "#FFF9F0" : FRIENDLY_COLORS.textNavy;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 520 396"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Base / Pie del monitor */}
      <rect
        x={226}
        y={316}
        width={68}
        height={44}
        rx={12}
        fill="#475569"
        stroke={strokeColor}
        strokeWidth={5}
      />
      <rect
        x={170}
        y={352}
        width={180}
        height={24}
        rx={12}
        fill="#334155"
        stroke={strokeColor}
        strokeWidth={5}
      />

      {/* Marco exterior del monitor */}
      <rect
        x={18}
        y={14}
        width={484}
        height={310}
        rx={34}
        fill="#0F172A"
        stroke={strokeColor}
        strokeWidth={6}
      />

      {/* Pantalla interior limpia */}
      <rect
        x={36}
        y={32}
        width={448}
        height={274}
        rx={22}
        fill="#DBEAFE"
      />

      {/* Contenido amigable dentro del monitor (tarjetas de interfaz) */}
      <rect x={60} y={58} width={160} height={24} rx={12} fill={FRIENDLY_COLORS.skyBlue} />
      <rect x={60} y={98} width={250} height={16} rx={8} fill="#93C5FD" />
      <rect x={60} y={128} width={210} height={16} rx={8} fill="#93C5FD" />

      <rect
        x={60}
        y={170}
        width={180}
        height={106}
        rx={18}
        fill={FRIENDLY_COLORS.surfaceWhite}
        stroke={FRIENDLY_COLORS.skyBlue}
        strokeWidth={4}
      />
      <circle cx={112} cy={222} r={28} fill={FRIENDLY_COLORS.mint} />
      <rect x={152} y={206} width={68} height={12} rx={6} fill="#CBD5E1" />
      <rect x={152} y={228} width={52} height={12} rx={6} fill="#CBD5E1" />

      <rect
        x={260}
        y={170}
        width={198}
        height={106}
        rx={18}
        fill={FRIENDLY_COLORS.surfaceWhite}
        stroke={FRIENDLY_COLORS.coral}
        strokeWidth={4}
      />
      <rect x={282} y={194} width={154} height={20} rx={10} fill={FRIENDLY_COLORS.yellow} />
      <rect x={282} y={228} width={120} height={14} rx={7} fill="#CBD5E1" />

      {/* Opcional: franjas onduladas de muaré */}
      {showMoire ? (
        <g opacity={0.55}>
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const yBase = 52 + idx * 38 + Math.sin(moirePhase + idx * 0.7) * 6;
            return (
              <path
                key={idx}
                d={`M 42 ${yBase} Q 150 ${yBase - 18}, 260 ${yBase} T 478 ${yBase}`}
                stroke="#0F172A"
                strokeWidth={11}
                strokeLinecap="round"
                fill="none"
                opacity={0.48}
              />
            );
          })}
        </g>
      ) : null}
    </svg>
  );
};

/**
 * Celular filmando una pantalla con franjas onduladas oscuras (Escena 1).
 */
export const FilmingPhoneSvg: React.FC<{
  width?: number;
  phase?: number;
}> = ({ width = 260, phase = 0 }) => {
  const height = Math.round(width * 1.68);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 260 436"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Cuerpo del celular */}
      <rect
        x={12}
        y={12}
        width={236}
        height={412}
        rx={42}
        fill="#0F172A"
        stroke="#FFF9F0"
        strokeWidth={6}
      />

      {/* Visor de la cámara */}
      <rect
        x={26}
        y={28}
        width={208}
        height={380}
        rx={30}
        fill="#93C5FD"
      />

      {/* Mini contenido del monitor captado en la cámara */}
      <rect x={44} y={88} width={172} height={190} rx={18} fill="#DBEAFE" />
      <rect x={58} y={108} width={92} height={16} rx={8} fill={FRIENDLY_COLORS.skyBlue} />
      <rect x={58} y={136} width={140} height={12} rx={6} fill="#93C5FD" />
      <rect x={58} y={164} width={66} height={74} rx={12} fill="#FFFFFF" />
      <rect x={134} y={164} width={66} height={74} rx={12} fill="#FFFFFF" />

      {/* Franjas onduladas oscuras + parpadeo en la pantalla del teléfono */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
        const y = 78 + idx * 32 + Math.sin(phase + idx * 0.85) * 6;
        return (
          <path
            key={idx}
            d={`M 32 ${y} Q 95 ${y - 16}, 130 ${y} T 228 ${y}`}
            stroke="#0F172A"
            strokeWidth={10}
            strokeLinecap="round"
            fill="none"
            opacity={0.58}
          />
        );
      })}

      {/* Indicador REC rojo arriba */}
      <rect x={44} y={44} width={76} height={28} rx={14} fill="#0F172A" opacity={0.78} />
      <circle cx={62} cy={58} r={6} fill={FRIENDLY_COLORS.coral} />
      <rect x={76} y={53} width={30} height={10} rx={5} fill="#FFF9F0" />

      {/* Botón rojo de grabación abajo */}
      <circle cx={130} cy={366} r={24} fill="#FFFFFF" opacity={0.9} />
      <circle cx={130} cy={366} r={14} fill={FRIENDLY_COLORS.coral} />
    </svg>
  );
};
