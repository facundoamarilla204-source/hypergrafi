import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, MOSQUITO_PALETTE } from "../components/FullBleedStage";
import { MOSQUITOS_SCENES, MOSQUITOS_SUBTITLES } from "../script";

export const Scene5RadarBacteriasTipoO: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = MOSQUITOS_SCENES.scene5RadarBacteriasTipoO.durationInFrames;

  // Zoom macro suave hacia la superficie de la piel
  const macroZoom = interpolate(frame, [0, duration], [1.0, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge "Sangre tipo O" aparece cuando el guion menciona el tipo de sangre (~frame 270)
  const tipoOPop = spring({
    frame: Math.max(0, frame - 265),
    fps,
    config: { damping: 12, stiffness: 225, mass: 0.65 },
  });

  const pulseRing = (frame * 0.025) % 1;

  // Micro-bacterias naturales en verde menta (#34D399)
  const bacteria = [
    { x: 220, y: 1020, r: 22, rot: 25, phase: 0 },
    { x: 410, y: 940, r: 28, rot: -15, phase: 1.1 },
    { x: 640, y: 1040, r: 24, rot: 40, phase: 2.3 },
    { x: 850, y: 960, r: 20, rot: -35, phase: 3.4 },
    { x: 310, y: 1210, r: 26, rot: 12, phase: 4.5 },
    { x: 540, y: 1180, r: 30, rot: -22, phase: 0.7 },
    { x: 760, y: 1220, r: 22, rot: 30, phase: 1.9 },
  ];

  return (
    <FullBleedStage
      subtitles={MOSQUITOS_SUBTITLES.scene5RadarBacteriasTipoO}
      durationInFrames={duration}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${macroZoom})`,
          transformOrigin: "50% 60%",
        }}
      >
        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="skinMacroBg" cx="50%" cy="62%" r="60%">
              <stop offset="0%" stopColor="rgba(52, 211, 153, 0.16)" />
              <stop offset="60%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#0B1220" />
            </radialGradient>
            <linearGradient id="skinLayer" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(253, 186, 116, 0.22)" />
              <stop offset="100%" stopColor="rgba(124, 45, 18, 0.35)" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1080" height="1920" fill="url(#skinMacroBg)" />

          {/* Superficie macro de la piel */}
          <path
            d="M -40 1280 Q 270 1210 540 1275 T 1120 1260 L 1120 1940 L -40 1940 Z"
            fill="url(#skinLayer)"
            stroke="rgba(253, 186, 116, 0.45)"
            strokeWidth="4"
          />

          {/* Micro-partículas / bacterias en verde menta */}
          {bacteria.map((b, idx) => {
            const floatY = Math.sin(frame * 0.06 + b.phase) * 18;
            const floatX = Math.cos(frame * 0.05 + b.phase) * 14;
            return (
              <g
                key={idx}
                transform={`translate(${b.x + floatX}, ${b.y + floatY}) rotate(${b.rot + Math.sin(frame * 0.04) * 10})`}
                style={{
                  filter: "drop-shadow(0 0 18px rgba(52, 211, 153, 0.7))",
                }}
              >
                <rect
                  x={-b.r}
                  y={-b.r * 0.48}
                  width={b.r * 2}
                  height={b.r * 0.96}
                  rx={b.r * 0.48}
                  fill="rgba(52, 211, 153, 0.28)"
                  stroke={MOSQUITO_PALETTE.mintBacteria}
                  strokeWidth="3.5"
                />
                <circle
                  cx={-b.r * 0.35}
                  cy={0}
                  r={4.5}
                  fill={MOSQUITO_PALETTE.mintLight}
                />
                <circle
                  cx={b.r * 0.35}
                  cy={0}
                  r={4.5}
                  fill={MOSQUITO_PALETTE.mintLight}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Badge pulsante "🩸 Sangre tipo O" */}
      <div
        style={{
          position: "absolute",
          top: 660,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(tipoOPop, [0, 1], [0.6, 1])})`,
          opacity: tipoOPop,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 20,
        }}
      >
        <div
          style={{
            position: "relative",
            padding: "28px 56px",
            borderRadius: 34,
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `4px solid ${MOSQUITO_PALETTE.coralHeat}`,
            boxShadow: "0 0 54px rgba(255, 107, 74, 0.58)",
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          {/* Pulso expansivo */}
          <div
            style={{
              position: "absolute",
              inset: -8,
              borderRadius: 40,
              border: `4px solid ${MOSQUITO_PALETTE.coralHeat}`,
              transform: `scale(${interpolate(pulseRing, [0, 1], [1, 1.18])})`,
              opacity: interpolate(pulseRing, [0, 0.25, 1], [0, 0.75, 0]),
              pointerEvents: "none",
            }}
          />
          <span style={{ fontSize: 54 }}>🩸</span>
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 52,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
            }}
          >
            Sangre tipo{" "}
            <span style={{ color: MOSQUITO_PALETTE.coralHeat }}>O</span>
          </span>
        </div>
      </div>

      {/* Etiqueta inferior de bacterias */}
      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: "50%",
          transform: "translateX(-50%)",
          padding: "18px 40px",
          borderRadius: 26,
          backgroundColor: "rgba(11, 18, 32, 0.9)",
          border: `3px solid ${MOSQUITO_PALETTE.mintBacteria}`,
          color: MOSQUITO_PALETTE.mintLight,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 38,
          fontWeight: 900,
          boxShadow: "0 0 32px rgba(52, 211, 153, 0.4)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        🦠 Bacterias de la piel
      </div>
    </FullBleedStage>
  );
};
