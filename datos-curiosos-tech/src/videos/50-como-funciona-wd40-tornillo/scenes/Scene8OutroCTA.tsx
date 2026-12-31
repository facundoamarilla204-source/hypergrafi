import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BrandOutroCTA } from "../../../components";
import {
  CutawayBoltThreads,
  TechnicalGridBackdrop,
  TechnicalStage,
  TechnicalSvgDefs,
  WD40_PALETTE,
} from "../components/TechnicalStage";
import {
  WD40_CTA_START_LOCAL,
  WD40_OUTRO_SUBTITLES,
  WD40_SCENES,
} from "../script";

/**
 * ESCENA 8 (Párrafo 8):
 * Pregunta final sobre el tornillo destrabado limpio + cierre reutilizando
 * components/BrandOutroCTA.tsx ("Seguime para más datos") sobre fondo grafito técnico.
 */
export const Scene8OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = WD40_SCENES.scene8OutroCTA;

  const gentleFloat = Math.sin(frame * 0.08) * 8;
  const sheen = interpolate(frame, [0, WD40_CTA_START_LOCAL], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: WD40_PALETTE.bgGraphite }}>
      {frame < WD40_CTA_START_LOCAL ? (
        <TechnicalStage
          durationInFrames={WD40_CTA_START_LOCAL}
          subtitles={WD40_OUTRO_SUBTITLES}
          transitionIn="zoomOut"
          sectionTag="08 · ¿TE PASÓ?"
        >
          <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            <TechnicalSvgDefs prefix="s8" />
            <TechnicalGridBackdrop prefix="s8" />
            <g transform={`translate(0, ${60 + gentleFloat})`}>
              <CutawayBoltThreads
                prefix="s8"
                rustLevel={0.05}
                fluidProgress={1}
                cleanSheen={sheen}
              />
            </g>
          </svg>
        </TechnicalStage>
      ) : null}

      <Sequence
        from={WD40_CTA_START_LOCAL}
        durationInFrames={sc.durationInFrames - WD40_CTA_START_LOCAL}
        name="BrandOutroCTA"
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={sc.durationInFrames - WD40_CTA_START_LOCAL}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
