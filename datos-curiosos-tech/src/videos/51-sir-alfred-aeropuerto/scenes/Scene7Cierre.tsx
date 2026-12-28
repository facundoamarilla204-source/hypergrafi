import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SIR_ALFRED_PALETTE, SirAlfredStage } from "../components/SirAlfredStage";
import { SIR_ALFRED_SCENES, SIR_ALFRED_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = SIR_ALFRED_SCENES.scene7RegresoCierre;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 28, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: SIR_ALFRED_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <SirAlfredStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={SIR_ALFRED_SUBTITLES.scene7RegresoCierre}
          transitionIn="cut"
          badge={{
            text: "12 NOV 2022 · TERMINAL 1",
            accentColor: SIR_ALFRED_PALETTE.slate,
            top: 430,
            appearAtFrame: 120,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
