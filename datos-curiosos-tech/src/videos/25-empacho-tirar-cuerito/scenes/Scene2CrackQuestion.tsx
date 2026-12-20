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

export const Scene2CrackQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pellizco + ¡CRAC! en frame 84 ("ese ruido")
  const pinchProgress = interpolate(frame, [0, 82, 125], [0.65, 1, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const skinLift = interpolate(frame, [0, 84, 128], [10, 26, 6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const crackPop = spring({
    frame: Math.max(0, frame - 84),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.6 },
  });

  const crackFade = interpolate(frame, [215, 252], [1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Congelamiento + signo de pregunta en "Pero ¿qué está pasando realmente..." (255f)
  const freezeEnter = spring({
    frame: Math.max(0, frame - 255),
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.8 },
  });

  return (
    <CrossSectionStage
      subtitles={EMPACHO_SUBTITLES.scene2CrackQuestion}
      durationInFrames={EMPACHO_SCENES.scene2CrackQuestion.durationInFrames}
    >
      <BedroomCrossSectionBackdrop lampIntensity={0.85} />

      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <g transform="translate(80, 555)">
          <ProneCharacter
            mood={frame >= 84 ? "surprised" : "pain"}
            bellyGlow={0.4}
            skinPinchLift={skinLift}
            animFrame={frame}
          />
        </g>

        {/* Manos pellizcando el cuerito */}
        <g transform={`translate(598, ${525 - skinLift * 0.9})`}>
          <GrandmaHands
            pinchAmount={pinchProgress}
            pullTension={interpolate(frame, [15, 84, 128], [0.4, 1, 0.2], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </g>

        {/* Destello amarillo del ¡CRAC! */}
        {frame >= 82 && (
          <g
            transform={`translate(598, 520) scale(${interpolate(crackPop, [0, 1], [0.4, 1.15])})`}
            opacity={crackFade}
            style={{
              filter: "drop-shadow(0 0 18px rgba(251, 191, 36, 0.85))",
            }}
          >
            <polygon
              points="0,-95 22,-32 88,-52 38,0 92,48 24,36 0,95 -24,36 -92,48 -38,0 -88,-52 -22,-32"
              fill={EMPACHO_PALETTE.amberGlow}
              opacity="0.28"
            />
            <circle
              cx="0"
              cy="0"
              r={interpolate(crackPop, [0, 1], [18, 72])}
              fill="none"
              stroke={EMPACHO_PALETTE.amberLight}
              strokeWidth="5"
              opacity={interpolate(crackPop, [0, 1], [0.95, 0])}
            />
          </g>
        )}
      </svg>

      {/* Badge "¡CRAC! 💥" */}
      {frame >= 82 && (
        <div
          style={{
            position: "absolute",
            top: 380,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(crackPop, [0, 1], [0.5, 1])}) rotate(-4deg)`,
            opacity: crackFade,
            padding: "14px 32px",
            borderRadius: 24,
            backgroundColor: EMPACHO_PALETTE.amberGlow,
            color: "#0F172A",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 44,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(251, 191, 36, 0.7)",
          }}
        >
          ¡CRAC! 💥
        </div>
      )}

      {/* Overlay de pregunta "¿Qué pasa por dentro? 🤔" */}
      {frame >= 252 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(15, 23, 42, ${interpolate(freezeEnter, [0, 1], [0, 0.45])})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            paddingTop: 145,
          }}
        >
          <div
            style={{
              padding: "20px 36px",
              borderRadius: 28,
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              border: `3px solid ${EMPACHO_PALETTE.cyanFascia}`,
              color: "#FFFFFF",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 800,
              boxShadow: "0 0 35px rgba(56, 189, 248, 0.4)",
              opacity: freezeEnter,
              transform: `scale(${interpolate(freezeEnter, [0, 1], [0.85, 1])})`,
            }}
          >
            ¿Qué pasa por dentro? 🤔
          </div>
        </div>
      )}
    </CrossSectionStage>
  );
};
