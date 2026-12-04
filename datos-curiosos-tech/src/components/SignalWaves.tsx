import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PALETTE } from "../theme/palette";

type SignalWavesProps = {
  cx: number;
  cy: number;
  color?: string;
  speed?: number; // ciclos por segundo
  opacity?: number;
  ringCount?: number;
  minRadius?: number;
  maxRadius?: number;
  strokeWidth?: number;
  direction?: "outward" | "inward";
  dashed?: boolean;
  filterId?: string;
};

export const SignalWaves: React.FC<SignalWavesProps> = ({
  cx,
  cy,
  color = PALETTE.cyan,
  speed = 0.55,
  opacity = 0.85,
  ringCount = 4,
  minRadius = 36,
  maxRadius = 290,
  strokeWidth = 3,
  direction = "outward",
  dashed = false,
  filterId = "signal-waves-glow",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame / fps) * speed;

  return (
    <g>
      <defs>
        <filter id={filterId} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${filterId})`}>
        {Array.from({ length: ringCount }).map((_, i) => {
          const rawPhase = (t + i / ringCount) % 1;
          const phase = direction === "outward" ? rawPhase : 1 - rawPhase;
          const radius = interpolate(phase, [0, 1], [minRadius, maxRadius]);

          // Fade-in al nacer y fade-out suave al expandirse
          const ringOpacity =
            interpolate(phase, [0, 0.14, 0.72, 1], [0, 1, 0.55, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }) * opacity;

          const currentStroke = interpolate(phase, [0, 1], [strokeWidth * 1.15, strokeWidth * 0.5]);

          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth={currentStroke}
              strokeDasharray={dashed ? "12 10" : undefined}
              opacity={ringOpacity}
            />
          );
        })}
      </g>
    </g>
  );
};
