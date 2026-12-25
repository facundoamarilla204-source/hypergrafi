import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { FullBleedStage, FUEGOS_PALETTE } from "../components/FullBleedStage";
import {
  FUEGOS_OUTRO_QUESTION_SUBTITLES,
  FUEGOS_SCENES,
} from "../script";
import {
  FireworkBurstSvg,
  GoldenFallingSparksSvg,
  NightCitySkyBackdrop,
} from "../svg/FireworksIllustrations";

// "Seguime para más datos." empieza en 3149f global (scene7 from 2970 => local 179f)
const CTA_START_LOCAL_FRAME = 175;

export const Scene7OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = FUEGOS_SCENES.scene7OutroCTA.durationInFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: FUEGOS_PALETTE.bgNightDeep }}>
      {frame < CTA_START_LOCAL_FRAME ? (
        <FullBleedStage
          subtitles={FUEGOS_OUTRO_QUESTION_SUBTITLES}
          durationInFrames={CTA_START_LOCAL_FRAME}
          transitionIn="zoomOut"
        >
          <NightCitySkyBackdrop
            animFrame={frame}
            skyTintColor={FUEGOS_PALETTE.sodiumGold}
            skyTintOpacity={0.22}
            blurAmount={5}
          />

          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0, opacity: 0.78 }}
          >
            <FireworkBurstSvg
              cx={300}
              cy={840}
              color={FUEGOS_PALETTE.copperBlue}
              secondaryColor={FUEGOS_PALETTE.copperLight}
              startFrame={0}
              burstFrame={25}
              animFrame={frame}
              radius={250}
              rayCount={24}
              seed={71}
            />
            <FireworkBurstSvg
              cx={780}
              cy={920}
              color={FUEGOS_PALETTE.sodiumGold}
              secondaryColor={FUEGOS_PALETTE.sodiumLight}
              startFrame={20}
              burstFrame={62}
              animFrame={frame}
              radius={260}
              rayCount={24}
              seed={72}
            />
          </svg>

          <GoldenFallingSparksSvg animFrame={frame} opacity={0.95} />
        </FullBleedStage>
      ) : null}

      <Sequence
        from={CTA_START_LOCAL_FRAME}
        durationInFrames={duration - CTA_START_LOCAL_FRAME}
        name="BrandOutroCTA"
      >
        <AbsoluteFill>
          <BrandOutroCTA
            label="Seguime para más datos"
            durationInFrames={duration - CTA_START_LOCAL_FRAME}
          />
          {/* Chispas doradas cayendo lentamente sobre el cierre */}
          <GoldenFallingSparksSvg animFrame={frame} opacity={0.85} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
