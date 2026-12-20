import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, PIE_SEIS_PALETTE } from "../components/FullBleedStage";
import { PIE_SEIS_SCENES, PIE_SEIS_SUBTITLES } from "../script";
import {
  FullBleedLivingRoom,
  FullBleedSeatedCharacter,
  RotationRing,
} from "../svg/PieSeisIllustrations";

export const Scene2HandDrawSix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Paneo vertical veloz hacia arriba siguiendo la mano derecha
  const panUp = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 16, stiffness: 130, mass: 0.85 },
  });

  const camScale = interpolate(panUp, [0, 1], [1.35, 1.48]);
  const camPanX = interpolate(panUp, [0, 1], [-80, -170]);
  const camPanY = interpolate(panUp, [0, 1], [-180, 175]);

  // Trazo luminoso del número 6 arrancando en frame 195 ("dibujá un número seis")
  const drawProgress = interpolate(frame, [195, 325], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Movimiento de la mano siguiendo la curva del 6 (arriba -> curva izq -> panza abajo -> cierra)
  const sixAngle = interpolate(drawProgress, [0, 1], [-0.4, Math.PI * 2.1]);
  const handOffsetX = Math.cos(sixAngle) * 70 * (drawProgress > 0 ? 1 : 0);
  const handOffsetY =
    interpolate(drawProgress, [0, 0.5, 1], [-70, 50, 10]) +
    Math.sin(sixAngle) * 35 * (drawProgress > 0 ? 1 : 0);

  const footAngle = frame * 0.11;
  const sixPathLength = 820;

  return (
    <FullBleedStage
      subtitles={PIE_SEIS_SUBTITLES.scene2HandDrawSix}
      durationInFrames={PIE_SEIS_SCENES.scene2HandDrawSix.durationInFrames}
      transitionIn="slideUp"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${camPanX}px, ${camPanY}px) scale(${camScale})`,
          transformOrigin: "50% 45%",
        }}
      >
        <FullBleedLivingRoom
          parallaxX={-20 + Math.sin(frame * 0.04) * 10}
          parallaxY={interpolate(panUp, [0, 1], [-40, 35])}
          animFrame={frame}
        />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          <FullBleedSeatedCharacter
            footAngle={footAngle}
            handRaised={frame >= 120}
            handOffsetX={handOffsetX}
            handOffsetY={handOffsetY}
            mood="focused"
            animFrame={frame}
          />

          <RotationRing
            cx={648}
            cy={1450}
            radius={112}
            direction="cw"
            color={PIE_SEIS_PALETTE.cyanClockwise}
            rotationDeg={frame * 4.5}
          />

          {/* Gran número 6 luminoso amarillo trazado en el aire */}
          {drawProgress > 0 && (
            <g
              transform="translate(740, 765)"
              style={{
                filter: "drop-shadow(0 0 24px rgba(251, 191, 36, 0.9))",
              }}
            >
              <path
                d="M 75 -115 C -15 -125, -85 -45, -82 48 C -78 130, 8 158, 64 118 C 118 80, 102 2, 34 -4 C -32 -10, -80 35, -78 74"
                fill="none"
                stroke={PIE_SEIS_PALETTE.amberSix}
                strokeWidth="22"
                strokeLinecap="round"
                strokeDasharray={sixPathLength}
                strokeDashoffset={sixPathLength * (1 - drawProgress)}
              />
              {/* Halo interno blanco brillante */}
              <path
                d="M 75 -115 C -15 -125, -85 -45, -82 48 C -78 130, 8 158, 64 118 C 118 80, 102 2, 34 -4 C -32 -10, -80 35, -78 74"
                fill="none"
                stroke="#FFFBEB"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={sixPathLength}
                strokeDashoffset={sixPathLength * (1 - drawProgress)}
                opacity="0.85"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Etiqueta flotante del 6 en el aire */}
      {drawProgress > 0.2 && (
        <div
          style={{
            position: "absolute",
            bottom: 340,
            left: "50%",
            transform: "translate(-50%, 0)",
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 18, 32, 0.88)",
            border: `3px solid ${PIE_SEIS_PALETTE.amberSix}`,
            color: PIE_SEIS_PALETTE.amberSix,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 32px rgba(251, 191, 36, 0.5)",
            zIndex: 20,
          }}
        >
          Dibujá un 6 en el aire ✍️
        </div>
      )}
    </FullBleedStage>
  );
};
