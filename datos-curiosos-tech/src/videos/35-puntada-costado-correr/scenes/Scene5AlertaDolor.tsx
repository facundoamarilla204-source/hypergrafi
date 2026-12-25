import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, PUNTADA_PALETTE } from "../components/FullBleedStage";
import { PUNTADA_SCENES, PUNTADA_SUBTITLES } from "../script";
import { AnatomyBackdrop } from "../svg/PuntadaIllustrations";

export const Scene5AlertaDolor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = PUNTADA_SCENES.scene5AlertaDolor.durationInFrames;

  const painPulse = 0.65 + Math.sin(frame * 0.28) * 0.35;
  const ringProgress = (frame * 0.025) % 1;

  const badgePop = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: { damping: 13, stiffness: 225, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={PUNTADA_SUBTITLES.scene5AlertaDolor}
      durationInFrames={duration}
      transitionIn="zoom"
      shakeIntensity={frame >= 220 && frame <= 320 ? 3.5 : 0}
    >
      <AnatomyBackdrop accentColor={PUNTADA_PALETTE.coralPain} />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Membrana abdominal irritada brillando en coral */}
        <path
          d="M 275 740 Q 255 1060 290 1530 L 790 1530 Q 825 1060 805 740"
          fill="none"
          stroke={PUNTADA_PALETTE.coralPain}
          strokeWidth="12"
          opacity={painPulse}
          style={{
            filter: "drop-shadow(0 0 28px rgba(255, 107, 74, 0.9))",
          }}
        />

        {/* Ligamentos estirados al máximo en coral */}
        <g
          stroke={PUNTADA_PALETTE.coralPain}
          strokeWidth="14"
          strokeLinecap="round"
          style={{
            filter: "drop-shadow(0 0 22px rgba(255, 107, 74, 0.95))",
          }}
        >
          <line x1="420" y1="780" x2="395" y2="1170" />
          <line x1="655" y1="780" x2="675" y2="1170" />
        </g>

        {/* Pulso de dolor eléctrico hacia el costado derecho */}
        <g transform="translate(765, 1045)">
          <circle
            cx="0"
            cy="0"
            r={interpolate(ringProgress, [0, 1], [30, 190])}
            fill="none"
            stroke={PUNTADA_PALETTE.coralPain}
            strokeWidth="7"
            opacity={interpolate(ringProgress, [0, 0.25, 1], [0, 0.9, 0])}
          />
          <path
            d="M -22 -65 L 18 -10 L -8 -10 L 22 65 L -18 10 L 8 10 Z"
            fill={PUNTADA_PALETTE.amberLigament}
            stroke="#FFFFFF"
            strokeWidth="3"
            style={{
              filter: "drop-shadow(0 0 24px rgba(251, 191, 36, 0.95))",
            }}
          />
        </g>
      </svg>

      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.76, 1])})`,
          opacity: badgePop,
          padding: "20px 44px",
          borderRadius: 28,
          backgroundColor: "rgba(11, 18, 32, 0.92)",
          border: `3.5px solid ${PUNTADA_PALETTE.coralPain}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 40,
          fontWeight: 900,
          boxShadow: "0 0 42px rgba(255, 107, 74, 0.55)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        Irritación = Puntada ⚡
      </div>
    </FullBleedStage>
  );
};
