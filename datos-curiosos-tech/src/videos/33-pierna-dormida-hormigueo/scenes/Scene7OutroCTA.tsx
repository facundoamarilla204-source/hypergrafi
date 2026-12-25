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
import { FullBleedStage, NERVE_PALETTE } from "../components/FullBleedStage";
import {
  PIERNA_DORMIDA_SCENES,
  PIERNA_OUTRO_QUESTION_SUBTITLES,
} from "../script";
import {
  BrainNodeSvg,
  NeuralNetworkBackdrop,
} from "../svg/NerveIllustrations";

// "Seguime para más datos." empieza en 2765f (scene7 from 2592 => local 173f)
const CTA_START_LOCAL_FRAME = 171;

export const Scene7OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = PIERNA_DORMIDA_SCENES.scene7OutroCTA.durationInFrames;

  const badgePop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 14, stiffness: 205, mass: 0.68 },
  });

  const smoothPulses = [0, 0.25, 0.5, 0.75];

  return (
    <AbsoluteFill style={{ backgroundColor: NERVE_PALETTE.bgDeep }}>
      {/* Parte 1 (0f -> 171f): Zoom-out con señales nerviosas fluyendo suaves en verde menta (#34D399) */}
      {frame < CTA_START_LOCAL_FRAME ? (
        <FullBleedStage
          subtitles={PIERNA_OUTRO_QUESTION_SUBTITLES}
          durationInFrames={CTA_START_LOCAL_FRAME}
          transitionIn="zoomOut"
        >
          <NeuralNetworkBackdrop
            animFrame={frame}
            accentColor={NERVE_PALETTE.mintRecovery}
          />

          <svg
            viewBox="0 0 1080 1920"
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Cable nervioso en calma verde menta */}
            <rect
              x="460"
              y="660"
              width="160"
              height="1050"
              rx="80"
              fill="rgba(52, 211, 153, 0.12)"
              stroke={NERVE_PALETTE.mintRecovery}
              strokeWidth="5"
              style={{
                filter: "drop-shadow(0 0 28px rgba(52, 211, 153, 0.4))",
              }}
            />

            {smoothPulses.map((offset, idx) => {
              const t = ((frame * 0.014 + offset) % 1);
              const y = interpolate(t, [0, 1], [1660, 720]);
              return (
                <g key={idx}>
                  <line
                    x1="540"
                    y1={y + 38}
                    x2="540"
                    y2={y - 24}
                    stroke={NERVE_PALETTE.mintLight}
                    strokeWidth="12"
                    strokeLinecap="round"
                    style={{
                      filter: "drop-shadow(0 0 16px rgba(52, 211, 153, 0.95))",
                    }}
                  />
                  <circle cx="540" cy={y - 24} r="9" fill="#ECFDF5" />
                </g>
              );
            })}

            <BrainNodeSvg
              cx={540}
              cy={625}
              scale={1.06}
              color={NERVE_PALETTE.mintRecovery}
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
              padding: "20px 44px",
              borderRadius: 28,
              backgroundColor: "rgba(11, 24, 28, 0.92)",
              border: `3.5px solid ${NERVE_PALETTE.mintRecovery}`,
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              boxShadow: "0 0 38px rgba(52, 211, 153, 0.45)",
              whiteSpace: "nowrap",
              zIndex: 22,
            }}
          >
            Señal recuperada
          </div>
        </FullBleedStage>
      ) : null}

      {/* Parte 2 (171f -> 378f): BrandOutroCTA limpio sobre el fondo full-bleed */}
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
