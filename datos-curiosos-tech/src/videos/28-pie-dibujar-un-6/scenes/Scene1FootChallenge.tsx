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

export const Scene1FootChallenge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom-in ágil hacia el pie derecho al decir "levantá tu pie derecho y giralo" (175f)
  const camZoomSpring = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  const camScale = interpolate(camZoomSpring, [0, 1], [1.0, 1.58]);
  const camPanX = interpolate(camZoomSpring, [0, 1], [0, -145]);
  const camPanY = interpolate(camZoomSpring, [0, 1], [0, -410]);

  const footSpinStart = Math.max(0, frame - 190);
  const footAngle = footSpinStart * 0.11;
  const ringDeg = footSpinStart * 4.5;

  const badgeEnter = spring({
    frame: Math.max(0, frame - 265),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.6 },
  });

  return (
    <FullBleedStage
      subtitles={PIE_SEIS_SUBTITLES.scene1FootChallenge}
      durationInFrames={PIE_SEIS_SCENES.scene1FootChallenge.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${camPanX}px, ${camPanY}px) scale(${camScale})`,
          transformOrigin: "50% 60%",
        }}
      >
        <FullBleedLivingRoom
          parallaxX={Math.sin(frame * 0.03) * 14}
          parallaxY={Math.cos(frame * 0.02) * 8}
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
            handRaised={false}
            mood="focused"
            animFrame={frame}
          />

          {/* Anillo luminoso cian girando en sentido horario alrededor del pie derecho */}
          {frame >= 185 && (
            <g opacity={interpolate(frame, [185, 220], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <RotationRing
                cx={648}
                cy={1450}
                radius={112}
                direction="cw"
                color={PIE_SEIS_PALETTE.cyanClockwise}
                rotationDeg={ringDeg}
              />
            </g>
          )}
        </svg>
      </div>

      {/* Badge flotante "Horario ↻" */}
      {frame >= 260 && (
        <div
          style={{
            position: "absolute",
            bottom: 340,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgeEnter, [0, 1], [0.7, 1])})`,
            opacity: badgeEnter,
            padding: "18px 38px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 18, 32, 0.88)",
            border: `3.5px solid ${PIE_SEIS_PALETTE.cyanClockwise}`,
            color: PIE_SEIS_PALETTE.cyanClockwise,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 44,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(56, 189, 248, 0.55)",
            zIndex: 20,
          }}
        >
          Horario ↻
        </div>
      )}
    </FullBleedStage>
  );
};
