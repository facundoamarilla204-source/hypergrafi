import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { BugCrossSectionStage } from "../components/BugCrossSectionStage";
import { BUG_STAGE_PALETTE, PRIMER_BUG_LITERAL_SCENES } from "../script";
import { BugGlowDefs, MothIllustrationSvg } from "../svg/BugCrossSectionArt";

export const Scene5Relay70MothTrapped: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    PRIMER_BUG_LITERAL_SCENES.scene5Relay70MothTrapped;

  const mothFocus = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Los dos contactos metálicos intentan cerrarse sobre la polilla pero rebotan bloqueados
  const pressAttempt = Math.max(0, Math.sin(frame * 0.22));
  const armDelta = pressAttempt * 14;

  // Pulso de luz verde menta viajando desde la izquierda y chocando con la polilla
  const pulseX = 110 + ((frame * 11) % 370);
  const impactFlash = pulseX > 445 ? 1 : 0.35;

  return (
    <BugCrossSectionStage
      subtitle="Al abrir el relé número 70, encontraron al verdadero culpable: una polilla real atrapada entre los contactos que impedía pasar la electricidad."
      keywords={["relé", "70,", "polilla", "atrapada", "electricidad."]}
      subtitleAccent={BUG_STAGE_PALETTE.coral}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.04}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <BugGlowDefs prefix="b5" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Carcasa en primer plano cinematográfico del Relé F #70 */}
        <rect
          x={68}
          y={128}
          width={944}
          height={720}
          rx={30}
          fill="#162035"
          stroke="#475569"
          strokeWidth={8}
        />

        {/* Placa identificatoria "Relé F #70" */}
        <rect
          x={368}
          y={156}
          width={344}
          height={62}
          rx={14}
          fill="#0F172A"
          stroke={BUG_STAGE_PALETTE.amber}
          strokeWidth={3.5}
        />
        <text
          x={540}
          y={198}
          textAnchor="middle"
          fill={BUG_STAGE_PALETTE.amber}
          fontFamily="monospace"
          fontSize={32}
          fontWeight={900}
        >
          RELÉ F • #70
        </text>

        {/* Cable izquierdo con corriente verde menta (#34D399) llegando al contacto */}
        <line
          x1={92}
          y1={510}
          x2={470}
          y2={510}
          stroke={BUG_STAGE_PALETTE.mint}
          strokeWidth={14}
          strokeLinecap="round"
          filter="url(#b5-mint-glow)"
        />
        {/* Pulso de luz menta viajando hacia los contactos */}
        <circle
          cx={pulseX}
          cy={510}
          r={16}
          fill="#ECFDF5"
          filter="url(#b5-mint-glow)"
        />

        {/* Cable derecho SIN electricidad (apagado) */}
        <line
          x1={610}
          y1={510}
          x2={988}
          y2={510}
          stroke="#334155"
          strokeWidth={14}
          strokeLinecap="round"
        />
        <text
          x={820}
          y={476}
          textAnchor="middle"
          fill="#94A3B8"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={24}
          fontWeight={800}
        >
          Sin señal (0V)
        </text>

        {/* Contacto metálico izquierdo intentando cerrar */}
        <g transform={`translate(${armDelta}, 0)`}>
          <rect
            x={396}
            y={468}
            width={82}
            height={84}
            rx={14}
            fill="#94A3B8"
            stroke="#E2E8F0"
            strokeWidth={4}
          />
          <rect x={468} y={482} width={18} height={56} rx={6} fill="#F8FAFC" />
        </g>

        {/* Contacto metálico derecho intentando cerrar */}
        <g transform={`translate(${-armDelta}, 0)`}>
          <rect
            x={602}
            y={468}
            width={82}
            height={84}
            rx={14}
            fill="#64748B"
            stroke="#CBD5E1"
            strokeWidth={4}
          />
          <rect x={594} y={482} width={18} height={56} rx={6} fill="#E2E8F0" />
        </g>

        {/* Destello coral de bloqueo en el punto de contacto */}
        <circle
          cx={540}
          cy={510}
          r={98}
          fill="rgba(255, 107, 74, 0.28)"
          opacity={impactFlash * mothFocus}
          filter="url(#b5-coral-glow)"
        />

        {/* Polilla real atrapada justo entre los dos contactos */}
        <g opacity={mothFocus}>
          <MothIllustrationSvg
            x={540}
            y={510}
            scale={1.45 * interpolate(mothFocus, [0, 1], [0.7, 1])}
            rotationDeg={8}
            wingFlap={Math.sin(frame * 0.55) * 0.35}
            glowFilterId="b5-amber-glow"
          />
        </g>

        {/* Chispas coral alrededor del bloqueo */}
        <g opacity={impactFlash} filter="url(#b5-coral-glow)">
          <path
            d="M 488 426 L 466 392 M 592 426 L 614 392 M 486 594 L 462 626 M 594 594 L 618 626"
            stroke={BUG_STAGE_PALETTE.coral}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </g>

        {/* Badge "Circuito interrumpido ❌" */}
        <g
          transform={`translate(540, 944) scale(${interpolate(badgePop, [0, 1], [0.55, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-258}
            y={-38}
            width={516}
            height={76}
            rx={38}
            fill={BUG_STAGE_PALETTE.coral}
            stroke="#FFF7ED"
            strokeWidth={4.5}
            filter="url(#b5-coral-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            Circuito interrumpido ❌
          </text>
        </g>
      </svg>
    </BugCrossSectionStage>
  );
};
