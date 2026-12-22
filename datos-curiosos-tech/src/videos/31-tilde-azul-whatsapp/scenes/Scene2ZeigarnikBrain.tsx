import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, TILDE_PALETTE } from "../components/FullBleedStage";
import { TILDE_AZUL_SCENES, TILDE_AZUL_SUBTITLES } from "../script";

export const Scene2ZeigarnikBrain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.85 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.65 },
  });

  const waveR1 = (frame * 3.5) % 280;
  const waveR2 = ((frame + 45) * 3.5) % 280;

  return (
    <FullBleedStage
      subtitles={TILDE_AZUL_SUBTITLES.scene2ZeigarnikBrain}
      durationInFrames={TILDE_AZUL_SCENES.scene2ZeigarnikBrain.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 52%, #112A3E 0%, #0B1220 62%, #070C17 100%)",
        }}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${interpolate(zoomIn, [0, 1], [0.8, 1.05])})`,
        }}
      >
        {/* Ondas neuronales expandiéndose */}
        <circle
          cx="540"
          cy="1020"
          r={120 + waveR1}
          fill="none"
          stroke={TILDE_PALETTE.cyanTicks}
          strokeWidth="5"
          opacity={Math.max(0, 1 - waveR1 / 280) * 0.7}
        />
        <circle
          cx="540"
          cy="1020"
          r={120 + waveR2}
          fill="none"
          stroke={TILDE_PALETTE.mintRelief}
          strokeWidth="4"
          opacity={Math.max(0, 1 - waveR2 / 280) * 0.6}
        />

        {/* Cerebro iluminado central */}
        <g
          transform="translate(540, 1020)"
          style={{ filter: "drop-shadow(0 0 32px rgba(56, 189, 248, 0.75))" }}
        >
          <path
            d="M -10 -195 C -145 -195, -225 -95, -215 25 C -208 135, -130 198, -10 185 Z"
            fill="rgba(56, 189, 248, 0.24)"
            stroke={TILDE_PALETTE.cyanTicks}
            strokeWidth="8"
          />
          <path
            d="M 10 -195 C 145 -195, 225 -95, 215 25 C 208 135, 130 198, 10 185 Z"
            fill="rgba(52, 211, 153, 0.22)"
            stroke={TILDE_PALETTE.mintRelief}
            strokeWidth="8"
          />
          {/* Pliegues brillantes */}
          <path
            d="M -150 -45 Q -90 -85 -45 -30 M -160 50 Q -95 15 -45 65 M 150 -45 Q 90 -85 45 -30 M 160 50 Q 95 15 45 65"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Ícono ✓✓ pulsando dentro del cerebro */}
          <text
            x="0"
            y="24"
            textAnchor="middle"
            fill={TILDE_PALETTE.cyanTicks}
            fontSize="78"
            fontWeight="900"
          >
            ✓✓
          </text>
        </g>
      </svg>

      {/* Cartel limpio "Efecto Zeigarnik 🧠" */}
      {frame >= 205 && (
        <div
          style={{
            position: "absolute",
            bottom: 330,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.68, 1])})`,
            opacity: badgePop,
            padding: "20px 44px",
            borderRadius: 28,
            backgroundColor: "rgba(11, 18, 32, 0.95)",
            border: `4px solid ${TILDE_PALETTE.mintRelief}`,
            color: TILDE_PALETTE.mintRelief,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 46,
            fontWeight: 900,
            boxShadow: "0 0 44px rgba(52, 211, 153, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Efecto Zeigarnik 🧠
        </div>
      )}
    </FullBleedStage>
  );
};
