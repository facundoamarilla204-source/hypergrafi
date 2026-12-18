import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { MicrowaveCrossSectionStage } from "../components/MicrowaveCrossSectionStage";
import { MICROONDAS_CALOR_SCENES, MICROWAVE_STAGE_PALETTE } from "../script";
import {
  MicrowaveGlowDefs,
  WaterMoleculeSvg,
} from "../svg/MicrowaveCrossSectionArt";

const MOLECULE_POSITIONS = [
  { x: 250, y: 380, s: 1.05, r: -18, delay: 12 },
  { x: 420, y: 330, s: 1.25, r: 24, delay: 20 },
  { x: 620, y: 345, s: 1.15, r: -30, delay: 26 },
  { x: 800, y: 395, s: 1.0, r: 15, delay: 34 },
  { x: 310, y: 535, s: 1.32, r: 35, delay: 40 },
  { x: 540, y: 505, s: 1.5, r: -12, delay: 48 },
  { x: 755, y: 545, s: 1.28, r: 42, delay: 54 },
  { x: 245, y: 695, s: 1.1, r: -24, delay: 62 },
  { x: 445, y: 680, s: 1.24, r: 18, delay: 68 },
  { x: 645, y: 705, s: 1.2, r: -36, delay: 74 },
  { x: 820, y: 690, s: 1.02, r: 28, delay: 80 },
];

export const Scene4WaterMoleculesTarget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    MICROONDAS_CALOR_SCENES.scene4WaterMoleculesTarget;

  const lensPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Onda cian/menta iluminando las moléculas de agua
  const waveShift = (frame * 11) % 340;

  return (
    <MicrowaveCrossSectionStage
      subtitle="Pero esas ondas sí tienen un objetivo favorito: las moléculas de agua que están dentro de tu comida."
      keywords={["objetivo", "favorito:", "moléculas", "agua", "comida."]}
      subtitleAccent={MICROWAVE_STAGE_PALETTE.cyan}
      durationInFrames={durationInFrames}
      fromScale={0.985}
      toScale={1.04}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <MicrowaveGlowDefs prefix="mw4" />

        {/* Fondo oscuro de zoom macro dentro del plato */}
        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Corte transversal circular ampliado del interior de la comida */}
        <g transform={`scale(${interpolate(lensPop, [0, 1], [0.86, 1])})`} style={{ transformOrigin: "540px 540px" }}>
          <circle
            cx={540}
            cy={540}
            r={420}
            fill="#1D263F"
            stroke="#475569"
            strokeWidth={14}
          />
          {/* Halo interior cálido de la comida */}
          <circle
            cx={540}
            cy={540}
            r={392}
            fill="rgba(234, 88, 12, 0.16)"
            stroke={MICROWAVE_STAGE_PALETTE.cyan}
            strokeWidth={4}
            strokeDasharray="16 14"
            opacity={0.75}
          />

          {/* Ondas electromagnéticas suaves atravesando el alimento */}
          {[370, 540, 710].map((yPos, idx) => (
            <path
              key={idx}
              d={`M 130 ${yPos} Q ${260 + waveShift * 0.25} ${yPos - 44} 420 ${yPos} T 710 ${yPos} T 950 ${yPos}`}
              stroke={idx % 2 === 0 ? MICROWAVE_STAGE_PALETTE.mint : MICROWAVE_STAGE_PALETTE.cyan}
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.55}
              filter="url(#mw4-cyan-glow)"
            />
          ))}

          {/* Moléculas de agua H₂O iluminándose */}
          {MOLECULE_POSITIONS.map((m, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - m.delay),
              fps,
              config: FRIENDLY_SPRING.bouncy,
            });
            const floatY = Math.sin(frame * 0.08 + idx * 1.1) * 10;
            const gentleRot = m.r + Math.sin(frame * 0.07 + idx) * 12;
            return (
              <g key={idx} opacity={pop}>
                {/* Anillo de "objetivo detectado" alrededor de la molécula central */}
                {idx === 5 ? (
                  <circle
                    cx={m.x}
                    cy={m.y + floatY}
                    r={62 + Math.sin(frame * 0.14) * 6}
                    fill="none"
                    stroke={MICROWAVE_STAGE_PALETTE.mint}
                    strokeWidth={4}
                    strokeDasharray="10 8"
                    filter="url(#mw4-mint-glow)"
                  />
                ) : null}
                <WaterMoleculeSvg
                  x={m.x}
                  y={m.y + floatY}
                  scale={m.s * interpolate(pop, [0, 1], [0.4, 1])}
                  rotationDeg={gentleRot}
                  heat={0}
                  filterId="mw4-cyan-glow"
                  showLabel={idx === 5}
                />
              </g>
            );
          })}
        </g>

        {/* Etiqueta "Objetivo: Moléculas H₂O 💧" */}
        <g
          transform={`translate(540, 966) scale(${interpolate(badgePop, [0, 1], [0.6, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-264}
            y={-36}
            width={528}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={MICROWAVE_STAGE_PALETTE.cyan}
            strokeWidth={4.5}
            filter="url(#mw4-cyan-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={MICROWAVE_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={32}
            fontWeight={900}
          >
            Objetivo: Moléculas H₂O 💧
          </text>
        </g>
      </svg>
    </MicrowaveCrossSectionStage>
  );
};
