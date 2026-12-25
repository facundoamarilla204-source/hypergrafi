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

export const Scene3DiafragmaLigamentos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = PUNTADA_SCENES.scene3DiafragmaLigamentos.durationInFrames;

  const breath = Math.sin(frame * 0.08) * 16;

  const badgePop = spring({
    frame: Math.max(0, frame - 80),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.68 },
  });

  return (
    <FullBleedStage
      subtitles={PUNTADA_SUBTITLES.scene3DiafragmaLigamentos}
      durationInFrames={duration}
      transitionIn="zoom"
    >
      <AnatomyBackdrop accentColor={PUNTADA_PALETTE.cyanBreath} />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Diafragma en cian (#38BDF8) */}
        <path
          d={`M 300 ${860 + breath} Q 540 ${730 + breath} 780 ${860 + breath}`}
          fill="none"
          stroke={PUNTADA_PALETTE.cyanBreath}
          strokeWidth="22"
          strokeLinecap="round"
          style={{
            filter: "drop-shadow(0 0 24px rgba(56, 189, 248, 0.8))",
          }}
        />
        <text
          x="540"
          y={750 + breath}
          textAnchor="middle"
          fill={PUNTADA_PALETTE.cyanLight}
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize="34"
          fontWeight="900"
        >
          DIAFRAGMA
        </text>

        {/* Ligamentos elásticos amarillos (#FBBF24) */}
        <g
          stroke={PUNTADA_PALETTE.amberLigament}
          strokeWidth="9"
          strokeDasharray="14 10"
          strokeLinecap="round"
          style={{
            filter: "drop-shadow(0 0 16px rgba(251, 191, 36, 0.7))",
          }}
        >
          <line x1="415" y1={820 + breath} x2="395" y2="1080" />
          <line x1="485" y1={795 + breath} x2="455" y2="1070" />
          <line x1="615" y1={795 + breath} x2="645" y2="1070" />
          <line x1="680" y1={825 + breath} x2="700" y2="1095" />
        </g>

        {/* Hígado (izquierda) */}
        <path
          d="M 310 1070 Q 430 1030 515 1095 Q 485 1225 320 1205 Q 285 1135 310 1070 Z"
          fill="rgba(255, 107, 74, 0.25)"
          stroke={PUNTADA_PALETTE.coralPain}
          strokeWidth="6"
        />
        <text
          x="405"
          y="1148"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize="30"
          fontWeight="800"
        >
          HÍGADO
        </text>

        {/* Estómago (derecha) */}
        <path
          d="M 590 1065 Q 740 1045 755 1165 Q 745 1255 615 1230 Q 555 1160 590 1065 Z"
          fill="rgba(52, 211, 153, 0.2)"
          stroke={PUNTADA_PALETTE.mintRelief}
          strokeWidth="6"
        />
        <text
          x="670"
          y="1160"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize="28"
          fontWeight="800"
        >
          ESTÓMAGO
        </text>
      </svg>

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
          border: `3.5px solid ${PUNTADA_PALETTE.amberLigament}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 38,
          fontWeight: 900,
          boxShadow: "0 0 36px rgba(251, 191, 36, 0.4)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        <span style={{ color: PUNTADA_PALETTE.cyanBreath }}>Diafragma</span> +{" "}
        <span style={{ color: PUNTADA_PALETTE.amberLigament }}>Ligamentos</span>
      </div>
    </FullBleedStage>
  );
};
