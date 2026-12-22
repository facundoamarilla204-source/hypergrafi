import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, MATE_PALETTE } from "../components/FullBleedStage";
import { MATE_LAVADO_SCENES, MATE_LAVADO_SUBTITLES } from "../script";

const FLOATING_LEAVES = [
  { x: 240, y: 780, rot: -22, scale: 1.1 },
  { x: 780, y: 840, rot: 34, scale: 1.0 },
  { x: 520, y: 1050, rot: -12, scale: 1.35 },
  { x: 290, y: 1290, rot: 48, scale: 0.95 },
  { x: 760, y: 1320, rot: -38, scale: 1.15 },
];

export const Scene2ZoomIntoYerba: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.85 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={MATE_LAVADO_SUBTITLES.scene2ZoomIntoYerba}
      durationInFrames={MATE_LAVADO_SCENES.scene2ZoomIntoYerba.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 54%, #103328 0%, #0A1E1E 58%, #070E17 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${interpolate(zoomIn, [0, 1], [0.78, 1.08])})`,
        }}
      >
        {/* Burbujas subiendo en el agua caliente */}
        {[180, 360, 540, 720, 890].map((bx, i) => {
          const by = 1750 - ((frame * 5.5 + i * 240) % 1300);
          return (
            <circle
              key={i}
              cx={bx + Math.sin(frame * 0.08 + i) * 18}
              cy={by}
              r={10 + (i % 3) * 5}
              fill="none"
              stroke="rgba(186, 230, 253, 0.45)"
              strokeWidth="3.5"
            />
          );
        })}

        {/* Hojas de yerba mate flotando en vista macro */}
        {FLOATING_LEAVES.map((leaf, idx) => (
          <g
            key={idx}
            transform={`translate(${leaf.x}, ${leaf.y + Math.sin(frame * 0.06 + idx) * 16}) rotate(${leaf.rot + Math.sin(frame * 0.04 + idx) * 6}) scale(${leaf.scale})`}
            style={{ filter: "drop-shadow(0 0 18px rgba(52, 211, 153, 0.35))" }}
          >
            <path
              d="M -95 0 C -60 -58, 60 -58, 95 0 C 60 58, -60 58, -95 0 Z"
              fill="#15803D"
              stroke={MATE_PALETTE.mintIdeal}
              strokeWidth="4"
            />
            <line x1="-80" y1="0" x2="80" y2="0" stroke="#86EFAC" strokeWidth="3.5" opacity="0.7" />
          </g>
        ))}
      </svg>

      {/* Badge "¿Qué pasa a nivel químico? 🤔" */}
      {frame >= 85 && (
        <div
          style={{
            position: "absolute",
            bottom: 330,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.72, 1])})`,
            opacity: badgePop,
            padding: "18px 40px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3.5px solid ${MATE_PALETTE.cyanWater}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 36px rgba(56, 189, 248, 0.48)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          ¿Qué pasa a nivel químico? 🤔
        </div>
      )}
    </FullBleedStage>
  );
};
