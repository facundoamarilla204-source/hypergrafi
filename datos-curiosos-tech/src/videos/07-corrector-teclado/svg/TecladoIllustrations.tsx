import React from "react";
import { interpolate } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_COLORS } from "../../../theme/tokens";

/**
 * 1. Celular redondeado amigable mostrando burbuja de chat ("hoal" -> "hola") y mini teclado (Escena 1).
 */
export const PhoneAutocorrectSvg: React.FC<{
  typedCount: number; // 0..4 letras escritas
  isCorrected: boolean; // false = "hoal" coral, true = "hola" verde menta
  flashProgress: number; // 0..1 destello limpio al corregir
  width?: number;
}> = ({ typedCount, isCorrected, flashProgress, width = 460 }) => {
  const height = Math.round(width * 1.54);
  const rawWord = isCorrected ? "hola" : "hoal";
  const visibleWord = rawWord.slice(0, Math.max(0, Math.min(4, typedCount)));
  const wordColor = isCorrected ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.coral;
  const flashOpacity = interpolate(flashProgress, [0, 0.35, 1], [0, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const keysRow1 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
  const keysRow2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 460 708"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Sombra suave */}
      <ellipse cx={230} cy={678} rx={165} ry={22} fill="rgba(15, 23, 42, 0.34)" />

      {/* Cuerpo del smartphone */}
      <rect
        x={34}
        y={18}
        width={392}
        height={648}
        rx={58}
        fill="#334155"
        stroke="#0F172A"
        strokeWidth={8}
      />

      {/* Pantalla */}
      <rect
        x={54}
        y={38}
        width={352}
        height={608}
        rx={44}
        fill="#F8FAFC"
        stroke="#0F172A"
        strokeWidth={4}
      />

      {/* Isla superior */}
      <rect x={175} y={54} width={110} height={22} rx={11} fill="#1E293B" />

      {/* Header de chat */}
      <rect x={74} y={96} width={312} height={58} rx={22} fill="#E2E8F0" />
      <circle cx={108} cy={125} r={16} fill={FRIENDLY_COLORS.skyBlue} />
      <rect x={136} y={115} width={118} height={11} rx={5.5} fill="#1E293B" />
      <rect x={136} y={132} width={76} height={8} rx={4} fill="#64748B" />

      {/* Burbuja entrante */}
      <rect x={76} y={178} width={212} height={64} rx={24} fill="#E2E8F0" />
      <rect x={98} y={200} width={144} height={12} rx={6} fill="#64748B" />
      <rect x={98} y={220} width={96} height={9} rx={4.5} fill="#94A3B8" />

      {/* Burbuja activa del usuario ("hoal" -> "hola") */}
      <rect
        x={152}
        y={268}
        width={232}
        height={92}
        rx={28}
        fill={isCorrected ? "#ECFDF5" : "#FFF1ED"}
        stroke={wordColor}
        strokeWidth={5}
      />

      {/* Texto dentro de la burbuja */}
      <text
        x={268}
        y={329}
        textAnchor="middle"
        fill={wordColor}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={52}
        fontWeight={900}
      >
        {visibleWord}
      </text>

      {/* Destello limpio al corregir */}
      {flashOpacity > 0.02 ? (
        <g opacity={flashOpacity}>
          <circle
            cx={268}
            cy={314}
            r={interpolate(flashProgress, [0, 1], [28, 92])}
            stroke={FRIENDLY_COLORS.mint}
            strokeWidth={6}
          />
          <path
            d="M 188 260 L 194 244 L 200 260 L 216 266 L 200 272 L 194 288 L 188 272 L 172 266 Z"
            fill={FRIENDLY_COLORS.yellow}
          />
          <path
            d="M 348 258 L 353 245 L 358 258 L 371 263 L 358 268 L 353 281 L 348 268 L 335 263 Z"
            fill={FRIENDLY_COLORS.mint}
          />
        </g>
      ) : null}

      {/* Barra de sugerencia de autocorrector */}
      <rect x={70} y={396} width={320} height={46} rx={16} fill="#E2E8F0" />
      <rect
        x={168}
        y={402}
        width={124}
        height={34}
        rx={12}
        fill={isCorrected ? FRIENDLY_COLORS.mint : "#FFFFFF"}
      />
      <text
        x={230}
        y={426}
        textAnchor="middle"
        fill={isCorrected ? "#FFFFFF" : FRIENDLY_COLORS.textNavy}
        fontFamily={BLUEPRINT_FONTS.sans}
        fontSize={22}
        fontWeight={900}
      >
        hola
      </text>

      {/* Mini teclado inferior */}
      <rect x={64} y={454} width={332} height={172} rx={28} fill="#CBD5E1" />
      {keysRow1.map((k, idx) => (
        <g key={k} transform={`translate(${74 + idx * 31.5}, 468)`}>
          <rect width={27} height={38} rx={8} fill="#FFFFFF" />
          <text
            x={13.5}
            y={26}
            textAnchor="middle"
            fill={FRIENDLY_COLORS.textNavy}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={16}
            fontWeight={800}
          >
            {k}
          </text>
        </g>
      ))}
      {keysRow2.map((k, idx) => (
        <g key={k} transform={`translate(${89 + idx * 31.5}, 516)`}>
          <rect width={27} height={38} rx={8} fill="#FFFFFF" />
          <text
            x={13.5}
            y={26}
            textAnchor="middle"
            fill={FRIENDLY_COLORS.textNavy}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={16}
            fontWeight={800}
          >
            {k}
          </text>
        </g>
      ))}
      {/* Barra espaciadora */}
      <rect x={144} y={566} width={172} height={38} rx={12} fill="#FFFFFF" />
    </svg>
  );
};
