import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { DB_COOPER_PALETTE, DbCooperStage } from "../components/DbCooperStage";
import { DB_COOPER_SCENES, DB_COOPER_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = DB_COOPER_SCENES.scene7CasoNorjakCierre;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 28, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: DB_COOPER_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <DbCooperStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={DB_COOPER_SUBTITLES.scene7CasoNorjakCierre}
          transitionIn="cut"
          badge={{
            text: "2016 · CASO NORJAK CERRADO",
            accentColor: DB_COOPER_PALETTE.slate,
            top: 430,
            appearAtFrame: 90,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
