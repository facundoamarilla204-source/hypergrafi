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
import { AVIONES_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import {
  AVIONES_CURVA_SCENES,
  AVIONES_OUTRO_QUESTION_SUBTITLES,
} from "../script";
import { EarthGlobe25D } from "../svg/AvionesCurvaIllustrations";

const CTA_START_LOCAL_FRAME = 122; // "Seguime para más datos." empieza en 2976f (s7=2852 -> +124f)

export const Scene7FullBleedOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = AVIONES_CURVA_SCENES.scene7OutroCTA.durationInFrames;

  const badgePop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const zoomOutScale = interpolate(frame, [0, 36], [1.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: AVIONES_PALETTE.bgDeep }}>
      {/* Parte 1 (0f -> 122f): Pregunta al público sobre el globo girando */}
      {frame < CTA_START_LOCAL_FRAME ? (
        <FullBleedStage
          subtitles={AVIONES_OUTRO_QUESTION_SUBTITLES}
          durationInFrames={CTA_START_LOCAL_FRAME}
          transitionIn="zoom"
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 52%, #0F2342 0%, #070E1C 62%, #040812 100%)",
              transform: `scale(${zoomOutScale})`,
            }}
          />

          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <EarthGlobe25D cx={540} cy={1040} radius={310} spinOffset={frame * 1.1} />
          </svg>

          <div
            style={{
              position: "absolute",
              bottom: 320,
              left: "50%",
              transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.78, 1])})`,
              opacity: badgePop,
              padding: "22px 42px",
              borderRadius: 28,
              backgroundColor: "rgba(11, 18, 32, 0.92)",
              border: `3.5px solid ${AVIONES_PALETTE.cyanRoute}`,
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              boxShadow: "0 0 38px rgba(56, 189, 248, 0.45)",
              whiteSpace: "nowrap",
            }}
          >
            Contame abajo 👇✈️
          </div>
        </FullBleedStage>
      ) : null}

      {/* Parte 2 (122f -> 268f): BrandOutroCTA limpio sincronizado con "Seguime para más datos." */}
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
