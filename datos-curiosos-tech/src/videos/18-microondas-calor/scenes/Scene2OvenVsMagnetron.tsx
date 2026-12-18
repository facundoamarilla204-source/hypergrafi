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

export const Scene2OvenVsMagnetron: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = MICROONDAS_CALOR_SCENES.scene2OvenVsMagnetron;

  const ovenPop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const magnetronReveal = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Zoom sutil hacia la derecha cuando aparece el magnetrón
  const panX = interpolate(magnetronReveal, [0, 1], [0, -78]);
  const zoom = interpolate(magnetronReveal, [0, 1], [1, 1.1]);

  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.16);

  return (
    <MicrowaveCrossSectionStage
      subtitle="A diferencia de un horno común que cocina con aire caliente de afuera hacia adentro, el microondas usa una pieza escondida llamada magnetrón."
      keywords={["horno", "aire", "caliente", "magnetrón."]}
      subtitleAccent={MICROWAVE_STAGE_PALETTE.cyan}
      durationInFrames={durationInFrames}
      fromScale={0.995}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <MicrowaveGlowDefs prefix="mw2" />

        <g transform={`translate(${540 + panX}, 560) scale(${zoom}) translate(-540, -560)`}>
          <KitchenNightBackdropSvg
            prefix="mw2"
            frame={frame}
            showWindow={false}
            counterY={768}
          />

          {/* IZQUIERDA: Horno común calentando todo el aire con flechas naranjas */}
          <g
            transform={`translate(90, 444)`}
            opacity={interpolate(magnetronReveal, [0, 1], [1, 0.45]) * ovenPop}
          >
            <rect
              x={0}
              y={0}
              width={290}
              height={322}
              rx={22}
              fill="#273248"
              stroke="#64748B"
              strokeWidth={5}
            />
            {/* Perillas superiores */}
            <circle cx={68} cy={34} r={12} fill="#94A3B8" />
            <circle cx={116} cy={34} r={12} fill="#94A3B8" />
            <circle cx={224} cy={34} r={12} fill={MICROWAVE_STAGE_PALETTE.coral} />
            {/* Cavidad caliente llena de aire naranja */}
            <rect
              x={24}
              y={66}
              width={242}
              height={224}
              rx={14}
              fill="rgba(255, 107, 74, 0.24)"
              stroke={MICROWAVE_STAGE_PALETTE.coral}
              strokeWidth={4}
              filter="url(#mw2-coral-glow)"
            />
            {/* Resistencias incandescentes arriba y abajo */}
            <line
              x1={48}
              y1={86}
              x2={242}
              y2={86}
              stroke={MICROWAVE_STAGE_PALETTE.amber}
              strokeWidth={7}
              strokeLinecap="round"
              filter="url(#mw2-amber-glow)"
            />
            <line
              x1={48}
              y1={270}
              x2={242}
              y2={270}
              stroke={MICROWAVE_STAGE_PALETTE.coral}
              strokeWidth={7}
              strokeLinecap="round"
              filter="url(#mw2-coral-glow)"
            />
            {/* Flechas de convección de aire caliente */}
            {[0, 1, 2].map((i) => {
              const offset = ((frame * 2 + i * 32) % 90) - 45;
              return (
                <path
                  key={i}
                  d={`M ${84 + i * 60} ${230 - offset * 0.4} Q ${70 + i * 60} ${180 - offset * 0.4} ${94 + i * 60} ${132 - offset * 0.4}`}
                  stroke={MICROWAVE_STAGE_PALETTE.amber}
                  strokeWidth={5}
                  strokeLinecap="round"
                  fill="none"
                  opacity={0.85}
                />
              );
            })}
            <SoupBowlSvg x={145} y={196} scale={0.62} hasSoup prefix="mw2" />

            {/* Badge "Aire caliente" */}
            <g transform="translate(145, -42)">
              <rect
                x={-124}
                y={-28}
                width={248}
                height={56}
                rx={28}
                fill={MICROWAVE_STAGE_PALETTE.coral}
                stroke="#FFF7ED"
                strokeWidth={3.5}
              />
              <text
                x={0}
                y={9}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={27}
                fontWeight={900}
              >
                Aire caliente 🔥
              </text>
            </g>
          </g>

          {/* DERECHA: Microondas cuya carcasa lateral derecha se abre en transparencia revelando el Magnetrón */}
          <MicrowaveUnitSvg
            x={424}
            y={406}
            width={564}
            height={360}
            xrayAlpha={interpolate(magnetronReveal, [0, 1], [0.4, 1])}
            magnetronGlow={interpolate(magnetronReveal, [0, 1], [0.25, 1]) * pulse}
            timerText="MAGN"
            prefix="mw2"
          >
            <SoupBowlSvg x={212} y={292} scale={0.84} hasSoup prefix="mw2" />

            {/* Destello radial del magnetrón cuando se revela */}
            <circle
              cx={478}
              cy={192}
              r={interpolate(magnetronReveal, [0, 1], [24, 96])}
              fill="rgba(56, 189, 248, 0.2)"
              opacity={magnetronReveal * pulse}
              filter="url(#mw2-cyan-glow)"
            />
          </MicrowaveUnitSvg>

          {/* Badge "Magnetrón ⚡" apuntando a la carcasa derecha */}
          <g
            transform={`translate(872, 344) scale(${interpolate(magnetronReveal, [0, 1], [0.55, 1])})`}
            opacity={magnetronReveal}
          >
            <rect
              x={-146}
              y={-34}
              width={292}
              height={68}
              rx={34}
              fill="rgba(15, 23, 42, 0.96)"
              stroke={MICROWAVE_STAGE_PALETTE.cyan}
              strokeWidth={4.5}
              filter="url(#mw2-cyan-glow)"
            />
            <text
              x={0}
              y={11}
              textAnchor="middle"
              fill={MICROWAVE_STAGE_PALETTE.cyan}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={31}
              fontWeight={900}
            >
              Magnetrón ⚡
            </text>
            <line
              x1={0}
              y1={36}
              x2={0}
              y2={148}
              stroke={MICROWAVE_STAGE_PALETTE.cyan}
              strokeWidth={4}
              strokeDasharray="8 8"
            />
          </g>
        </g>
      </svg>
    </MicrowaveCrossSectionStage>
  );
};
