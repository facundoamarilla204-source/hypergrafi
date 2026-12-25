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

export const Scene4ReboteZancada: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = PUNTADA_SCENES.scene4ReboteZancada.durationInFrames;

  // Choque opuesto de fuerzas en cada zancada
  const strideCycle = Math.sin(frame * 0.22);
  const diaphragmUp = strideCycle * -34;
  const organsDown = strideCycle * 44;

  // Comida / agua aparece en el estómago cuando el guion lo menciona (~frame 425)
  const heavyLoad = spring({
    frame: Math.max(0, frame - 425),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const extraPull = heavyLoad * 24;

  return (
    <FullBleedStage
      subtitles={PUNTADA_SUBTITLES.scene4ReboteZancada}
      durationInFrames={duration}
      transitionIn="zoom"
    >
      <AnatomyBackdrop accentColor={PUNTADA_PALETTE.amberLigament} />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Diafragma empujado hacia arriba (flechas cian) */}
        <g transform={`translate(0, ${diaphragmUp})`}>
          <path
            d="M 300 845 Q 540 715 780 845"
            fill="none"
            stroke={PUNTADA_PALETTE.cyanBreath}
            strokeWidth="22"
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 24px rgba(56, 189, 248, 0.85))",
            }}
          />
          {/* Flechas cian hacia arriba */}
          <path
            d="M 460 720 L 460 640 M 440 662 L 460 640 L 480 662"
            fill="none"
            stroke={PUNTADA_PALETTE.cyanLight}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 620 720 L 620 640 M 600 662 L 620 640 L 640 662"
            fill="none"
            stroke={PUNTADA_PALETTE.cyanLight}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Ligamentos tensándose */}
        <g
          stroke={PUNTADA_PALETTE.coralPain}
          strokeWidth={10 + heavyLoad * 4}
          strokeLinecap="round"
          style={{
            filter: "drop-shadow(0 0 16px rgba(255, 107, 74, 0.8))",
          }}
        >
          <line x1="415" y1={810 + diaphragmUp} x2="395" y2={1110 + organsDown + extraPull} />
          <line x1="650" y1={810 + diaphragmUp} x2="665" y2={1110 + organsDown + extraPull} />
        </g>

        {/* Órganos rebotando hacia abajo (flechas coral) */}
        <g transform={`translate(0, ${organsDown + extraPull})`}>
          <path
            d="M 310 1110 Q 430 1070 515 1135 Q 485 1265 320 1245 Q 285 1175 310 1110 Z"
            fill="rgba(255, 107, 74, 0.3)"
            stroke={PUNTADA_PALETTE.coralPain}
            strokeWidth="6"
          />
          <path
            d="M 590 1105 Q 740 1085 755 1205 Q 745 1295 615 1270 Q 555 1200 590 1105 Z"
            fill="rgba(251, 191, 36, 0.25)"
            stroke={PUNTADA_PALETTE.amberLigament}
            strokeWidth="6"
          />

          {/* Líquido/comida dentro del estómago */}
          {heavyLoad > 0.05 ? (
            <text
              x="672"
              y="1202"
              textAnchor="middle"
              fontSize="48"
              opacity={heavyLoad}
            >
              💧🍔
            </text>
          ) : null}

          {/* Flechas coral hacia abajo */}
          <path
            d="M 540 1280 L 540 1370 M 516 1344 L 540 1370 L 564 1344"
            fill="none"
            stroke={PUNTADA_PALETTE.coralPain}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: "50%",
          transform: "translateX(-50%)",
          padding: "20px 44px",
          borderRadius: 28,
          backgroundColor: "rgba(11, 18, 32, 0.92)",
          border: `3.5px solid ${PUNTADA_PALETTE.coralPain}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 40,
          fontWeight: 900,
          boxShadow: "0 0 38px rgba(255, 107, 74, 0.45)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        Choque de fuerzas ↕️
      </div>
    </FullBleedStage>
  );
};
