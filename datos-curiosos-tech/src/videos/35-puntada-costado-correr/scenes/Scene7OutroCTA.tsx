import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { FullBleedStage, PUNTADA_PALETTE } from "../components/FullBleedStage";
import {
  PUNTADA_OUTRO_QUESTION_SUBTITLES,
  PUNTADA_SCENES,
} from "../script";
import { PlazaAtardecerBackdrop, RunnerSvg } from "../svg/PuntadaIllustrations";

// "Seguime para más datos." empieza en 3355f global (scene7 from 3135 => local 220f)
const CTA_START_LOCAL_FRAME = 216;

export const Scene7OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = PUNTADA_SCENES.scene7OutroCTA.durationInFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: PUNTADA_PALETTE.bgDeep }}>
      {frame < CTA_START_LOCAL_FRAME ? (
        <FullBleedStage
          subtitles={PUNTADA_OUTRO_QUESTION_SUBTITLES}
          durationInFrames={CTA_START_LOCAL_FRAME}
          transitionIn="zoomOut"
        >
          <PlazaAtardecerBackdrop animFrame={frame} blurAmount={7} />

          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0, opacity: 0.78 }}
          >
            <RunnerSvg
              x={540}
              y={1210}
              scale={1.2}
              animFrame={frame}
              state="calm"
            />
          </svg>
        </FullBleedStage>
      ) : null}

      <Sequence
        from={CTA_START_LOCAL_FRAME}
        durationInFrames={duration - CTA_START_LOCAL_FRAME}
        name="BrandOutroCTA"
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={duration - CTA_START_LOCAL_FRAME}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
