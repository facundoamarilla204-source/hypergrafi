import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { AIRE_PALETTE, CrossSectionStage } from "../components/CrossSectionStage";
import { AIRE_SCENES, AIRE_SUBTITLES } from "../script";
import {
  LivingRoomCrossSection,
  SeatedCharacter,
  SplitACUnit,
} from "../svg/AireIllustrations";

export const Scene5HeatModeDown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Paletas giran bien hacia abajo (-8° -> 62°) entre frames 105 y 205
  const louverAngle = interpolate(frame, [105, 205], [-8, 62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const warmGlowProgress = interpolate(frame, [215, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const successBadgeEnter = spring({
    frame: Math.max(0, frame - 285),
    fps,
    config: { damping: 15, stiffness: 200, mass: 0.7 },
  });

  const dashOffset = -(frame * 4.4);

  return (
    <CrossSectionStage
      subtitles={AIRE_SUBTITLES.scene5HeatModeDown}
      durationInFrames={AIRE_SCENES.scene5HeatModeDown.durationInFrames}
      stageBackground="linear-gradient(180deg, #1A1B2E 0%, #2B202C 68%, #1C1622 100%)"
      stageBorderColor="rgba(255, 107, 74, 0.42)"
    >
      <LivingRoomCrossSection season="winter" />

      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="cozyWarmAura" cx="0.52" cy="0.78" r="0.52">
            <stop offset="0%" stopColor={AIRE_PALETTE.coralHeat} stopOpacity="0.4" />
            <stop offset="55%" stopColor={AIRE_PALETTE.amberWarm} stopOpacity="0.16" />
            <stop offset="100%" stopColor={AIRE_PALETTE.coralHeat} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Calor subiendo suavemente desde el piso y rodeando al personaje */}
        <rect
          x="44"
          y="220"
          width="948"
          height="660"
          fill="url(#cozyWarmAura)"
          opacity={warmGlowProgress}
        />

        {/* Corriente luminosa coral hacia el piso y subiendo alrededor del personaje */}
        <g
          opacity={interpolate(frame, [160, 225], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          style={{ filter: "drop-shadow(0 0 12px rgba(255, 107, 74, 0.88))" }}
        >
          {[
            "M 255 232 C 230 430, 215 760, 310 835 C 420 885, 515 740, 540 460",
            "M 272 228 C 280 420, 310 740, 440 830 C 610 890, 725 740, 745 430",
            "M 240 236 C 185 450, 145 720, 215 820 C 275 880, 355 720, 375 490",
          ].map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={AIRE_PALETTE.coralHeat}
              strokeWidth={idx === 0 ? 7 : 5.5}
              strokeLinecap="round"
              strokeDasharray="34 26"
              strokeDashoffset={dashOffset - idx * 22}
              opacity={0.92}
            />
          ))}
        </g>

        <SplitACUnit mode="heat" louverAngle={louverAngle} tempLabel="22°" />
        <SeatedCharacter
          mood={frame >= 260 ? "cozy" : "coldWinter"}
          animFrame={frame}
        />
      </svg>

      {/* Pill de modo HEAT ☀️ */}
      <div
        style={{
          position: "absolute",
          top: 90,
          right: 68,
          padding: "14px 28px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `3px solid ${AIRE_PALETTE.coralHeat}`,
          color: AIRE_PALETTE.coralHeat,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 34,
          fontWeight: 900,
          boxShadow: "0 0 28px rgba(255, 107, 74, 0.5)",
        }}
      >
        HEAT ☀️
      </div>

      {/* Badge final "Calienta desde abajo ✅" */}
      {frame >= 280 && (
        <div
          style={{
            position: "absolute",
            bottom: 85,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(successBadgeEnter, [0, 1], [0.78, 1])})`,
            opacity: successBadgeEnter,
            padding: "16px 32px",
            borderRadius: 24,
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `3px solid ${AIRE_PALETTE.mintDry}`,
            color: AIRE_PALETTE.mintDry,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 36,
            fontWeight: 900,
            boxShadow: "0 0 32px rgba(52, 211, 153, 0.45)",
            whiteSpace: "nowrap",
          }}
        >
          Calienta desde abajo ✅
        </div>
      )}
    </CrossSectionStage>
  );
};
