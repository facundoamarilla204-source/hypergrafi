import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { SONAS_PALETTE, SonasCaesStage } from "../components/SonasCaesStage";
import {
  SONAS_CAES_CONFIG,
  SONAS_CAES_CTA_START_LOCAL,
  SONAS_CAES_OUTRO_SUBTITLES,
  SONAS_CAES_SCENES,
} from "../script";

const CTA_START_LOCAL = SONAS_CAES_CTA_START_LOCAL;

export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = SONAS_CAES_SCENES.scene8OutroCTA;

  return (
    <AbsoluteFill style={{ backgroundColor: SONAS_PALETTE.bgNight }}>
      {frame < CTA_START_LOCAL ? (
        <SonasCaesStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={CTA_START_LOCAL}
          subtitles={SONAS_CAES_OUTRO_SUBTITLES}
          transitionIn="cut"
        />
      ) : null}

      <Sequence
        from={CTA_START_LOCAL}
        durationInFrames={sc.durationInFrames - CTA_START_LOCAL}
        name="BrandOutroCTA"
      >
        <AbsoluteFill>
          <OffthreadVideo
            src={staticFile(SONAS_CAES_CONFIG.cartoonVideoSrc)}
            startFrom={Math.round(51 * fps)}
            endAt={Math.round(56 * fps)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.36,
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
