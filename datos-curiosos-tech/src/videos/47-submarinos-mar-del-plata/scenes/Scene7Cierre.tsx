import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SUBMARINOS_PALETTE, SubmarinosStage } from "../components/SubmarinosStage";
import { SUBMARINOS_SCENES, SUBMARINOS_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = SUBMARINOS_SCENES.scene7CierreMisterio;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 26, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: SUBMARINOS_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <SubmarinosStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={SUBMARINOS_SUBTITLES.scene7CierreMisterio}
          transitionIn="cut"
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
