import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { MicrowaveCrossSectionStage } from "../components/MicrowaveCrossSectionStage";
import { MICROONDAS_CALOR_SCENES, MICROWAVE_STAGE_PALETTE } from "../script";
import {
  MicrowaveGlowDefs,
  SteamLinesSvg,
  WaterMoleculeSvg,
} from "../svg/MicrowaveCrossSectionArt";

const CLUSTER_MOLECULES = [
  { x: 260, y: 420, s: 1.4, phase: 0.2 },
  { x: 540, y: 390, s: 1.75, phase: 1.1 },
  { x: 820, y: 430, s: 1.4, phase: 2.3 },
  { x: 340, y: 635, s: 1.55, phase: 3.1 },
  { x: 640, y: 640, s: 1.6, phase: 4.4 },
  { x: 490, y: 785, s: 1.35, phase: 5.2 },
];

export const Scene5MolecularFrictionHeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    MICROONDAS_CALOR_SCENES.scene5MolecularFrictionHeat;

  // Transición térmica progresiva: azul frío (0) -> amarillo (0.55) -> coral intenso (1)
  const heatProgress = interpolate(frame, [28, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const frictionBadgePop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Onda electromagnética rápida barriendo el centro
  const wavePhase = frame * 0.42;
  const buildWave = (yCenter: number, amp: number, offset: number) => {
    let d = "";
    for (let i = 0; i <= 36; i++) {
      const x = 60 + (960 * i) / 36;
      const y = yCenter + Math.sin(i * 0.55 - wavePhase + offset) * amp;
      d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d;
  };

  return (
    <MicrowaveCrossSectionStage
      subtitle="Al chocar con las ondas, esas moléculas giran y se frotan millones de veces por segundo, generando calor por pura fricción desde adentro hacia afuera."
      keywords={["giran", "frotan", "millones", "calor", "fricción"]}
      subtitleAccent={MICROWAVE_STAGE_PALETTE.amber}
      durationInFrames={durationInFrames}
      fromScale={1}
      toScale={1.04}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <MicrowaveGlowDefs prefix="mw5" />

        {/* Fondo que se entibia gradualmente con halo coral/amarillo */}
        <rect width={1080} height={1100} fill="#0F172A" />
        <circle
          cx={540}
          cy={560}
          r={430}
          fill="rgba(255, 107, 74, 0.24)"
          opacity={heatProgress}
          filter="url(#mw5-coral-glow)"
        />
        <circle
          cx={540}
          cy={560}
          r={290}
          fill="rgba(251, 191, 36, 0.22)"
          opacity={heatProgress * 0.9}
          filter="url(#mw5-amber-glow)"
        />

        {/* Ondas electromagnéticas cruzando a alta frecuencia */}
        <path
          d={buildWave(415, 28, 0)}
          stroke={MICROWAVE_STAGE_PALETTE.cyan}
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
          opacity={0.55}
          filter="url(#mw5-cyan-glow)"
        />
        <path
          d={buildWave(620, 32, 1.8)}
          stroke={MICROWAVE_STAGE_PALETTE.mint}
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
          opacity={0.55}
          filter="url(#mw5-mint-glow)"
        />

        {/* Líneas de calor subiendo cuando sube la fricción */}
        <g opacity={interpolate(heatProgress, [0.3, 1], [0, 0.95], { extrapolateLeft: "clamp" })}>
          <SteamLinesSvg
            x={320}
            y={340}
            frame={frame * 1.4}
            color={MICROWAVE_STAGE_PALETTE.amber}
            scale={1.15}
            filterId="mw5-amber-glow"
          />
          <SteamLinesSvg
            x={540}
            y={300}
            frame={frame * 1.4 + 14}
            color={MICROWAVE_STAGE_PALETTE.coral}
            scale={1.3}
            filterId="mw5-coral-glow"
          />
          <SteamLinesSvg
            x={760}
            y={340}
            frame={frame * 1.4 + 28}
            color={MICROWAVE_STAGE_PALETTE.amber}
            scale={1.15}
            filterId="mw5-amber-glow"
          />
        </g>

        {/* Moléculas girando y vibrando rapidísimo */}
        {CLUSTER_MOLECULES.map((m, idx) => {
          const spinSpeed = 4 + heatProgress * 18;
          const rotation = Math.sin(frame * 0.35 + m.phase) * (50 + heatProgress * 130) + frame * spinSpeed * (idx % 2 === 0 ? 1 : -1);
          const jitterX = Math.sin(frame * 1.2 + idx * 2.1) * (3 + heatProgress * 11);
          const jitterY = Math.cos(frame * 1.35 + idx * 1.7) * (3 + heatProgress * 11);
          const filterId =
            heatProgress > 0.65
              ? "mw5-coral-glow"
              : heatProgress > 0.3
                ? "mw5-amber-glow"
                : "mw5-cyan-glow";

          return (
            <g key={idx}>
              {/* Arcos de giro rápido alrededor de cada molécula */}
              <circle
                cx={m.x + jitterX}
                cy={m.y + jitterY}
                r={42 * m.s}
                fill="none"
                stroke={heatProgress > 0.5 ? MICROWAVE_STAGE_PALETTE.amber : MICROWAVE_STAGE_PALETTE.cyan}
                strokeWidth={3.5}
                strokeDasharray="24 22"
                opacity={0.35 + heatProgress * 0.45}
                transform={`rotate(${frame * (idx % 2 === 0 ? 8 : -8)} ${m.x + jitterX} ${m.y + jitterY})`}
              />
              <WaterMoleculeSvg
                x={m.x + jitterX}
                y={m.y + jitterY}
                scale={m.s}
                rotationDeg={rotation}
                heat={heatProgress}
                filterId={filterId}
              />
            </g>
          );
        })}

        {/* Indicador de temperatura / barra térmica */}
        <g transform="translate(540, 142)">
          <rect
            x={-260}
            y={-22}
            width={520}
            height={44}
            rx={22}
            fill="rgba(15, 23, 42, 0.9)"
            stroke="#334155"
            strokeWidth={3}
          />
          <rect
            x={-250}
            y={-13}
            width={Math.max(36, 500 * heatProgress)}
            height={26}
            rx={13}
            fill={heatProgress > 0.55 ? MICROWAVE_STAGE_PALETTE.coral : MICROWAVE_STAGE_PALETTE.amber}
            filter="url(#mw5-coral-glow)"
          />
          <text
            x={0}
            y={-36}
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={26}
            fontWeight={900}
          >
            2.450.000.000 ciclos / seg ⚡
          </text>
        </g>

        {/* Píldora "Fricción interna 🔥" */}
        <g
          transform={`translate(540, 954) scale(${interpolate(frictionBadgePop, [0, 1], [0.55, 1])})`}
          opacity={frictionBadgePop}
        >
          <rect
            x={-216}
            y={-36}
            width={432}
            height={72}
            rx={36}
            fill={MICROWAVE_STAGE_PALETTE.coral}
            stroke="#FFF7ED"
            strokeWidth={4.5}
            filter="url(#mw5-coral-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            Fricción interna 🔥
          </text>
        </g>
      </svg>
    </MicrowaveCrossSectionStage>
  );
};
