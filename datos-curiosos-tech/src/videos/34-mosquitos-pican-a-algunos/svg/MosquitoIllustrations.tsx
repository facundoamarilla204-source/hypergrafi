import React from "react";
import { interpolate } from "remotion";
import { MOSQUITO_PALETTE } from "../components/FullBleedStage";

/**
 * Fondo full-bleed de patio nocturno argentino cálido con guirnalda de luces colgantes,
 * vegetación sutil en los bordes y cielo de verano.
 */
export const PatioNocturnoBackdrop: React.FC<{
  animFrame: number;
  blurAmount?: number;
}> = ({ animFrame, blurAmount = 0 }) => {
  const bulbs = [
    { x: 110, y: 120, delay: 0 },
    { x: 265, y: 158, delay: 0.9 },
    { x: 430, y: 175, delay: 1.7 },
    { x: 600, y: 178, delay: 2.3 },
    { x: 770, y: 162, delay: 3.1 },
    { x: 940, y: 128, delay: 0.5 },
  ];

  const stars = [
    { x: 120, y: 260, r: 2.2 },
    { x: 290, y: 210, r: 1.8 },
    { x: 480, y: 290, r: 2.5 },
    { x: 680, y: 230, r: 1.9 },
    { x: 860, y: 270, r: 2.4 },
    { x: 970, y: 360, r: 1.7 },
  ];

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        filter: blurAmount > 0 ? `blur(${blurAmount}px)` : undefined,
        transform: blurAmount > 0 ? "scale(1.04)" : undefined,
      }}
    >
      <defs>
        <linearGradient id="patioSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080D1A" />
          <stop offset="52%" stopColor="#121A2E" />
          <stop offset="82%" stopColor="#1E1A2B" />
          <stop offset="100%" stopColor="#14111E" />
        </linearGradient>
        <radialGradient id="patioWarmGlow" cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor="rgba(251, 191, 36, 0.16)" />
          <stop offset="60%" stopColor="rgba(245, 158, 11, 0.05)" />
          <stop offset="100%" stopColor="rgba(11, 18, 32, 0)" />
        </radialGradient>
        <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(252, 211, 77, 0.72)" />
          <stop offset="45%" stopColor="rgba(245, 158, 11, 0.24)" />
          <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
        </radialGradient>
      </defs>

      {/* Cielo nocturno full-bleed */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#patioSkyGrad)" />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#patioWarmGlow)" />

      {/* Estrellas sutiles */}
      {stars.map((s, idx) => {
        const twinkle = 0.35 + Math.sin(animFrame * 0.04 + idx * 1.4) * 0.25;
        return (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#E2E8F0"
            opacity={twinkle}
          />
        );
      })}

      {/* Medianera / muro bajo del patio y plantas laterales */}
      <path
        d="M 0 1120 Q 140 1050 260 1130 L 260 1440 L 0 1440 Z"
        fill="#0F172A"
        opacity="0.7"
      />
      <path
        d="M 820 1140 Q 950 1060 1080 1110 L 1080 1440 L 820 1440 Z"
        fill="#0F172A"
        opacity="0.7"
      />
      <rect x="0" y="1390" width="1080" height="530" fill="#131726" />
      <line
        x1="0"
        y1="1390"
        x2="1080"
        y2="1390"
        stroke="rgba(252, 211, 77, 0.16)"
        strokeWidth="3"
      />

      {/* Cable de la guirnalda */}
      <path
        d="M -20 92 Q 540 218 1100 96"
        fill="none"
        stroke="#334155"
        strokeWidth="4"
      />

      {/* Luces cálidas colgantes */}
      {bulbs.map((b, idx) => {
        const flicker = 0.85 + Math.sin(animFrame * 0.05 + b.delay) * 0.15;
        return (
          <g key={idx}>
            <circle
              cx={b.x}
              cy={b.y + 18}
              r={58}
              fill="url(#bulbGlow)"
              opacity={flicker}
            />
            <line
              x1={b.x}
              y1={b.y - 10}
              x2={b.x}
              y2={b.y + 6}
              stroke="#475569"
              strokeWidth="3"
            />
            <circle
              cx={b.x}
              cy={b.y + 16}
              r={12}
              fill={MOSQUITO_PALETTE.warmBulb}
              opacity={flicker}
            />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Fondo de visión nocturna / radar del mosquito en #0B1220 con anillos cian (#38BDF8).
 */
export const RadarGridBackdrop: React.FC<{
  animFrame: number;
  cx?: number;
  cy?: number;
  accentColor?: string;
}> = ({
  animFrame,
  cx = 540,
  cy = 980,
  accentColor = MOSQUITO_PALETTE.cyanRadar,
}) => {
  const sweepAngle = (animFrame * 2.2) % 360;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <radialGradient id="radarBgGlow" cx="50%" cy="52%" r="60%">
          <stop offset="0%" stopColor="rgba(56, 189, 248, 0.14)" />
          <stop offset="55%" stopColor="rgba(15, 23, 42, 0.65)" />
          <stop offset="100%" stopColor="#0B1220" />
        </radialGradient>
        <pattern
          id="radarGrid"
          width="72"
          height="72"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 72 0 L 0 0 0 72"
            fill="none"
            stroke="rgba(56, 189, 248, 0.08)"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>

      <rect x="0" y="0" width="1080" height="1920" fill="#0B1220" />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#radarGrid)" />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#radarBgGlow)" />

      {/* Anillos concéntricos de radar */}
      {[180, 340, 500, 680].map((r, idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
          strokeDasharray={idx % 2 === 1 ? "12 10" : undefined}
          opacity={0.18 - idx * 0.025}
        />
      ))}

      {/* Ejes de mira */}
      <line
        x1={cx}
        y1={cy - 760}
        x2={cx}
        y2={cy + 760}
        stroke={accentColor}
        strokeWidth="1.5"
        opacity="0.16"
      />
      <line
        x1={cx - 540}
        y1={cy}
        x2={cx + 540}
        y2={cy}
        stroke={accentColor}
        strokeWidth="1.5"
        opacity="0.16"
      />

      {/* Línea de barrido rotativa */}
      <g transform={`translate(${cx}, ${cy}) rotate(${sweepAngle})`}>
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="-660"
          stroke={accentColor}
          strokeWidth="3"
          opacity="0.32"
        />
      </g>
    </svg>
  );
};

/**
 * Mosquito vectorial minimalista con alas vibrantes y probóscide.
 */
export const MosquitoSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  animFrame: number;
  glowColor?: string;
  flipX?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  rotation = 0,
  animFrame,
  glowColor = MOSQUITO_PALETTE.cyanRadar,
  flipX = false,
}) => {
  const wingBeat = Math.sin(animFrame * 1.45) * 18;
  const dir = flipX ? -1 : 1;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale}) rotate(${rotation})`}
      style={{
        filter: `drop-shadow(0 0 14px ${glowColor})`,
      }}
    >
      {/* Patas estilizadas */}
      <path
        d="M -8 10 L -34 38 L -52 54 M 6 12 L 2 44 L -10 62 M 20 8 L 42 36 L 56 50"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Alas vibrantes */}
      <ellipse
        cx="-18"
        cy="-24"
        rx="34"
        ry="12"
        transform={`rotate(${-34 + wingBeat} -18 -24)`}
        fill="rgba(226, 232, 240, 0.42)"
        stroke="rgba(255, 255, 255, 0.72)"
        strokeWidth="2"
      />
      <ellipse
        cx="-10"
        cy="-26"
        rx="30"
        ry="10"
        transform={`rotate(${-18 - wingBeat} -10 -26)`}
        fill="rgba(56, 189, 248, 0.25)"
        stroke="rgba(125, 211, 252, 0.78)"
        strokeWidth="2"
      />

      {/* Abdomen rayado */}
      <ellipse
        cx="-26"
        cy="6"
        rx="24"
        ry="11"
        transform="rotate(-14 -26 6)"
        fill="#1E293B"
        stroke="#E2E8F0"
        strokeWidth="2.5"
      />
      <line x1="-32" y1="-2" x2="-28" y2="16" stroke="#94A3B8" strokeWidth="3" />
      <line x1="-22" y1="-3" x2="-18" y2="15" stroke="#94A3B8" strokeWidth="3" />

      {/* Tórax y cabeza */}
      <circle cx="4" cy="-2" r="13" fill="#334155" stroke="#F8FAFC" strokeWidth="2.5" />
      <circle cx="20" cy="-6" r="9" fill="#1E293B" stroke="#F8FAFC" strokeWidth="2.5" />

      {/* Ojo compuesto brillante */}
      <circle cx="23" cy="-8" r="4" fill={MOSQUITO_PALETTE.coralHeat} />

      {/* Antenas sensoras */}
      <path
        d="M 24 -14 Q 36 -28 46 -26 M 26 -12 Q 40 -20 50 -16"
        fill="none"
        stroke={glowColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Probóscide */}
      <line
        x1="28"
        y1="-4"
        x2="60"
        y2="8"
        stroke="#F8FAFC"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
};

/**
 * Persona sentada en el patio (vector limpio y expresivo).
 */
export const PersonSeatedSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  shirtColor: string;
  isVictim?: boolean;
  animFrame: number;
}> = ({ x, y, scale = 1, shirtColor, isVictim = false, animFrame }) => {
  const swat = isVictim ? Math.sin(animFrame * 0.28) * 14 : 0;
  const idle = Math.sin(animFrame * 0.05 + x) * 3;

  return (
    <g transform={`translate(${x}, ${y + idle}) scale(${scale})`}>
      {/* Resplandor sutil en la víctima */}
      {isVictim ? (
        <ellipse
          cx="0"
          cy="-40"
          rx="110"
          ry="140"
          fill="rgba(255, 107, 74, 0.16)"
          stroke="rgba(255, 107, 74, 0.45)"
          strokeWidth="2.5"
          strokeDasharray="10 8"
        />
      ) : null}

      {/* Silla simple */}
      <path
        d="M -52 20 L -52 150 M 52 20 L 52 150 M -58 75 L 58 75"
        stroke="#475569"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Torso */}
      <rect
        x="-46"
        y="-62"
        width="92"
        height="130"
        rx="32"
        fill={shirtColor}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="3"
      />

      {/* Cabeza */}
      <circle
        cx="0"
        cy="-112"
        r="40"
        fill="#FDBA74"
        stroke="rgba(15, 23, 42, 0.45)"
        strokeWidth="3"
      />
      {/* Pelo */}
      <path
        d="M -40 -116 Q -38 -160 0 -158 Q 38 -160 40 -116 Q 18 -134 0 -132 Q -18 -134 -40 -116 Z"
        fill="#0F172A"
      />

      {/* Expresión */}
      {isVictim ? (
        <>
          <line x1="-18" y1="-120" x2="-8" y2="-114" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <line x1="18" y1="-120" x2="8" y2="-114" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="-13" cy="-108" r="3.5" fill="#0F172A" />
          <circle cx="13" cy="-108" r="3.5" fill="#0F172A" />
          <path d="M -12 -90 Q 0 -98 12 -90" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="-13" cy="-110" r="3.5" fill="#0F172A" />
          <circle cx="13" cy="-110" r="3.5" fill="#0F172A" />
          <path d="M -10 -94 Q 0 -86 10 -94" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}

      {/* Brazo espantando mosquitos si es la víctima */}
      {isVictim ? (
        <path
          d={`M 40 -32 Q ${76 + swat} -88 ${56 + swat} -138`}
          fill="none"
          stroke="#FDBA74"
          strokeWidth="16"
          strokeLinecap="round"
        />
      ) : null}
    </g>
  );
};
