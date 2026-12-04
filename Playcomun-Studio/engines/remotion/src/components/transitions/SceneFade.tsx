import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE_EDITORIAL } from "../branding";

export interface SceneFadeProps {
  children: React.ReactNode;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  background?: string;
}

export const SceneFade: React.FC<SceneFadeProps> = ({
  children,
  fadeInFrames = 8,
  fadeOutFrames = 8,
  background = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const opacityIn =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_EDITORIAL,
        })
      : 1;

  const opacityOut =
    fadeOutFrames > 0
      ? interpolate(
          frame,
          [durationInFrames - fadeOutFrames, durationInFrames],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      : 1;

  return (
    <AbsoluteFill style={{ background, opacity: Math.min(opacityIn, opacityOut) }}>
      {children}
    </AbsoluteFill>
  );
};
