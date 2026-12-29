import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  FRANK_ABAGNALE_PALETTE,
  FrankAbagnaleStage,
} from "../components/FrankAbagnaleStage";
import { FRANK_ABAGNALE_SCENES, FRANK_ABAGNALE_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = FRANK_ABAGNALE_SCENES.scene7ConsultorCierre;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 28, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: FRANK_ABAGNALE_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <FrankAbagnaleStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={FRANK_ABAGNALE_SUBTITLES.scene7ConsultorCierre}
          transitionIn="cut"
          badge={{
            text: "MITO VS. ARCHIVOS REALES",
            accentColor: FRANK_ABAGNALE_PALETTE.slate,
            top: 430,
            appearAtFrame: 70,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
