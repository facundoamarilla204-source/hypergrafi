import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { RamacCrossSectionStage } from "../components/RamacCrossSectionStage";
import { DISCO_DURO_5MB_SCENES, RAMAC_STAGE_PALETTE } from "../script";
import { RamacCabinetSvg, RamacGlowDefs } from "../svg/RamacCrossSectionArt";

export const Scene5CraneWindowLift: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = DISCO_DURO_5MB_SCENES.scene5CraneWindowLift;

  const liftProgress = interpolate(frame, [10, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const weightBadgePop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Gabinete subiendo colgado de la grúa hacia la ventana abierta del 2do piso
  const liftY = interpolate(liftProgress, [0, 1], [150, 0]);
  const swayDeg = Math.sin(frame * 0.08) * (2.5 * (1 - liftProgress * 0.5));

  return (
    <RamacCrossSectionStage
      subtitle="Era tan enorme y pesado que para subirlo a un edificio había que usar una grúa y reforzar el piso."
      keywords={["pesado", "edificio", "grúa", "reforzar", "piso."]}
      subtitleAccent={RAMAC_STAGE_PALETTE.amber}
      durationInFrames={durationInFrames}
      fromScale={0.995}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <RamacGlowDefs prefix="rm5" />

        {/* Cielo nocturno exterior */}
        <rect width={1080} height={1100} fill="#0F172A" />
        <circle cx={150} cy={130} r={3} fill="#FEF9C3" opacity={0.8} />
        <circle cx={290} cy={190} r={2.5} fill="#E0F2FE" opacity={0.7} />

        {/* Suelo de la calle */}
        <rect x={0} y={910} width={1080} height={190} fill="#1E293B" />

        {/* EDIFICIO DE DOS PISOS EN CORTE TRANSVERSAL (Derecha: x 480..1020) */}
        <rect
          x={480}
          y={170}
          width={540}
          height={740}
          rx={18}
          fill="#262B44"
          stroke="#475569"
          strokeWidth={10}
        />

        {/* Planta baja */}
        <rect x={492} y={564} width={516} height={334} fill="#1D2238" />
        {/* Vigas de refuerzo del piso del 2do nivel brillando en amarillo cálido */}
        <rect
          x={486}
          y={536}
          width={528}
          height={28}
          fill={RAMAC_STAGE_PALETTE.amber}
          opacity={0.85}
          filter="url(#rm5-amber-glow)"
        />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line
            key={i}
            x1={514 + i * 86}
            y1={564}
            x2={554 + i * 86}
            y2={618}
            stroke={RAMAC_STAGE_PALETTE.amber}
            strokeWidth={7}
            strokeLinecap="round"
          />
        ))}
        <text
          x={750}
          y={668}
          textAnchor="middle"
          fill={RAMAC_STAGE_PALETTE.amber}
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={28}
          fontWeight={900}
        >
          PISO REFORZADO ⚠️
        </text>

        {/* Ventana abierta del segundo piso (x=472) */}
        <rect x={470} y={248} width={22} height={272} fill="#0F172A" />
        <line x1={480} y1={248} x2={528} y2={228} stroke="#94A3B8" strokeWidth={6} />

        {/* GRÚA INDUSTRIAL (Izquierda) */}
        <g>
          {/* Torre de la grúa */}
          <rect x={110} y={140} width={34} height={770} fill={RAMAC_STAGE_PALETTE.amber} />
          {/* Brazo horizontal de la grúa */}
          <rect x={80} y={118} width={450} height={30} rx={8} fill={RAMAC_STAGE_PALETTE.amber} />
          {/* Tirante superior */}
          <line x1={128} y1={72} x2={490} y2={122} stroke="#CBD5E1" strokeWidth={5} />
          <line x1={128} y1={72} x2={128} y2={140} stroke={RAMAC_STAGE_PALETTE.amber} strokeWidth={12} />

          {/* Cables tensos sosteniendo el IBM RAMAC 350 */}
          <g transform={`translate(342, ${148})`}>
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={132 + liftY}
              stroke="#E2E8F0"
              strokeWidth={6}
            />
            <g transform={`translate(0, ${132 + liftY}) rotate(${swayDeg})`}>
              {/* Gancho de acero */}
              <circle cx={0} cy={0} r={14} fill={RAMAC_STAGE_PALETTE.amber} />
              <line x1={0} y1={12} x2={-96} y2={62} stroke="#CBD5E1" strokeWidth={5} />
              <line x1={0} y1={12} x2={96} y2={62} stroke="#CBD5E1" strokeWidth={5} />

              {/* Gabinete RAMAC 350 colgando */}
              <RamacCabinetSvg
                x={-136}
                y={58}
                width={272}
                height={332}
                frame={frame}
                prefix="rm5"
              />
            </g>
          </g>
        </g>

        {/* Badge "¡1 tonelada! 🏗️" en amarillo cálido (#FBBF24) */}
        <g
          transform={`translate(756, 368) scale(${interpolate(weightBadgePop, [0, 1], [0.55, 1])})`}
          opacity={weightBadgePop}
        >
          <rect
            x={-186}
            y={-40}
            width={372}
            height={80}
            rx={40}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={RAMAC_STAGE_PALETTE.amber}
            strokeWidth={5}
            filter="url(#rm5-amber-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={RAMAC_STAGE_PALETTE.amber}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={36}
            fontWeight={900}
          >
            ¡1 tonelada! 🏗️
          </text>
        </g>
      </svg>
    </RamacCrossSectionStage>
  );
};
