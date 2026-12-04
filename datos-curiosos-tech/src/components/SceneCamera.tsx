import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { CameraKeyframe } from "../types/script";

type SceneCameraProps = {
  children: React.ReactNode;
  camera: CameraKeyframe;
  durationInFrames: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  enableMicroDrift?: boolean;
};

export const SceneCamera: React.FC<SceneCameraProps> = ({
  children,
  camera,
  durationInFrames,
  fadeInFrames = 16,
  fadeOutFrames = 16,
  enableMicroDrift = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Entrada cinemática con leve punch-in amortiguado
  const entryScaleOffset = interpolate(frame, [0, fadeInFrames + 8], [0.04, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const baseScale = interpolate(progress, [0, 1], [camera.fromScale, camera.toScale]);
  const baseX = interpolate(progress, [0, 1], [camera.fromX, camera.toX]);
  const baseY = interpolate(progress, [0, 1], [camera.fromY, camera.toY]);

  const driftX = enableMicroDrift ? Math.sin((frame / fps) * 0.85) * 4.5 : 0;
  const driftY = enableMicroDrift ? Math.cos((frame / fps) * 0.65) * 3.5 : 0;
  const rotate = camera.rotateDeg
    ? interpolate(progress, [0, 1], [-camera.rotateDeg * 0.5, camera.rotateDeg * 0.5])
    : 0;

  const opacityIn = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const opacityOut = interpolate(
    frame,
    [Math.max(fadeInFrames, durationInFrames - fadeOutFrames), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  const combinedOpacity = Math.min(opacityIn, opacityOut);

  return (
    <AbsoluteFill
      style={{
        opacity: combinedOpacity,
        transform: `translate3d(${baseX + driftX}px, ${baseY + driftY}px, 0) scale(${
          baseScale + entryScaleOffset
        }) rotate(${rotate}deg)`,
        transformOrigin: "50% 52%",
        willChange: "transform, opacity",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
