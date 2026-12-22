import React from "react";
import { AVIONES_PALETTE } from "../components/FullBleedStage";

/**
 * Mapa vectorial plano oscuro (estilo pantalla de vuelo) con continentes estilizados
 */
export const StylizedWorldMapSvg: React.FC<{
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  polarGlow?: number; // 0..1 brillo amarillo en zonas polares (Groenlandia / Ártico)
}> = ({ x = 0, y = 0, width = 1080, height = 720, polarGlow = 0 }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width={width} height={height} fill="#0C192E" rx="20" />
      {/* Grilla de paralelos y meridianos */}
      <g stroke="rgba(56, 189, 248, 0.16)" strokeWidth="2">
        {[0.2, 0.4, 0.6, 0.8].map((f) => (
          <line key={`v-${f}`} x1={width * f} y1="0" x2={width * f} y2={height} />
        ))}
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={`h-${f}`} x1="0" y1={height * f} x2={width} y2={height * f} />
        ))}
      </g>

      {/* Continentes estilizados */}
      <g fill="#1E3A5F" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.35">
        {/* América del Norte */}
        <path d={`M ${width * 0.08} ${height * 0.24} Q ${width * 0.22} ${height * 0.18} ${width * 0.3} ${height * 0.32} Q ${width * 0.26} ${height * 0.46} ${width * 0.18} ${height * 0.48} Q ${width * 0.1} ${height * 0.38} ${width * 0.08} ${height * 0.24} Z`} />
        {/* América del Sur */}
        <path d={`M ${width * 0.24} ${height * 0.56} Q ${width * 0.34} ${height * 0.58} ${width * 0.32} ${height * 0.78} Q ${width * 0.27} ${height * 0.9} ${width * 0.23} ${height * 0.78} Q ${width * 0.2} ${height * 0.64} ${width * 0.24} ${height * 0.56} Z`} />
        {/* Europa */}
        <path d={`M ${width * 0.48} ${height * 0.24} Q ${width * 0.6} ${height * 0.2} ${width * 0.62} ${height * 0.36} Q ${width * 0.54} ${height * 0.4} ${width * 0.47} ${height * 0.34} Z`} />
        {/* África */}
        <path d={`M ${width * 0.48} ${height * 0.44} Q ${width * 0.62} ${height * 0.44} ${width * 0.61} ${height * 0.72} Q ${width * 0.55} ${height * 0.84} ${width * 0.5} ${height * 0.7} Q ${width * 0.46} ${height * 0.54} ${width * 0.48} ${height * 0.44} Z`} />
        {/* Asia */}
        <path d={`M ${width * 0.62} ${height * 0.2} Q ${width * 0.88} ${height * 0.18} ${width * 0.92} ${height * 0.44} Q ${width * 0.78} ${height * 0.54} ${width * 0.64} ${height * 0.44} Z`} />
      </g>

      {/* Groenlandia / zona polar destacada cuando polarGlow > 0 */}
      <path
        d={`M ${width * 0.34} ${height * 0.08} Q ${width * 0.46} ${height * 0.05} ${width * 0.45} ${height * 0.22} Q ${width * 0.36} ${height * 0.24} ${width * 0.34} ${height * 0.08} Z`}
        fill={polarGlow > 0.1 ? AVIONES_PALETTE.amberPlane : "#1E3A5F"}
        fillOpacity={polarGlow > 0.1 ? 0.35 + polarGlow * 0.45 : 1}
        stroke={polarGlow > 0.1 ? AVIONES_PALETTE.amberPlane : "#38BDF8"}
        strokeWidth={polarGlow > 0.1 ? 4 : 2}
        style={{
          filter:
            polarGlow > 0.1
              ? "drop-shadow(0 0 18px rgba(251, 191, 36, 0.85))"
              : "none",
        }}
      />
    </g>
  );
};

/**
 * Globo terráqueo 2.5D flotando en el espacio con meridianos girando y brillo atmosférico
 */
