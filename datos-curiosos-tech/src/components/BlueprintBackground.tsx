import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { FRIENDLY_COLORS, type BlueprintMode } from "../theme/tokens";

type BlueprintBackgroundProps = {
  mode?: BlueprintMode;
};

/**
 * Fondo orgánico amigable sin grillas ni estética técnica:
 * Crema cálido (#FFF9F0) o Azul noche cálido (#1E293B) con círculos pastel flotando suave.
 */
export const BlueprintBackground: React.FC<BlueprintBackgroundProps> = ({
  mode = "light",
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps;

  const isDark = mode === "dark";
  const bgColor = isDark ? FRIENDLY_COLORS.bgNight : FRIENDLY_COLORS.bgCream;

  const blobs = isDark
    ? [
        { cx: 180, cy: 360, r: 240, fill: FRIENDLY_COLORS.blobNight1, sx: 16, sy: 12, p: 0.2 },
        { cx: 920, cy: 760, r: 290, fill: FRIENDLY_COLORS.blobNight2, sx: -14, sy: 18, p: 1.4 },
        { cx: 240, cy: 1520, r: 270, fill: FRIENDLY_COLORS.blobNight1, sx: 12, sy: -15, p: 2.8 },
        { cx: 880, cy: 1680, r: 190, fill: FRIENDLY_COLORS.blobNight2, sx: -10, sy: -12, p: 4.1 },
      ]
    : [
        { cx: 160, cy: 320, r: 230, fill: FRIENDLY_COLORS.blobCream1, sx: 18, sy: 14, p: 0.3 },
        { cx: 930, cy: 680, r: 260, fill: FRIENDLY_COLORS.blobCream2, sx: -16, sy: 16, p: 1.6 },
        { cx: 200, cy: 1480, r: 250, fill: FRIENDLY_COLORS.blobCream3, sx: 14, sy: -14, p: 2.9 },
        { cx: 890, cy: 1620, r: 210, fill: FRIENDLY_COLORS.blobCream1, sx: -12, sy: -16, p: 4.2 },
      ];

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, overflow: "hidden" }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {blobs.map((b, idx) => {
          const dx = Math.sin(t * 0.45 + b.p) * b.sx;
          const dy = Math.cos(t * 0.38 + b.p) * b.sy;
          return (
            <circle
              key={idx}
              cx={b.cx + dx}
              cy={b.cy + dy}
              r={b.r}
              fill={b.fill}
              opacity={isDark ? 0.55 : 0.72}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
