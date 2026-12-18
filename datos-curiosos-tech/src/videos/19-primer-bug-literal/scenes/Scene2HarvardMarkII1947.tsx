import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { BugCrossSectionStage } from "../components/BugCrossSectionStage";
import { BUG_STAGE_PALETTE, PRIMER_BUG_LITERAL_SCENES } from "../script";
import {
  BugGlowDefs,
  MinimalTechnicianSvg,
  VintageLabBackdropSvg,
} from "../svg/BugCrossSectionArt";

export const Scene2HarvardMarkII1947: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    PRIMER_BUG_LITERAL_SCENES.scene2HarvardMarkII1947;

  const badgePop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const cabinets = [110, 324, 538, 752];

  return (
    <BugCrossSectionStage
      subtitle="En 1947, en la Universidad de Harvard, un equipo trabajaba con la Mark II, una computadora gigantesca que ocupaba una habitación entera."
      keywords={["1947,", "Harvard,", "Mark", "II,", "gigantesca"]}
      subtitleAccent={BUG_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.995}
      toScale={1.035}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <BugGlowDefs prefix="b2" />

        <VintageLabBackdropSvg prefix="b2" frame={frame} floorY={854} />

        {/* Enormes armarios de la Harvard Mark II ocupando toda la habitación */}
        {cabinets.map((cx, cIdx) => (
          <g key={cIdx} transform={`translate(${cx}, 322)`}>
            <rect
              x={0}
              y={0}
              width={196}
              height={530}
              rx={14}
              fill={`url(#b2-cabinet-grad)`}
              stroke="#64748B"
              strokeWidth={4.5}
            />
            {/* Reloj analógico / medidor superior */}
            <circle cx={98} cy={58} r={28} fill="#0F172A" stroke="#94A3B8" strokeWidth={3.5} />
            <line
              x1={98}
              y1={58}
              x2={98 + Math.cos(frame * 0.06 + cIdx) * 18}
              y2={58 + Math.sin(frame * 0.06 + cIdx) * 18}
              stroke={BUG_STAGE_PALETTE.amber}
              strokeWidth={3}
              strokeLinecap="round"
            />
            {/* Matriz de indicadores luminosos titilando */}
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const blink =
                  Math.sin(frame * 0.18 + cIdx * 2.1 + row * 1.4 + col * 0.9) >
                  0.15;
                const ledColor =
                  (row + col + cIdx) % 3 === 0
                    ? BUG_STAGE_PALETTE.mint
                    : (row + col) % 2 === 0
                      ? BUG_STAGE_PALETTE.cyan
                      : BUG_STAGE_PALETTE.amber;
                return (
                  <circle
                    key={`${row}-${col}`}
                    cx={38 + col * 40}
                    cy={126 + row * 34}
                    r={6.5}
                    fill={blink ? ledColor : "#1E293B"}
                    filter={blink ? "url(#b2-mint-glow)" : undefined}
                  />
                );
              })
            )}
            {/* Panel inferior de cables y relés */}
            <rect
              x={20}
              y={278}
              width={156}
              height={216}
              rx={10}
              fill="#0F172A"
              stroke="#334155"
              strokeWidth={3}
            />
            <path
              d="M 36 314 Q 98 354 160 314 M 36 372 Q 98 408 160 372 M 36 432 Q 98 462 160 432"
              stroke={cIdx % 2 === 0 ? BUG_STAGE_PALETTE.cyan : BUG_STAGE_PALETTE.mint}
              strokeWidth={4}
              fill="none"
              opacity={0.75}
            />
          </g>
        ))}

        {/* Dos técnicos minimalistas revisando la Mark II */}
        <MinimalTechnicianSvg
          x={248}
          y={712}
          scale={1.18}
          coatColor="#E2E8F0"
          holdingClipboard
        />
        <MinimalTechnicianSvg
          x={822}
          y={712}
          scale={1.18}
          coatColor="#CBD5E1"
          flipX
        />

        {/* Badge superior "Harvard Mark II • 1947" */}
        <g
          transform={`translate(540, 212) scale(${interpolate(badgePop, [0, 1], [0.6, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-246}
            y={-36}
            width={492}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.95)"
            stroke={BUG_STAGE_PALETTE.amber}
            strokeWidth={4.5}
            filter="url(#b2-amber-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={BUG_STAGE_PALETTE.amber}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={32}
            fontWeight={900}
          >
            Harvard Mark II • 1947
          </text>
        </g>
      </svg>
    </BugCrossSectionStage>
  );
};
