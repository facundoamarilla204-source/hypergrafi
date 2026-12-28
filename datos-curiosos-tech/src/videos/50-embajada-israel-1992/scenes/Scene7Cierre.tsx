import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EMBAJADA_PALETTE, EmbajadaStage } from "../components/EmbajadaStage";
import { EMBAJADA_SCENES, EMBAJADA_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = EMBAJADA_SCENES.scene7CierreDeuda;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 28, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: EMBAJADA_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <EmbajadaStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={EMBAJADA_SUBTITLES.scene7CierreDeuda}
          transitionIn="cut"
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
