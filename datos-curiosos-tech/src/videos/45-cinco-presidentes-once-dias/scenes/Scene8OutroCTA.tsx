import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  CincoPresidentesStage,
  CRONICAS_ARG_PALETTE,
} from "../components/CincoPresidentesStage";
import {
  CINCO_PRESIDENTES_OUTRO_SUBTITLES,
  CINCO_PRESIDENTES_SCENES,
} from "../script";

export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = CINCO_PRESIDENTES_SCENES.scene8OutroCTA;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 24, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: CRONICAS_ARG_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <CincoPresidentesStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={CINCO_PRESIDENTES_OUTRO_SUBTITLES}
          transitionIn="cut"
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
