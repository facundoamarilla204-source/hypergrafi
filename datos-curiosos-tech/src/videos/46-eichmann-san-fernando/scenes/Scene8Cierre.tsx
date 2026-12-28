import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EICHMANN_PALETTE, EichmannStage } from "../components/EichmannStage";
import { EICHMANN_SCENES, EICHMANN_SUBTITLES } from "../script";

export const Scene8Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = EICHMANN_SCENES.scene8CierreBarrio;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 26, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: EICHMANN_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <EichmannStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={EICHMANN_SUBTITLES.scene8CierreBarrio}
          transitionIn="cut"
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
