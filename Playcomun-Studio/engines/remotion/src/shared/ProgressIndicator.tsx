import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { MOTION_EASE, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface ProgressIndicatorProps {
  /** Valor manual 0..1; si se omite, se anima entre startFrame y endFrame */
  progress?: number;
  startFrame?: number;
  endFrame?: number;
  maxValue?: number;
  label?: string;
  showPercent?: boolean;
  height?: number;
  color?: string;
  trackColor?: string;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  progress,
  startFrame = 0,
  endFrame = 90,
  maxValue = 1,
  label,
  showPercent = false,
  height = 10,
  color = TUTORIAL_COLORS.primary,
  trackColor = TUTORIAL_COLORS.border,
}) => {
  const frame = useCurrentFrame();

  const computedProgress =
    typeof progress === "number"
      ? Math.max(0, Math.min(1, progress))
      : interpolate(frame, [startFrame, endFrame], [0, maxValue], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: MOTION_EASE.inOut,
        });

  const percent = Math.round(computedProgress * 100);

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
      {label || showPercent ? (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          <span style={{ color: TUTORIAL_COLORS.text }}>{label ?? ""}</span>
          {showPercent ? (
            <span style={{ fontFamily: TUTORIAL_FONTS.display, color }}>{percent}%</span>
          ) : null}
        </div>
      ) : null}

      <div
        style={{
          width: "100%",
          height,
          borderRadius: 999,
          backgroundColor: trackColor,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${computedProgress * 100}%`,
            height: "100%",
            borderRadius: 999,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
};
