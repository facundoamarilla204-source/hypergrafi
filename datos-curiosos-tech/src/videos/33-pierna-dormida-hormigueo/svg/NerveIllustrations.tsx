import React from "react";
import { NERVE_PALETTE } from "../components/FullBleedStage";

/**
 * Fondo nocturno cálido de living / sillón moderno (Escena 1 y Escena 4).
 */
export const WarmLivingRoomBackdrop: React.FC<{ animFrame: number }> = ({
  animFrame,
}) => {
  const glowPulse = 0.24 + Math.sin(animFrame * 0.05) * 0.05;
  const parallaxX = Math.sin(animFrame * 0.015) * 14;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #0D1426 0%, #151C30 42%, #1D1A24 72%, #0B1220 100%)",
        }}
      />

      {/* Luz cálida de lámpara de pie a la izquierda */}
      <div
        style={{
          position: "absolute",
          top: 420,
          left: -80 + parallaxX,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(251, 191, 36, ${glowPulse}) 0%, rgba(255, 107, 74, 0.08) 42%, rgba(11, 18, 32, 0) 72%)`,
        }}
      />

      {/* Elementos arquitectónicos de fondo en SVG */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Ventana nocturna sutil al fondo */}
        <g transform={`translate(${parallaxX * 0.5}, 0)`} opacity={0.45}>
          <rect
            x="640"
            y="430"
            width="320"
            height="460"
            rx="18"
            fill="#0A1020"
            stroke="#24324D"
            strokeWidth="6"
          />
          <line x1="800" y1="430" x2="800" y2="890" stroke="#24324D" strokeWidth="5" />
          <line x1="640" y1="660" x2="960" y2="660" stroke="#24324D" strokeWidth="5" />
          <circle cx="885" cy="510" r="24" fill="#FDE68A" opacity={0.65} />
          <circle cx="715" cy="545" r="4" fill="#E2E8F0" opacity={0.7} />
          <circle cx="755" cy="495" r="3" fill="#E2E8F0" opacity={0.5} />
          <circle cx="850" cy="605" r="3.5" fill="#E2E8F0" opacity={0.6} />
        </g>

        {/* Lámpara de pie minimalista */}
        <g transform={`translate(${parallaxX * 0.8}, 0)`}>
          <line
            x1="165"
            y1="660"
            x2="165"
            y2="1460"
            stroke="#334155"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <ellipse cx="165" cy="1465" rx="64" ry="14" fill="#1E293B" />
          <path
            d="M 105 665 L 225 665 L 198 565 L 132 565 Z"
            fill="#F59E0B"
            stroke="#FDE68A"
            strokeWidth="4"
          />
          <ellipse cx="165" cy="665" rx="58" ry="12" fill="#FEF3C7" opacity={0.9} />
        </g>

        {/* Piso de madera cálida y alfombra */}
        <rect x="0" y="1420" width="1080" height="500" fill="#121826" />
        <line x1="0" y1="1420" x2="1080" y2="1420" stroke="#293548" strokeWidth="4" />
        <ellipse cx="540" cy="1530" rx="440" ry="72" fill="#1E293B" opacity={0.75} />
        <ellipse
          cx="540"
          cy="1530"
          rx="420"
          ry="62"
          fill="none"
          stroke="#334155"
          strokeWidth="3"
          strokeDasharray="14 10"
        />
      </svg>
    </div>
  );
};

/**
 * Fondo de red neuronal / nerviosa profunda (#0B1220) con nodos y conexiones parallax.
 */
export const NeuralNetworkBackdrop: React.FC<{
  animFrame: number;
  accentColor?: string;
  dimmed?: boolean;
}> = ({ animFrame, accentColor = NERVE_PALETTE.cyanSignal, dimmed = false }) => {
  const nodes = [
    { x: 140, y: 340, r: 7 },
    { x: 310, y: 510, r: 9 },
    { x: 180, y: 780, r: 6 },
    { x: 920, y: 410, r: 8 },
    { x: 840, y: 690, r: 10 },
    { x: 950, y: 980, r: 7 },
    { x: 130, y: 1180, r: 8 },
    { x: 260, y: 1450, r: 7 },
    { x: 870, y: 1380, r: 9 },
    { x: 760, y: 1650, r: 6 },
  ];

  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [3, 4],
    [4, 5],
    [2, 6],
    [6, 7],
    [5, 8],
    [8, 9],
  ];

  const driftY = Math.sin(animFrame * 0.025) * 18;
  const opacityBase = dimmed ? 0.16 : 0.34;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: dimmed
            ? "radial-gradient(circle at 50% 48%, #111827 0%, #0B1220 65%, #060912 100%)"
            : `radial-gradient(circle at 50% 50%, #13223A 0%, ${NERVE_PALETTE.bgDeep} 62%, #060A14 100%)`,
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, transform: `translateY(${driftY}px)` }}
      >
        {edges.map(([a, b], idx) => (
          <line
            key={idx}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke={accentColor}
            strokeWidth="2.5"
            opacity={opacityBase * 0.65}
          />
        ))}
        {nodes.map((n, idx) => {
          const pulse = 0.55 + Math.sin(animFrame * 0.08 + idx * 1.1) * 0.45;
          return (
            <g key={idx}>
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r * 2.4}
                fill={accentColor}
                opacity={opacityBase * 0.35 * pulse}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r}
                fill={accentColor}
                opacity={opacityBase * 1.4}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Chispas eléctricas / agujas vibrantes (coral y amarillo) para hormigueo.
 */
export const ElectricSparksGroup: React.FC<{
  cx: number;
  cy: number;
  animFrame: number;
  intensity?: number;
  spreadX?: number;
  spreadY?: number;
}> = ({ cx, cy, animFrame, intensity = 1, spreadX = 120, spreadY = 240 }) => {
  const sparkCount = 16;

  return (
    <g opacity={intensity}>
      {Array.from({ length: sparkCount }).map((_, i) => {
        const seed = i * 1.93;
        const phase = (animFrame * 0.24 + seed) % (Math.PI * 2);
        const jitterX = Math.sin(phase * 2.3 + i) * spreadX * 0.85;
        const jitterY = Math.cos(phase * 1.7 + i * 2) * spreadY * 0.78;
        const angle = (i * 47 + animFrame * 14) % 360;
        const isCoral = i % 2 === 0;
        const color = isCoral ? NERVE_PALETTE.coralBlock : NERVE_PALETTE.amberSpark;
        const sparkOpacity = 0.4 + Math.abs(Math.sin(animFrame * 0.35 + i * 1.4)) * 0.6;
        const len = 18 + (i % 3) * 10;

        return (
          <g
            key={i}
            transform={`translate(${cx + jitterX}, ${cy + jitterY}) rotate(${angle})`}
            opacity={sparkOpacity}
          >
            <path
              d={`M ${-len} 0 L -4 -6 L 2 4 L ${len} -2`}
              fill="none"
              stroke={color}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: `drop-shadow(0 0 10px ${color})`,
              }}
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Icono vectorial estilizado de cerebro brillante.
 */
export const BrainNodeSvg: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  color?: string;
  animFrame: number;
}> = ({ cx, cy, scale = 1, color = NERVE_PALETTE.cyanSignal, animFrame }) => {
  const pulse = 1 + Math.sin(animFrame * 0.1) * 0.03;

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale * pulse})`}>
      <circle cx="0" cy="0" r="105" fill={color} opacity={0.14} />
      <circle cx="0" cy="0" r="78" fill="#0F172A" stroke={color} strokeWidth="5" />
      {/* Hemisferio izquierdo */}
      <path
        d="M -6 -48 C -36 -52, -56 -28, -50 -2 C -58 14, -44 44, -14 44 C -8 44, -4 38, -4 30 L -4 -42 Z"
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M -42 -14 C -28 -18, -22 -6, -12 -10 M -40 16 C -26 12, -20 22, -10 18"
        fill="none"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity={0.85}
      />
      {/* Hemisferio derecho */}
      <path
        d="M 6 -48 C 36 -52, 56 -28, 50 -2 C 58 14, 44 44, 14 44 C 8 44, 4 38, 4 30 L 4 -42 Z"
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 42 -14 C 28 -18, 22 -6, 12 -10 M 40 16 C 26 12, 20 22, 10 18"
        fill="none"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity={0.85}
      />
    </g>
  );
};
