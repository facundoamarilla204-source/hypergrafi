import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_SPRING, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface HighlightBoxProps {
  visible?: boolean;
  delayFrames?: number;
  label?: string;
  labelPosition?: "top" | "bottom";
  borderRadius?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const HighlightBox: React.FC<HighlightBoxProps> = ({
  visible = true,
  delayFrames = 0,
  label,
  labelPosition = "top",
  borderRadius = 16,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  if (!visible) return <>{children}</>;

  const enter = spring({
    frame: localFrame,
    fps,
    config: MOTION_SPRING.snappy,
  });

  const pulse = Math.sin(localFrame / 9) * 0.5 + 0.5;
  const ringOpacity = interpolate(pulse, [0, 1], [0.16, 0.34]);

  return (
    <div
      style={{
        position: "relative",
        borderRadius,
        border: `3px solid ${TUTORIAL_COLORS.primary}`,
        backgroundColor: "rgba(124, 58, 237, 0.06)",
        boxShadow: `0 0 0 ${interpolate(pulse, [0, 1], [4, 10])}px rgba(124, 58, 237, ${ringOpacity})`,
        opacity: enter,
        transform: `scale(${interpolate(enter, [0, 1], [0.97, 1])})`,
        ...style,
      }}
    >
      {label ? (
        <div
          style={{
            position: "absolute",
            left: 14,
            ...(labelPosition === "top" ? { top: -38 } : { bottom: -38 }),
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: TUTORIAL_COLORS.primary,
            color: TUTORIAL_COLORS.white,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
            boxShadow: "0 8px 20px rgba(124, 58, 237, 0.25)",
          }}
        >
          {label}
        </div>
      ) : null}
      {children}
    </div>
  );
};
