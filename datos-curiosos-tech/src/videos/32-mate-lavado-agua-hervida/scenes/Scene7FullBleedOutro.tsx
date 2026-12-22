import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandOutroCTA } from "../../../components";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, MATE_PALETTE } from "../components/FullBleedStage";
import {
  MATE_LAVADO_SCENES,
  MATE_OUTRO_QUESTION_SUBTITLES,
} from "../script";
import { MateGourdSvg } from "../svg/MateIllustrations";

const CTA_START_LOCAL_FRAME = 205; // "Seguime para más datos." empieza en 2731f (s7=2524 -> +207f)

export const Scene7FullBleedOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = MATE_LAVADO_SCENES.scene7OutroCTA.durationInFrames;

  const badgePop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: MATE_PALETTE.bgDeep }}>
      {/* Parte 1 (0f -> 205f): Pregunta al público con vapor suave subiendo desde el mate */}
      {frame < CTA_START_LOCAL_FRAME ? (
        <FullBleedStage
          subtitles={MATE_OUTRO_QUESTION_SUBTITLES}
          durationInFrames={CTA_START_LOCAL_FRAME}
          transitionIn="zoom"
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 56%, #142B28 0%, #0B1220 62%, #070C17 100%)",
            }}
          />

          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <MateGourdSvg
              cx={540}
              cy={1180}
              scale={1.25}
              waterColor="#15803D"
              steamIntensity={0.85}
              animFrame={frame}
            />
          </svg>

          <div
            style={{
              position: "absolute",
              bottom: 300,
              left: "50%",
              transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.78, 1])})`,
              opacity: badgePop,
              padding: "22px 42px",
              borderRadius: 28,
              backgroundColor: "rgba(11, 18, 32, 0.92)",
              border: `3.5px solid ${MATE_PALETTE.mintIdeal}`,
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              boxShadow: "0 0 38px rgba(52, 211, 153, 0.45)",
              whiteSpace: "nowrap",
            }}
          >
            Contame abajo 👇🧉
          </div>
        </FullBleedStage>
      ) : null}

      {/* Parte 2 (205f -> 356f): BrandOutroCTA limpio sincronizado con "Seguime para más datos." */}
      <Sequence
        from={CTA_START_LOCAL_FRAME}
        durationInFrames={duration - CTA_START_LOCAL_FRAME}
        name="brand-outro-cta-final"
      >
        <BrandOutroCTA
          label="Seguime para más datos"
          durationInFrames={duration - CTA_START_LOCAL_FRAME}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
