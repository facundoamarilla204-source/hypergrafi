import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CABEZAS_PALETTE, CabezasStage } from "../components/CabezasStage";
import { CABEZAS_SCENES, CABEZAS_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = CABEZAS_SCENES.scene7CierreDebate;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 26, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: CABEZAS_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <CabezasStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={CABEZAS_SUBTITLES.scene7CierreDebate}
          transitionIn="cut"
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
