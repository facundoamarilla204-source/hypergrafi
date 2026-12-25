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
import { PlazaAtardecerBackdrop, RunnerSvg } from "../svg/PuntadaIllustrations";

export const Scene6TrucoRespiracion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = PUNTADA_SCENES.scene6TrucoRespiracion.durationInFrames;

  // Corredor bajando el ritmo con calma
  const scrollX = frame * 3.5;

  // Aro de respiración en verde menta (#34D399)
  const breathCycle = (Math.sin(frame * 0.085) + 1) / 2;
  const ringRadius = interpolate(breathCycle, [0, 1], [110, 175]);

  const badgePop = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 14, stiffness: 215, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={PUNTADA_SUBTITLES.scene6TrucoRespiracion}
      durationInFrames={duration}
      transitionIn="zoomOut"
    >
      <PlazaAtardecerBackdrop animFrame={frame} scrollX={scrollX} />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Aro de respiración en verde menta (#34D399) */}
        <circle
          cx="540"
          cy="1150"
          r={ringRadius}
          fill="rgba(52, 211, 153, 0.14)"
          stroke={PUNTADA_PALETTE.mintRelief}
          strokeWidth="8"
          style={{
            filter: "drop-shadow(0 0 32px rgba(52, 211, 153, 0.8))",
          }}
        />
        <circle
          cx="540"
          cy="1150"
          r={ringRadius + 34}
          fill="none"
          stroke={PUNTADA_PALETTE.mintLight}
          strokeWidth="3"
          strokeDasharray="16 14"
          opacity="0.65"
        />

        {/* Corredor en calma aplicando presión suave sin destello coral */}
        <RunnerSvg
          x={540}
          y={1195}
          scale={1.4}
          animFrame={frame}
          state="calm"
        />
      </svg>

      {/* Badge verde menta */}
      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.78, 1])})`,
          opacity: badgePop,
          padding: "20px 38px",
          borderRadius: 28,
          backgroundColor: "rgba(11, 18, 32, 0.92)",
          border: `3.5px solid ${PUNTADA_PALETTE.mintRelief}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 36,
          fontWeight: 900,
          boxShadow: "0 0 38px rgba(52, 211, 153, 0.5)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        Exhalá profundo + presión suave ✅
      </div>
    </FullBleedStage>
  );
};
