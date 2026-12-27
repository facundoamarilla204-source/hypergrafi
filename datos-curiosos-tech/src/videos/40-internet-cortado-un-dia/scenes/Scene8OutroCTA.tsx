import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { INTERNET_PALETTE, InternetStage } from "../components/InternetStage";
import {
  INTERNET_CORTADO_CONFIG,
  INTERNET_CORTADO_CTA_START_LOCAL,
  INTERNET_CORTADO_OUTRO_SUBTITLES,
  INTERNET_CORTADO_SCENES,
} from "../script";

const CTA_START_LOCAL = INTERNET_CORTADO_CTA_START_LOCAL;

export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = INTERNET_CORTADO_SCENES.scene8OutroCTA;

  return (
    <AbsoluteFill style={{ backgroundColor: INTERNET_PALETTE.bgDark }}>
      {frame < CTA_START_LOCAL ? (
        <InternetStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={CTA_START_LOCAL}
          subtitles={INTERNET_CORTADO_OUTRO_SUBTITLES}
          transitionIn="cut"
        />
      ) : null}

      <Sequence
        from={CTA_START_LOCAL}
        durationInFrames={sc.durationInFrames - CTA_START_LOCAL}
        name="BrandOutroCTA"
      >
        <AbsoluteFill>
          {/* Fondo cartoon con el router brillando en verde detrás del cierre CTA */}
          <OffthreadVideo
            src={staticFile(INTERNET_CORTADO_CONFIG.cartoonVideoSrc)}
            startFrom={Math.round(52 * fps)}
            endAt={Math.round(56 * fps)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.36,
              filter: "saturate(1.2)",
            }}
          />
          <AbsoluteFill style={{ opacity: 0.92 }}>
            <BrandOutroCTA
              label="Seguime para más datos"
              durationInFrames={sc.durationInFrames - CTA_START_LOCAL}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
