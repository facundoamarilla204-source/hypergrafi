import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  CAMISETAS_MUNDIAL_PALETTE,
  CamisetasMundialStage,
} from "../components/CamisetasMundialStage";
import { CAMISETAS_MUNDIAL_SCENES, CAMISETAS_MUNDIAL_SUBTITLES } from "../script";

export const Scene7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = CAMISETAS_MUNDIAL_SCENES.scene7ReliquiaCierre;

  const fadeOut = interpolate(
    frame,
    [sc.durationInFrames - 28, sc.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: CAMISETAS_MUNDIAL_PALETTE.bgNight }}>
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <CamisetasMundialStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={sc.durationInFrames}
          subtitles={CAMISETAS_MUNDIAL_SUBTITLES.scene7ReliquiaCierre}
          transitionIn="cut"
          badge={{
            text: "SUBASTADA EN +US$ 9 MILLONES",
            accentColor: CAMISETAS_MUNDIAL_PALETTE.goldSun,
            top: 430,
            appearAtFrame: 70,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
