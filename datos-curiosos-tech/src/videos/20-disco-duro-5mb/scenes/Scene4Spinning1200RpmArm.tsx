import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { RamacCrossSectionStage } from "../components/RamacCrossSectionStage";
import { DISCO_DURO_5MB_SCENES, RAMAC_STAGE_PALETTE } from "../script";
import { RamacGlowDefs } from "../svg/RamacCrossSectionArt";

export const Scene4Spinning1200RpmArm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = DISCO_DURO_5MB_SCENES.scene4Spinning1200RpmArm;

  const badgePop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // El brazo mecánico sube y baja deteniéndose en distintos platos para leer datos
  const targetPlatterIndex = Math.floor((frame / 58) % 6);
  const armBaseY = 230 + targetPlatterIndex * 98;
  const smoothArmY =
    230 +
    ((Math.sin(frame * 0.065) * 0.5 + 0.5) * 470 + armBaseY * 0.25) * 0.8;

  const readPulse = Math.sin(frame * 0.45) > 0.25;
  const platters = [0, 1, 2, 3, 4, 5, 6, 7];

  return (
    <RamacCrossSectionStage
      subtitle="Al encenderse, toda esa torre giraba a mil doscientas vueltas por minuto mientras un brazo mecánico subía y bajaba para leer los datos."
      keywords={["giraba", "mil", "doscientas", "brazo", "mecánico", "datos."]}
      subtitleAccent={RAMAC_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.04}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <RamacGlowDefs prefix="rm4" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Cámara interior del RAMAC 350 en primer plano */}
        <rect
          x={62}
          y={114}
          width={956}
          height={760}
          rx={28}
          fill="#142034"
          stroke="#475569"
          strokeWidth={7}
        />

        {/* Eje giratorio central */}
        <rect x={392} y={142} width={38} height={704} rx={12} fill="#475569" />

        {/* Discos girando a 1.200 RPM con estelas luminosas en cian (#38BDF8) */}
        {platters.map((idx) => {
          const py = 200 + idx * 82;
          const streakOffset = ((frame * 26 + idx * 95) % 440) - 220;
          const isBeingRead = Math.abs(py - smoothArmY) < 48;
          return (
            <g key={idx}>
              <ellipse
                cx={411}
                cy={py}
                rx={262}
                ry={24}
                fill={`url(#rm4-platter-grad)`}
                stroke={
                  isBeingRead ? RAMAC_STAGE_PALETTE.mint : RAMAC_STAGE_PALETTE.cyan
                }
                strokeWidth={isBeingRead ? 4.5 : 2.5}
                filter={isBeingRead ? "url(#rm4-mint-glow)" : undefined}
              />
              {/* Estela de luz cian del giro rápido */}
              <path
                d={`M ${411 + streakOffset * 0.6 - 72} ${py + 8} Q ${411 + streakOffset * 0.6} ${py + 16} ${411 + streakOffset * 0.6 + 72} ${py + 8}`}
                stroke={RAMAC_STAGE_PALETTE.cyan}
                strokeWidth={5}
                strokeLinecap="round"
                fill="none"
                opacity={0.85}
                filter="url(#rm4-cyan-glow)"
              />
            </g>
          );
        })}

        {/* Riel vertical derecho por donde sube y baja el brazo lector */}
        <rect x={852} y={158} width={32} height={668} rx={12} fill="#334155" stroke="#64748B" strokeWidth={4} />

        {/* Brazo mecánico móvil leyendo datos con destello verde menta (#34D399) */}
        <g transform={`translate(0, ${smoothArmY})`}>
          {/* Carro motorizado en el riel */}
          <rect
            x={826}
            y={-34}
            width={86}
            height={68}
            rx={14}
            fill="#475569"
            stroke="#CBD5E1"
            strokeWidth={4}
          />
          {/* Brazo metálico extendido hasta el disco */}
          <rect
            x={612}
            y={-12}
            width={220}
            height={24}
            rx={8}
            fill="#94A3B8"
            stroke="#F8FAFC"
            strokeWidth={3}
          />
          {/* Cabezal lector luminoso */}
          <circle
            cx={612}
            cy={0}
            r={readPulse ? 18 : 12}
            fill={RAMAC_STAGE_PALETTE.mint}
            filter="url(#rm4-mint-glow)"
          />
          {readPulse ? (
            <circle
              cx={612}
              cy={0}
              r={38}
              fill="none"
              stroke={RAMAC_STAGE_PALETTE.mint}
              strokeWidth={4}
              opacity={0.75}
              filter="url(#rm4-mint-glow)"
            />
          ) : null}
        </g>

        {/* Badge superior "1.200 RPM 🔄" */}
        <g
          transform={`translate(284, 174) scale(${interpolate(badgePop, [0, 1], [0.6, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-166}
            y={-32}
            width={332}
            height={64}
            rx={32}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={RAMAC_STAGE_PALETTE.cyan}
            strokeWidth={4}
            filter="url(#rm4-cyan-glow)"
          />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill={RAMAC_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={30}
            fontWeight={900}
          >
            1.200 RPM 🔄
          </text>
        </g>

        {/* Badge inferior "Lectura mecánica ⚡" */}
        <g transform="translate(540, 956)" opacity={badgePop}>
          <rect
            x={-246}
            y={-36}
            width={492}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={RAMAC_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#rm4-mint-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={RAMAC_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={31}
            fontWeight={900}
          >
            Brazo lector buscando datos ⚡
          </text>
        </g>
      </svg>
    </RamacCrossSectionStage>
  );
};
