import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { hexToRgba, PALETTE, SEMANTIC_COLORS, type SemanticTone } from "../theme/palette";

type TechBackgroundProps = {
  tone?: SemanticTone;
  particleCount?: number;
  gridSize?: number;
};

type Particle = {
  id: number;
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  phase: number;
  baseOpacity: number;
  useTone: boolean;
};

function createSeededParticles(count: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    // Determinístico (sin Math.random) para garantizar frames reproducibles al hacer seek
    const s1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const s2 = Math.sin(i * 93.9898 + 17.133) * 24634.6345;
    const s3 = Math.sin(i * 45.164 + 63.726) * 15973.3467;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    const r3 = s3 - Math.floor(s3);

    particles.push({
      id: i,
      x: r1 * 1080,
      y: r2 * 1920,
      radius: 1.8 + r3 * 3.8,
      speedY: 0.25 + r1 * 0.65,
      driftX: 12 + r2 * 26,
      phase: r3 * Math.PI * 2,
      baseOpacity: 0.18 + r2 * 0.45,
      useTone: i % 3 !== 0,
    });
  }
  return particles;
}

export const TechBackground: React.FC<TechBackgroundProps> = ({
  tone = "cyan",
  particleCount = 34,
  gridSize = 72,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const accentHex = SEMANTIC_COLORS[tone];
  const particles = useMemo(() => createSeededParticles(particleCount), [particleCount]);

  // Pulso atmosférico lento y orgánico
  const breath = Math.sin((frame / fps) * 0.9) * 0.5 + 0.5;
  const glowOpacity = interpolate(breath, [0, 1], [0.14, 0.24]);
  const gridOffset = (frame * 0.18) % gridSize;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bgObsidian,
        overflow: "hidden",
      }}
    >
      {/* Degradados radiales oscuros: Azul abismo, Violeta noche, Negro obsidiana */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(ellipse 88% 58% at 50% 42%, ${PALETTE.bgAbyssBlue} 0%, transparent 72%),
            radial-gradient(ellipse 80% 52% at 82% 18%, ${PALETTE.bgNightViolet} 0%, transparent 68%),
            radial-gradient(ellipse 75% 48% at 18% 82%, ${PALETTE.bgNightViolet} 0%, transparent 65%),
            linear-gradient(180deg, ${PALETTE.bgObsidian} 0%, #070B18 52%, ${PALETTE.bgObsidian} 100%)
          `,
        }}
      />

      {/* Resplandor ambiental semántico detrás del centro escénico */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle 540px at 50% 53%, ${hexToRgba(
            accentHex,
            glowOpacity
          )} 0%, transparent 74%)`,
        }}
      />

      {/* Grilla técnica vectorial + marcas de precisión + partículas luminosas */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <pattern
            id="tech-micro-grid"
            width={gridSize}
            height={gridSize}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(0, ${gridOffset})`}
          >
            <path
              d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
              fill="none"
              stroke={PALETTE.gridLine}
              strokeWidth="1"
            />
            <circle cx={0} cy={0} r={1.3} fill={PALETTE.gridAccent} />
          </pattern>

          <radialGradient id="grid-fade-mask-grad" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="white" stopOpacity="0.95" />
            <stop offset="68%" stopColor="white" stopOpacity="0.45" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id="grid-vignette-mask">
            <rect width={width} height={height} fill="url(#grid-fade-mask-grad)" />
          </mask>

          <filter id="particle-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grilla con máscara radial suave */}
        <rect
          width={width}
          height={height}
          fill="url(#tech-micro-grid)"
          mask="url(#grid-vignette-mask)"
        />

        {/* Líneas de horizonte / retícula técnica muy sutil */}
        <line
          x1={80}
          y1={510}
          x2={1000}
          y2={510}
          stroke={hexToRgba(accentHex, 0.1)}
          strokeWidth={1}
          strokeDasharray="6 10"
        />
        <line
          x1={80}
          y1={1470}
          x2={1000}
          y2={1470}
          stroke={hexToRgba(accentHex, 0.1)}
          strokeWidth={1}
          strokeDasharray="6 10"
        />

        {/* Partículas luminosas flotantes */}
        <g filter="url(#particle-glow)">
          {particles.map((p) => {
            const t = frame / fps;
            const yPos = ((p.y - frame * p.speedY) % height + height) % height;
            const xPos = p.x + Math.sin(t * 0.75 + p.phase) * p.driftX;
            const twinkle = 0.55 + 0.45 * Math.sin(t * 2.1 + p.phase);
            const fill = p.useTone ? accentHex : "#E2E8F0";

            return (
              <circle
                key={p.id}
                cx={xPos}
                cy={yPos}
                r={p.radius}
                fill={fill}
                opacity={p.baseOpacity * twinkle}
              />
            );
          })}
        </g>
      </svg>

      {/* Viñeta cinematográfica perimetral */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 52%, rgba(5, 5, 10, 0.82) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
