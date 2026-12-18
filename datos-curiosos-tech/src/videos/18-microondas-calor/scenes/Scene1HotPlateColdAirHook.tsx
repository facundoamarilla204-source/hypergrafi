import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { MicrowaveCrossSectionStage } from "../components/MicrowaveCrossSectionStage";
import { MICROONDAS_CALOR_SCENES, MICROWAVE_STAGE_PALETTE } from "../script";
import {
  KitchenNightBackdropSvg,
  MicrowaveGlowDefs,
  MicrowaveUnitSvg,
  MinimalKitchenCharacterSvg,
  SoupBowlSvg,
  SteamLinesSvg,
} from "../svg/MicrowaveCrossSectionArt";

export const Scene1HotPlateColdAirHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = MICROONDAS_CALOR_SCENES.scene1HotPlateColdAirHook;

  const foodBadgePop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const airBadgePop = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const questionPop = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Pequeño pulso de aire frío cian dentro del microondas
  const coldPulse = 0.55 + 0.35 * Math.sin(frame * 0.09);

  return (
    <MicrowaveCrossSectionStage
      subtitle="Sacás un plato hirviendo del microondas, pero cuando metés la mano, el aire y las paredes de adentro siguen fríos. ¿Cómo calienta la comida sin calentar el aire?"
      keywords={["hirviendo", "fríos.", "comida", "aire?"]}
      subtitleAccent={MICROWAVE_STAGE_PALETTE.coral}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <MicrowaveGlowDefs prefix="mw1" />

        <KitchenNightBackdropSvg prefix="mw1" frame={frame} counterY={768} />

        {/* Personaje minimalista a la izquierda sosteniendo el plato hirviendo */}
        <MinimalKitchenCharacterSvg
          x={188}
          y={642}
          scale={1.34}
          shirtColor="#60A5FA"
          holdingPlate
        />

        {/* Plato caliente con vapor coral/amarillo brillante */}
        <SoupBowlSvg x={346} y={668} scale={0.96} hasSoup prefix="mw1" />
        <SteamLinesSvg
          x={346}
          y={646}
          frame={frame}
          color={MICROWAVE_STAGE_PALETTE.coral}
          scale={1.05}
          filterId="mw1-coral-glow"
        />

        {/* Microondas en primer plano sobre la mesada */}
        <MicrowaveUnitSvg
          x={448}
          y={428}
          width={538}
          height={338}
          xrayAlpha={0.85}
          magnetronGlow={0.25}
          timerText="00:00"
          prefix="mw1"
        >
          {/* Aire frío y paredes frías dentro de la cavidad */}
          <rect
            x={26}
            y={36}
            width={352}
            height={266}
            rx={14}
            fill="rgba(56, 189, 248, 0.14)"
            stroke={MICROWAVE_STAGE_PALETTE.cyan}
            strokeWidth={3}
            opacity={coldPulse}
            filter="url(#mw1-cyan-glow)"
          />
          {/* Cristales de aire frío flotando */}
          {[
            { cx: 112, cy: 118, r: 5 },
            { cx: 214, cy: 96, r: 6 },
            { cx: 292, cy: 152, r: 5 },
            { cx: 152, cy: 204, r: 4.5 },
            { cx: 256, cy: 222, r: 5.5 },
          ].map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.cx}
              cy={pt.cy + Math.sin(frame * 0.08 + idx) * 6}
              r={pt.r}
              fill={MICROWAVE_STAGE_PALETTE.cyan}
              opacity={0.8}
              filter="url(#mw1-cyan-glow)"
            />
          ))}
        </MicrowaveUnitSvg>

        {/* Badge "Comida: 80 °C 🔥" */}
        <g
          transform={`translate(300, 488) scale(${interpolate(foodBadgePop, [0, 1], [0.55, 1])})`}
          opacity={foodBadgePop}
        >
          <rect
            x={-168}
            y={-34}
            width={336}
            height={68}
            rx={34}
            fill={MICROWAVE_STAGE_PALETTE.coral}
            stroke="#FFF7ED"
            strokeWidth={4}
            filter="url(#mw1-coral-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={31}
            fontWeight={900}
          >
            Comida: 80 °C 🔥
          </text>
        </g>

        {/* Badge "Aire: 22 °C ❄️" dentro del microondas */}
        <g
          transform={`translate(650, 588) scale(${interpolate(airBadgePop, [0, 1], [0.55, 1])})`}
          opacity={airBadgePop}
        >
          <rect
            x={-148}
            y={-32}
            width={296}
            height={64}
            rx={32}
            fill="rgba(15, 23, 42, 0.94)"
            stroke={MICROWAVE_STAGE_PALETTE.cyan}
            strokeWidth={4}
            filter="url(#mw1-cyan-glow)"
          />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill={MICROWAVE_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={30}
            fontWeight={900}
          >
            Aire: 22 °C ❄️
          </text>
        </g>

        {/* Pregunta flotante en la base */}
        <g
          transform={`translate(540, 926) scale(${interpolate(questionPop, [0, 1], [0.65, 1])})`}
          opacity={questionPop}
        >
          <rect
            x={-304}
            y={-36}
            width={608}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={MICROWAVE_STAGE_PALETTE.mint}
            strokeWidth={4}
            filter="url(#mw1-mint-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={31}
            fontWeight={900}
          >
            ¿Cómo calienta sin calentar el aire? 🤔
          </text>
        </g>
      </svg>
    </MicrowaveCrossSectionStage>
  );
};
