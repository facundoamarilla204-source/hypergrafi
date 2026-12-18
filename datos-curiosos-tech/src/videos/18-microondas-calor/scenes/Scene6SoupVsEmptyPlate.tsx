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
  SteamLinesSvg,
} from "../svg/MicrowaveCrossSectionArt";

export const Scene6SoupVsEmptyPlate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = MICROONDAS_CALOR_SCENES.scene6SoupVsEmptyPlate;

  const soupCardPop = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const emptyCardPop = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // El "¡DING! Listo ✅" ocurre en el último tramo de la escena (~74%)
  const dingFrame = Math.floor(durationInFrames * 0.72);
  const isDone = frame >= dingFrame;

  const dingPop = spring({
    frame: Math.max(0, frame - dingFrame),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const secondsLeft = Math.max(
    0,
    Math.ceil(interpolate(frame, [0, dingFrame], [5, 0], { extrapolateRight: "clamp" }))
  );
  const timerLabel = isDone ? "DONE" : `00:0${secondsLeft}`;

  return (
    <MicrowaveCrossSectionStage
      subtitle="Por eso, un plato con sopa hierve en un minuto, pero un plato de cerámica vacío sale frío."
      keywords={["sopa", "hierve", "cerámica", "vacío", "frío."]}
      subtitleAccent={MICROWAVE_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.995}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <MicrowaveGlowDefs prefix="mw6" />

        <KitchenNightBackdropSvg
          prefix="mw6"
          frame={frame}
          showWindow={false}
          showPendantLamp={false}
          counterY={940}
        />

        {/* TARJETA SUPERIOR: Sopa (con agua) -> Hierve 🔥 */}
        <g
          transform={`translate(110, 128) scale(${interpolate(soupCardPop, [0, 1], [0.9, 1])})`}
          opacity={soupCardPop}
          style={{ transformOrigin: "540px 290px" }}
        >
          <MicrowaveUnitSvg
            x={0}
            y={0}
            width={860}
            height={330}
            xrayAlpha={0.95}
            magnetronGlow={isDone ? 0.25 : 0.9}
            statusGreen={isDone}
            timerText={timerLabel}
            prefix="mw6"
          >
            {/* Halo cálido coral dentro de la cavidad de la sopa */}
            <rect
              x={26}
              y={36}
              width={568}
              height={258}
              rx={14}
              fill="rgba(255, 107, 74, 0.16)"
              stroke={MICROWAVE_STAGE_PALETTE.coral}
              strokeWidth={3}
            />
            <SoupBowlSvg x={248} y={240} scale={1.12} hasSoup prefix="mw6" />
            <SteamLinesSvg
              x={248}
              y={214}
              frame={frame * 1.2}
              color={MICROWAVE_STAGE_PALETTE.coral}
              scale={1.0}
              filterId="mw6-coral-glow"
            />
            {/* Etiqueta dentro de la cavidad */}
            <rect
              x={386}
              y={114}
              width={192}
              height={54}
              rx={27}
              fill={MICROWAVE_STAGE_PALETTE.coral}
              filter="url(#mw6-coral-glow)"
            />
            <text
              x={482}
              y={149}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={25}
              fontWeight={900}
            >
              98 °C 🔥
            </text>
          </MicrowaveUnitSvg>

          {/* Título flotante de la tarjeta superior */}
          <rect
            x={18}
            y={-32}
            width={492}
            height={58}
            rx={29}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={MICROWAVE_STAGE_PALETTE.coral}
            strokeWidth={4}
            filter="url(#mw6-coral-glow)"
          />
          <text
            x={264}
            y={7}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={28}
            fontWeight={900}
          >
            Sopa (con agua) ➔ Hierve 🔥
          </text>
        </g>

        {/* TARJETA INFERIOR: Cerámica vacía -> Fría ❄️ */}
        <g
          transform={`translate(110, 526) scale(${interpolate(emptyCardPop, [0, 1], [0.9, 1])})`}
          opacity={emptyCardPop}
          style={{ transformOrigin: "540px 690px" }}
        >
          <MicrowaveUnitSvg
            x={0}
            y={0}
            width={860}
            height={330}
            xrayAlpha={0.95}
            magnetronGlow={isDone ? 0.25 : 0.9}
            statusGreen={isDone}
            timerText={timerLabel}
            prefix="mw6"
          >
            {/* Halo azul frío limpio dentro de la cavidad */}
            <rect
              x={26}
              y={36}
              width={568}
              height={258}
              rx={14}
              fill="rgba(56, 189, 248, 0.14)"
              stroke={MICROWAVE_STAGE_PALETTE.cyan}
              strokeWidth={3}
            />
            <SoupBowlSvg x={248} y={240} scale={1.12} hasSoup={false} prefix="mw6" />
            {/* Cristales fríos */}
            {[
              { cx: 170, cy: 140 },
              { cx: 248, cy: 118 },
              { cx: 325, cy: 148 },
            ].map((c, idx) => (
              <circle
                key={idx}
                cx={c.cx}
                cy={c.cy + Math.sin(frame * 0.09 + idx) * 6}
                r={5.5}
                fill={MICROWAVE_STAGE_PALETTE.cyan}
                filter="url(#mw6-cyan-glow)"
              />
            ))}
            <rect
              x={386}
              y={114}
              width={192}
              height={54}
              rx={27}
              fill="rgba(15, 23, 42, 0.94)"
              stroke={MICROWAVE_STAGE_PALETTE.cyan}
              strokeWidth={3.5}
              filter="url(#mw6-cyan-glow)"
            />
            <text
              x={482}
              y={149}
              textAnchor="middle"
              fill={MICROWAVE_STAGE_PALETTE.cyan}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={25}
              fontWeight={900}
            >
              22 °C ❄️
            </text>
          </MicrowaveUnitSvg>

          {/* Título flotante de la tarjeta inferior */}
          <rect
            x={18}
            y={-32}
            width={452}
            height={58}
            rx={29}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={MICROWAVE_STAGE_PALETTE.cyan}
            strokeWidth={4}
            filter="url(#mw6-cyan-glow)"
          />
          <text
            x={244}
            y={7}
            textAnchor="middle"
            fill={MICROWAVE_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={28}
            fontWeight={900}
          >
            Cerámica vacía ➔ Fría ❄️
          </text>
        </g>

        {/* Badge final "¡DING! Listo ✅" con luz verde */}
        <g
          transform={`translate(540, 962) scale(${interpolate(dingPop, [0, 1], [0.45, 1])})`}
          opacity={dingPop}
        >
          <rect
            x={-210}
            y={-40}
            width={420}
            height={80}
            rx={40}
            fill={MICROWAVE_STAGE_PALETTE.mint}
            stroke="#ECFDF5"
            strokeWidth={5}
            filter="url(#mw6-mint-glow)"
          />
          <text
            x={0}
            y={13}
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={36}
            fontWeight={900}
          >
            ¡DING! Listo ✅
          </text>
        </g>
      </svg>
    </MicrowaveCrossSectionStage>
  );
};
