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

export const Scene2ColdAirPhysics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coldTagEnter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.7 },
  });

  const warmTagEnter = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.7 },
  });

  const floorPoolOpacity = interpolate(frame, [160, 290], [0.1, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const downOffset = (frame * 2.4) % 90;
  const upOffset = (frame * 2.0) % 90;

  return (
    <CrossSectionStage
      subtitles={AIRE_SUBTITLES.scene2ColdAirPhysics}
      durationInFrames={AIRE_SCENES.scene2ColdAirPhysics.durationInFrames}
      stageBorderColor="rgba(56, 189, 248, 0.28)"
    >
      <LivingRoomCrossSection season="summer" />

      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="coldFloorPool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={AIRE_PALETTE.cyanCool} stopOpacity="0" />
            <stop offset="100%" stopColor={AIRE_PALETTE.cyanCool} stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Capa de aire frío acumulándose en el piso */}
        <rect
          x="44"
          y="720"
          width="948"
          height="160"
          fill="url(#coldFloorPool)"
          opacity={floorPoolOpacity}
        />

        {/* Flechas azules descendentes (aire frío más pesado) */}
        {[175, 290, 405].map((x, idx) => {
          const y = 330 + ((downOffset + idx * 30) % 90);
          return (
            <g
              key={x}
              transform={`translate(${x}, ${y})`}
              opacity={coldTagEnter * 0.9}
              style={{ filter: "drop-shadow(0 0 10px rgba(56, 189, 248, 0.8))" }}
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="130"
                stroke={AIRE_PALETTE.cyanCool}
                strokeWidth="8"
                strokeLinecap="round"
              />
              <polygon
                points="0,152 -16,124 16,124"
                fill={AIRE_PALETTE.cyanCool}
              />
            </g>
          );
        })}

        {/* Flechas coral ascendentes (aire caliente más liviano sube) */}
        {[640, 755, 860].map((x, idx) => {
          const y = 480 - ((upOffset + idx * 30) % 90);
          return (
            <g
              key={x}
              transform={`translate(${x}, ${y})`}
              opacity={warmTagEnter * 0.85}
              style={{ filter: "drop-shadow(0 0 10px rgba(255, 107, 74, 0.75))" }}
            >
              <line
                x1="0"
                y1="130"
                x2="0"
                y2="0"
                stroke={AIRE_PALETTE.coralHeat}
                strokeWidth="7"
                strokeLinecap="round"
              />
              <polygon
                points="0,-22 -15,6 15,6"
                fill={AIRE_PALETTE.coralHeat}
              />
            </g>
          );
        })}

        <SplitACUnit mode="cool" louverAngle={28} tempLabel="24°" />
        <SeatedCharacter mood="neutral" animFrame={frame} />
      </svg>

      {/* Etiqueta: Aire frío = más pesado ⬇️ */}
      <div
        style={{
          position: "absolute",
          top: 525,
          left: 76,
          padding: "14px 26px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `3px solid ${AIRE_PALETTE.cyanCool}`,
          color: AIRE_PALETTE.cyanCool,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 30,
          fontWeight: 800,
          boxShadow: "0 0 24px rgba(56, 189, 248, 0.4)",
          opacity: coldTagEnter,
          transform: `translateY(${interpolate(coldTagEnter, [0, 1], [16, 0])}px)`,
        }}
      >
        Aire frío = más pesado ⬇️
      </div>

      {/* Etiqueta: Aire caliente = sube ⬆️ */}
      <div
        style={{
          position: "absolute",
          top: 245,
          right: 68,
          padding: "14px 26px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `3px solid ${AIRE_PALETTE.coralHeat}`,
          color: AIRE_PALETTE.coralHeat,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 30,
          fontWeight: 800,
          boxShadow: "0 0 24px rgba(255, 107, 74, 0.35)",
          opacity: warmTagEnter,
          transform: `translateY(${interpolate(warmTagEnter, [0, 1], [16, 0])}px)`,
        }}
      >
        Aire caliente = sube ⬆️
      </div>
    </CrossSectionStage>
  );
};
