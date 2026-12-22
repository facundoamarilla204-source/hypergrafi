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

export const Scene1SplitErrorHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const errorBadgeEnter = spring({
    frame: Math.max(0, frame - 425),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });

  // Flujo continuo de aire frío directo a la cara del personaje
  const dashOffset = -(frame * 4.5);

  return (
    <CrossSectionStage
      subtitles={AIRE_SUBTITLES.scene1SplitErrorHook}
      durationInFrames={AIRE_SCENES.scene1SplitErrorHook.durationInFrames}
      stageBorderColor="rgba(56, 189, 248, 0.3)"
    >
      <LivingRoomCrossSection season="summer" />

      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="directJetGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={AIRE_PALETTE.cyanCool} stopOpacity="0.55" />
            <stop offset="100%" stopColor={AIRE_PALETTE.cyanCool} stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Cono de aire directo hacia la cara */}
        <polygon
          points="245,232 285,222 575,565 475,625"
          fill="url(#directJetGrad)"
          style={{ filter: "blur(6px)" }}
        />

        {/* Líneas animadas de chorro directo cian */}
        {[
          "M 255 232 Q 375 375 510 565",
          "M 272 228 Q 405 365 545 555",
          "M 240 238 Q 350 390 480 580",
        ].map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke={AIRE_PALETTE.cyanCool}
            strokeWidth={idx === 0 ? 7 : 5}
            strokeLinecap="round"
            strokeDasharray="34 26"
            strokeDashoffset={dashOffset - idx * 20}
            opacity={0.85}
            style={{ filter: "drop-shadow(0 0 12px rgba(56, 189, 248, 0.85))" }}
          />
        ))}

        {/* Split arriba a la izquierda con paletas apuntando hacia abajo (52°) */}
        <SplitACUnit mode="cool" louverAngle={52} tempLabel="20°" />

        {/* Personaje tiritando en el sillón */}
        <SeatedCharacter mood="freezing" animFrame={frame} />
      </svg>

      {/* Badge "Error común ❌" */}
      {frame >= 420 && (
        <div
          style={{
            position: "absolute",
            top: 345,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(errorBadgeEnter, [0, 1], [0.7, 1])})`,
            opacity: errorBadgeEnter,
            padding: "16px 32px",
            borderRadius: 24,
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `3px solid ${AIRE_PALETTE.coralHeat}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
            boxShadow: "0 0 32px rgba(255, 107, 74, 0.45)",
            whiteSpace: "nowrap",
          }}
        >
          Error común ❌
        </div>
      )}
    </CrossSectionStage>
  );
};
