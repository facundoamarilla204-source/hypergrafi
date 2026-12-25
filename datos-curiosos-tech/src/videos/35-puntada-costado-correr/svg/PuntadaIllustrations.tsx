import React from "react";
import { PUNTADA_PALETTE } from "../components/FullBleedStage";

/**
 * Fondo full-bleed de parque/plaza urbana al atardecer con pista de correr y farolas cálidas.
 */
export const PlazaAtardecerBackdrop: React.FC<{
  animFrame: number;
  blurAmount?: number;
  scrollX?: number;
}> = ({ animFrame, blurAmount = 0, scrollX = 0 }) => {
  const lampPositions = [180, 540, 900];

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
        <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B1220" />
          <stop offset="42%" stopColor="#172038" />
          <stop offset="70%" stopColor="#3B253A" />
          <stop offset="88%" stopColor="#6D323A" />
          <stop offset="100%" stopColor="#111827" />
        </linearGradient>
        <radialGradient id="sunsetGlow" cx="50%" cy="68%" r="45%">
          <stop offset="0%" stopColor="rgba(251, 146, 60, 0.32)" />
          <stop offset="60%" stopColor="rgba(249, 115, 22, 0.08)" />
          <stop offset="100%" stopColor="rgba(11, 18, 32, 0)" />
        </radialGradient>
        <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(253, 224, 71, 0.55)" />
          <stop offset="100%" stopColor="rgba(253, 224, 71, 0)" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1920" fill="url(#sunsetSky)" />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#sunsetGlow)" />

      {/* Silueta de edificios urbanos lejanos */}
      <g fill="#0F172A" opacity="0.65">
        <rect x="40" y="960" width="110" height="390" />
        <rect x="190" y="1020" width="90" height="330" />
        <rect x="340" y="920" width="130" height="430" />
        <rect x="610" y="980" width="115" height="370" />
        <rect x="780" y="900" width="140" height="450" />
        <rect x="950" y="1010" width="100" height="340" />
      </g>

      {/* Copas de árboles del parque */}
      <g fill="#0F2027" opacity="0.88">
        <circle cx="120" cy="1210" r="145" />
        <circle cx="380" cy="1240" r="120" />
        <circle cx="720" cy="1230" r="135" />
        <circle cx="960" cy="1200" r="150" />
      </g>

      {/* Farolas del parque */}
      {lampPositions.map((lx, idx) => {
        const flicker = 0.85 + Math.sin(animFrame * 0.05 + idx) * 0.12;
        const xPos = ((lx - scrollX * 0.25) % 1200 + 1200) % 1200 - 60;
        return (
          <g key={idx}>
            <line
              x1={xPos}
              y1="940"
              x2={xPos}
              y2="1360"
              stroke="#334155"
              strokeWidth="8"
            />
            <circle
              cx={xPos}
              cy="930"
              r="72"
              fill="url(#lampHalo)"
              opacity={flicker}
            />
            <circle
              cx={xPos}
              cy="930"
              r="14"
              fill="#FDE047"
              opacity={flicker}
            />
          </g>
        );
      })}

      {/* Pista de correr full-bleed */}
      <rect x="0" y="1350" width="1080" height="570" fill="#1E293B" />
      <rect x="0" y="1350" width="1080" height="24" fill="#334155" />
      <line
        x1="0"
        y1="1490"
        x2="1080"
        y2="1490"
        stroke="rgba(255, 255, 255, 0.22)"
        strokeWidth="6"
        strokeDasharray="48 36"
        strokeDashoffset={scrollX}
      />
    </svg>
  );
};

/**
 * Fondo anatómico limpio en #0B1220 con grilla médica sutil.
 */
