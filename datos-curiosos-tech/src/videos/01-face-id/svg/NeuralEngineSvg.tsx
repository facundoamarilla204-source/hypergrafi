import React from "react";
import { interpolate } from "remotion";
import { BLUEPRINT_COLORS, BLUEPRINT_FONTS } from "../../../theme/tokens";

type NeuralEngineSvgProps = {
  alignProgress: number; // 0..1 alineación de los dos perfiles matemáticos
  activeCoreIndex: number; // 0..15 para animar núcleos del chip
};

function buildWavePath(offsetY: number, phaseShift: number, amplitude: number): string {
  const points: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const x = 16 + i * 11;
    const norm = i / 24;
    const y =
      offsetY +
      Math.sin(norm * Math.PI * 3.2 + phaseShift) * amplitude +
      Math.cos(norm * Math.PI * 6.4 + phaseShift * 0.5) * (amplitude * 0.35);
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

export const NeuralEngineSvg: React.FC<NeuralEngineSvgProps> = ({
  alignProgress,
  activeCoreIndex,
}) => {
  const driftPhase = interpolate(alignProgress, [0, 1], [1.45, 0]);
  const driftY = interpolate(alignProgress, [0, 1], [22, 0]);

  const storedWave = buildWavePath(78, 0.3, 24);
  const liveWave = buildWavePath(78 + driftY, 0.3 + driftPhase, 24);

  return (
    <svg width={320} height={420} viewBox="0 0 320 420" fill="none">
      {/* Diagrama del Microchip Neural Engine */}
      <g transform="translate(160, 118)">
        {/* Pines laterales */}
        {[-52, -32, -12, 8, 28, 48].map((pos) => (
          <React.Fragment key={pos}>
            <line x1={-90} y1={pos} x2={-74} y2={pos} stroke="#64748B" strokeWidth={2.5} />
            <line x1={74} y1={pos} x2={90} y2={pos} stroke="#64748B" strokeWidth={2.5} />
            <line x1={pos} y1={-90} x2={pos} y2={-74} stroke="#64748B" strokeWidth={2.5} />
            <line x1={pos} y1={74} x2={pos} y2={90} stroke="#64748B" strokeWidth={2.5} />
          </React.Fragment>
        ))}

        {/* Encapsulado principal */}
        <rect
          x={-74}
          y={-74}
          width={148}
          height={148}
          rx={14}
          fill="#FAFAFC"
          stroke={BLUEPRINT_COLORS.inkDark}
          strokeWidth={2.2}
        />

        {/* Matriz 4x4 de núcleos neuronales */}
        {Array.from({ length: 16 }).map((_, idx) => {
          const row = Math.floor(idx / 4);
          const col = idx % 4;
          const cx = -48 + col * 32;
          const cy = -48 + row * 32;
          const isLit = (idx + activeCoreIndex) % 5 === 0 || alignProgress > 0.92;
          return (
            <rect
              key={idx}
              x={cx - 10}
              y={cy - 10}
              width={20}
              height={20}
              rx={4}
              fill={isLit ? BLUEPRINT_COLORS.blue : "#E2E8F0"}
              opacity={isLit ? 0.92 : 0.75}
            />
          );
        })}
      </g>

      {/* Separador técnico */}
      <line x1={18} y1={232} x2={302} y2={232} stroke={BLUEPRINT_COLORS.borderLight} strokeWidth={1.5} />

      {/* Comparación de vectores matemáticos */}
      <g transform="translate(12, 244)">
        <text
          x={14}
          y={20}
          fill={BLUEPRINT_COLORS.inkDark}
          fontFamily={BLUEPRINT_FONTS.mono}
          fontSize={18}
          fontWeight={700}
          letterSpacing="0.05em"
        >
          COMPARACIÓN VECTORIAL
        </text>

        {/* Caja de osciloscopio limpio */}
        <rect
          x={12}
          y={32}
          width={272}
          height={94}
          rx={10}
          fill="#F8FAFC"
          stroke={BLUEPRINT_COLORS.borderLight}
          strokeWidth={1.5}
        />
        <line
          x1={12}
          y1={79}
          x2={284}
          y2={79}
          stroke="#CBD5E1"
          strokeWidth={1}
          strokeDasharray="4 4"
        />

        {/* Vector almacenado (referencia gris carbón) */}
        <path
          d={storedWave}
          fill="none"
          stroke="#64748B"
          strokeWidth={2.8}
          strokeDasharray="6 4"
        />

        {/* Vector escaneado convergiendo en azul cobalto */}
        <path
          d={liveWave}
          fill="none"
          stroke={alignProgress > 0.9 ? BLUEPRINT_COLORS.emerald : BLUEPRINT_COLORS.blue}
          strokeWidth={3.5}
          strokeLinecap="round"
        />

        {/* Etiqueta MATCH */}
        <rect
          x={12}
          y={136}
          width={272}
          height={34}
          rx={8}
          fill={alignProgress > 0.9 ? BLUEPRINT_COLORS.emeraldTint : BLUEPRINT_COLORS.blueTint}
        />
        <text
          x={148}
          y={159}
          textAnchor="middle"
          fill={alignProgress > 0.9 ? BLUEPRINT_COLORS.emerald : BLUEPRINT_COLORS.blue}
          fontFamily={BLUEPRINT_FONTS.mono}
          fontSize={20}
          fontWeight={700}
          letterSpacing="0.06em"
        >
          {`MATCH: ${(62 + alignProgress * 37.9).toFixed(1)}%`}
        </text>
      </g>
    </svg>
  );
};
