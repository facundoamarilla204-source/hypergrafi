import React from "react";
import { RAMAC_STAGE_PALETTE } from "../script";

export const RamacGlowDefs: React.FC<{ prefix?: string }> = ({
  prefix = "rm",
}) => (
  <defs>
    <filter
      id={`${prefix}-mint-glow`}
      x="-45%"
      y="-45%"
      width="190%"
      height="190%"
    >
      <feGaussianBlur stdDeviation="6" result="b1" />
      <feGaussianBlur stdDeviation="15" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-cyan-glow`}
      x="-45%"
      y="-45%"
      width="190%"
      height="190%"
    >
      <feGaussianBlur stdDeviation="6" result="b1" />
      <feGaussianBlur stdDeviation="14" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-coral-glow`}
      x="-50%"
      y="-50%"
      width="200%"
      height="200%"
    >
      <feGaussianBlur stdDeviation="7" result="b1" />
      <feGaussianBlur stdDeviation="16" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter
      id={`${prefix}-amber-glow`}
      x="-50%"
      y="-50%"
      width="200%"
      height="200%"
    >
      <feGaussianBlur stdDeviation="7" result="b1" />
      <feGaussianBlur stdDeviation="16" result="b2" />
      <feMerge>
        <feMergeNode in="b2" />
        <feMergeNode in="b1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <radialGradient id={`${prefix}-lamp-cone`} cx="50%" cy="10%" r="85%">
      <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.44" />
      <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.14" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>

    <linearGradient id={`${prefix}-night-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0B1224" />
      <stop offset="100%" stopColor="#1E2B4B" />
    </linearGradient>

    <linearGradient id={`${prefix}-ramac-body`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#465A75" />
      <stop offset="100%" stopColor="#223045" />
    </linearGradient>

    <linearGradient id={`${prefix}-platter-grad`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#94A3B8" />
      <stop offset="50%" stopColor="#F1F5F9" />
      <stop offset="100%" stopColor="#64748B" />
    </linearGradient>
  </defs>
);

export const Office1956BackdropSvg: React.FC<{
  prefix?: string;
  frame?: number;
  floorY?: number;
}> = ({ prefix = "rm", frame = 0, floorY = 856 }) => {
  const tw1 = 0.65 + Math.sin(frame * 0.08) * 0.35;
  const tw2 = 0.65 + Math.cos(frame * 0.065 + 1.1) * 0.35;

  return (
    <g>
      <rect width={1080} height={1100} fill="#0F172A" />
      <rect
        x={42}
        y={84}
        width={996}
        height={932}
        rx={26}
        fill="#1E293B"
        stroke="#475569"
        strokeWidth={10}
      />
      <rect
        x={54}
        y={96}
        width={972}
        height={908}
        rx={18}
        fill={RAMAC_STAGE_PALETTE.officeWall}
      />

      {/* Ventana de oficina de 1956 */}
      <g transform="translate(744, 146)">
        <rect x={-6} y={-6} width={236} height={184} rx={14} fill="#3B4963" />
        <rect x={0} y={0} width={224} height={172} rx={10} fill={`url(#${prefix}-night-sky)`} />
        <g transform="translate(170, 44)">
          <circle cx={0} cy={0} r={14} fill="#FEF3C7" />
          <circle cx={6} cy={-4} r={12} fill="#101B34" />
        </g>
        <circle cx={52} cy={46} r={2.5} fill="#FEF9C3" opacity={tw1} />
        <circle cx={104} cy={68} r={2.2} fill="#E0F2FE" opacity={tw2} />
        <line x1={112} y1={0} x2={112} y2={172} stroke="#475569" strokeWidth={5} />
        <line x1={0} y1={86} x2={224} y2={86} stroke="#475569" strokeWidth={5} />
      </g>

      {/* Lámparas cálidas de techo */}
      {[300, 620].map((lx, idx) => (
        <g key={idx} transform={`translate(${lx}, 96)`}>
          <ellipse cx={0} cy={270} rx={270} ry={300} fill={`url(#${prefix}-lamp-cone)`} />
          <line x1={0} y1={0} x2={0} y2={48} stroke="#64748B" strokeWidth={4} />
          <path d="M -46 86 Q 0 34 46 86 Z" fill="#D97706" stroke="#FDE68A" strokeWidth={3} />
          <ellipse cx={0} cy={86} rx={40} ry={8} fill="#FEF3C7" />
        </g>
      ))}

      {/* Piso reforzado de oficina */}
      <rect
        x={54}
        y={floorY}
        width={972}
        height={1004 - floorY}
        fill={RAMAC_STAGE_PALETTE.officeFloor}
      />
      <line x1={54} y1={floorY} x2={1026} y2={floorY} stroke="#2A1D15" strokeWidth={5} />
    </g>
  );
};