export const EarthGlobe25D: React.FC<{
  cx: number;
  cy: number;
  radius: number;
  spinOffset?: number;
}> = ({ cx, cy, radius, spinOffset = 0 }) => {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <defs>
        <radialGradient id="earthSphereGrad" cx="0.35" cy="0.3" r="0.72">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="55%" stopColor="#0F2A54" />
          <stop offset="100%" stopColor="#071226" />
        </radialGradient>
        <clipPath id="earthClip">
          <circle cx="0" cy="0" r={radius} />
        </clipPath>
      </defs>

      {/* Halo atmosférico cian */}
      <circle
        cx="0"
        cy="0"
        r={radius + 14}
        fill="none"
        stroke={AVIONES_PALETTE.cyanRoute}
        strokeWidth="8"
        opacity="0.35"
        style={{ filter: "blur(8px)" }}
      />

      {/* Esfera base */}
      <circle
        cx="0"
        cy="0"
        r={radius}
        fill="url(#earthSphereGrad)"
        stroke={AVIONES_PALETTE.cyanRoute}
        strokeWidth="5"
      />

      {/* Meridianos y paralelos dentro de la esfera */}
      <g clipPath="url(#earthClip)">
        {[-0.6, -0.3, 0, 0.3, 0.6].map((f, idx) => (
          <ellipse
            key={`lat-${idx}`}
            cx="0"
            cy={radius * f}
            rx={radius * Math.cos(f * 1.1)}
            ry={radius * 0.16}
            fill="none"
            stroke="rgba(56, 189, 248, 0.22)"
            strokeWidth="2.5"
          />
        ))}
        {[-0.65, -0.25, 0.15, 0.55].map((f, idx) => {
          const rx = Math.abs(Math.sin(f + spinOffset * 0.015)) * radius * 0.85;
          return (
            <ellipse
              key={`lon-${idx}`}
              cx="0"
              cy="0"
              rx={Math.max(12, rx)}
              ry={radius}
              fill="none"
              stroke="rgba(56, 189, 248, 0.22)"
              strokeWidth="2.5"
            />
          );
        })}

        {/* Continentes estilizados girando levemente */}
        <g
          transform={`translate(${Math.sin(spinOffset * 0.012) * 28}, 0)`}
          fill="#10B981"
          fillOpacity="0.28"
          stroke="#34D399"
          strokeWidth="2.5"
          strokeOpacity="0.55"
        >
          <path d={`M ${-radius * 0.65} ${-radius * 0.35} Q ${-radius * 0.3} ${-radius * 0.52} ${-radius * 0.15} ${-radius * 0.15} Q ${-radius * 0.32} ${radius * 0.05} ${-radius * 0.58} ${-radius * 0.05} Z`} />
          <path d={`M ${-radius * 0.32} ${radius * 0.12} Q ${-radius * 0.08} ${radius * 0.18} ${-radius * 0.14} ${radius * 0.58} Q ${-radius * 0.3} ${radius * 0.66} ${-radius * 0.36} ${radius * 0.35} Z`} />
          <path d={`M ${radius * 0.18} ${-radius * 0.42} Q ${radius * 0.58} ${-radius * 0.38} ${radius * 0.64} ${-radius * 0.05} Q ${radius * 0.38} ${radius * 0.08} ${radius * 0.16} ${-radius * 0.1} Z`} />
          <path d={`M ${radius * 0.18} ${radius * 0.04} Q ${radius * 0.52} ${radius * 0.06} ${radius * 0.48} ${radius * 0.48} Q ${radius * 0.28} ${radius * 0.62} ${radius * 0.16} ${radius * 0.3} Z`} />
        </g>
      </g>
    </g>
  );
};

/**
 * Ícono limpio de avión en amarillo brillante (#FBBF24)
 */
export const AirplaneIcon: React.FC<{
  x: number;
  y: number;
  rotationDeg?: number;
  scale?: number;
}> = ({ x, y, rotationDeg = 0, scale = 1 }) => (
  <g
    transform={`translate(${x}, ${y}) rotate(${rotationDeg}) scale(${scale})`}
    style={{ filter: "drop-shadow(0 0 14px rgba(251, 191, 36, 0.9))" }}
  >
    <path
      d="M 28 0 L 4 -7 L -10 -24 L -18 -24 L -10 -5 L -24 -4 L -30 -12 L -35 -12 L -31 0 L -35 12 L -30 12 L -24 4 L -10 5 L -18 24 L -10 24 L 4 7 Z"
      fill={AVIONES_PALETTE.amberPlane}
      stroke="#FFFBEB"
      strokeWidth="2"
    />
  </g>
);
