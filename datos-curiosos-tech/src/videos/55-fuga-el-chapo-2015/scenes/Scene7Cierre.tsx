import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  FUGA_ALTIPLANO_PALETTE,
  FugaAltiplanoStage,
} from "../components/FugaAltiplanoStage";
import { FUGA_ALTIPLANO_SCENES, FUGA_ALTIPLANO_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = FUGA_ALTIPLANO_SCENES.scene7RecapturaCierre;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 28, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: FUGA_ALTIPLANO_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <FugaAltiplanoStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={FUGA_ALTIPLANO_SUBTITLES.scene7RecapturaCierre}
          transitionIn="cut"
          badge={{
            text: "8 ENE 2016 · RECAPTURA Y EXTRADICIÓN",
            accentColor: FUGA_ALTIPLANO_PALETTE.slate,
            top: 430,
            appearAtFrame: 70,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
