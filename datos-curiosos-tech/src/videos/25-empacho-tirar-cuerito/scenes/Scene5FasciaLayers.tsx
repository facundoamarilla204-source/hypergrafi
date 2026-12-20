import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CrossSectionStage, EMPACHO_PALETTE } from "../components/CrossSectionStage";
import { EMPACHO_SCENES, EMPACHO_SUBTITLES } from "../script";
import { GrandmaHands } from "../svg/EmpachoIllustrations";

export const Scene5FasciaLayers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const layersEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.85 },
  });

  // Tirón hacia arriba entre "Al levantarla rápido" (285f) y "suenan así." (642f)
  const pullProgress = interpolate(
    frame,
    [285, 580, 642, 678],
    [0, 1, 1.08, 0.14],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const archLift = pullProgress * 115;

  // Onda luminosa al liberar la tensión en frame 642 ("así.")
  const wavePop = spring({
    frame: Math.max(0, frame - 642),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const badgeEnter = spring({
    frame: Math.max(0, frame - 634),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });

  const fasciaLabelEnter = spring({
    frame: Math.max(0, frame - 228),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.75 },
  });

  const microBubbles = [
    { x: 350, yOffset: -6, r: 9 },
    { x: 425, yOffset: -14, r: 12 },
    { x: 496, yOffset: -18, r: 14 },
    { x: 565, yOffset: -12, r: 11 },
    { x: 640, yOffset: -5, r: 8 },
  ];

  const isReleased = frame >= 642;

  return (
    <CrossSectionStage
      subtitles={EMPACHO_SUBTITLES.scene5FasciaLayers}
      durationInFrames={EMPACHO_SCENES.scene5FasciaLayers.durationInFrames}
      stageBackground="linear-gradient(180deg, #101A2F 0%, #15223B 65%, #0F172A 100%)"
      stageBorderColor="rgba(56, 189, 248, 0.35)"
    >
      <svg
        viewBox="0 0 992 1100"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="skinLayerGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F6C39E" />
            <stop offset="100%" stopColor="#E4A378" />
          </linearGradient>
          <linearGradient id="muscleLayerGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B91C1C" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </linearGradient>
          <linearGradient id="fasciaGlowGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* CAPA 3 (Abajo): MÚSCULO */}
        <g opacity={layersEnter}>
          <rect
            x="96"
            y="640"
            width="800"
            height="240"
            rx="28"
            fill="url(#muscleLayerGrad)"
            stroke="#EF4444"
            strokeWidth="3"
          />
          {/* Estrías musculares */}
          {[690, 740, 790, 840].map((my) => (
            <line
              key={my}
              x1="140"
              y1={my}
              x2="852"
              y2={my}
              stroke="rgba(254, 202, 202, 0.22)"
              strokeWidth="4"
              strokeDasharray="36 18"
              strokeLinecap="round"
            />
          ))}
          <text
            x="145"
            y="845"
            fill="#FECACA"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize="30"
            fontWeight="800"
          >
            MÚSCULO
          </text>
        </g>

        {/* CAPA 2 (Medio): FASCIA luminosa en cian (#38BDF8) */}
        <g opacity={layersEnter}>
          <path
            d={`M 96 598
                C 270 598, 370 ${598 - archLift * 0.88}, 496 ${598 - archLift * 0.88}
                C 622 ${598 - archLift * 0.88}, 722 598, 896 598
                L 896 632
                C 722 632, 622 ${632 - archLift * 0.45}, 496 ${632 - archLift * 0.45}
                C 370 ${632 - archLift * 0.45}, 270 632, 96 632 Z`}
            fill="url(#fasciaGlowGrad)"
            stroke={EMPACHO_PALETTE.cyanFascia}
            strokeWidth="4"
            style={{
              filter: "drop-shadow(0 0 18px rgba(56, 189, 248, 0.8))",
            }}
          />

          {/* Microburbujas de aire dentro de la fascia */}
          {microBubbles.map((b, i) => {
            const distFromCenter = 1 - Math.abs(b.x - 496) / 220;
            const bubbleLift = archLift * 0.68 * Math.max(0.2, distFromCenter);
            const burstScale = isReleased
              ? interpolate(wavePop, [0, 0.4, 1], [1, 1.8, 0])
              : 1 + pullProgress * 0.28;
            const burstOpacity = isReleased
              ? interpolate(wavePop, [0, 0.5, 1], [0.95, 0.7, 0])
              : 0.92;

            return (
              <circle
                key={i}
                cx={b.x}
                cy={614 + b.yOffset - bubbleLift}
                r={b.r * burstScale}
                fill="rgba(224, 242, 254, 0.35)"
                stroke="#E0F2FE"
                strokeWidth="3"
                opacity={burstOpacity}
                style={{
                  filter: "drop-shadow(0 0 8px #38BDF8)",
                }}
              />
            );
          })}
        </g>

        {/* CAPA 1 (Arriba): PIEL */}
        <g opacity={layersEnter}>
          <path
            d={`M 96 470
                C 270 470, 370 ${470 - archLift}, 496 ${470 - archLift}
                C 622 ${470 - archLift}, 722 470, 896 470
                L 896 592
                C 722 592, 622 ${592 - archLift * 0.9}, 496 ${592 - archLift * 0.9}
                C 370 ${592 - archLift * 0.9}, 270 592, 96 592 Z`}
            fill="url(#skinLayerGrad)"
            stroke="#FDBA74"
            strokeWidth="3"
          />
          <text
            x="145"
            y="542"
            fill="#431407"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize="30"
            fontWeight="800"
          >
            PIEL
          </text>
        </g>

        {/* Manos tirando suavemente de la piel hacia arriba */}
        <g
          transform={`translate(496, ${468 - archLift})`}
          opacity={interpolate(frame, [260, 295], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <GrandmaHands
            pinchAmount={interpolate(frame, [265, 315, 642, 678], [0.15, 0.92, 0.95, 0.35], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
            pullTension={pullProgress}
          />
        </g>

        {/* Onda luminosa verde menta / cian al liberarse la tensión */}
        {isReleased && (
          <g transform={`translate(496, 540)`}>
            <circle
              cx="0"
              cy="0"
              r={interpolate(wavePop, [0, 1], [24, 280])}
              fill="none"
              stroke={EMPACHO_PALETTE.mintRelief}
              strokeWidth={interpolate(wavePop, [0, 1], [12, 2])}
              opacity={interpolate(wavePop, [0, 1], [0.95, 0])}
              style={{ filter: "drop-shadow(0 0 18px #34D399)" }}
            />
            <circle
              cx="0"
              cy="0"
              r={interpolate(wavePop, [0, 1], [12, 195])}
              fill="none"
              stroke={EMPACHO_PALETTE.cyanFascia}
              strokeWidth={interpolate(wavePop, [0, 1], [9, 2])}
              opacity={interpolate(wavePop, [0, 1], [0.9, 0])}
            />
          </g>
        )}
      </svg>

      {/* Etiqueta de la capa Fascia */}
      <div
        style={{
          position: "absolute",
          top: 155,
          left: 72,
          padding: "14px 26px",
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `3px solid ${EMPACHO_PALETTE.cyanFascia}`,
          color: EMPACHO_PALETTE.cyanFascia,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 32,
          fontWeight: 800,
          opacity: fasciaLabelEnter,
          transform: `translateY(${interpolate(fasciaLabelEnter, [0, 1], [14, 0])}px)`,
          boxShadow: "0 0 24px rgba(56, 189, 248, 0.35)",
        }}
      >
        FASCIA · tejido + microburbujas
      </div>

      {/* Badge final de la liberación */}
      {isReleased && (
        <div
          style={{
            position: "absolute",
            bottom: 70,
            left: "50%",
            transform: `translate(-50%, 0) scale(${interpolate(badgeEnter, [0, 1], [0.75, 1])})`,
            opacity: badgeEnter,
            padding: "18px 34px",
            borderRadius: 24,
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: `3px solid ${EMPACHO_PALETTE.mintRelief}`,
            color: EMPACHO_PALETTE.mintRelief,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            boxShadow: "0 0 32px rgba(52, 211, 153, 0.48)",
            whiteSpace: "nowrap",
          }}
        >
          Tensión + microburbujas = ¡CRAC! 🔬
        </div>
      )}
    </CrossSectionStage>
  );
};
