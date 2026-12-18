import React from "react";
import { BUG_STAGE_PALETTE } from "../script";

export const BugGlowDefs: React.FC<{ prefix?: string }> = ({
  prefix = "bg",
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

    <linearGradient id={`${prefix}-cabinet-grad`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#475569" />
      <stop offset="100%" stopColor="#273449" />
    </linearGradient>
  </defs>
);

export const VintageLabBackdropSvg: React.FC<{
  prefix?: string;
  frame?: number;
  showWindow?: boolean;
  floorY?: number;
}> = ({ prefix = "bg", frame = 0, showWindow = true, floorY = 850 }) => {
  const tw1 = 0.65 + Math.sin(frame * 0.08) * 0.35;
  const tw2 = 0.65 + Math.cos(frame * 0.065 + 1.1) * 0.35;

  return (
    <g>
      <rect width={1080} height={1100} fill="#0F172A" />

      {/* Marco del corte transversal de la sala de 1947 */}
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

      {/* Pared interior de laboratorio vintage */}
      <rect
        x={54}
        y={96}
        width={972}
        height={908}
        rx={18}
        fill={BUG_STAGE_PALETTE.labWall}
      />

      {/* Zócalo de madera vintage */}
      <rect
        x={54}
        y={floorY - 120}
        width={972}
        height={120}
        fill="#2C283E"
      />
      <line
        x1={54}
        y1={floorY - 120}
        x2={1026}
        y2={floorY - 120}
        stroke="#475569"
        strokeWidth={4}
      />

      {/* Ventana nocturna */}
      {showWindow ? (
        <g transform="translate(760, 146)">
          <rect x={-6} y={-6} width={224} height={176} rx={14} fill="#3B4963" />
          <rect x={0} y={0} width={212} height={164} rx={10} fill={`url(#${prefix}-night-sky)`} />
          <g transform="translate(158, 44)">
            <circle cx={0} cy={0} r={14} fill="#FEF3C7" />
            <circle cx={6} cy={-4} r={12} fill="#101B34" />
          </g>
          <circle cx={48} cy={42} r={2.5} fill="#FEF9C3" opacity={tw1} />
          <circle cx={96} cy={62} r={2.2} fill="#E0F2FE" opacity={tw2} />
          <circle cx={64} cy={112} r={2.1} fill="#FEF9C3" opacity={tw2} />
          <line x1={106} y1={0} x2={106} y2={164} stroke="#475569" strokeWidth={5} />
          <line x1={0} y1={84} x2={212} y2={84} stroke="#475569" strokeWidth={5} />
        </g>
      ) : null}

      {/* Dos lámparas colgantes vintage con iluminación cálida */}
      {[310, 690].map((lx, idx) => (
        <g key={idx} transform={`translate(${lx}, 96)`}>
          <ellipse cx={0} cy={270} rx={280} ry={310} fill={`url(#${prefix}-lamp-cone)`} />
          <line x1={0} y1={0} x2={0} y2={54} stroke="#64748B" strokeWidth={4} />
          <path d="M -46 92 Q 0 38 46 92 Z" fill="#D97706" stroke="#FDE68A" strokeWidth={3} />
          <ellipse cx={0} cy={92} rx={40} ry={8} fill="#FEF3C7" />
        </g>
      ))}

      {/* Piso de madera */}
      <rect
        x={54}
        y={floorY}
        width={972}
        height={1004 - floorY}
        fill={BUG_STAGE_PALETTE.labFloor}
      />
      <line x1={54} y1={floorY} x2={1026} y2={floorY} stroke="#2A1D15" strokeWidth={5} />
    </g>
  );
};

export const MinimalTechnicianSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  coatColor?: string;
  flipX?: boolean;
  holdingClipboard?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  coatColor = "#E2E8F0",
  flipX = false,
  holdingClipboard = false,
}) => {
  const skin = "#FBD5B5";
  const hair = "#1E293B";
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * (flipX ? -1 : 1)}, ${scale})`}>
      {/* Piernas */}
      <rect x={-22} y={76} width={18} height={92} rx={9} fill="#334155" />
      <rect x={4} y={76} width={18} height={92} rx={9} fill="#334155" />
      {/* Bata / saco de laboratorio 1947 */}
      <rect x={-32} y={-8} width={64} height={96} rx={26} fill={coatColor} />
      {/* Corbata / cuello */}
      <path d="M -10 -4 L 0 22 L 10 -4 Z" fill="#475569" />
      {/* Cabeza */}
      <circle cx={0} cy={-42} r={26} fill={skin} />
      <path
        d="M -26 -46 Q -18 -76 10 -70 Q 28 -64 26 -42 Q 10 -54 -26 -46 Z"
        fill={hair}
      />
      <circle cx={8} cy={-42} r={3.2} fill="#0F172A" />
      <circle cx={18} cy={-42} r={3.2} fill="#0F172A" />
      {/* Brazo */}
      <path
        d={holdingClipboard ? "M 16 14 Q 44 28 60 12" : "M 16 14 Q 46 18 68 8"}
        stroke={coatColor}
        strokeWidth={16}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={holdingClipboard ? 62 : 70} cy={holdingClipboard ? 10 : 8} r={8.5} fill={skin} />
      {holdingClipboard ? (
        <rect x={58} y={-14} width={22} height={34} rx={4} fill="#B45309" stroke="#F5EBD6" strokeWidth={2.5} />
      ) : null}
    </g>
  );
};

export const MothIllustrationSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotationDeg?: number;
  wingFlap?: number; // -1..1
  glowFilterId?: string;
}> = ({
  x,
  y,
  scale = 1,
  rotationDeg = 0,
  wingFlap = 0,
  glowFilterId,
}) => {
  const wingScaleY = 1 - Math.abs(wingFlap) * 0.22;
  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotationDeg}) scale(${scale})`}
      filter={glowFilterId ? `url(#${glowFilterId})` : undefined}
    >
      {/* Alas superiores e inferiores */}
      <g transform={`scale(1, ${wingScaleY})`}>
        {/* Ala izquierda superior */}
        <path
          d="M -6 -10 C -44 -54 -84 -32 -76 2 C -68 28 -30 20 -6 8 Z"
          fill="#E5C07B"
          stroke="#92400E"
          strokeWidth={3.5}
        />
        <circle cx={-48} cy={-10} r={9} fill="#B45309" opacity={0.65} />
        {/* Ala izquierda inferior */}
        <path
          d="M -6 8 C -36 16 -56 44 -34 52 C -16 58 -6 32 -4 18 Z"
          fill="#D9A860"
          stroke="#92400E"
          strokeWidth={3}
        />

        {/* Ala derecha superior */}
        <path
          d="M 6 -10 C 44 -54 84 -32 76 2 C 68 28 30 20 6 8 Z"
          fill="#E5C07B"
          stroke="#92400E"
          strokeWidth={3.5}
        />
        <circle cx={48} cy={-10} r={9} fill="#B45309" opacity={0.65} />
        {/* Ala derecha inferior */}
        <path
          d="M 6 8 C 36 16 56 44 34 52 C 16 58 6 32 4 18 Z"
          fill="#D9A860"
          stroke="#92400E"
          strokeWidth={3}
        />
      </g>

      {/* Antenas plumosas */}
      <path d="M -5 -26 Q -18 -48 -28 -44" stroke="#FDE68A" strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d="M 5 -26 Q 18 -48 28 -44" stroke="#FDE68A" strokeWidth={3} strokeLinecap="round" fill="none" />

      {/* Cuerpo */}
      <ellipse cx={0} cy={6} rx={10} ry={28} fill="#78350F" stroke="#FDE68A" strokeWidth={2} />
      <circle cx={0} cy={-22} r={8.5} fill="#451A03" />
    </g>
  );
};
