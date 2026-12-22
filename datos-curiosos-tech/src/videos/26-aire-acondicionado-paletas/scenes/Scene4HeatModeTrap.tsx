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

export const Scene4HeatModeTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heatPillEnter = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  const trapLabelEnter = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.7 },
  });

  const heatCeilingOpacity = interpolate(frame, [130, 290], [0.15, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dashOffset = -(frame * 3.8);

  return (
    <CrossSectionStage
      subtitles={AIRE_SUBTITLES.scene4HeatModeTrap}
      durationInFrames={AIRE_SCENES.scene4HeatModeTrap.durationInFrames}
      stageBackground="linear-gradient(180deg, #16182A 0%, #241D30 68%, #151422 100%)"
      stageBorderColor="rgba(255, 107, 74, 0.35)"
    >
      <LivingRoomCrossSection season="winter" />

      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="heatCeilingTrap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={AIRE_PALETTE.coralHeat} stopOpacity="0.65" />
            <stop offset="65%" stopColor={AIRE_PALETTE.amberWarm} stopOpacity="0.22" />
            <stop offset="100%" stopColor={AIRE_PALETTE.coralHeat} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Capa de calor atrapada arriba contra el techo */}
        <rect
          x="44"
          y="58"
          width="948"
          height="260"
          fill="url(#heatCeilingTrap)"
          opacity={heatCeilingOpacity}
        />

        {/* Flujo de aire caliente subiendo y pegándose al techo */}
        <g
          style={{ filter: "drop-shadow(0 0 12px rgba(255, 107, 74, 0.85))" }}
        >
          {[
            "M 296 218 C 380 165, 480 96, 650 96 C 780 96, 860 112, 920 130",
            "M 296 226 C 395 190, 505 135, 675 132 C 790 130, 860 142, 910 158",
          ].map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={AIRE_PALETTE.coralHeat}
              strokeWidth={idx === 0 ? 7 : 5.5}
              strokeLinecap="round"
              strokeDasharray="34 26"
              strokeDashoffset={dashOffset - idx * 20}
              opacity={0.9}
            />
          ))}
        </g>

        {/* Split con paletas apuntando arriba/horizontal (-8°) */}
        <SplitACUnit mode="heat" louverAngle={-8} tempLabel="24°" />

        {/* Personaje abajo sigue con frío porque el calor no baja */}
        <SeatedCharacter mood="coldWinter" animFrame={frame} />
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
          opacity: heatPillEnter,
          transform: `scale(${interpolate(heatPillEnter, [0, 1], [0.75, 1])})`,
        }}
      >
        HEAT ☀️
      </div>

      {/* Etiqueta: Calor atrapado arriba */}
      {frame >= 205 && (
        <div
          style={{
            position: "absolute",
            top: 310,
            left: "50%",
            transform: `translate(-50%, ${interpolate(trapLabelEnter, [0, 1], [14, 0])}px)`,
            opacity: trapLabelEnter,
            padding: "14px 28px",
            borderRadius: 22,
            backgroundColor: "rgba(38, 18, 22, 0.92)",
            border: `3px solid ${AIRE_PALETTE.coralHeat}`,
            color: AIRE_PALETTE.amberWarm,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 32,
            fontWeight: 800,
            boxShadow: "0 0 26px rgba(255, 107, 74, 0.4)",
            whiteSpace: "nowrap",
          }}
        >
          El calor queda atrapado arriba ⬆️
        </div>
      )}
    </CrossSectionStage>
  );
};
