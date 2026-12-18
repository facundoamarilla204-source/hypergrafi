import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { BugCrossSectionStage } from "../components/BugCrossSectionStage";
import { BUG_STAGE_PALETTE, PRIMER_BUG_LITERAL_SCENES } from "../script";
import { BugGlowDefs, MothIllustrationSvg } from "../svg/BugCrossSectionArt";

export const Scene6LogBook1947: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMER_BUG_LITERAL_SCENES.scene6LogBook1947;

  const bookPop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const tapePop = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Revelado progresivo de la famosa frase manuscrita
  const fullQuote = '"First actual case of bug being found"';
  const revealChars = Math.floor(
    interpolate(frame, [118, 250], [0, fullQuote.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <BugCrossSectionStage
      subtitle="Grace Hopper y su equipo la sacaron con cuidado, la pegaron con cinta en el cuaderno de registro y escribieron: primer caso real de un bug encontrado."
      keywords={["Grace", "Hopper", "cinta", "cuaderno", "bug"]}
      subtitleAccent={BUG_STAGE_PALETTE.amber}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <BugGlowDefs prefix="b6" />

        {/* Escritorio oscuro cálido de 1947 */}
        <rect width={1080} height={1100} fill="#0F172A" />
        <ellipse
          cx={540}
          cy={520}
          rx={520}
          ry={440}
          fill="url(#b6-lamp-cone)"
          opacity={0.7}
        />

        {/* Cuaderno de registro beige histórico de 1947 */}
        <g
          transform={`translate(110, 114) scale(${interpolate(bookPop, [0, 1], [0.9, 1])})`}
          opacity={bookPop}
          style={{ transformOrigin: "540px 540px" }}
        >
          {/* Sombra del cuaderno */}
          <rect x={14} y={20} width={860} height={850} rx={22} fill="rgba(2, 6, 23, 0.65)" />
          {/* Tapa/lomo izquierdo */}
          <rect x={0} y={0} width={860} height={850} rx={22} fill="#78350F" />
          {/* Página beige */}
          <rect
            x={34}
            y={18}
            width={808}
            height={814}
            rx={14}
            fill={BUG_STAGE_PALETTE.paperBeige}
          />

          {/* Renglones celestes vintage del cuaderno */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((line) => (
            <line
              key={line}
              x1={66}
              y1={144 + line * 58}
              x2={812}
              y2={144 + line * 58}
              stroke="#93C5FD"
              strokeWidth={2}
              opacity={0.55}
            />
          ))}
          {/* Margen vertical rojo vintage */}
          <line x1={146} y1={18} x2={146} y2={832} stroke="#FCA5A5" strokeWidth={2.5} opacity={0.7} />

          {/* Encabezado "Log Book • 9 Sep 1947" */}
          <text
            x={438}
            y={94}
            textAnchor="middle"
            fill="#1E293B"
            fontFamily="Georgia, serif"
            fontSize={38}
            fontWeight={700}
          >
            Log Book • 9 Sep 1947
          </text>
          <text
            x={168}
            y={192}
            fill="#475569"
            fontFamily="monospace"
            fontSize={26}
            fontWeight={700}
          >
            15:45 — Relay #70 Panel F (moth in relay)
          </text>

          {/* Polilla pegada en el centro del cuaderno */}
          <MothIllustrationSvg
            x={448}
            y={404}
            scale={1.85}
            rotationDeg={-14}
            wingFlap={0}
          />

          {/* Tirita translúcida de cinta adhesiva pegando la polilla */}
          <g
            transform={`translate(448, 404) rotate(-26) scale(${interpolate(tapePop, [0, 1], [1.35, 1])})`}
            opacity={tapePop}
          >
            <rect
              x={-160}
              y={-34}
              width={320}
              height={68}
              rx={6}
              fill="rgba(254, 243, 199, 0.56)"
              stroke="rgba(180, 83, 9, 0.35)"
              strokeWidth={2.5}
            />
            <line x1={-152} y1={-16} x2={152} y2={-16} stroke="#FFFFFF" strokeWidth={3} opacity={0.38} />
          </g>

          {/* Nota manuscrita histórica revelándose */}
          <text
            x={448}
            y={646}
            textAnchor="middle"
            fill="#0F172A"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontSize={37}
            fontWeight={700}
          >
            {fullQuote.slice(0, revealChars)}
          </text>

          {/* Sub-badge en español */}
          <g opacity={revealChars > 20 ? 1 : 0}>
            <rect
              x={164}
              y={696}
              width={568}
              height={68}
              rx={34}
              fill="#0F172A"
              stroke={BUG_STAGE_PALETTE.mint}
              strokeWidth={4}
              filter="url(#b6-mint-glow)"
            />
            <text
              x={448}
              y={740}
              textAnchor="middle"
              fill={BUG_STAGE_PALETTE.mint}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={29}
              fontWeight={900}
            >
              Primer caso real de un BUG 🦋✅
            </text>
          </g>
        </g>
      </svg>
    </BugCrossSectionStage>
  );
};
