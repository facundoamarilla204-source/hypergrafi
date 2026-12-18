import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { MicrowaveCrossSectionStage } from "../components/MicrowaveCrossSectionStage";
import { MICROONDAS_CALOR_SCENES, MICROWAVE_STAGE_PALETTE } from "../script";
import {
  KitchenNightBackdropSvg,
  MicrowaveGlowDefs,
  MicrowaveUnitSvg,
  SoupBowlSvg,
} from "../svg/MicrowaveCrossSectionArt";

function buildSineWavePath(
  startX: number,
  endX: number,
  baseY: number,
  amplitude: number,
  wavelength: number,
  phase: number
): string {
  const steps = 42;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = startX + (endX - startX) * t;
    const y = baseY + Math.sin((x / wavelength) * Math.PI * 2 + phase) * amplitude;
    d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

export const Scene3InvisibleWaves: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = MICROONDAS_CALOR_SCENES.scene3InvisibleWaves;

  const badgePop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const phase = frame * 0.24;

  // Ondas viajando desde el magnetrón (derecha) rebotando en la caja metálica
  const waveTop = buildSineWavePath(544, 52, 128, 22, 118, phase);
  const waveMid = buildSineWavePath(544, 52, 232, 28, 126, phase + 1.4);
  const waveBot = buildSineWavePath(544, 52, 338, 22, 112, phase + 2.7);
  const bounceBack = buildSineWavePath(52, 534, 286, 18, 134, -phase + 0.8);

  return (
    <MicrowaveCrossSectionStage
      subtitle="Esa pieza dispara ondas invisibles que atraviesan el aire, el vidrio y la cerámica sin hacerles nada."
      keywords={["ondas", "invisibles", "atraviesan", "cerámica"]}
      subtitleAccent={MICROWAVE_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={1}
      toScale={1.035}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <MicrowaveGlowDefs prefix="mw3" />

        <KitchenNightBackdropSvg
          prefix="mw3"
          frame={frame}
          showWindow={false}
          counterY={826}
        />

        {/* Gran microondas en corte transversal ocupando el centro */}
        <MicrowaveUnitSvg
          x={110}
          y={280}
          width={860}
          height={540}
          xrayAlpha={1}
          magnetronGlow={1}
          timerText="2.45G"
          prefix="mw3"
        >
          {/* Plato de cerámica y vaso de vidrio que NO cambian de color */}
          <SoupBowlSvg x={252} y={442} scale={1.18} hasSoup={false} prefix="mw3" />

          {/* Vaso de vidrio a la izquierda */}
          <g transform="translate(432, 370)">
            <path
              d="M -28 0 L -22 96 Q 0 104 22 96 L 28 0 Z"
              fill="rgba(226, 232, 240, 0.22)"
              stroke="#CBD5E1"
              strokeWidth={4}
            />
            <ellipse cx={0} cy={0} rx={28} ry={8} fill="rgba(248, 250, 252, 0.35)" stroke="#CBD5E1" strokeWidth={3} />
          </g>

          {/* Ondas electromagnéticas luminosas en cian (#38BDF8) y menta (#34D399) */}
          <path
            d={waveTop}
            stroke={MICROWAVE_STAGE_PALETTE.cyan}
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
            filter="url(#mw3-cyan-glow)"
          />
          <path
            d={waveMid}
            stroke={MICROWAVE_STAGE_PALETTE.mint}
            strokeWidth={7}
            strokeLinecap="round"
            fill="none"
            filter="url(#mw3-mint-glow)"
          />
          <path
            d={waveBot}
            stroke={MICROWAVE_STAGE_PALETTE.cyan}
            strokeWidth={5.5}
            strokeLinecap="round"
            fill="none"
            opacity={0.9}
            filter="url(#mw3-cyan-glow)"
          />
          <path
            d={bounceBack}
            stroke={MICROWAVE_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            strokeDasharray="14 12"
            strokeLinecap="round"
            fill="none"
            opacity={0.7}
          />

          {/* Destellos de rebote en la pared metálica izquierda */}
          {[128, 232, 338].map((cy, idx) => (
            <circle
              key={idx}
              cx={34}
              cy={cy}
              r={8 + Math.sin(frame * 0.25 + idx) * 3.5}
              fill={idx % 2 === 0 ? MICROWAVE_STAGE_PALETTE.cyan : MICROWAVE_STAGE_PALETTE.mint}
              opacity={0.75}
              filter="url(#mw3-cyan-glow)"
            />
          ))}

          {/* Etiquetas limpias de elementos que siguen fríos */}
          <text
            x={168}
            y={82}
            fill="#CBD5E1"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={24}
            fontWeight={800}
            opacity={0.9}
          >
            Aire ❄️
          </text>
          <text
            x={432}
            y={346}
            textAnchor="middle"
            fill="#CBD5E1"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={22}
            fontWeight={800}
          >
            Vidrio
          </text>
          <text
            x={252}
            y={506}
            textAnchor="middle"
            fill="#E2E8F0"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={23}
            fontWeight={800}
          >
            Cerámica
          </text>
        </MicrowaveUnitSvg>

        {/* Píldora "Atraviesan sin calentar ✨" */}
        <g
          transform={`translate(540, 916) scale(${interpolate(badgePop, [0, 1], [0.6, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-258}
            y={-36}
            width={516}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={MICROWAVE_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#mw3-mint-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={MICROWAVE_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={32}
            fontWeight={900}
          >
            Atraviesan sin calentar ✨
          </text>
        </g>
      </svg>
    </MicrowaveCrossSectionStage>
  );
};
