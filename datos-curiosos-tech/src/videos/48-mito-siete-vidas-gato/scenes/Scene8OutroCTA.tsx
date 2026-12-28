import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { GATO_PALETTE, GatoStage } from "../components/GatoStage";
import {
  GATO_VIDAS_OUTRO_SUBTITLES,
  GATO_VIDAS_SCENES,
} from "../script";

// "Seguime" empieza en 3437f global (scene8 from 3246 => local 191f)
const CTA_START_LOCAL = 191;

export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = GATO_VIDAS_SCENES.scene8OutroCTA;

  return (
    <AbsoluteFill style={{ backgroundColor: GATO_PALETTE.bgWarm }}>
      {frame < CTA_START_LOCAL ? (
        <GatoStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={CTA_START_LOCAL}
          subtitles={GATO_VIDAS_OUTRO_SUBTITLES}
          transitionIn="cut"
        />
      ) : null}

      <Sequence
        from={CTA_START_LOCAL}
        durationInFrames={sc.durationInFrames - CTA_START_LOCAL}
        name="BrandOutroCTA"
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={sc.durationInFrames - CTA_START_LOCAL}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
