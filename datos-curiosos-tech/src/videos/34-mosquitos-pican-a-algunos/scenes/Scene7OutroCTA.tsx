import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BrandOutroCTA } from "../../../components";
import { FullBleedStage, MOSQUITO_PALETTE } from "../components/FullBleedStage";
import {
  MOSQUITOS_OUTRO_QUESTION_SUBTITLES,
  MOSQUITOS_SCENES,
} from "../script";
import { MosquitoSvg, PatioNocturnoBackdrop } from "../svg/MosquitoIllustrations";

// "Seguime para más datos." empieza en 3346f global (scene7 from 3145 => local 201f)
const CTA_START_LOCAL_FRAME = 198;

export const Scene7OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = MOSQUITOS_SCENES.scene7OutroCTA.durationInFrames;

  // Mosquito alejándose suavemente hacia arriba y la derecha
  const flyX = interpolate(frame, [0, CTA_START_LOCAL_FRAME], [520, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flyY = interpolate(frame, [0, CTA_START_LOCAL_FRAME], [1020, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flyScale = interpolate(frame, [0, CTA_START_LOCAL_FRAME], [1.45, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: MOSQUITO_PALETTE.bgDeep }}>
      {frame < CTA_START_LOCAL_FRAME ? (
        <FullBleedStage
          subtitles={MOSQUITOS_OUTRO_QUESTION_SUBTITLES}
          durationInFrames={CTA_START_LOCAL_FRAME}
          transitionIn="zoomOut"
        >
          <PatioNocturnoBackdrop animFrame={frame} blurAmount={7} />

          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0 }}
          >
            <MosquitoSvg
              x={flyX}
              y={flyY + Math.sin(frame * 0.1) * 18}
              scale={flyScale}
              rotation={-16}
              animFrame={frame}
              glowColor={MOSQUITO_PALETTE.mintBacteria}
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
