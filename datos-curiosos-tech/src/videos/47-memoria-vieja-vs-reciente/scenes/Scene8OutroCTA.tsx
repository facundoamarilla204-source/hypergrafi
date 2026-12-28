import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { MEMORIA_PALETTE, MemoriaStage } from "../components/MemoriaStage";
import {
  MEMORIA_VIEJA_OUTRO_SUBTITLES,
  MEMORIA_VIEJA_SCENES,
} from "../script";

// "Seguime" empieza en 3840f global (scene8 from 3631 => local 209f)
const CTA_START_LOCAL = 209;

export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = MEMORIA_VIEJA_SCENES.scene8OutroCTA;

  return (
    <AbsoluteFill style={{ backgroundColor: MEMORIA_PALETTE.bgWarm }}>
      {frame < CTA_START_LOCAL ? (
        <MemoriaStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={CTA_START_LOCAL}
          subtitles={MEMORIA_VIEJA_OUTRO_SUBTITLES}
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
