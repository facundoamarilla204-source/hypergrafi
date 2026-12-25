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
import { MosquitoSvg } from "../svg/MosquitoIllustrations";

export const Scene4RadarCalorLactico: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = MOSQUITOS_SCENES.scene4RadarCalorLactico.durationInFrames;

  const thermalPulse = 0.85 + Math.sin(frame * 0.12) * 0.15;

  const badgePop = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 14, stiffness: 215, mass: 0.68 },
  });

  // Partículas de transpiración y ácido láctico subiendo desde la piel
  const sweatParticles = [
    { x: 380, y: 1050, speed: 0.025, phase: 0.1 },
    { x: 460, y: 980, speed: 0.03, phase: 0.4 },
    { x: 540, y: 1080, speed: 0.022, phase: 0.7 },
    { x: 620, y: 990, speed: 0.028, phase: 0.25 },
    { x: 700, y: 1060, speed: 0.026, phase: 0.55 },
    { x: 500, y: 900, speed: 0.032, phase: 0.85 },
  ];

  return (
    <FullBleedStage
      subtitles={MOSQUITOS_SUBTITLES.scene4RadarCalorLactico}
      durationInFrames={duration}
      transitionIn="zoom"
    >
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="thermalBody" cx="50%" cy="55%" r="48%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="45%" stopColor="#FF6B4A" />
            <stop offset="80%" stopColor="#991B1B" />
            <stop offset="100%" stopColor="rgba(11, 18, 32, 0)" />
          </radialGradient>
          <radialGradient id="thermalAura" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="rgba(255, 107, 74, 0.35)" />
            <stop offset="60%" stopColor="rgba(251, 191, 36, 0.12)" />
            <stop offset="100%" stopColor="#0B1220" />
          </radialGradient>
        </defs>

        {/* Base nocturna térmica */}
        <rect x="0" y="0" width="1080" height="1920" fill="#0B1220" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#thermalAura)" />

        {/* Silueta humana en visión térmica */}
        <g transform="translate(540, 1140) scale(1.18)">
          <ellipse
            cx="0"
            cy="20"
            rx={250 * thermalPulse}
            ry={380 * thermalPulse}
            fill="url(#thermalBody)"
            opacity="0.45"
          />
          <rect
            x="-135"
            y="10"
            width="270"
            height="430"
            rx="95"
            fill="url(#thermalBody)"
            stroke="#FBBF24"
            strokeWidth="4"
          />
          <circle
            cx="0"
            cy="-140"
            r="105"
            fill="url(#thermalBody)"
            stroke="#FDE68A"
            strokeWidth="4"
          />
        </g>

        {/* Ondas de calor y partículas de ácido láctico */}
        {sweatParticles.map((p, idx) => {
          const t = (frame * p.speed + p.phase) % 1;
          const py = p.y - t * 320;
          const px = p.x + Math.sin(frame * 0.08 + idx) * 24;
          const op = interpolate(t, [0, 0.2, 0.85, 1], [0, 0.95, 0.8, 0]);
          return (
            <g key={idx} opacity={op}>
              <circle
                cx={px}
                cy={py}
                r={12}
                fill={MOSQUITO_PALETTE.amberLactic}
                style={{
                  filter: "drop-shadow(0 0 14px rgba(251, 191, 36, 0.9))",
                }}
              />
              <circle
                cx={px}
                cy={py}
                r={24}
                fill="none"
                stroke={MOSQUITO_PALETTE.coralHeat}
                strokeWidth="2.5"
              />
            </g>
          );
        })}

        {/* Mosquito detectando el calor desde arriba */}
        <MosquitoSvg
          x={780 + Math.sin(frame * 0.07) * 24}
          y={730 + Math.cos(frame * 0.09) * 18}
          scale={1.55}
          rotation={18}
          animFrame={frame}
          glowColor={MOSQUITO_PALETTE.coralHeat}
          flipX
        />
      </svg>

      {/* Badge térmico */}
      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.78, 1])})`,
          opacity: badgePop,
          padding: "20px 44px",
          borderRadius: 28,
          backgroundColor: "rgba(11, 18, 32, 0.92)",
          border: `3.5px solid ${MOSQUITO_PALETTE.coralHeat}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 40,
          fontWeight: 900,
          boxShadow: "0 0 38px rgba(255, 107, 74, 0.45)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        🔥 Calor + <span style={{ color: MOSQUITO_PALETTE.amberLactic }}>Ácido láctico</span>
      </div>
    </FullBleedStage>
  );
};
