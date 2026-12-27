import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { SALTO_PALETTE, SaltoTierraStage } from "../components/SaltoTierraStage";
import {
  HUMANOS_SALTAN_CONFIG,
  HUMANOS_SALTAN_CTA_START_LOCAL,
  HUMANOS_SALTAN_OUTRO_SUBTITLES,
  HUMANOS_SALTAN_SCENES,
} from "../script";

const CTA_START_LOCAL = HUMANOS_SALTAN_CTA_START_LOCAL;

export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = HUMANOS_SALTAN_SCENES.scene8OutroCTA;

  return (
    <AbsoluteFill style={{ backgroundColor: SALTO_PALETTE.bgSpace }}>
      {frame < CTA_START_LOCAL ? (
        <SaltoTierraStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={CTA_START_LOCAL}
          subtitles={HUMANOS_SALTAN_OUTRO_SUBTITLES}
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
            src={staticFile(HUMANOS_SALTAN_CONFIG.cartoonVideoSrc)}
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
