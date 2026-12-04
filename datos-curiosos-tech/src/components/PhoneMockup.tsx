import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  FONTS,
  hexToRgba,
  PALETTE,
  SEMANTIC_COLORS,
  type SemanticTone,
} from "../theme/palette";

type PhoneMockupProps = {
  width?: number;
  height?: number;
  tone?: SemanticTone;
  signalBars?: number; // 0 a 4
  statusLabel?: string;
  timeLabel?: string;
  children?: React.ReactNode;
  enterDelayFrames?: number;
};

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  width = 336,
  height = 672,
  tone = "cyan",
  signalBars = 0,
  statusLabel = "SIN SERVICIO",
  timeLabel = "09:41",
  children,
  enterDelayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = SEMANTIC_COLORS[tone];

  const pop = spring({
    frame: Math.max(0, frame - enterDelayFrames),
    fps,
    config: { damping: 20, stiffness: 150, mass: 0.9 },
  });

  const scale = interpolate(pop, [0, 1], [0.92, 1]);
  const glowPulse = 0.28 + 0.14 * Math.sin((frame / fps) * 2.8);

  const bezelRadius = 54;
  const screenRadius = 42;
  const bezelPad = 12;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        transform: `scale(${scale})`,
        opacity: pop,
        filter: `drop-shadow(0 24px 60px rgba(0,0,0,0.72)) drop-shadow(0 0 36px ${hexToRgba(
          accent,
          glowPulse
        )})`,
      }}
    >
      {/* Silueta vectorial del smartphone moderno */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <defs>
          <linearGradient id="phone-frame-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="45%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="phone-screen-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0B1324" />
            <stop offset="55%" stopColor="#070C18" />
            <stop offset="100%" stopColor="#05070E" />
          </linearGradient>
        </defs>

        {/* Botones laterales minimalistas */}
        <rect x={-4} y={132} width={4} height={42} rx={2} fill="#334155" />
        <rect x={-4} y={192} width={4} height={68} rx={2} fill="#334155" />
        <rect x={width} y={172} width={4} height={86} rx={2} fill="#334155" />

        {/* Chasis exterior */}
        <rect
          x={0}
          y={0}
          width={width}
          height={height}
          rx={bezelRadius}
          fill="url(#phone-frame-grad)"
          stroke={hexToRgba(accent, 0.52)}
          strokeWidth={2}
        />

        {/* Pantalla OLED oscura */}
        <rect
          x={bezelPad}
          y={bezelPad}
          width={width - bezelPad * 2}
          height={height - bezelPad * 2}
          rx={screenRadius}
          fill="url(#phone-screen-grad)"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth={1.2}
        />

        {/* Reflejo sutil en la esquina superior izquierda */}
        <path
          d={`M ${bezelPad + 28} ${bezelPad + 1} L ${width * 0.65} ${bezelPad + 1}`}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth={1.5}
          strokeLinecap="round"
        />

        {/* Dynamic Island */}
        <rect
          x={width / 2 - 46}
          y={bezelPad + 14}
          width={92}
          height={24}
          rx={12}
          fill="#020409"
          stroke="rgba(148,163,184,0.14)"
          strokeWidth={1}
        />
        <circle cx={width / 2 + 26} cy={bezelPad + 26} r={4.5} fill="#0F1D3A" />
        <circle cx={width / 2 + 26} cy={bezelPad + 26} r={2} fill={hexToRgba(accent, 0.7)} />

        {/* Barra de estado: Hora + Barras de señal */}
        <text
          x={bezelPad + 24}
          y={bezelPad + 32}
          fill="#E2E8F0"
          fontSize={16}
          fontWeight={700}
          fontFamily={FONTS.mono}
        >
          {timeLabel}
        </text>

        {/* Barras de señal vectoriales */}
        <g transform={`translate(${width - bezelPad - 58}, ${bezelPad + 16})`}>
          {[0, 1, 2, 3].map((barIdx) => {
            const barH = 6 + barIdx * 3.5;
            const barY = 17 - barH;
            const active = barIdx < signalBars;
            return (
              <rect
                key={barIdx}
                x={barIdx * 9}
                y={barY}
                width={5.5}
                height={barH}
                rx={1.8}
                fill={active ? accent : "rgba(148, 163, 184, 0.24)"}
              />
            );
          })}
          {signalBars === 0 ? (
            <line
              x1={-2}
              y1={17}
              x2={34}
              y2={2}
              stroke={PALETTE.coral}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
          ) : null}
        </g>

        {/* Indicador inferior home bar */}
        <rect
          x={width / 2 - 52}
          y={height - bezelPad - 14}
          width={104}
          height={4.5}
          rx={2.25}
          fill="rgba(226, 232, 240, 0.35)"
        />
      </svg>

      {/* Contenedor interno para animaciones de pantalla */}
      <div
        style={{
          position: "absolute",
          top: bezelPad + 54,
          left: bezelPad + 16,
          right: bezelPad + 16,
          bottom: bezelPad + 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          overflow: "hidden",
          borderRadius: 24,
        }}
      >
        {/* Etiqueta de estado superior dentro de pantalla */}
        <div
          style={{
            marginTop: 8,
            padding: "6px 16px",
            borderRadius: 999,
            backgroundColor: hexToRgba(accent, 0.14),
            border: `1px solid ${hexToRgba(accent, 0.45)}`,
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: accent,
          }}
        >
          {statusLabel}
        </div>

        {/* Slot principal de contenido animado */}
        <div
          style={{
            flex: 1,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
