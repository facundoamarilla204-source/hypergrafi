import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_SPRING, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface TutorialTitleProps {
  title: React.ReactNode;
  subtitle?: string;
  eyebrow?: string;
  align?: "left" | "center";
  fontSize?: number;
  delayFrames?: number;
}

export const TutorialTitle: React.FC<TutorialTitleProps> = ({
  title,
  subtitle,
  eyebrow,
  align = "center",
  fontSize = 64,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const titleSpring = spring({
    frame: localFrame,
    fps,
    config: MOTION_SPRING.smooth,
  });

  const subSpring = spring({
    frame: Math.max(0, localFrame - 6),
    fps,
    config: MOTION_SPRING.smooth,
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        textAlign: align,
        gap: 14,
        width: "100%",
      }}
    >
      {eyebrow ? (
        <div
          style={{
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 21,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: TUTORIAL_COLORS.primary,
            opacity: titleSpring,
            transform: `translateY(${interpolate(titleSpring, [0, 1], [12, 0])}px)`,
          }}
        >
          {eyebrow}
        </div>
      ) : null}

      <h1
        style={{
          margin: 0,
          fontFamily: TUTORIAL_FONTS.display,
          fontSize,
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: "-0.03em",
          color: TUTORIAL_COLORS.text,
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [22, 0])}px)`,
        }}
      >
        {title}
      </h1>

      {subtitle ? (
        <p
          style={{
            margin: 0,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 27,
            fontWeight: 500,
            lineHeight: 1.38,
            color: TUTORIAL_COLORS.textMuted,
            maxWidth: 820,
            opacity: subSpring,
            transform: `translateY(${interpolate(subSpring, [0, 1], [16, 0])}px)`,
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
};
