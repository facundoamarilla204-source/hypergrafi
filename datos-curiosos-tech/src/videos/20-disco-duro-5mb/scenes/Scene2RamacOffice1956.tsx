import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { RamacCrossSectionStage } from "../components/RamacCrossSectionStage";
import { DISCO_DURO_5MB_SCENES, RAMAC_STAGE_PALETTE } from "../script";
import {
  MinimalOfficeTechSvg,
  Office1956BackdropSvg,
  RamacCabinetSvg,
  RamacGlowDefs,
} from "../svg/RamacCrossSectionArt";

export const Scene2RamacOffice1956: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = DISCO_DURO_5MB_SCENES.scene2RamacOffice1956;

  const badgePop = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <RamacCrossSectionStage
      subtitle="Se llamaba IBM RAMAC 350 y fue el primer disco duro comercial de la historia."
      keywords={["IBM", "RAMAC", "350", "primer", "disco", "duro"]}
      subtitleAccent={RAMAC_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.995}
      toScale={1.035}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <RamacGlowDefs prefix="rm2" />

        <Office1956BackdropSvg prefix="rm2" frame={frame} floorY={856} />

        {/* Enorme gabinete IBM RAMAC 350 (tamaño de dos heladeras juntas) */}
        <RamacCabinetSvg
          x={280}
          y={334}
          width={520}
          height={522}
          xrayAlpha={0.2}
          frame={frame}
          prefix="rm2"
        >
          {/* Silueta sutil de la torre interna visible tras el vidrio */}
          <rect x={148} y={134} width={224} height={320} rx={12} fill="#142238" stroke="#334155" strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <line
              key={i}
              x1={164}
              y1={158 + i * 24}
              x2={356}
              y2={158 + i * 24}
              stroke="#64748B"
              strokeWidth={5}
              strokeLinecap="round"
            />
          ))}
        </RamacCabinetSvg>

        {/* Dos técnicos minimalistas dando escala real a la máquina */}
        <MinimalOfficeTechSvg x={174} y={704} scale={1.16} shirtColor="#E2E8F0" />
        <MinimalOfficeTechSvg x={904} y={704} scale={1.16} shirtColor="#CBD5E1" flipX />

        {/* Badge superior */}
        <g
          transform={`translate(540, 214) scale(${interpolate(badgePop, [0, 1], [0.6, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-268}
            y={-36}
            width={536}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={RAMAC_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#rm2-mint-glow)"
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
            IBM RAMAC 350 • 1956 💾
          </text>
        </g>
      </svg>
    </RamacCrossSectionStage>
  );
};
