import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { RamacCrossSectionStage } from "../components/RamacCrossSectionStage";
import { DISCO_DURO_5MB_SCENES, RAMAC_STAGE_PALETTE } from "../script";
import { RamacCabinetSvg, RamacGlowDefs } from "../svg/RamacCrossSectionArt";

export const Scene3FiftyPizzaPlatters: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = DISCO_DURO_5MB_SCENES.scene3FiftyPizzaPlatters;

  const xrayReveal = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const pizzaPop = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const platterCount = 26; // Representación nítida en corte transversal de la pila de 50 discos

  return (
    <RamacCrossSectionStage
      subtitle="Adentro de ese armario gigante no había un chip chiquito: había cincuenta discos metálicos apilados, cada uno del tamaño de una pizza grande."
      keywords={["cincuenta", "discos", "metálicos", "pizza", "grande."]}
      subtitleAccent={RAMAC_STAGE_PALETTE.cyan}
      durationInFrames={durationInFrames}
      fromScale={0.995}
      toScale={1.035}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <RamacGlowDefs prefix="rm3" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Gabinete en radiografía translúcida a la izquierda/centro */}
        <RamacCabinetSvg
          x={84}
          y={132}
          width={530}
          height={760}
          xrayAlpha={interpolate(xrayReveal, [0, 1], [0.2, 1])}
          frame={frame}
          prefix="rm3"
        >
          {/* Eje vertical central */}
          <rect x={252} y={136} width={26} height={580} rx={8} fill="#475569" />

          {/* Torre de discos metálicos plateados apilados */}
          {Array.from({ length: platterCount }).map((_, idx) => {
            const y = 166 + idx * 20;
            const highlight = idx === 11;
            return (
              <g key={idx}>
                <ellipse
                  cx={265}
                  cy={y}
                  rx={174}
                  ry={12}
                  fill={`url(#rm3-platter-grad)`}
                  stroke={highlight ? RAMAC_STAGE_PALETTE.cyan : "#475569"}
                  strokeWidth={highlight ? 3.5 : 1.5}
                  filter={highlight ? "url(#rm3-cyan-glow)" : undefined}
                />
              </g>
            );
          })}
        </RamacCabinetSvg>

        {/* Comparación visual a la derecha: 1 disco = 1 pizza grande (60 cm) */}
        <g
          transform={`translate(816, 480) scale(${interpolate(pizzaPop, [0, 1], [0.55, 1])})`}
          opacity={pizzaPop}
        >
          {/* Línea punteada desde el disco destacado hasta la pizza */}
          <line
            x1={-292}
            y1={36}
            x2={-150}
            y2={0}
            stroke={RAMAC_STAGE_PALETTE.cyan}
            strokeWidth={4}
            strokeDasharray="10 10"
            filter="url(#rm3-cyan-glow)"
          />

          {/* Halo cálido */}
          <circle cx={0} cy={0} r={168} fill="rgba(251, 191, 36, 0.16)" filter="url(#rm3-amber-glow)" />

          {/* Pizza grande ilustrada (60 cm) */}
          <circle cx={0} cy={0} r={136} fill="#D97706" stroke="#F59E0B" strokeWidth={10} />
          <circle cx={0} cy={0} r={116} fill="#FDE047" />
          {/* Porciones y pepperoni */}
          <line x1={-116} y1={0} x2={116} y2={0} stroke="#D97706" strokeWidth={3} opacity={0.6} />
          <line x1={0} y1={-116} x2={0} y2={116} stroke="#D97706" strokeWidth={3} opacity={0.6} />
          <line x1={-82} y1={-82} x2={82} y2={82} stroke="#D97706" strokeWidth={3} opacity={0.6} />
          <line x1={82} y1={-82} x2={-82} y2={82} stroke="#D97706" strokeWidth={3} opacity={0.6} />
          {[
            { cx: -48, cy: -34 },
            { cx: 42, cy: -52 },
            { cx: 56, cy: 26 },
            { cx: -38, cy: 56 },
            { cx: 4, cy: 8 },
          ].map((pep, i) => (
            <circle key={i} cx={pep.cx} cy={pep.cy} r={15} fill="#DC2626" />
          ))}

          {/* Cota de 60 cm */}
          <line x1={-136} y1={174} x2={136} y2={174} stroke="#F8FAFC" strokeWidth={4} />
          <line x1={-136} y1={160} x2={-136} y2={188} stroke="#F8FAFC" strokeWidth={4} />
          <line x1={136} y1={160} x2={136} y2={188} stroke="#F8FAFC" strokeWidth={4} />
          <text
            x={0}
            y={222}
            textAnchor="middle"
            fill={RAMAC_STAGE_PALETTE.amber}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            60 cm (24")
          </text>
        </g>

        {/* Badge inferior "50 platos × 60 cm 🍕" */}
        <g
          transform={`translate(540, 966) scale(${interpolate(pizzaPop, [0, 1], [0.65, 1])})`}
          opacity={pizzaPop}
        >
          <rect
            x={-246}
            y={-36}
            width={492}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={RAMAC_STAGE_PALETTE.cyan}
            strokeWidth={4.5}
            filter="url(#rm3-cyan-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={RAMAC_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={33}
            fontWeight={900}
          >
            50 platos × 60 cm 🍕
          </text>
        </g>
      </svg>
    </RamacCrossSectionStage>
  );
};
