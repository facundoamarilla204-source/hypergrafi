import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { ARBOLES_PALETTE, ArbolesStage } from "../components/ArbolesStage";
import {
  ARBOLES_SENALES_CONFIG,
  ARBOLES_SENALES_CTA_START_LOCAL,
  ARBOLES_SENALES_OUTRO_SUBTITLES,
  ARBOLES_SENALES_SCENES,
} from "../script";

const CTA_START_LOCAL = ARBOLES_SENALES_CTA_START_LOCAL;

export const Scene7OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = ARBOLES_SENALES_SCENES.scene7OutroCTA;

  return (
    <AbsoluteFill style={{ backgroundColor: ARBOLES_PALETTE.bgDark }}>
      {frame < CTA_START_LOCAL ? (
        <ArbolesStage
          videoStartSec={sc.videoStartSec}
          videoEndSec={sc.videoEndSec}
          durationInFrames={CTA_START_LOCAL}
          subtitles={ARBOLES_SENALES_OUTRO_SUBTITLES}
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
            src={staticFile(ARBOLES_SENALES_CONFIG.cartoonVideoSrc)}
            startFrom={Math.round(44 * fps)}
            endAt={Math.round(49 * fps)}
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
