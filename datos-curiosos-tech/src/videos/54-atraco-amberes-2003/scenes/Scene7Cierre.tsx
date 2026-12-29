import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  ATRACO_AMBERES_PALETTE,
  AtracoAmberesStage,
} from "../components/AtracoAmberesStage";
import { ATRACO_AMBERES_SCENES, ATRACO_AMBERES_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = ATRACO_AMBERES_SCENES.scene7DiamantesCierre;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 28, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: ATRACO_AMBERES_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <AtracoAmberesStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={ATRACO_AMBERES_SUBTITLES.scene7DiamantesCierre}
          transitionIn="cut"
          badge={{
            text: "US$ 100M NUNCA RECUPERADOS",
            accentColor: ATRACO_AMBERES_PALETTE.slate,
            top: 430,
            appearAtFrame: 70,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
