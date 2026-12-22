import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, HUESOS_PALETTE } from "../components/CrossSectionStage";
import { HUESOS_LLUVIA_SCENES, HUESOS_LLUVIA_SUBTITLES } from "../script";
import {
  KneeHoldingCharacter,
  StormLivingRoomBackdrop,
} from "../svg/HuesosLluviaIllustrations";

export const Scene1StormKneeHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stormProgress = interpolate(frame, [0, 320], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pequeño destello de rayo en ventana al decir "seguro va a llover" (260f)
  const lightningFlash = interpolate(frame, [255, 265, 285], [0, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const kneeBubbleEnter = spring({
    frame: Math.max(0, frame - 132),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const rainBubbleEnter = spring({
    frame: Math.max(0, frame - 226),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  return (
    <CrossSectionStage
      subtitles={HUESOS_LLUVIA_SUBTITLES.scene1StormKneeHook}
      durationInFrames={HUESOS_LLUVIA_SCENES.scene1StormKneeHook.durationInFrames}
      stageBorderColor="rgba(56, 189, 248, 0.25)"
    >
      <StormLivingRoomBackdrop
        stormProgress={stormProgress}
        lightningFlash={lightningFlash}
      />

      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <KneeHoldingCharacter animFrame={frame} painPulse={0.9} />
      </svg>

      {/* Globo 1: "Me duele la rodilla..." */}
      {frame >= 130 && (
        <div
          style={{
            position: "absolute",
            top: 435,
            left: 105,
            padding: "14px 26px",
            borderRadius: 24,
            backgroundColor: HUESOS_PALETTE.cream,
            color: "#0F172A",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 800,
            border: `3px solid ${HUESOS_PALETTE.coralNerve}`,
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.35)",
            opacity: kneeBubbleEnter,
            transform: `scale(${interpolate(kneeBubbleEnter, [0, 1], [0.75, 1])})`,
          }}
        >
          Me duele la rodilla...
        </div>
      )}

      {/* Globo 2: "Seguro va a llover ⛈️" */}
      {frame >= 224 && (
        <div
          style={{
            position: "absolute",
            top: 465,
            right: 72,
            padding: "14px 26px",
            borderRadius: 24,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            color: HUESOS_PALETTE.amberLight,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 800,
            border: `3px solid ${HUESOS_PALETTE.amberTissue}`,
            boxShadow: "0 0 28px rgba(251, 191, 36, 0.38)",
            opacity: rainBubbleEnter,
            transform: `scale(${interpolate(rainBubbleEnter, [0, 1], [0.75, 1])})`,
          }}
        >
          Seguro va a llover ⛈️
        </div>
      )}
    </CrossSectionStage>
  );
};
