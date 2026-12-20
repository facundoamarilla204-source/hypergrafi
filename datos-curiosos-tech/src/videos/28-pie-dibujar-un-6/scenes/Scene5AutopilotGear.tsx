import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, PIE_SEIS_PALETTE } from "../components/FullBleedStage";
import { PIE_SEIS_SCENES, PIE_SEIS_SUBTITLES } from "../script";

export const Scene5AutopilotGear: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gearSpin = frame * 2.4;
  const pulseOffset = -(frame * 8);

  const badgeEnter = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  // Dientes del engranaje
  const teeth = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <FullBleedStage
      subtitles={PIE_SEIS_SUBTITLES.scene5AutopilotGear}
      durationInFrames={PIE_SEIS_SCENES.scene5AutopilotGear.durationInFrames}
      transitionIn="slideLeft"
    >
      {/* Fondo de red neuronal profunda full-bleed */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 48%, #102A43 0%, #0B1526 58%, #070C17 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Red neuronal sutil de fondo */}
        <g opacity="0.22">
          {[
            [180, 560, 420, 760],
            [900, 560, 660, 760],
            [140, 1100, 390, 940],
            [940, 1100, 690, 940],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={PIE_SEIS_PALETTE.cyanClockwise}
              strokeWidth="3"
              strokeDasharray="10 10"
            />
          ))}
        </g>

        {/* Dos correas / canales de pulsos sincronizados bajando desde el engranaje */}
        <g style={{ filter: "drop-shadow(0 0 14px rgba(56, 189, 248, 0.8))" }}>
          <path
            d="M 410 1050 L 340 1640"
            fill="none"
            stroke="rgba(56, 189, 248, 0.28)"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M 410 1050 L 340 1640"
            fill="none"
            stroke={PIE_SEIS_PALETTE.cyanClockwise}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="32 28"
            strokeDashoffset={pulseOffset}
          />

          <path
            d="M 670 1050 L 740 1640"
            fill="none"
            stroke="rgba(56, 189, 248, 0.28)"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M 670 1050 L 740 1640"
            fill="none"
            stroke={PIE_SEIS_PALETTE.cyanClockwise}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="32 28"
            strokeDashoffset={pulseOffset}
          />
        </g>

        {/* Gran engranaje luminoso cian girando en sentido horario */}
        <g
          transform={`translate(540, 910) rotate(${gearSpin})`}
          style={{ filter: "drop-shadow(0 0 32px rgba(56, 189, 248, 0.85))" }}
        >
          {teeth.map((deg) => (
            <rect
              key={deg}
              x="-24"
              y="-228"
              width="48"
              height="48"
              rx="10"
              fill={PIE_SEIS_PALETTE.cyanClockwise}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle
            cx="0"
            cy="0"
            r="186"
            fill="#0F2942"
            stroke={PIE_SEIS_PALETTE.cyanClockwise}
            strokeWidth="18"
          />
          <circle
            cx="0"
            cy="0"
            r="112"
            fill="none"
            stroke={PIE_SEIS_PALETTE.cyanLight}
            strokeWidth="6"
            strokeDasharray="24 16"
          />
          <circle cx="0" cy="0" r="46" fill={PIE_SEIS_PALETTE.cyanClockwise} />
        </g>

        {/* Símbolo ↻ fijo en el centro del engranaje */}
        <text
          x="540"
          y="928"
          textAnchor="middle"
          fill="#0B1220"
          fontSize="58"
          fontWeight="900"
        >
          ↻
        </text>

        {/* Nodos inferiores sincronizados (Mano ↻ y Pie ↻) */}
        <g transform="translate(340, 1650)">
          <circle cx="0" cy="0" r="64" fill="#0F172A" stroke={PIE_SEIS_PALETTE.cyanClockwise} strokeWidth="6" />
          <text x="0" y="18" textAnchor="middle" fontSize="54">✋</text>
        </g>
        <g transform="translate(740, 1650)">
          <circle cx="0" cy="0" r="64" fill="#0F172A" stroke={PIE_SEIS_PALETTE.cyanClockwise} strokeWidth="6" />
          <text x="0" y="18" textAnchor="middle" fontSize="54">🦶</text>
        </g>
      </svg>

      {/* Badge "Mismo control • Sentido ↻" */}
      <div
        style={{
          position: "absolute",
          top: 560,
          left: "50%",
          transform: `translate(-50%, 0) scale(${interpolate(badgeEnter, [0, 1], [0.78, 1])})`,
          opacity: badgeEnter,
          padding: "16px 36px",
          borderRadius: 999,
          backgroundColor: "rgba(11, 18, 32, 0.92)",
          border: `3px solid ${PIE_SEIS_PALETTE.cyanClockwise}`,
          color: PIE_SEIS_PALETTE.cyanClockwise,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 38,
          fontWeight: 900,
          boxShadow: "0 0 32px rgba(56, 189, 248, 0.5)",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        Mismo control • Sentido ↻
      </div>
    </FullBleedStage>
  );
};
