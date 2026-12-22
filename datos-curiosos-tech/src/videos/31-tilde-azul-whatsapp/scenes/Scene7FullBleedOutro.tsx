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
import { FullBleedStage, TILDE_PALETTE } from "../components/FullBleedStage";
import {
  TILDE_AZUL_SCENES,
  TILDE_OUTRO_QUESTION_SUBTITLES,
} from "../script";

const CTA_START_LOCAL_FRAME = 165; // "Seguime para más datos." empieza en 2894f (s7=2727 -> +167f)

export const Scene7FullBleedOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = TILDE_AZUL_SCENES.scene7OutroCTA.durationInFrames;

  const badgePop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const ticksFade = interpolate(frame, [0, 155], [0.5, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: TILDE_PALETTE.bgDeep }}>
      {/* Parte 1 (0f -> 165f): Pregunta al público con dos tildes azules suaves detrás */}
      {frame < CTA_START_LOCAL_FRAME ? (
        <FullBleedStage
          subtitles={TILDE_OUTRO_QUESTION_SUBTITLES}
          durationInFrames={CTA_START_LOCAL_FRAME}
          transitionIn="zoom"
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 52%, #112A3E 0%, #0B1220 62%, #070C17 100%)",
            }}
          />

          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            opacity={ticksFade}
          >
            <text
              x="540"
              y="1080"
              textAnchor="middle"
              fill={TILDE_PALETTE.cyanTicks}
              fontSize="320"
              fontWeight="900"
              style={{ filter: "drop-shadow(0 0 36px rgba(56, 189, 248, 0.65))" }}
            >
              ✓✓
            </text>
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
              border: `3.5px solid ${TILDE_PALETTE.cyanTicks}`,
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              boxShadow: "0 0 38px rgba(56, 189, 248, 0.45)",
              whiteSpace: "nowrap",
            }}
          >
            Contame abajo 👇💬
          </div>
        </FullBleedStage>
      ) : null}

      {/* Parte 2 (165f -> 313f): BrandOutroCTA limpio sincronizado con "Seguime para más datos." */}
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
