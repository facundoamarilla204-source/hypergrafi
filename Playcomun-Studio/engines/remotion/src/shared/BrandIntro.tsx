import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_SPRING, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface BrandIntroProps {
  label?: string;
  delayFrames?: number;
  compact?: boolean;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({
  label,
  delayFrames = 0,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const progress = spring({
    frame: localFrame,
    fps,
    config: MOTION_SPRING.smooth,
  });

  const translateY = interpolate(progress, [0, 1], [-18, 0]);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: compact ? 12 : 16,
        padding: compact ? "10px 20px" : "12px 24px",
        borderRadius: 999,
        backgroundColor: "rgba(255, 255, 255, 0.94)",
        border: `1.5px solid ${TUTORIAL_COLORS.border}`,
        boxShadow: "0 10px 28px rgba(17, 17, 17, 0.05)",
        opacity: progress,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <Img
        src={staticFile("logos/favicon.png")}
        style={{
          width: compact ? 24 : 28,
          height: compact ? 24 : 28,
          objectFit: "contain",
        }}
      />
      <span
        style={{
          fontFamily: TUTORIAL_FONTS.display,
          fontSize: compact ? 20 : 22,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: TUTORIAL_COLORS.text,
        }}
      >
        PLAYCOMUN
      </span>
      {label ? (
        <>
          <span
            style={{
              width: 2,
              height: compact ? 18 : 20,
              backgroundColor: TUTORIAL_COLORS.border,
            }}
          />
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: compact ? 18 : 20,
              fontWeight: 600,
              letterSpacing: "0.1em",
              color: TUTORIAL_COLORS.primary,
            }}
          >
            {label}
          </span>
        </>
      ) : null}
    </div>
  );
};
