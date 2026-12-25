import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { BrandOutroCTA } from "../../../components";
import {
  SnowOverlay,
  TREGUA_PALETTE,
  TreguaStage,
} from "../components/TreguaStage";
import {
  TREGUA_P1_OUTRO_SUBTITLES,
  TREGUA_P1_SCENES,
} from "../script";

// "Mirá" empieza en 3710f global (scene8 from 3305 => local 405f)
const CTA_START_LOCAL = 405;

export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = TREGUA_P1_SCENES.scene8CaraACaraCTA;

  return (
    <AbsoluteFill style={{ backgroundColor: TREGUA_PALETTE.bgNight }}>
      {frame < CTA_START_LOCAL ? (
        <TreguaStage
          previewImageSrc={sc.previewImageSrc}
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={CTA_START_LOCAL}
          subtitles={TREGUA_P1_OUTRO_SUBTITLES}
          transitionIn="cut"
          kenBurns="in"
          badge={{
            text: "Parte 2 en el perfil →",
            accentColor: "#B91C1C",
            top: 1580,
            appearAtFrame: 195,
          }}
        />
      ) : null}

      <Sequence
        from={CTA_START_LOCAL}
        durationInFrames={sc.durationInFrames - CTA_START_LOCAL}
        name="BrandOutroCTA"
      >
        <AbsoluteFill>
          <BrandOutroCTA
            label="Parte 2 en el perfil →"
            durationInFrames={sc.durationInFrames - CTA_START_LOCAL}
          />
          <SnowOverlay frame={frame} density={22} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
