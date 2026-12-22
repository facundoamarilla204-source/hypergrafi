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

export const Scene3CoolModeUp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coolPillEnter = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  // Paletas giran suavemente hacia arriba/horizontal (52° -> -8°) entre frame 120 y 220
  const louverAngle = interpolate(frame, [115, 220], [52, -8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cascadeProgress = interpolate(frame, [200, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const successBadgeEnter = spring({
    frame: Math.max(0, frame - 380),
    fps,
    config: { damping: 15, stiffness: 200, mass: 0.7 },
  });

  const dashOffset = -(frame * 4.2);

  return (
    <CrossSectionStage
      subtitles={AIRE_SUBTITLES.scene3CoolModeUp}
      durationInFrames={AIRE_SCENES.scene3CoolModeUp.durationInFrames}
      stageBorderColor="rgba(56, 189, 248, 0.38)"
    >
      <LivingRoomCrossSection season="summer" />

      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="coolCascadeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={AIRE_PALETTE.cyanCool} stopOpacity="0.28" />
            <stop offset="100%" stopColor={AIRE_PALETTE.cyanCool} stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Velo fresco parejo cubriendo toda la pieza */}
        <rect
          x="44"
          y="120"
          width="948"
          height="760"
          fill="url(#coolCascadeGrad)"
          opacity={cascadeProgress * 0.8}
        />

        {/* Flujo luminoso cian que cruza el techo y cae en cascada pareja */}
        <g
          opacity={interpolate(frame, [170, 240], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          style={{ filter: "drop-shadow(0 0 12px rgba(56, 189, 248, 0.85))" }}
        >
          {[
            "M 296 218 C 440 165, 620 165, 815 215 C 885 245, 900 420, 880 780",
            "M 296 226 C 420 190, 560 195, 685 265 C 725 320, 725 480, 710 780",
            "M 296 232 C 390 218, 470 235, 525 325 C 545 390, 540 530, 525 780",
          ].map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={AIRE_PALETTE.cyanCool}
              strokeWidth={idx === 0 ? 7 : 5.5}
              strokeLinecap="round"
              strokeDasharray="36 28"
              strokeDashoffset={dashOffset - idx * 24}
              opacity={0.9}
            />
          ))}
        </g>

        <SplitACUnit mode="cool" louverAngle={louverAngle} tempLabel="24°" />
        <SeatedCharacter
          mood={frame >= 330 ? "happy" : "neutral"}
          animFrame={frame}
        />
      </svg>

      {/* Pill de modo COOL ❄️ */}
      <div
        style={{
          position: "absolute",
          top: 90,
          right: 68,
          padding: "14px 28px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `3px solid ${AIRE_PALETTE.cyanCool}`,
          color: AIRE_PALETTE.cyanCool,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 34,
          fontWeight: 900,
          boxShadow: "0 0 28px rgba(56, 189, 248, 0.5)",
          opacity: coolPillEnter,
          transform: `scale(${interpolate(coolPillEnter, [0, 1], [0.75, 1])})`,
        }}
      >
        COOL ❄️
      </div>

      {/* Badge final "Enfría toda la pieza ✅" */}
      {frame >= 375 && (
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
          Enfría toda la pieza ✅
        </div>
      )}
    </CrossSectionStage>
  );
};