export const MinimalOfficeTechSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  shirtColor?: string;
  flipX?: boolean;
}> = ({ x, y, scale = 1, shirtColor = "#E2E8F0", flipX = false }) => {
  const skin = "#FBD5B5";
  const hair = "#1E293B";
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * (flipX ? -1 : 1)}, ${scale})`}>
      <rect x={-22} y={76} width={18} height={92} rx={9} fill="#334155" />
      <rect x={4} y={76} width={18} height={92} rx={9} fill="#334155" />
      <rect x={-30} y={-8} width={60} height={94} rx={24} fill={shirtColor} />
      <path d="M -8 -4 L 0 24 L 8 -4 Z" fill="#1E293B" />
      <circle cx={0} cy={-42} r={25} fill={skin} />
      <path d="M -25 -46 Q -18 -74 10 -68 Q 27 -62 25 -42 Q 10 -54 -25 -46 Z" fill={hair} />
      <circle cx={8} cy={-42} r={3.2} fill="#0F172A" />
      <circle cx={18} cy={-42} r={3.2} fill="#0F172A" />
      <path d="M 14 14 Q 44 20 62 6" stroke={shirtColor} strokeWidth={15} strokeLinecap="round" fill="none" />
      <circle cx={64} cy={6} r={8} fill={skin} />
    </g>
  );
};

export const RamacCabinetSvg: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  xrayAlpha?: number;
  frame?: number;
  prefix?: string;
  children?: React.ReactNode;
}> = ({
  x,
  y,
  width = 460,
  height = 490,
  xrayAlpha = 0,
  frame = 0,
  prefix = "rm",
  children,
}) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Ruedas / base pesada de acero */}
      <rect x={16} y={height - 14} width={width - 32} height={20} rx={6} fill="#0F172A" />

      {/* Gabinete principal del tamaño de dos heladeras juntas */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height - 8}
        rx={22}
        fill={`url(#${prefix}-ramac-body)`}
        stroke="#64748B"
        strokeWidth={6}
        fillOpacity={1 - xrayAlpha * 0.25}
      />

      {/* Franja superior de control con marca IBM RAMAC 350 */}
      <rect x={16} y={16} width={width - 32} height={74} rx={12} fill="#0F172A" stroke="#334155" strokeWidth={3} />
      <text
        x={38}
        y={62}
        fill="#E2E8F0"
        fontFamily="monospace"
        fontSize={26}
        fontWeight={900}
      >
        IBM RAMAC 350
      </text>

      {/* Luces indicadoras titilando en verde menta y amarillo */}
      {[0, 1, 2, 3].map((idx) => {
        const on = Math.sin(frame * 0.22 + idx * 1.4) > -0.1;
        const c = idx % 2 === 0 ? RAMAC_STAGE_PALETTE.mint : RAMAC_STAGE_PALETTE.amber;
        return (
          <circle
            key={idx}
            cx={width - 134 + idx * 28}
            cy={53}
            r={7.5}
            fill={on ? c : "#1E293B"}
            filter={on ? `url(#${prefix}-mint-glow)` : undefined}
          />
        );
      })}

      {/* Ventana / puerta frontal de vidrio o radiografía */}
      <rect
        x={22}
        y={108}
        width={width - 44}
        height={height - 144}
        rx={14}
        fill="#0B1324"
        stroke={xrayAlpha > 0.3 ? RAMAC_STAGE_PALETTE.cyan : "#475569"}
        strokeWidth={xrayAlpha > 0.3 ? 4 : 3.5}
      />

      {children}
    </g>
  );
};

export const ModernPhotoPhoneSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  prefix?: string;
}> = ({ x, y, scale = 1, prefix = "rm" }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <rect
      x={-110}
      y={-206}
      width={220}
      height={412}
      rx={34}
      fill="#0F172A"
      stroke="#64748B"
      strokeWidth={7}
    />
    <rect x={-94} y={-188} width={188} height={376} rx={24} fill="#1E293B" />
    <rect x={-36} y={-178} width={72} height={14} rx={7} fill="#0F172A" />

    {/* Foto moderna de paisaje soleado con montañas */}
    <g transform="translate(-80, -138)">
      <rect x={0} y={0} width={160} height={212} rx={16} fill="#0EA5E9" />
      <circle cx={124} cy={46} r={22} fill="#FDE047" filter={`url(#${prefix}-amber-glow)`} />
      <path d="M 0 162 L 54 96 L 106 162 Z" fill="#1E3A5F" />
      <path d="M 64 162 L 116 84 L 160 162 Z" fill="#0F766E" />
      <rect x={0} y={160} width={160} height={52} rx={12} fill="#10B981" />
    </g>

    {/* Metadato "IMG_2026.JPG • 5.0 MB" */}
    <rect x={-78} y={96} width={156} height={54} rx={12} fill="#0F172A" stroke={RAMAC_STAGE_PALETTE.mint} strokeWidth={2.5} />
    <text x={0} y={120} textAnchor="middle" fill="#F8FAFC" fontFamily="monospace" fontSize={16} fontWeight={800}>
      IMG_001.JPG
    </text>
    <text x={0} y={141} textAnchor="middle" fill={RAMAC_STAGE_PALETTE.mint} fontFamily="monospace" fontSize={18} fontWeight={900}>
      5.0 MB
    </text>
  </g>
);
