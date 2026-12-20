import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, EMPACHO_PALETTE } from "../components/CrossSectionStage";
import { EMPACHO_SCENES, EMPACHO_SUBTITLES } from "../script";
import {
  BedroomCrossSectionBackdrop,
  GrandmaHands,
  ProneCharacter,
} from "../svg/EmpachoIllustrations";

export const Scene1BedroomHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bubbleEnter = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  // Manos de la abuela acercándose suavemente desde arriba hacia la espalda baja
  const handsApproach = interpolate(frame, [240, 385], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const handsY = interpolate(handsApproach, [0, 1], [310, 520]);
  const handsOpacity = interpolate(frame, [235, 275], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulso suave de pesadez en la panza
  const bellyPulse = 0.55 + Math.sin(frame * 0.12) * 0.25;

  // Pellizco al decir "te tira del cuerito hasta que hace crac." (400f -> 475f)
  const initialLift = interpolate(frame, [400, 475, 505], [0, 18, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <CrossSectionStage
      subtitles={EMPACHO_SUBTITLES.scene1BedroomHook}
      durationInFrames={EMPACHO_SCENES.scene1BedroomHook.durationInFrames}
    >
      <BedroomCrossSectionBackdrop lampIntensity={1 + Math.sin(frame * 0.08) * 0.06} />

      {/* Personaje acostado boca abajo sobre la cama */}
      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <g transform="translate(80, 555)">
          <ProneCharacter
            mood="pain"
            bellyGlow={bellyPulse}
            skinPinchLift={initialLift}
            animFrame={frame}
          />
        </g>

        {/* Manos de la abuela acercándose a la espalda baja */}
        <g
          transform={`translate(598, ${handsY - initialLift * 0.6})`}
          opacity={handsOpacity}
        >
          <GrandmaHands
            pinchAmount={interpolate(frame, [385, 455], [0.05, 0.85], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
            pullTension={interpolate(frame, [415, 475], [0, 0.65], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </g>
      </svg>

      {/* Globo de diálogo "¡Qué empacho! 😣" */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: 165,
          padding: "16px 26px",
          borderRadius: 24,
          backgroundColor: EMPACHO_PALETTE.cream,
          color: "#0F172A",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 34,
          fontWeight: 800,
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
          border: `3px solid ${EMPACHO_PALETTE.coralHeaviness}`,
          opacity: bubbleEnter,
          transform: `scale(${interpolate(bubbleEnter, [0, 1], [0.75, 1])}) translateY(${Math.sin(frame * 0.09) * 4}px)`,
        }}
      >
        ¡Qué empacho! 😣
      </div>
    </CrossSectionStage>
  );
};
