import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { BrandOutroCTA } from "../../../components";
import {
  SnowOverlay,
  TREGUA_PALETTE,
} from "../../38-tregua-navidad-1914-p1/components/TreguaStage";
import { TreguaP2Stage } from "../components/TreguaP2Stage";
import {
  TREGUA_P2_OUTRO_SUBTITLES,
  TREGUA_P2_SCENES,
} from "../script";

// "Seguime" empieza en 3816f global (scene8 from 3670 => local 146f)
const CTA_START_LOCAL = 146;

export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = TREGUA_P2_SCENES.scene8OutroCTA;

  return (
    <AbsoluteFill style={{ backgroundColor: TREGUA_PALETTE.bgNight }}>
      {frame < CTA_START_LOCAL ? (
        <TreguaP2Stage
          previewImageSrc={sc.previewImageSrc}
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={CTA_START_LOCAL}
          subtitles={TREGUA_P2_OUTRO_SUBTITLES}
          transitionIn="cut"
          kenBurns="in"
          snowDensity={28}
        />
      ) : null}

      <Sequence
        from={CTA_START_LOCAL}
        durationInFrames={sc.durationInFrames - CTA_START_LOCAL}
        name="BrandOutroCTA"
      >
        <AbsoluteFill>
          <BrandOutroCTA
            label="Seguime para más datos"
            durationInFrames={sc.durationInFrames - CTA_START_LOCAL}
          />
          <SnowOverlay frame={frame} density={26} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
