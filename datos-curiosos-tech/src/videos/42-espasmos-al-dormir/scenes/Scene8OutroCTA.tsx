import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { ESPASMOS_PALETTE, EspasmosStage } from "../components/EspasmosStage";
import {
  ESPASMOS_CONFIG,
  ESPASMOS_CTA_START_LOCAL,
  ESPASMOS_OUTRO_SUBTITLES,
  ESPASMOS_SCENES,
} from "../script";

const CTA_START_LOCAL = ESPASMOS_CTA_START_LOCAL;

export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = ESPASMOS_SCENES.scene8OutroCTA;

  return (
    <AbsoluteFill style={{ backgroundColor: ESPASMOS_PALETTE.bgNight }}>
      {frame < CTA_START_LOCAL ? (
        <EspasmosStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={CTA_START_LOCAL}
          subtitles={ESPASMOS_OUTRO_SUBTITLES}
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
            src={staticFile(ESPASMOS_CONFIG.cartoonVideoSrc)}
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
