import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BrandOutroCTA } from "../../../components";
import { PIE_SEIS_PALETTE } from "../components/FullBleedStage";
import { PIE_SEIS_SCENES } from "../script";
import { RotationRing } from "../svg/PieSeisIllustrations";

export const Scene7FullBleedOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = PIE_SEIS_SCENES.scene7OutroCTA.durationInFrames;

  // Flechas ↻ y ↺ desvaneciéndose suavemente detrás del BrandOutroCTA
  const ringsFade = interpolate(frame, [0, 210], [0.55, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const zoomOutScale = interpolate(frame, [0, 40], [1.14, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PIE_SEIS_PALETTE.bgDeep,
        transform: `scale(${zoomOutScale})`,
      }}
    >
      {/* BrandOutroCTA oficial */}
      <BrandOutroCTA
        label="Seguime para más datos"
        durationInFrames={duration}
      />

      {/* Flechas ↻ y ↺ flotando y desvaneciéndose suavemente en el fondo */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        opacity={ringsFade}
      >
        <RotationRing
          cx={240}
          cy={480}
          radius={140}
          direction="cw"
          color={PIE_SEIS_PALETTE.cyanClockwise}
          rotationDeg={frame * 2.4}
        />
        <RotationRing
          cx={840}
          cy={1420}
          radius={140}
          direction="ccw"
          color={PIE_SEIS_PALETTE.coralConflict}
          rotationDeg={frame * 2.4}
        />
      </svg>
    </AbsoluteFill>
  );
};
