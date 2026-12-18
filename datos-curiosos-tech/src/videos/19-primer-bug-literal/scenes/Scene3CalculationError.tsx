import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { BugCrossSectionStage } from "../components/BugCrossSectionStage";
import { BUG_STAGE_PALETTE, PRIMER_BUG_LITERAL_SCENES } from "../script";
import { BugGlowDefs, VintageLabBackdropSvg } from "../svg/BugCrossSectionArt";

export const Scene3CalculationError: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    PRIMER_BUG_LITERAL_SCENES.scene3CalculationError;

  const errorPop = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const alertBlink = Math.sin(frame * 0.4) > -0.15;
  const paperFeed = interpolate(frame, [16, durationInFrames], [0, 170], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <BugCrossSectionStage
      subtitle="De repente, la máquina empezó a arrojar cálculos erróneos sin ninguna explicación lógica en el código."
      keywords={["cálculos", "erróneos", "explicación", "código."]}
      subtitleAccent={BUG_STAGE_PALETTE.coral}
      durationInFrames={durationInFrames}
      fromScale={1}
      toScale={1.035}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <BugGlowDefs prefix="b3" />

        <VintageLabBackdropSvg
          prefix="b3"
          frame={frame}
          showWindow={false}
          floorY={880}
        />

        {/* Panel principal de la Mark II en primer plano */}
        <g transform="translate(130, 210)">
          <rect
            x={0}
            y={0}
            width={820}
            height={520}
            rx={24}
            fill={`url(#b3-cabinet-grad)`}
            stroke="#64748B"
            strokeWidth={6}
          />

          {/* Fila de indicadores: uno cambia a coral parpadeante */}
          {[0, 1, 2, 3, 4].map((idx) => {
            const isFaulty = idx === 3;
            const on = isFaulty ? alertBlink : true;
            return (
              <g key={idx} transform={`translate(${110 + idx * 150}, 92)`}>
                <circle cx={0} cy={0} r={34} fill="#0F172A" stroke="#64748B" strokeWidth={4} />
                <circle
                  cx={0}
                  cy={0}
                  r={22}
                  fill={
                    isFaulty
                      ? on
                        ? BUG_STAGE_PALETTE.coral
                        : "#451A1A"
                      : BUG_STAGE_PALETTE.mint
                  }
                  filter={
                    isFaulty && on
                      ? "url(#b3-coral-glow)"
                      : !isFaulty
                        ? "url(#b3-mint-glow)"
                        : undefined
                  }
                />
              </g>
            );
          })}

          {/* Chispas coral saliendo de la luz defectuosa */}
          {alertBlink ? (
            <g transform="translate(560, 92)" filter="url(#b3-coral-glow)">
              <path d="M -38 -28 L -54 -44 M 38 -26 L 58 -40 M 44 26 L 62 38" stroke={BUG_STAGE_PALETTE.amber} strokeWidth={5} strokeLinecap="round" />
            </g>
          ) : null}

          {/* Impresora de papel continuo en el centro */}
          <rect
            x={160}
            y={184}
            width={500}
            height={110}
            rx={16}
            fill="#0F172A"
            stroke="#475569"
            strokeWidth={4}
          />
          <rect x={196} y={248} width={428} height={16} rx={8} fill="#334155" />

          {/* Hoja de papel continuo saliendo con números y símbolos rotos */}
          <clipPath id="b3-paper-clip">
            <rect x={210} y={258} width={400} height={360} />
          </clipPath>
          <g clipPath="url(#b3-paper-clip)">
            <g transform={`translate(226, ${140 + paperFeed})`}>
              <rect
                x={0}
                y={0}
                width={368}
                height={330}
                rx={6}
                fill={BUG_STAGE_PALETTE.paperBeige}
                stroke="#CBD5E1"
                strokeWidth={3}
              />
              {/* Perforaciones laterales del papel continuo */}
              {[0, 1, 2, 3, 4, 5, 6].map((dot) => (
                <React.Fragment key={dot}>
                  <circle cx={18} cy={34 + dot * 44} r={5} fill="#94A3B8" />
                  <circle cx={350} cy={34 + dot * 44} r={5} fill="#94A3B8" />
                </React.Fragment>
              ))}
              <text x={52} y={64} fill="#334155" fontFamily="monospace" fontSize={26} fontWeight={700}>
                01.4829 OK
              </text>
              <text x={52} y={114} fill="#334155" fontFamily="monospace" fontSize={26} fontWeight={700}>
                02.9104 OK
              </text>
              <text x={52} y={168} fill="#DC2626" fontFamily="monospace" fontSize={28} fontWeight={900}>
                ERR ##%?! 99X
              </text>
              <text x={52} y={220} fill="#DC2626" fontFamily="monospace" fontSize={28} fontWeight={900}>
                FAULT RELAY 70
              </text>
              <text x={52} y={272} fill="#DC2626" fontFamily="monospace" fontSize={26} fontWeight={900}>
                NaN // HALT!
              </text>
            </g>
          </g>
        </g>

        {/* Badge flotante "ERROR #70 ⚠️" */}
        <g
          transform={`translate(540, 916) scale(${interpolate(errorPop, [0, 1], [0.55, 1])})`}
          opacity={errorPop}
        >
          <rect
            x={-204}
            y={-38}
            width={408}
            height={76}
            rx={38}
            fill={BUG_STAGE_PALETTE.coral}
            stroke="#FFF7ED"
            strokeWidth={4.5}
            filter="url(#b3-coral-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={36}
            fontWeight={900}
          >
            ERROR #70 ⚠️
          </text>
        </g>
      </svg>
    </BugCrossSectionStage>
  );
};
