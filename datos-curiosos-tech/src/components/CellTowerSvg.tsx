import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS, hexToRgba, PALETTE, SEMANTIC_COLORS, type SemanticTone } from "../theme/palette";

type CellTowerSvgProps = {
  x: number;
  y: number;
  scale?: number;
  tone?: SemanticTone;
  label?: string;
  sublabel?: string;
  dimmed?: boolean;
  filterId?: string;
};

export const CellTowerSvg: React.FC<CellTowerSvgProps> = ({
  x,
  y,
  scale = 1,
  tone = "cyan",
  label,
  sublabel,
  dimmed = false,
  filterId = "tower-glow",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const color = SEMANTIC_COLORS[tone];
  const beaconPulse = 0.65 + 0.35 * Math.sin((frame / fps) * 5.2);

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={dimmed ? 0.48 : 1}
    >
      <defs>
        <filter id={filterId} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Halo superior en el emisor */}
      <circle
        cx={0}
        cy={-110}
        r={24}
        fill={hexToRgba(color, 0.2 * beaconPulse)}
        filter={`url(#${filterId})`}
      />

      {/* Base plataforma */}
      <ellipse
        cx={0}
        cy={98}
        rx={62}
        ry={14}
        fill={hexToRgba(color, 0.12)}
        stroke={hexToRgba(color, 0.45)}
        strokeWidth={2}
      />

      {/* Estructura reticular de la antena */}
      <g stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Piernas laterales */}
        <line x1={0} y1={-96} x2={-44} y2={94} />
        <line x1={0} y1={-96} x2={44} y2={94} />
        {/* Mástil central */}
        <line x1={0} y1={-110} x2={0} y2={94} strokeWidth={2.5} opacity={0.75} />

        {/* Travesaños horizontales y diagonales */}
        <line x1={-13} y1={-40} x2={13} y2={-40} strokeWidth={2.2} />
        <line x1={-25} y1={12} x2={25} y2={12} strokeWidth={2.2} />
        <line x1={-36} y1={60} x2={36} y2={60} strokeWidth={2.2} />

        <line x1={-13} y1={-40} x2={25} y2={12} strokeWidth={1.8} opacity={0.7} />
        <line x1={13} y1={-40} x2={-25} y2={12} strokeWidth={1.8} opacity={0.7} />
        <line x1={-25} y1={12} x2={36} y2={60} strokeWidth={1.8} opacity={0.7} />
        <line x1={25} y1={12} x2={-36} y2={60} strokeWidth={1.8} opacity={0.7} />
      </g>

      {/* Paneles transmisores superiores */}
      <rect
        x={-22}
        y={-90}
        width={9}
        height={28}
        rx={3}
        fill="#0B1324"
        stroke={color}
        strokeWidth={2}
      />
      <rect
        x={13}
        y={-90}
        width={9}
        height={28}
        rx={3}
        fill="#0B1324"
        stroke={color}
        strokeWidth={2}
      />

      {/* Emisor luminoso superior */}
      <circle
        cx={0}
        cy={-110}
        r={9}
        fill="#FFFFFF"
        stroke={color}
        strokeWidth={3.5}
        filter={`url(#${filterId})`}
        opacity={beaconPulse}
      />

      {/* Etiqueta inferior */}
      {label ? (
        <g transform="translate(0, 134)">
          <rect
            x={-96}
            y={-20}
            width={192}
            height={36}
            rx={18}
            fill="rgba(8, 18, 38, 0.85)"
            stroke={hexToRgba(color, 0.5)}
            strokeWidth={1.5}
          />
          <text
            x={0}
            y={4}
            textAnchor="middle"
            fill={PALETTE.textWhite}
            fontFamily={FONTS.mono}
            fontSize={16}
            fontWeight={700}
            letterSpacing="0.08em"
          >
            {label}
          </text>
          {sublabel ? (
            <text
              x={0}
              y={36}
              textAnchor="middle"
              fill={color}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
              letterSpacing="0.1em"
            >
              {sublabel}
            </text>
          ) : null}
        </g>
      ) : null}
    </g>
  );
};
