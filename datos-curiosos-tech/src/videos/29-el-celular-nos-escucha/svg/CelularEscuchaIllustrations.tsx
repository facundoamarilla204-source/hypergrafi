import React from "react";
import { CELULAR_PALETTE } from "../components/FullBleedStage";

/**
 * Escenario nocturno de café/living full-bleed (1080×1920) con dos amigos charlando
 * y sus celulares apoyados sobre la mesa con tazas de café
 */
export const NightCafeSceneSvg: React.FC<{
  parallaxX?: number;
  animFrame?: number;
}> = ({ parallaxX = 0, animFrame = 0 }) => {
  const talkBobA = Math.sin(animFrame * 0.14) * 3;
  const talkBobB = Math.cos(animFrame * 0.12) * 3;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="cafeBgWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D1426" />
          <stop offset="58%" stopColor="#1E2036" />
          <stop offset="100%" stopColor="#141322" />
        </linearGradient>
        <radialGradient id="cafePendantGlow" cx="0.5" cy="0.34" r="0.52">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Pared de café nocturno */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#cafeBgWall)" />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#cafePendantGlow)" />

      {/* Fondo parallax: ventanal nocturno + luces cálidas colgantes */}
      <g transform={`translate(${parallaxX * 0.5}, 0)`}>
        <rect
          x="110"
          y="420"
          width="860"
          height="520"
          rx="32"
          fill="#091121"
          stroke="#334155"
          strokeWidth="10"
        />
        {/* Luces bokeh de la calle nocturna */}
        {[
          { x: 240, y: 650, r: 28, c: "#FBBF24" },
          { x: 420, y: 740, r: 20, c: "#38BDF8" },
          { x: 680, y: 690, r: 32, c: "#FF6B4A" },
          { x: 840, y: 610, r: 24, c: "#FBBF24" },
        ].map((b, i) => (
          <circle
            key={i}
            cx={b.x}
            cy={b.y}
            r={b.r}
            fill={b.c}
            opacity={0.18 + Math.sin(animFrame * 0.05 + i) * 0.06}
            style={{ filter: "blur(8px)" }}
          />
        ))}
        <line x1="540" y1="420" x2="540" y2="940" stroke="#334155" strokeWidth="8" />

        {/* Lámpara colgante central cálida */}
        <line x1="540" y1="0" x2="540" y2="540" stroke="#64748B" strokeWidth="6" />
        <path d="M 480 540 L 600 540 L 635 615 L 445 615 Z" fill="#FBBF24" />
      </g>

      {/* Amigo A (izquierda) */}
      <g transform={`translate(240, ${1020 + talkBobA})`}>
        <rect x="-82" y="95" width="164" height="235" rx="64" fill="#3B82F6" />
        <circle cx="0" cy="0" r="82" fill="#F6C39E" />
        <path d="M -78 -20 C -76 -88, 56 -96, 78 -20 C 48 -42, -32 -44, -78 -20 Z" fill="#1E293B" />
        {/* Ojos mirando a la derecha */}
        <circle cx="22" cy="-4" r="9" fill="#0F172A" />
        <circle cx="52" cy="-4" r="9" fill="#0F172A" />
        <path d="M 24 30 Q 38 42 52 28" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Amigo B (derecha) */}
      <g transform={`translate(840, ${1020 + talkBobB})`}>
        <rect x="-82" y="95" width="164" height="235" rx="64" fill="#10B981" />
        <circle cx="0" cy="0" r="82" fill="#E8B490" />
        <path d="M -78 -16 C -68 -92, 68 -92, 78 -16 C 32 -44, -42 -42, -78 -16 Z" fill="#334155" />
        {/* Ojos mirando a la izquierda */}
        <circle cx="-22" cy="-4" r="9" fill="#0F172A" />
        <circle cx="-52" cy="-4" r="9" fill="#0F172A" />
        <path d="M -52 28 Q -38 42 -24 30" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Mesa de madera de café en primer plano */}
      <g transform="translate(80, 1295)">
        <rect x="0" y="0" width="920" height="58" rx="22" fill="#6D4C3D" stroke="#8C6451" strokeWidth="4" />
        <rect x="95" y="58" width="44" height="560" fill="#4A3228" />
        <rect x="781" y="58" width="44" height="560" fill="#4A3228" />

        {/* Tazas de café con vaporcito */}
        <rect x="200" y="-44" width="52" height="44" rx="10" fill="#FFF9F0" />
        <rect x="668" y="-44" width="52" height="44" rx="10" fill="#FFF9F0" />

        {/* Celular protagonista sobre la mesa (centro-izquierda) */}
        <g transform="translate(365, -24)">
          <rect
            x="0"
            y="0"
            width="180"
            height="28"
            rx="10"
            fill="#0F172A"
            stroke={CELULAR_PALETTE.cyanGps}
            strokeWidth="3.5"
            style={{ filter: "drop-shadow(0 0 14px rgba(56, 189, 248, 0.7))" }}
          />
          <rect x="24" y="6" width="132" height="12" rx="4" fill="#38BDF8" opacity="0.45" />
        </g>
      </g>
    </svg>
  );
};
