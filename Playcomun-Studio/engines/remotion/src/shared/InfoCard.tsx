import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_SPRING, TUTORIAL_COLORS } from "./theme";

export interface InfoCardProps {
  children: React.ReactNode;
  variant?: "white" | "lavender" | "accent";
  padding?: string | number;
  delayFrames?: number;
  style?: React.CSSProperties;
}

export const InfoCard: React.FC<InfoCardProps> = ({
  children,
  variant = "white",
  padding = 28,
  delayFrames = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const enter = spring({
    frame: localFrame,
    fps,
    config: MOTION_SPRING.smooth,
  });

  const bgMap = {
    white: TUTORIAL_COLORS.white,
    lavender: TUTORIAL_COLORS.lavender,
    accent: TUTORIAL_COLORS.lavender,
  };

  const borderMap = {
    white: TUTORIAL_COLORS.border,
    lavender: TUTORIAL_COLORS.border,
    accent: TUTORIAL_COLORS.primaryLight,
  };

  return (
    <div
      style={{
        backgroundColor: bgMap[variant],
        border: `1.5px solid ${borderMap[variant]}`,
        borderRadius: 24,
        padding,
        boxShadow:
          variant === "accent"
            ? "0 18px 42px rgba(124, 58, 237, 0.12)"
            : "0 14px 36px rgba(17, 17, 17, 0.05)",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
