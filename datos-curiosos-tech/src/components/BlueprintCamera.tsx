import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

type BlueprintCameraProps = {
  children: React.ReactNode;
  durationInFrames: number;
  fromScale?: number;
  toScale?: number;
  fromX?: number;
  toX?: number;
  fromY?: number;
  toY?: number;
  transitionFrames?: number;
  slideInX?: number;
};

export const BlueprintCamera: React.FC<BlueprintCameraProps> = ({
  children,
  durationInFrames,
  fromScale = 0.99,
  toScale = 1.025,
  fromX = 0,
  toX = 0,
  fromY = 0,
  toY = 0,
  transitionFrames = 14,
  slideInX = 28,
}) => {
  const frame = useCurrentFrame();

  // Movimiento continuo muy sutil durante toda la escena (nunca 100% estático)
  const motionProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.8, 0.25, 1),
  });

  // Entrada slide/zoom corta y seca de ingeniería (12-15 frames)
  const enterProgress = interpolate(frame, [0, transitionFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const exitProgress = interpolate(
    frame,
    [Math.max(transitionFrames, durationInFrames - transitionFrames), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 1, 1),
    }
  );

  const scale =
    interpolate(motionProgress, [0, 1], [fromScale, toScale]) +
    interpolate(enterProgress, [0, 1], [0.025, 0]);

  const tx =
    interpolate(motionProgress, [0, 1], [fromX, toX]) +
    interpolate(enterProgress, [0, 1], [slideInX, 0]);

  const ty = interpolate(motionProgress, [0, 1], [fromY, toY]);

  const opacity = Math.min(enterProgress, exitProgress);

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
        transformOrigin: "50% 48%",
        willChange: "transform, opacity",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
