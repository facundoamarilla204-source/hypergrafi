import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, MATE_PALETTE } from "../components/FullBleedStage";
import { MATE_LAVADO_SCENES, MATE_LAVADO_SUBTITLES } from "../script";

const BURST_SPHERES = [
  { x: -165, y: -25, vx: -180, vy: -420, r: 22 },
  { x: -85, y: -62, vx: -90, vy: -510, r: 18 },
  { x: -40, y: 45, vx: -40, vy: -480, r: 24 },
  { x: 35, y: -42, vx: 60, vy: -530, r: 26 },
  { x: 95, y: 38, vx: 130, vy: -450, r: 20 },
  { x: 160, y: -15, vx: 200, vy: -400, r: 22 },
];

export const Scene4BoilingExtraction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Chorro de agua a 100°C golpea la hoja en frame 130 y quema/explota en 180f
  const hitProgress = interpolate(frame, [65, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const burstProgress = interpolate(frame, [185, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shake =
    frame >= 165 && frame <= 210
      ? interpolate(frame, [165, 185, 210], [16, 10, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const tempBadge = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={MATE_LAVADO_SUBTITLES.scene4BoilingExtraction}
      durationInFrames={MATE_LAVADO_SCENES.scene4BoilingExtraction.durationInFrames}
      transitionIn="cut"
      shakeIntensity={shake}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 52%, #33151B 0%, #170F1A 60%, #090C14 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Chorro coral hirviendo cayendo desde arriba sobre la hoja */}
        <line
          x1="540"
          y1="420"
          x2="540"
          y2={420 + hitProgress * 580}
          stroke={MATE_PALETTE.coralBoiling}
          strokeWidth="36"
          strokeLinecap="round"
          opacity={0.85}
          style={{ filter: "drop-shadow(0 0 28px rgba(255, 107, 74, 0.95))" }}
        />

        {/* Hoja de yerba oscureciéndose / quemándose */}
        <g transform="translate(540, 1120)">
          <path
            d="M -340 0 C -225 -205, 225 -205, 340 0 C 225 205, -225 205, -340 0 Z"
            fill={burstProgress > 0.2 ? "rgba(68, 42, 32, 0.68)" : "rgba(21, 128, 61, 0.42)"}
            stroke={burstProgress > 0.2 ? MATE_PALETTE.coralBoiling : MATE_PALETTE.mintIdeal}
            strokeWidth="8"
            style={{
              filter:
                burstProgress > 0.2
                  ? "drop-shadow(0 0 26px rgba(255, 107, 74, 0.7))"
                  : "none",
            }}
          />

          {/* Esferas de sabor saliendo disparadas de golpe hacia arriba */}
          {BURST_SPHERES.map((s, i) => {
            const x = s.x + s.vx * burstProgress;
            const y = s.y + s.vy * burstProgress;
            const op = interpolate(burstProgress, [0, 0.7, 1], [1, 0.85, 0]);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={s.r}
                fill={MATE_PALETTE.amberAroma}
                opacity={op}
                style={{ filter: "drop-shadow(0 0 16px #FBBF24)" }}
              />
            );
          })}
        </g>
      </svg>

      {/* Badge "100 °C 🔥" */}
      {frame >= 65 && (
        <div
          style={{
            position: "absolute",
            top: 560,
            right: 84,
            transform: `scale(${interpolate(tempBadge, [0, 1], [0.7, 1])})`,
            opacity: tempBadge,
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: "rgba(38, 14, 18, 0.94)",
            border: `4px solid ${MATE_PALETTE.coralBoiling}`,
            color: MATE_PALETTE.coralBoiling,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(255, 107, 74, 0.6)",
            zIndex: 22,
          }}
        >
          100 °C 🔥
        </div>
      )}
    </FullBleedStage>
  );
};
