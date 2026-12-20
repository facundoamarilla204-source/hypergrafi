import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CELULAR_PALETTE, FullBleedStage } from "../components/FullBleedStage";
import { CELULAR_ESCUCHA_SCENES, CELULAR_ESCUCHA_SUBTITLES } from "../script";

const BRAIN_NODES = [
  { x: 540, y: 840 },
  { x: 400, y: 920 },
  { x: 680, y: 920 },
  { x: 350, y: 1060 },
  { x: 730, y: 1060 },
  { x: 440, y: 1185 },
  { x: 640, y: 1185 },
  { x: 540, y: 1030 },
];

export const Scene6AlgorithmBrain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.85 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  const percent = Math.round(
    interpolate(frame, [110, 290], [64, 98], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const orbitAngle = frame * 0.025;
  const pulseOffset = -(frame * 6);

  return (
    <FullBleedStage
      subtitles={CELULAR_ESCUCHA_SUBTITLES.scene6AlgorithmBrain}
      durationInFrames={CELULAR_ESCUCHA_SCENES.scene6AlgorithmBrain.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 52%, #102D3A 0%, #0B1526 58%, #070C17 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${interpolate(zoomIn, [0, 1], [0.82, 1.04])})`,
        }}
      >
        {/* Halo del cerebro digital */}
        <circle
          cx="540"
          cy="1025"
          r="285"
          fill="rgba(52, 211, 153, 0.1)"
          stroke="rgba(56, 189, 248, 0.25)"
          strokeWidth="4"
          strokeDasharray="16 14"
        />

        {/* Conexiones entre nodos del cerebro digital */}
        <g style={{ filter: "drop-shadow(0 0 12px rgba(56, 189, 248, 0.7))" }}>
          {BRAIN_NODES.map((n, i) =>
            BRAIN_NODES.slice(i + 1).map((m, j) => (
              <line
                key={`${i}-${j}`}
                x1={n.x}
                y1={n.y}
                x2={m.x}
                y2={m.y}
                stroke={
                  (i + j) % 2 === 0
                    ? CELULAR_PALETTE.cyanGps
                    : CELULAR_PALETTE.mintAlgo
                }
                strokeWidth="4"
                strokeDasharray="18 14"
                strokeDashoffset={pulseOffset - (i + j) * 10}
                opacity="0.72"
              />
            ))
          )}
        </g>

        {/* Nodos luminosos */}
        {BRAIN_NODES.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={i === 7 ? 32 : 18 + Math.sin(frame * 0.12 + i) * 4}
            fill={i % 2 === 0 ? CELULAR_PALETTE.cyanGps : CELULAR_PALETTE.mintAlgo}
            stroke="#FFFFFF"
            strokeWidth="4"
            style={{ filter: "drop-shadow(0 0 16px rgba(52, 211, 153, 0.9))" }}
          />
        ))}

        {/* Piezas / anuncios flotando y orbitando alrededor del cerebro */}
        {[
          { label: "✈️ Vuelos", angle: orbitAngle, color: CELULAR_PALETTE.coralAd },
          { label: "📍 GPS", angle: orbitAngle + 2.1, color: CELULAR_PALETTE.cyanGps },
          { label: "⏱️ 4.2s", angle: orbitAngle + 4.2, color: CELULAR_PALETTE.amberHighlight },
        ].map((item, idx) => {
          const x = 540 + Math.cos(item.angle) * 340;
          const y = 1025 + Math.sin(item.angle) * 260;
          return (
            <g key={idx} transform={`translate(${x}, ${y})`}>
              <rect
                x="-95"
                y="-36"
                width="190"
                height="72"
                rx="22"
                fill="rgba(11, 18, 32, 0.92)"
                stroke={item.color}
                strokeWidth="3.5"
              />
              <text
                x="0"
                y="11"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize="30"
                fontWeight="900"
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Badge "Predicción algorítmica 98% 🎯" */}
      {frame >= 135 && (
        <div
          style={{
            position: "absolute",
            bottom: 300,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`,
            opacity: badgePop,
            padding: "20px 40px",
            borderRadius: 28,
            backgroundColor: "rgba(11, 18, 32, 0.95)",
            border: `4px solid ${CELULAR_PALETTE.mintAlgo}`,
            color: CELULAR_PALETTE.mintAlgo,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: "0 0 42px rgba(52, 211, 153, 0.6)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Predicción algorítmica {percent}% 🎯
        </div>
      )}
    </FullBleedStage>
  );
};
