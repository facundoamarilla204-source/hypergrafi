import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_SPRING, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface StepIndicatorProps {
  step: string;
  label?: string;
  delayFrames?: number;
  active?: boolean;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  step,
  label,
  delayFrames = 0,
  active = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const enter = spring({
    frame: localFrame,
    fps,
    config: MOTION_SPRING.snappy,
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: label ? "8px 18px 8px 8px" : "8px",
        borderRadius: 999,
        backgroundColor: active ? TUTORIAL_COLORS.lavender : TUTORIAL_COLORS.white,
        border: `1.5px solid ${active ? TUTORIAL_COLORS.primaryLight : TUTORIAL_COLORS.border}`,
        opacity: enter,
        transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        style={{
          minWidth: 42,
          height: 42,
          padding: "0 10px",
          borderRadius: 999,
          backgroundColor: active ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.border,
          color: active ? TUTORIAL_COLORS.white : TUTORIAL_COLORS.textMuted,
          fontFamily: TUTORIAL_FONTS.display,
          fontSize: 20,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          letterSpacing: "0.02em",
        }}
      >
        {step}
      </div>
      {label ? (
        <span
          style={{
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 21,
            fontWeight: 600,
            color: TUTORIAL_COLORS.text,
            letterSpacing: "0.01em",
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
};
