import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AMIA_PALETTE, AmiaStage } from "../components/AmiaStage";
import { AMIA_SCENES, AMIA_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = AMIA_SCENES.scene7CierreJusticia;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 28, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: AMIA_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <AmiaStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={AMIA_SUBTITLES.scene7CierreJusticia}
          transitionIn="cut"
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
