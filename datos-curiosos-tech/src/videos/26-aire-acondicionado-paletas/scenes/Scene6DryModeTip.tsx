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

const HUMIDITY_DROPLETS = [
  { startX: 780, startY: 540, delay: 0, scale: 1.0 },
  { startX: 640, startY: 430, delay: 18, scale: 0.9 },
  { startX: 840, startY: 380, delay: 36, scale: 1.1 },
  { startX: 500, startY: 510, delay: 12, scale: 0.85 },
  { startX: 720, startY: 660, delay: 48, scale: 0.95 },
  { startX: 390, startY: 450, delay: 26, scale: 0.85 },
  { startX: 600, startY: 310, delay: 56, scale: 1.05 },
  { startX: 460, startY: 650, delay: 68, scale: 0.9 },
];

export const Scene6DryModeTip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dryPillEnter = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  const tipBadgeEnter = spring({
    frame: Math.max(0, frame - 225),
    fps,
    config: { damping: 15, stiffness: 195, mass: 0.7 },
  });

  const suctionActive = frame >= 155;

  return (
    <CrossSectionStage
      subtitles={AIRE_SUBTITLES.scene6DryModeTip}
      durationInFrames={AIRE_SCENES.scene6DryModeTip.durationInFrames}
      stageBackground="linear-gradient(180deg, #132333 0%, #172E3B 68%, #101D2A 100%)"
      stageBorderColor="rgba(52, 211, 153, 0.42)"
    >
      <LivingRoomCrossSection season="dry" />

      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Aura fresca verde menta cuando se seca el ambiente */}
        <ellipse
          cx="545"
          cy="660"
          rx="270"
          ry="165"
          fill={AIRE_PALETTE.mintDry}
          opacity={interpolate(frame, [240, 380], [0, 0.2], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          style={{ filter: "blur(26px)" }}
        />

        {/* Gotitas de humedad flotando y siendo absorbidas hacia el split */}
        {HUMIDITY_DROPLETS.map((d, i) => {
          const cycle = suctionActive
            ? ((frame - 155 + d.delay) % 120) / 120
            : 0;
          const x = suctionActive
            ? interpolate(cycle, [0, 1], [d.startX, 185])
            : d.startX + Math.sin(frame * 0.06 + i) * 10;
          const y = suctionActive
            ? interpolate(cycle, [0, 1], [d.startY, 178])
            : d.startY + Math.cos(frame * 0.05 + i) * 12;
          const opacity = suctionActive
            ? interpolate(cycle, [0, 0.15, 0.85, 1], [0, 0.92, 0.85, 0])
            : 0.82;

          return (
            <g
              key={i}
              transform={`translate(${x}, ${y}) scale(${d.scale})`}
              opacity={opacity}
              style={{ filter: "drop-shadow(0 0 10px rgba(52, 211, 153, 0.75))" }}
            >
              <path
                d="M 0 -18 C -12 -2, -14 14, 0 18 C 14 14, 12 -2, 0 -18 Z"
                fill={suctionActive ? AIRE_PALETTE.mintDry : AIRE_PALETTE.cyanCool}
                stroke="#E0F2FE"
                strokeWidth="2"
              />
              <circle cx="-4" cy="3" r="3" fill="#FFFFFF" opacity="0.65" />
            </g>
          );
        })}

        <SplitACUnit mode="dry" louverAngle={8} tempLabel="DRY" />
        <SeatedCharacter
          mood={frame >= 260 ? "fresh" : "neutral"}
          animFrame={frame}
        />
      </svg>

      {/* Pill de modo DRY 💧 en verde menta */}
      <div
        style={{
          position: "absolute",
          top: 90,
          right: 68,
          padding: "14px 28px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `3px solid ${AIRE_PALETTE.mintDry}`,
          color: AIRE_PALETTE.mintDry,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 34,
          fontWeight: 900,
          boxShadow: "0 0 28px rgba(52, 211, 153, 0.5)",
          opacity: dryPillEnter,
          transform: `scale(${interpolate(dryPillEnter, [0, 1], [0.75, 1])})`,
        }}
      >
        DRY 💧
      </div>

      {/* Badge "Saca humedad • Ahorra luz ⚡✅" */}
      {frame >= 220 && (
        <div
          style={{
            position: "absolute",
            bottom: 85,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(tipBadgeEnter, [0, 1], [0.78, 1])})`,
            opacity: tipBadgeEnter,
            padding: "16px 32px",
            borderRadius: 24,
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `3px solid ${AIRE_PALETTE.mintDry}`,
            color: AIRE_PALETTE.mintDry,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            boxShadow: "0 0 32px rgba(52, 211, 153, 0.48)",
            whiteSpace: "nowrap",
          }}
        >
          Saca humedad • Ahorra luz ⚡✅
        </div>
      )}
    </CrossSectionStage>
  );
};
