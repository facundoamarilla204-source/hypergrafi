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

export const Scene2MitoBazo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = PUNTADA_SCENES.scene2MitoBazo.durationInFrames;

  const camZoom = interpolate(frame, [0, duration], [1.0, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const crossProgress = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 14, stiffness: 245, mass: 0.58 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 14, stiffness: 215, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={PUNTADA_SUBTITLES.scene2MitoBazo}
      durationInFrames={duration}
      transitionIn="slideLeft"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camZoom})`,
          transformOrigin: "50% 54%",
        }}
      >
        <AnatomyBackdrop accentColor={PUNTADA_PALETTE.coralPain} />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Ícono estilizado del bazo */}
          <g transform="translate(540, 1040)">
            <path
              d="M -110 -40 C -130 -120 10 -155 95 -80 C 145 -35 125 90 30 115 C -65 140 -95 45 -110 -40 Z"
              fill="rgba(255, 107, 74, 0.24)"
              stroke={PUNTADA_PALETTE.coralPain}
              strokeWidth="8"
              style={{
                filter: "drop-shadow(0 0 32px rgba(255, 107, 74, 0.5))",
              }}
            />
            <text
              x="0"
              y="14"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize="44"
              fontWeight="900"
            >
              BAZO
            </text>
          </g>

          {/* Tachado suave con X */}
          <line
            x1="330"
            y1="860"
            x2={interpolate(crossProgress, [0, 1], [330, 750])}
            y2={interpolate(crossProgress, [0, 1], [860, 1220])}
            stroke="#EF4444"
            strokeWidth="24"
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 20px rgba(239, 68, 68, 0.85))",
            }}
          />
          <line
            x1="750"
            y1="860"
            x2={interpolate(crossProgress, [0, 1], [750, 330])}
            y2={interpolate(crossProgress, [0, 1], [860, 1220])}
            stroke="#EF4444"
            strokeWidth="24"
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 20px rgba(239, 68, 68, 0.85))",
            }}
          />
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.78, 1])})`,
          opacity: badgePop,
          padding: "20px 44px",
          borderRadius: 28,
          backgroundColor: "rgba(11, 18, 32, 0.92)",
          border: "3.5px solid #EF4444",
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 40,
          fontWeight: 900,
          boxShadow: "0 0 36px rgba(239, 68, 68, 0.45)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        ¿El bazo explotando? ❌
      </div>
    </FullBleedStage>
  );
};
