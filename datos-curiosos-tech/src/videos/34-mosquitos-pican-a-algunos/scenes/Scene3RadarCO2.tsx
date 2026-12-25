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
import { MosquitoSvg, RadarGridBackdrop } from "../svg/MosquitoIllustrations";

export const Scene3RadarCO2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = MOSQUITOS_SCENES.scene3RadarCO2.durationInFrames;

  // Pulso de respiración / faro en la oscuridad
  const breathCycle = (Math.sin(frame * 0.085) + 1) / 2;
  const beaconScale = interpolate(breathCycle, [0, 1], [0.85, 1.35]);

  // Mosquito acercándose desde la derecha atraído por el CO₂
  const mosquitoX = interpolate(frame, [25, duration - 30], [980, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mosquitoY =
    780 + Math.sin(frame * 0.08) * 32 - interpolate(frame, [0, duration], [0, -90]);

  const badgePop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.68 },
  });

  const particles = [
    { x: 350, y: 920, r: 22, speed: 0.04, phase: 0 },
    { x: 420, y: 860, r: 30, speed: 0.032, phase: 1.2 },
    { x: 495, y: 910, r: 26, speed: 0.045, phase: 2.4 },
    { x: 460, y: 800, r: 18, speed: 0.05, phase: 3.6 },
    { x: 545, y: 850, r: 34, speed: 0.028, phase: 0.7 },
    { x: 390, y: 780, r: 16, speed: 0.042, phase: 4.1 },
  ];

  return (
    <FullBleedStage
      subtitles={MOSQUITOS_SUBTITLES.scene3RadarCO2}
      durationInFrames={duration}
      transitionIn="zoom"
    >
      <RadarGridBackdrop
        animFrame={frame}
        cx={300}
        cy={1060}
        accentColor={MOSQUITO_PALETTE.cyanRadar}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="co2Beacon" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.55)" />
            <stop offset="50%" stopColor="rgba(56, 189, 248, 0.18)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
          </radialGradient>
        </defs>

        {/* Faro luminoso de CO₂ expandiéndose */}
        <circle
          cx={310}
          cy={940}
          r={240 * beaconScale}
          fill="url(#co2Beacon)"
        />

        {/* Silueta nocturna del personaje exhalando */}
        <g transform="translate(230, 1140)">
          <rect
            x="-95"
            y="40"
            width="190"
            height="340"
            rx="65"
            fill="#1E293B"
            stroke={MOSQUITO_PALETTE.cyanRadar}
            strokeWidth="4"
          />
          <circle
            cx="0"
            cy="-90"
            r="82"
            fill="#1E293B"
            stroke={MOSQUITO_PALETTE.cyanRadar}
            strokeWidth="4"
          />
          {/* Pulmones / metabolismo brillando */}
          <ellipse
            cx="-28"
            cy="145"
            rx="30"
            ry="52"
            fill="rgba(56, 189, 248, 0.35)"
            stroke={MOSQUITO_PALETTE.cyanLight}
            strokeWidth="3"
          />
          <ellipse
            cx="28"
            cy="145"
            rx="30"
            ry="52"
            fill="rgba(56, 189, 248, 0.35)"
            stroke={MOSQUITO_PALETTE.cyanLight}
            strokeWidth="3"
          />
        </g>

        {/* Nube luminosa cian de CO₂ */}
        {particles.map((p, idx) => {
          const drift = ((frame * p.speed + p.phase) % 1);
          const px = p.x + drift * 240;
          const py = p.y - drift * 140 + Math.sin(frame * 0.06 + idx) * 16;
          const op = interpolate(drift, [0, 0.25, 1], [0, 0.8, 0]);
          return (
            <g key={idx} opacity={op}>
              <circle
                cx={px}
                cy={py}
                r={p.r * (0.8 + drift * 0.6)}
                fill="rgba(56, 189, 248, 0.28)"
                stroke={MOSQUITO_PALETTE.cyanLight}
                strokeWidth="2.5"
                style={{
                  filter: "drop-shadow(0 0 14px rgba(56, 189, 248, 0.7))",
                }}
              />
            </g>
          );
        })}

        {/* Mosquito volando hacia el faro de CO₂ */}
        <MosquitoSvg
          x={mosquitoX}
          y={mosquitoY}
          scale={1.85}
          rotation={12}
          animFrame={frame}
          glowColor={MOSQUITO_PALETTE.cyanRadar}
          flipX
        />
      </svg>

      {/* Badge cian CO₂ */}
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
          border: `3.5px solid ${MOSQUITO_PALETTE.cyanRadar}`,
          color: "#FFFFFF",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 42,
          fontWeight: 900,
          boxShadow: "0 0 38px rgba(56, 189, 248, 0.45)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        <span style={{ color: MOSQUITO_PALETTE.cyanRadar }}>CO₂</span> · Faro en la oscuridad
      </div>
    </FullBleedStage>
  );
};
