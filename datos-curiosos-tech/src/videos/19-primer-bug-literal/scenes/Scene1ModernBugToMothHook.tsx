import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { BugCrossSectionStage } from "../components/BugCrossSectionStage";
import { BUG_STAGE_PALETTE, PRIMER_BUG_LITERAL_SCENES } from "../script";
import { BugGlowDefs, MothIllustrationSvg } from "../svg/BugCrossSectionArt";

export const Scene1ModernBugToMothHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    PRIMER_BUG_LITERAL_SCENES.scene1ModernBugToMothHook;

  const phonePop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const mothReveal = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const wingFlap = Math.sin(frame * 0.42);
  const glitchX = frame % 28 < 4 ? Math.sin(frame * 4) * 5 : 0;

  return (
    <BugCrossSectionStage
      subtitle="Cada vez que una app se traba o un juego falla, decís que tiene un bug. Pero ¿sabías que el primer bug famoso de la historia fue un insecto de verdad?"
      keywords={["bug.", "primer", "bug", "insecto", "verdad?"]}
      subtitleAccent={BUG_STAGE_PALETTE.amber}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <BugGlowDefs prefix="b1" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Marco dividido limpio */}
        <rect
          x={46}
          y={112}
          width={988}
          height={864}
          rx={28}
          fill="#182236"
          stroke="#334155"
          strokeWidth={8}
        />

        {/* Línea divisoria central */}
        <line
          x1={540}
          y1={144}
          x2={540}
          y2={944}
          stroke="#334155"
          strokeWidth={4}
          strokeDasharray="14 14"
        />

        {/* MITAD IZQUIERDA: Celular moderno con "ERROR / BUG 🐛" en coral */}
        <g
          transform={`translate(292, 540) scale(${interpolate(phonePop, [0, 1], [0.75, 1])})`}
          opacity={phonePop}
        >
          {/* Halo coral del error */}
          <circle
            cx={0}
            cy={0}
            r={186}
            fill="rgba(255, 107, 74, 0.2)"
            filter="url(#b1-coral-glow)"
          />
          {/* Cuerpo del smartphone */}
          <rect
            x={-132}
            y={-246}
            width={264}
            height={492}
            rx={38}
            fill="#0F172A"
            stroke="#64748B"
            strokeWidth={8}
          />
          <rect x={-114} y={-224} width={228} height={448} rx={26} fill="#1E293B" />
          {/* Notch */}
          <rect x={-44} y={-212} width={88} height={16} rx={8} fill="#0F172A" />

          {/* Pantalla con app congelada + alerta ERROR / BUG */}
          <g transform={`translate(${glitchX}, 0)`}>
            <rect
              x={-92}
              y={-124}
              width={184}
              height={224}
              rx={20}
              fill="rgba(255, 107, 74, 0.16)"
              stroke={BUG_STAGE_PALETTE.coral}
              strokeWidth={4.5}
              filter="url(#b1-coral-glow)"
            />
            <text
              x={0}
              y={-42}
              textAnchor="middle"
              fontSize={64}
            >
              🐛
            </text>
            <text
              x={0}
              y={18}
              textAnchor="middle"
              fill={BUG_STAGE_PALETTE.coral}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={32}
              fontWeight={900}
            >
              ERROR
            </text>
            <text
              x={0}
              y={60}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={28}
              fontWeight={800}
            >
              APP BUG
            </text>
          </g>

          {/* Etiqueta inferior izquierda */}
          <rect
            x={-152}
            y={284}
            width={304}
            height={62}
            rx={31}
            fill={BUG_STAGE_PALETTE.coral}
            stroke="#FFF7ED"
            strokeWidth={3.5}
            filter="url(#b1-coral-glow)"
          />
          <text
            x={0}
            y={324}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={28}
            fontWeight={900}
          >
            ERROR / BUG 🐛
          </text>
        </g>

        {/* MITAD DERECHA: Silueta iluminada de la polilla real con halo amarillo cálido */}
        <g
          transform={`translate(788, 520) scale(${interpolate(mothReveal, [0, 1], [0.55, 1])})`}
          opacity={mothReveal}
        >
          <circle
            cx={0}
            cy={0}
            r={192}
            fill="rgba(251, 191, 36, 0.24)"
            filter="url(#b1-amber-glow)"
          />
          <circle
            cx={0}
            cy={0}
            r={136}
            fill="none"
            stroke={BUG_STAGE_PALETTE.amber}
            strokeWidth={4}
            strokeDasharray="12 12"
            opacity={0.75}
          />
          <MothIllustrationSvg
            x={0}
            y={-8 + Math.sin(frame * 0.1) * 8}
            scale={1.85}
            rotationDeg={-12}
            wingFlap={wingFlap}
            glowFilterId="b1-amber-glow"
          />

          {/* Etiqueta inferior derecha */}
          <rect
            x={-166}
            y={304}
            width={332}
            height={62}
            rx={31}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={BUG_STAGE_PALETTE.amber}
            strokeWidth={4}
            filter="url(#b1-amber-glow)"
          />
          <text
            x={0}
            y={344}
            textAnchor="middle"
            fill={BUG_STAGE_PALETTE.amber}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={28}
            fontWeight={900}
          >
            Insecto real (1947) 🦋
          </text>
        </g>
      </svg>
    </BugCrossSectionStage>
  );
};
