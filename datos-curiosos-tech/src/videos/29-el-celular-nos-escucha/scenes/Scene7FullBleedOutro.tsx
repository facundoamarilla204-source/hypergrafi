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
import { CELULAR_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import {
  CELULAR_ESCUCHA_OUTRO_QUESTION_SUBTITLES,
  CELULAR_ESCUCHA_SCENES,
} from "../script";

const CTA_START_LOCAL_FRAME = 166; // "Seguime para más datos." empieza en 3067f (s7=2896 -> +171f)

export const Scene7FullBleedOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = CELULAR_ESCUCHA_SCENES.scene7OutroCTA.durationInFrames;

  const badgePop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const zoomOutScale = interpolate(frame, [0, 38], [1.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: CELULAR_PALETTE.bgDeep }}>
      {/* Parte 1 (0f -> 166f): Pregunta al público con subtítulos y red de datos detrás */}
      {frame < CTA_START_LOCAL_FRAME ? (
        <FullBleedStage
          subtitles={CELULAR_ESCUCHA_OUTRO_QUESTION_SUBTITLES}
          durationInFrames={CTA_START_LOCAL_FRAME}
          transitionIn="zoom"
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 50%, #102A3A 0%, #0B1220 62%, #070C17 100%)",
              transform: `scale(${zoomOutScale})`,
            }}
          />

          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            opacity={0.55}
          >
            {[
              [160, 460, 540, 1020],
              [920, 480, 540, 1020],
              [190, 1520, 540, 1020],
              [890, 1480, 540, 1020],
            ].map(([x1, y1, x2, y2], idx) => (
              <g key={idx}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={
                    idx % 2 === 0
                      ? CELULAR_PALETTE.cyanGps
                      : CELULAR_PALETTE.mintAlgo
                  }
                  strokeWidth="4"
                  strokeDasharray="16 14"
                  strokeDashoffset={-(frame * 3)}
                />
                <circle
                  cx={x1}
                  cy={y1}
                  r="14"
                  fill={
                    idx % 2 === 0
                      ? CELULAR_PALETTE.cyanGps
                      : CELULAR_PALETTE.mintAlgo
                  }
                />
              </g>
            ))}
          </svg>

          <div
            style={{
              position: "absolute",
              top: 900,
              left: "50%",
              transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.78, 1])})`,
              opacity: badgePop,
              padding: "24px 44px",
              borderRadius: 30,
              backgroundColor: "rgba(11, 18, 32, 0.92)",
              border: `3.5px solid ${CELULAR_PALETTE.cyanGps}`,
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 42,
              fontWeight: 900,
              boxShadow: "0 0 40px rgba(56, 189, 248, 0.45)",
              whiteSpace: "nowrap",
            }}
          >
            Contame abajo 👇💬
          </div>
        </FullBleedStage>
      ) : null}

      {/* Parte 2 (166f -> 304f): BrandOutroCTA limpio sincronizado con "Seguime para más datos." */}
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
