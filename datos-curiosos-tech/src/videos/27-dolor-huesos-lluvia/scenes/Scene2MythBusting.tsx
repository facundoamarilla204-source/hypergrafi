import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, HUESOS_PALETTE } from "../components/CrossSectionStage";
import { HUESOS_LLUVIA_SCENES, HUESOS_LLUVIA_SUBTITLES } from "../script";

export const Scene2MythBusting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1Enter = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.7 },
  });
  const x1Enter = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.6 },
  });

  const card2Enter = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.7 },
  });
  const x2Enter = spring({
    frame: Math.max(0, frame - 188),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.6 },
  });

  return (
    <CrossSectionStage
      subtitles={HUESOS_LLUVIA_SUBTITLES.scene2MythBusting}
      durationInFrames={HUESOS_LLUVIA_SCENES.scene2MythBusting.durationInFrames}
      stageBackground="linear-gradient(180deg, #141B2F 0%, #1C2036 68%, #121726 100%)"
      stageBorderColor="rgba(255, 107, 74, 0.3)"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 54,
          padding: "0 72px",
        }}
      >
        {/* Tarjeta 1: Bola de cristal ("Adivinar el futuro ❌") */}
        <div
          style={{
            width: "100%",
            padding: "36px 40px",
            borderRadius: 34,
            backgroundColor: "rgba(30, 41, 59, 0.78)",
            border: `3px solid rgba(255, 107, 74, ${0.25 + x1Enter * 0.55})`,
            display: "flex",
            alignItems: "center",
            gap: 36,
            opacity: card1Enter,
            transform: `translateY(${interpolate(card1Enter, [0, 1], [24, 0])}px)`,
            boxShadow: "0 18px 44px rgba(0, 0, 0, 0.4)",
          }}
        >
          <svg width="150" height="150" viewBox="0 0 150 150">
            {/* Bola de cristal */}
            <circle cx="75" cy="68" r="46" fill="#6366F1" opacity="0.28" stroke="#A5B4FC" strokeWidth="4" />
            <path d="M 54 48 Q 68 34 86 44" fill="none" stroke="#E0E7FF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
            <circle cx="75" cy="68" r="14" fill="#C4B5FD" opacity="0.5" />
            <path d="M 46 116 L 104 116 L 114 134 L 36 134 Z" fill="#475569" stroke="#94A3B8" strokeWidth="3" />
            {/* X coral tachando */}
            <g opacity={x1Enter} style={{ filter: "drop-shadow(0 0 12px #FF6B4A)" }}>
              <line x1="24" y1="24" x2="126" y2="126" stroke={HUESOS_PALETTE.coralNerve} strokeWidth="12" strokeLinecap="round" />
              <line x1="126" y1="24" x2="24" y2="126" stroke={HUESOS_PALETTE.coralNerve} strokeWidth="12" strokeLinecap="round" />
            </g>
          </svg>
          <div
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.2,
            }}
          >
            Adivinar el futuro ❌
          </div>
        </div>

        {/* Tarjeta 2: Gotas entrando a un hueso ("Agua en los huesos ❌") */}
        <div
          style={{
            width: "100%",
            padding: "36px 40px",
            borderRadius: 34,
            backgroundColor: "rgba(30, 41, 59, 0.78)",
            border: `3px solid rgba(255, 107, 74, ${0.25 + x2Enter * 0.55})`,
            display: "flex",
            alignItems: "center",
            gap: 36,
            opacity: card2Enter,
            transform: `translateY(${interpolate(card2Enter, [0, 1], [24, 0])}px)`,
            boxShadow: "0 18px 44px rgba(0, 0, 0, 0.4)",
          }}
        >
          <svg width="150" height="150" viewBox="0 0 150 150">
            {/* Hueso simple */}
            <path
              d="M 38 78 C 26 78, 22 64, 34 58 C 40 54, 48 60, 52 66 L 98 66 C 102 60, 110 54, 116 58 C 128 64, 124 78, 112 78 C 124 80, 128 94, 116 100 C 110 104, 102 98, 98 92 L 52 92 C 48 98, 40 104, 34 100 C 22 94, 26 80, 38 78 Z"
              fill="#E2E8F0"
              stroke="#94A3B8"
              strokeWidth="4"
            />
            {/* Gotitas intentando entrar */}
            <path d="M 60 22 C 52 34, 52 44, 60 46 C 68 44, 68 34, 60 22 Z" fill="#38BDF8" />
            <path d="M 90 18 C 82 30, 82 40, 90 42 C 98 40, 98 30, 90 18 Z" fill="#38BDF8" />
            {/* X coral tachando */}
            <g opacity={x2Enter} style={{ filter: "drop-shadow(0 0 12px #FF6B4A)" }}>
              <line x1="24" y1="24" x2="126" y2="126" stroke={HUESOS_PALETTE.coralNerve} strokeWidth="12" strokeLinecap="round" />
              <line x1="126" y1="24" x2="24" y2="126" stroke={HUESOS_PALETTE.coralNerve} strokeWidth="12" strokeLinecap="round" />
            </g>
          </svg>
          <div
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.2,
            }}
          >
            Agua en los huesos ❌
          </div>
        </div>
      </div>
    </CrossSectionStage>
  );
};
