import React from "react";
import { MATE_PALETTE } from "../components/FullBleedStage";

/**
 * Fondo cálido de cocina / patio argentino full-bleed (1080×1920)
 */
export const WarmKitchenBackdrop: React.FC<{
  animFrame?: number;
}> = ({ animFrame = 0 }) => (
  <svg
    viewBox="0 0 1080 1920"
    width="100%"
    height="100%"
    style={{ position: "absolute", inset: 0 }}
  >
    <defs>
      <linearGradient id="mateKitchenWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#141828" />
        <stop offset="55%" stopColor="#261F2E" />
        <stop offset="100%" stopColor="#1B1622" />
      </linearGradient>
      <radialGradient id="mateSunGlow" cx="0.72" cy="0.34" r="0.55">
        <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.28" />
        <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect x="0" y="0" width="1080" height="1920" fill="url(#mateKitchenWall)" />
    <rect x="0" y="0" width="1080" height="1920" fill="url(#mateSunGlow)" />

    {/* Ventana al patio con atardecer cálido */}
    <g transform="translate(620, 460)">
      <rect x="0" y="0" width="380" height="440" rx="28" fill="#1E293B" stroke="#475569" strokeWidth="10" />
      <rect x="12" y="12" width="356" height="416" rx="20" fill="#172554" opacity="0.6" />
      <circle cx="275" cy="110" r="44" fill="#FBBF24" opacity="0.78" />
      <line x1="190" y1="0" x2="190" y2="440" stroke="#475569" strokeWidth="8" />
      <line x1="0" y1="220" x2="380" y2="220" stroke="#475569" strokeWidth="8" />
    </g>

    {/* Mesa de madera cálida en primer plano */}
    <rect x="0" y="1380" width="1080" height="540" fill="#4A3228" />
    <line x1="0" y1="1380" x2="1080" y2="1380" stroke="#8C6451" strokeWidth="6" />

    {/* Partículas cálidas flotando */}
    {[
      { x: 180, y: 660 },
      { x: 420, y: 580 },
      { x: 860, y: 840 },
    ].map((p, idx) => (
      <circle
        key={idx}
        cx={p.x + Math.sin(animFrame * 0.03 + idx) * 14}
        cy={p.y + Math.cos(animFrame * 0.025 + idx) * 14}
        r="4"
        fill="#FDE68A"
        opacity="0.25"
      />
    ))}
  </svg>
);

/**
 * Mate calabaza/madera con virola metálica, bombilla y vapor opcional
 */
export const MateGourdSvg: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  waterColor?: string;
  steamIntensity?: number;
  animFrame?: number;
}> = ({
  cx,
  cy,
  scale = 1,
  waterColor = "#15803D",
  steamIntensity = 0.6,
  animFrame = 0,
}) => {
  const steamRise = (animFrame * 2.2) % 120;

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Sombra sobre la mesa */}
      <ellipse cx="0" cy="185" rx="145" ry="26" fill="rgba(0,0,0,0.42)" />

      {/* Bombilla metálica saliendo hacia la derecha */}
      <g transform="rotate(24)">
        <rect x="28" y="-265" width="22" height="240" rx="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="3" />
        <ellipse cx="39" cy="-268" rx="18" ry="8" fill="#E2E8F0" />
      </g>

      {/* Cuerpo del mate */}
      <path
        d="M -120 -68 C -175 18, -155 178, 0 182 C 155 178, 175 18, 120 -68 Z"
        fill={MATE_PALETTE.gourdWood}
        stroke="#5C3A24"
        strokeWidth="6"
      />
      {/* Brillo cálido lateral del mate */}
      <path
        d="M -96 -20 C -118 45, -100 120, -45 142"
        fill="none"
        stroke="rgba(255, 249, 240, 0.2)"
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* Virola metálica superior */}
      <rect x="-126" y="-88" width="252" height="34" rx="14" fill="#CBD5E1" stroke="#64748B" strokeWidth="4" />

      {/* Interior visible (yerba / agua) */}
      <ellipse cx="0" cy="-86" rx="112" ry="28" fill={waterColor} stroke="#0F172A" strokeWidth="4" />

      {/* Vapor subiendo */}
      {steamIntensity > 0 && (
        <g opacity={steamIntensity}>
          {[-45, 0, 45].map((sx, idx) => {
            const dy = (steamRise + idx * 40) % 120;
            const op = Math.max(0, 1 - dy / 120) * 0.7;
            return (
              <path
                key={idx}
                d={`M ${sx} ${-110 - dy} Q ${sx - 18} ${-145 - dy} ${sx + 10} ${-175 - dy}`}
                fill="none"
                stroke="#F8FAFC"
                strokeWidth="7"
                strokeLinecap="round"
                opacity={op}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};