export const AnatomyBackdrop: React.FC<{
  accentColor?: string;
}> = ({ accentColor = PUNTADA_PALETTE.cyanBreath }) => {
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <pattern
          id="medGrid"
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 64 0 L 0 0 0 64"
            fill="none"
            stroke="rgba(56, 189, 248, 0.07)"
            strokeWidth="1.5"
          />
        </pattern>
        <radialGradient id="medGlow" cx="50%" cy="52%" r="55%">
          <stop offset="0%" stopColor="rgba(56, 189, 248, 0.14)" />
          <stop offset="65%" stopColor="rgba(15, 23, 42, 0.7)" />
          <stop offset="100%" stopColor="#0B1220" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1080" height="1920" fill="#0B1220" />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#medGrid)" />
      <rect x="0" y="0" width="1080" height="1920" fill="url(#medGlow)" />

      {/* Silueta sutil del torso en transparencia */}
      <path
        d="M 270 720 Q 250 1050 285 1560 L 795 1560 Q 830 1050 810 720 Q 700 620 540 620 Q 380 620 270 720 Z"
        fill="rgba(30, 41, 59, 0.36)"
        stroke={accentColor}
        strokeWidth="3"
        opacity="0.65"
      />
    </svg>
  );
};

/**
 * Personaje minimalista corriendo o frenando con la mano en el costado.
 */
export const RunnerSvg: React.FC<{
  x: number;
  y: number;
  scale?: number;
  animFrame: number;
  state: "running" | "pain" | "calm";
}> = ({ x, y, scale = 1, animFrame, state }) => {
  const stride =
    state === "running"
      ? Math.sin(animFrame * 0.35) * 34
      : state === "calm"
        ? Math.sin(animFrame * 0.14) * 18
        : 8;
  const bounce =
    state === "running"
      ? Math.abs(Math.sin(animFrame * 0.35)) * -18
      : state === "calm"
        ? Math.abs(Math.sin(animFrame * 0.14)) * -8
        : 0;

  const painGlow =
    state === "pain" ? 0.65 + Math.sin(animFrame * 0.25) * 0.35 : 0;

  return (
    <g transform={`translate(${x}, ${y + bounce}) scale(${scale})`}>
      {/* Piernas */}
      <line
        x1="-18"
        y1="85"
        x2={-22 - stride}
        y2="215"
        stroke="#1E293B"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <line
        x1="18"
        y1="85"
        x2={22 + stride}
        y2="215"
        stroke="#334155"
        strokeWidth="26"
        strokeLinecap="round"
      />

      {/* Torso */}
      <rect
        x="-48"
        y="-65"
        width="96"
        height="160"
        rx="34"
        fill={state === "calm" ? "#0EA5E9" : "#38BDF8"}
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="3"
      />

      {/* Cabeza */}
      <circle
        cx="0"
        cy="-115"
        r="40"
        fill="#FDBA74"
        stroke="#0F172A"
        strokeWidth="3"
      />
      {/* Pelo / vincha deportiva */}
      <path
        d="M -38 -122 Q 0 -162 38 -122 Z"
        fill="#0F172A"
      />
      <rect x="-40" y="-128" width="80" height="12" rx="6" fill={PUNTADA_PALETTE.coralPain} />

      {/* Expresión */}
      {state === "pain" ? (
        <>
          <line x1="-18" y1="-120" x2="-7" y2="-113" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <line x1="18" y1="-120" x2="7" y2="-113" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="0" cy="-94" rx="10" ry="7" fill="#0F172A" />
        </>
      ) : (
        <>
          <circle cx="-13" cy="-114" r="3.5" fill="#0F172A" />
          <circle cx="13" cy="-114" r="3.5" fill="#0F172A" />
          <path d="M -10 -96 Q 0 -88 10 -96" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}

      {/* Brazo agarrando el costado si tiene dolor o apretando suave en calma */}
      {state === "pain" || state === "calm" ? (
        <path
          d="M 42 -36 Q 88 4 32 42"
          fill="none"
          stroke="#FDBA74"
          strokeWidth="18"
          strokeLinecap="round"
        />
      ) : (
        <path
          d={`M 42 -36 L ${68 - stride * 0.5} 30`}
          fill="none"
          stroke="#FDBA74"
          strokeWidth="18"
          strokeLinecap="round"
        />
      )}

      {/* Destello coral en el costado abajo de las costillas */}
      {state === "pain" ? (
        <g transform="translate(30, 38)" opacity={painGlow}>
          <circle
            cx="0"
            cy="0"
            r="38"
            fill="rgba(255, 107, 74, 0.38)"
            stroke={PUNTADA_PALETTE.coralPain}
            strokeWidth="4"
          />
          <circle cx="0" cy="0" r="14" fill={PUNTADA_PALETTE.coralPain} />
        </g>
      ) : null}
    </g>
  );
};
