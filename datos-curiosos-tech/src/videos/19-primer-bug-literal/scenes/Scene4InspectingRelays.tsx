import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { BugCrossSectionStage } from "../components/BugCrossSectionStage";
import { BUG_STAGE_PALETTE, PRIMER_BUG_LITERAL_SCENES } from "../script";
import { BugGlowDefs } from "../svg/BugCrossSectionArt";

export const Scene4InspectingRelays: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    PRIMER_BUG_LITERAL_SCENES.scene4InspectingRelays;

  const badgePop = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Hileras de relés electromecánicos abriendo y cerrando con chispitas cian/menta
  const rows = [0, 1, 2];
  const cols = [0, 1, 2, 3];

  return (
    <BugCrossSectionStage
      subtitle="Los técnicos abrieron los paneles y empezaron a revisar miles de relés electromecánicos que hacían clic sin parar."
      keywords={["paneles", "miles", "relés", "clic"]}
      subtitleAccent={BUG_STAGE_PALETTE.cyan}
      durationInFrames={durationInFrames}
      fromScale={0.985}
      toScale={1.045}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <BugGlowDefs prefix="b4" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Gabinete abierto en transparencia revelando el banco de relés */}
        <rect
          x={64}
          y={114}
          width={952}
          height={760}
          rx={26}
          fill="#152036"
          stroke={BUG_STAGE_PALETTE.cyan}
          strokeWidth={5}
          strokeDasharray="16 10"
        />

        {/* Líneas de bus eléctrico horizontales detrás de los relés */}
        {rows.map((r) => (
          <line
            key={`bus-${r}`}
            x1={92}
            y1={246 + r * 224}
            x2={988}
            y2={246 + r * 224}
            stroke="#283956"
            strokeWidth={8}
          />
        ))}

        {/* 12 relés electromecánicos animados */}
        {rows.map((row) =>
          cols.map((col) => {
            const idx = row * 4 + col;
            const rx = 124 + col * 214;
            const ry = 172 + row * 224;
            const isTarget70 = row === 1 && col === 2;
            const cycle = Math.sin(frame * 0.34 + idx * 1.35);
            const closed = cycle > 0;
            const spark = Math.abs(cycle) < 0.22;
            const armAngle = closed ? 0 : -22;
            const color = isTarget70
              ? BUG_STAGE_PALETTE.coral
              : idx % 2 === 0
                ? BUG_STAGE_PALETTE.mint
                : BUG_STAGE_PALETTE.cyan;

            return (
              <g key={idx} transform={`translate(${rx}, ${ry})`}>
                <rect
                  x={0}
                  y={0}
                  width={184}
                  height={162}
                  rx={16}
                  fill="#1E293B"
                  stroke={isTarget70 ? BUG_STAGE_PALETTE.coral : "#475569"}
                  strokeWidth={isTarget70 ? 4.5 : 3}
                />
                {/* Bobina electromagnética inferior */}
                <rect x={22} y={92} width={54} height={46} rx={8} fill="#92400E" stroke="#F59E0B" strokeWidth={2.5} />
                {[0, 1, 2, 3].map((w) => (
                  <line
                    key={w}
                    x1={26}
                    y1={102 + w * 9}
                    x2={72}
                    y2={102 + w * 9}
                    stroke="#FDE68A"
                    strokeWidth={2}
                    opacity={0.75}
                  />
                ))}

                {/* Contacto izquierdo fijo */}
                <circle cx={48} cy={52} r={9} fill="#CBD5E1" />
                {/* Contacto derecho fijo */}
                <circle cx={142} cy={52} r={9} fill="#CBD5E1" />

                {/* Brazo móvil del relé haciendo clic */}
                <line
                  x1={48}
                  y1={52}
                  x2={138}
                  y2={52}
                  stroke={closed ? color : "#94A3B8"}
                  strokeWidth={7}
                  strokeLinecap="round"
                  transform={`rotate(${armAngle} 48 52)`}
                  filter={closed ? "url(#b4-mint-glow)" : undefined}
                />

                {/* Chispita luminosa al cerrar/abrir */}
                {spark ? (
                  <circle
                    cx={142}
                    cy={52}
                    r={14}
                    fill={color}
                    opacity={0.85}
                    filter={isTarget70 ? "url(#b4-coral-glow)" : "url(#b4-cyan-glow)"}
                  />
                ) : null}

                {/* Etiqueta de número de relé */}
                <text
                  x={132}
                  y={136}
                  textAnchor="middle"
                  fill={isTarget70 ? BUG_STAGE_PALETTE.coral : "#94A3B8"}
                  fontFamily="monospace"
                  fontSize={22}
                  fontWeight={900}
                >
                  {isTarget70 ? "#70!" : `#${64 + idx}`}
                </text>
              </g>
            );
          })
        )}

        {/* Badge "Relés electromecánicos ⚡" */}
        <g
          transform={`translate(540, 956) scale(${interpolate(badgePop, [0, 1], [0.6, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-258}
            y={-36}
            width={516}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={BUG_STAGE_PALETTE.cyan}
            strokeWidth={4.5}
            filter="url(#b4-cyan-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={BUG_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={31}
            fontWeight={900}
          >
            Miles de relés haciendo clic ⚡
          </text>
        </g>
      </svg>
    </BugCrossSectionStage>
  );
};
