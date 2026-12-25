import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, NERVE_PALETTE } from "../components/FullBleedStage";
import { PIERNA_DORMIDA_SCENES, PIERNA_DORMIDA_SUBTITLES } from "../script";
import {
  BrainNodeSvg,
  NeuralNetworkBackdrop,
} from "../svg/NerveIllustrations";

export const Scene3NervioCableElectrico: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom-through suave hacia el interior del cable nervioso
  const camScale = interpolate(frame, [0, 348], [1.0, 1.14], {
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.62 },
  });

  // Pulsos bidireccionales viajando rápido entre pie (abajo) y cerebro (arriba)
  const upPulses = [0, 0.25, 0.5, 0.75];
  const downPulses = [0.12, 0.37, 0.62, 0.87];

  return (
    <FullBleedStage
      subtitles={PIERNA_DORMIDA_SUBTITLES.scene3NervioCableElectrico}
      durationInFrames={PIERNA_DORMIDA_SCENES.scene3NervioCableElectrico.durationInFrames}
      transitionIn="zoom"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 55%",
        }}
      >
        <NeuralNetworkBackdrop
          animFrame={frame}
          accentColor={NERVE_PALETTE.cyanSignal}
        />

        <svg
          viewBox="0 0 1080 1920"
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Silueta translúcida del interior de la pierna ocupando todo el alto */}
          <path
            d="M 275 430 C 260 880, 290 1300, 325 1920 L 755 1920 C 790 1300, 820 880, 805 430 Z"
            fill="rgba(15, 23, 42, 0.65)"
            stroke="rgba(56, 189, 248, 0.2)"
            strokeWidth="4"
          />

          {/* Gran cable nervioso translúcido cian (de abajo a arriba) */}
          <g>
            {/* Halo exterior del cable */}
            <rect
              x="445"
              y="620"
              width="190"
              height="1120"
              rx="95"
              fill="rgba(56, 189, 248, 0.14)"
              stroke={NERVE_PALETTE.cyanSignal}
              strokeWidth="6"
              style={{
                filter: "drop-shadow(0 0 28px rgba(56, 189, 248, 0.45))",
              }}
            />

            {/* Filamentos internos del cable */}
            {[-46, -16, 16, 46].map((dx, i) => (
              <line
                key={i}
                x1={540 + dx}
                y1="665"
                x2={540 + dx}
                y2="1690"
                stroke="#0284C7"
                strokeWidth="6"
                opacity={0.5}
              />
            ))}

            {/* Pulsos veloces SUBIENDO (Pie -> Cerebro) */}
            {upPulses.map((offset, idx) => {
              const t = ((frame * 0.022 + offset) % 1);
              const y = interpolate(t, [0, 1], [1660, 680]);
              const x = 510 + (idx % 2 === 0 ? -16 : 16);
              return (
                <g key={`up-${idx}`}>
                  <line
                    x1={x}
                    y1={y + 42}
                    x2={x}
                    y2={y - 26}
                    stroke={NERVE_PALETTE.cyanLight}
                    strokeWidth="12"
                    strokeLinecap="round"
                    style={{
                      filter: "drop-shadow(0 0 18px rgba(56, 189, 248, 1))",
                    }}
                  />
                  <circle cx={x} cy={y - 26} r="10" fill="#FFFFFF" />
                </g>
              );
            })}

            {/* Pulsos veloces BAJANDO (Cerebro -> Pie) */}
            {downPulses.map((offset, idx) => {
              const t = ((frame * 0.022 + offset) % 1);
              const y = interpolate(t, [0, 1], [680, 1660]);
              const x = 570 + (idx % 2 === 0 ? -16 : 16);
              return (
                <g key={`down-${idx}`}>
                  <line
                    x1={x}
                    y1={y - 42}
                    x2={x}
                    y2={y + 26}
                    stroke={NERVE_PALETTE.mintRecovery}
                    strokeWidth="10"
                    strokeLinecap="round"
                    style={{
                      filter: "drop-shadow(0 0 16px rgba(52, 211, 153, 0.95))",
                    }}
                  />
                  <circle cx={x} cy={y + 26} r="8" fill="#ECFDF5" />
                </g>
              );
            })}
          </g>

          {/* Nodo Cerebro arriba */}
          <BrainNodeSvg
            cx={540}
            cy={575}
            scale={1.08}
            color={NERVE_PALETTE.cyanSignal}
            animFrame={frame}
          />

          {/* Nodo Pie abajo */}
          <g transform="translate(540, 1730)">
            <circle
              cx="0"
              cy="0"
              r="76"
              fill="#0F172A"
              stroke={NERVE_PALETTE.cyanSignal}
              strokeWidth="5"
            />
            <path
              d="M -26 -24 L -16 18 L 34 26 C 46 28, 46 42, 30 42 L -28 42 C -38 42, -44 34, -44 22 L -44 -24 Z"
              fill={NERVE_PALETTE.cyanLight}
            />
          </g>
        </svg>
      </div>

      {/* Badge "Señal activa ⚡" */}
      {frame >= 60 && (
        <div
          style={{
            position: "absolute",
            bottom: 265,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.72, 1])})`,
            opacity: badgePop,
            padding: "18px 42px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 24, 42, 0.94)",
            border: `4px solid ${NERVE_PALETTE.cyanSignal}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            boxShadow: "0 0 40px rgba(56, 189, 248, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Señal activa ⚡
        </div>
      )}
    </FullBleedStage>
  );
};
