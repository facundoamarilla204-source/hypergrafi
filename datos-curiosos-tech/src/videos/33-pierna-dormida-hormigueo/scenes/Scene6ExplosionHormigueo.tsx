import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { FullBleedStage, NERVE_PALETTE } from "../components/FullBleedStage";
import { PIERNA_DORMIDA_SCENES, PIERNA_DORMIDA_SUBTITLES } from "../script";
import {
  BrainNodeSvg,
  ElectricSparksGroup,
  NeuralNetworkBackdrop,
} from "../svg/NerveIllustrations";

export const Scene6ExplosionHormigueo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Liberación repentina de la presión (~60f: "liberar la presión")
  const release = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.65 },
  });

  // Explosión eléctrica masiva al decir "encenderse de golpe y dispara impulsos" (~180f)
  const burstIntensity = interpolate(frame, [60, 175, 230], [0.25, 0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 245),
    fps,
    config: { damping: 13, stiffness: 225, mass: 0.6 },
  });

  // 14 impulsos caóticos amarillo y coral subiendo a toda velocidad
  const chaoticPulses = Array.from({ length: 14 }).map((_, i) => {
    const speed = 0.032 + (i % 4) * 0.009;
    const t = ((frame * speed + i * 0.13) % 1);
    const y = interpolate(t, [0, 1], [1740, 620]);
    const jitterX = Math.sin(frame * 0.45 + i * 2.1) * 58;
    const isCoral = i % 2 === 0;
    return {
      x: 540 + jitterX,
      y,
      color: isCoral ? NERVE_PALETTE.coralBlock : NERVE_PALETTE.amberSpark,
      len: 42 + (i % 3) * 24,
    };
  });

  const shakeActive =
    frame >= 60 && frame <= 145
      ? 7.5
      : frame >= 180 && frame <= 380
        ? 4.2
        : 0;

  return (
    <FullBleedStage
      subtitles={PIERNA_DORMIDA_SUBTITLES.scene6ExplosionHormigueo}
      durationInFrames={PIERNA_DORMIDA_SCENES.scene6ExplosionHormigueo.durationInFrames}
      transitionIn="zoom"
      shakeIntensity={shakeActive}
    >
      <NeuralNetworkBackdrop
        animFrame={frame}
        accentColor={frame >= 140 ? NERVE_PALETTE.amberSpark : NERVE_PALETTE.coralBlock}
      />

      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Presión soltándose hacia los costados */}
        <g opacity={interpolate(release, [0, 1], [0.9, 0])}>
          <rect
            x={interpolate(release, [0, 1], [350, 80])}
            y="1080"
            width="140"
            height="120"
            rx="30"
            fill={NERVE_PALETTE.coralBlock}
          />
          <rect
            x={interpolate(release, [0, 1], [590, 860])}
            y="1080"
            width="140"
            height="120"
            rx="30"
            fill={NERVE_PALETTE.coralBlock}
          />
        </g>

        {/* Cable nervioso expandiéndose al liberarse la presión */}
        <rect
          x="430"
          y="610"
          width="220"
          height="1160"
          rx="110"
          fill="rgba(251, 191, 36, 0.12)"
          stroke={NERVE_PALETTE.amberSpark}
          strokeWidth="6"
          style={{
            filter: "drop-shadow(0 0 32px rgba(255, 107, 74, 0.55))",
          }}
        />

        {/* Destello central de reinicio eléctrico */}
        {frame >= 58 && frame <= 125 && (
          <circle
            cx="540"
            cy="1150"
            r={interpolate(frame, [58, 125], [30, 340])}
            fill="none"
            stroke={NERVE_PALETTE.amberLight}
            strokeWidth="12"
            opacity={interpolate(frame, [58, 125], [0.95, 0])}
          />
        )}

        {/* Impulsos eléctricos desordenados disparándose hacia el cerebro */}
        <g opacity={burstIntensity}>
          {chaoticPulses.map((p, idx) => (
            <g key={idx}>
              <path
                d={`M ${p.x} ${p.y + p.len} L ${p.x - 14} ${p.y + p.len * 0.5} L ${p.x + 16} ${p.y + p.len * 0.2} L ${p.x} ${p.y}`}
                fill="none"
                stroke={p.color}
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: `drop-shadow(0 0 18px ${p.color})`,
                }}
              />
              <circle cx={p.x} cy={p.y} r="9" fill="#FFFFFF" />
            </g>
          ))}
        </g>

        {/* Chispas eléctricas envolviendo el cable */}
        {frame >= 80 && (
          <ElectricSparksGroup
            cx={540}
            cy={1150}
            animFrame={frame}
            intensity={burstIntensity}
            spreadX={200}
            spreadY={440}
          />
        )}

        {/* Cerebro recibiendo el bombardeo eléctrico */}
        <BrainNodeSvg
          cx={540}
          cy={575}
          scale={1.12}
          color={frame >= 220 ? NERVE_PALETTE.coralBlock : NERVE_PALETTE.amberSpark}
          animFrame={frame * 2}
        />
      </svg>

      {/* Badge "Reinicio eléctrico = Hormigueo ⚡" */}
      {frame >= 240 && (
        <div
          style={{
            position: "absolute",
            bottom: 265,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`,
            opacity: badgePop,
            padding: "20px 38px",
            borderRadius: 28,
            backgroundColor: "rgba(32, 16, 14, 0.95)",
            border: `4px solid ${NERVE_PALETTE.amberSpark}`,
            color: "#FFFFFF",
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
            boxShadow: "0 0 42px rgba(251, 191, 36, 0.55)",
            whiteSpace: "nowrap",
            zIndex: 22,
          }}
        >
          Reinicio eléctrico = Hormigueo ⚡
        </div>
      )}
    </FullBleedStage>
  );
};
