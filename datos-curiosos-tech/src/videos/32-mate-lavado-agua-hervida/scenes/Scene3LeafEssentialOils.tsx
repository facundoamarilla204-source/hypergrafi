import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, MATE_PALETTE } from "../components/FullBleedStage";
import { MATE_LAVADO_SCENES, MATE_LAVADO_SUBTITLES } from "../script";

const OIL_SPHERES = [
  { x: -165, y: -25, r: 22, gold: true },
  { x: -85, y: -62, r: 18, gold: false },
  { x: -40, y: 45, r: 24, gold: true },
  { x: 35, y: -42, r: 26, gold: true },
  { x: 95, y: 38, r: 20, gold: false },
  { x: 160, y: -15, r: 22, gold: true },
  { x: -115, y: 55, r: 16, gold: false },
  { x: 15, y: 12, r: 20, gold: false },
];

export const Scene3LeafEssentialOils: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leafEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 150, mass: 0.8 },
  });

  const labelEnter = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: { damping: 14, stiffness: 205, mass: 0.65 },
  });

  return (
    <FullBleedStage
      subtitles={MATE_LAVADO_SUBTITLES.scene3LeafEssentialOils}
      durationInFrames={MATE_LAVADO_SCENES.scene3LeafEssentialOils.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 52%, #0F2E28 0%, #0A1622 62%, #060B14 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Hoja de yerba mate en primer plano translúcido */}
        <g
          transform={`translate(540, 1020) scale(${interpolate(leafEnter, [0, 1], [0.84, 1.05])})`}
        >
          <path
            d="M -360 0 C -240 -220, 240 -220, 360 0 C 240 220, -240 220, -360 0 Z"
            fill="rgba(21, 128, 61, 0.34)"
            stroke={MATE_PALETTE.mintIdeal}
            strokeWidth="8"
            style={{ filter: "drop-shadow(0 0 28px rgba(52, 211, 153, 0.5))" }}
          />
          {/* Nervadura central */}
          <line x1="-320" y1="0" x2="320" y2="0" stroke="rgba(134, 239, 172, 0.45)" strokeWidth="6" />
          <line x1="-140" y1="0" x2="-40" y2="-110" stroke="rgba(134, 239, 172, 0.3)" strokeWidth="4" />
          <line x1="20" y1="0" x2="120" y2="110" stroke="rgba(134, 239, 172, 0.3)" strokeWidth="4" />

          {/* Esferas doradas (#FBBF24) y verde menta (#34D399) de aceites esenciales */}
          {OIL_SPHERES.map((s, i) => {
            const pulse = 1 + Math.sin(frame * 0.1 + i) * 0.12;
            const color = s.gold ? MATE_PALETTE.amberAroma : MATE_PALETTE.mintIdeal;
            return (
              <g
                key={i}
                transform={`translate(${s.x + Math.sin(frame * 0.05 + i) * 8}, ${s.y + Math.cos(frame * 0.05 + i) * 8}) scale(${pulse})`}
                style={{ filter: `drop-shadow(0 0 14px ${color})` }}
              >
                <circle cx="0" cy="0" r={s.r} fill={color} opacity="0.88" />
                <circle cx={-s.r * 0.3} cy={-s.r * 0.3} r={s.r * 0.25} fill="#FFFFFF" opacity="0.7" />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Etiqueta "Aceites esenciales y sabor" */}
      {frame >= 120 && (
        <div
          style={{
            position: "absolute",
            bottom: 315,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(labelEnter, [0, 1], [0.75, 1])})`,
            opacity: labelEnter,
            padding: "18px 40px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 18, 32, 0.94)",
            border: `3.5px solid ${MATE_PALETTE.amberAroma}`,
            color: MATE_PALETTE.amberLight,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 38px rgba(251, 191, 36, 0.5)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Aceites esenciales y sabor ✨
        </div>
      )}
    </FullBleedStage>
  );
};
