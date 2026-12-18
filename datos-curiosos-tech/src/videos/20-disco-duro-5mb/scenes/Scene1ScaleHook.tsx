import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { RamacCrossSectionStage } from "../components/RamacCrossSectionStage";
import { DISCO_DURO_5MB_SCENES, RAMAC_STAGE_PALETTE } from "../script";
import {
  ModernPhotoPhoneSvg,
  RamacCabinetSvg,
  RamacGlowDefs,
} from "../svg/RamacCrossSectionArt";

export const Scene1ScaleHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = DISCO_DURO_5MB_SCENES.scene1ScaleHook;

  const phonePop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const dropProgress = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: { damping: 12, stiffness: 110, mass: 1.2 },
  });

  // Balanza hundiéndose dramáticamente hacia la derecha por el peso de > 1.000 kg
  const tiltDeg = interpolate(dropProgress, [0, 1], [0, 17]);
  const cabinetY = interpolate(dropProgress, [0, 1], [-140, 0]);

  return (
    <RamacCrossSectionStage
      subtitle="Hoy una sola foto de tu celular pesa cinco megas. Pero en 1956, guardar esa misma cantidad requería una máquina de más de una tonelada."
      keywords={["foto", "cinco", "megas.", "1956,", "tonelada."]}
      subtitleAccent={RAMAC_STAGE_PALETTE.amber}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <RamacGlowDefs prefix="rm1" />

        <rect width={1080} height={1100} fill="#0F172A" />
        <rect
          x={44}
          y={104}
          width={992}
          height={884}
          rx={28}
          fill="#182236"
          stroke="#334155"
          strokeWidth={8}
        />

        {/* Base triangular de la balanza gigante */}
        <polygon points="540,780 462,920 618,920" fill="#475569" stroke="#64748B" strokeWidth={5} />
        <rect x={420} y={916} width={240} height={24} rx={12} fill="#334155" />

        {/* Brazo de la balanza inclinándose hacia el lado pesado */}
        <g transform={`rotate(${tiltDeg} 540 780)`}>
          <rect x={160} y={768} width={760} height={22} rx={11} fill="#94A3B8" />
          <circle cx={540} cy={780} r={18} fill={RAMAC_STAGE_PALETTE.amber} />

          {/* Platillo izquierdo: Celular moderno (1 foto • 5 MB) */}
          <rect x={170} y={744} width={220} height={18} rx={9} fill="#CBD5E1" />
          <g
            transform={`translate(280, 526) scale(${interpolate(phonePop, [0, 1], [0.7, 0.92])})`}
            opacity={phonePop}
          >
            <ModernPhotoPhoneSvg x={0} y={0} scale={1} prefix="rm1" />
          </g>

          {/* Platillo derecho: Máquina industrial de > 1.000 kg */}
          <rect x={650} y={744} width={270} height={18} rx={9} fill="#CBD5E1" />
          <g transform={`translate(626, ${308 + cabinetY})`} opacity={dropProgress}>
            <RamacCabinetSvg
              x={0}
              y={0}
              width={318}
              height={424}
              frame={frame}
              prefix="rm1"
            />
          </g>
        </g>

        {/* Badge izquierdo "1 foto • 5 MB 📱" */}
        <g transform="translate(274, 206)" opacity={phonePop}>
          <rect
            x={-174}
            y={-34}
            width={348}
            height={68}
            rx={34}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={RAMAC_STAGE_PALETTE.mint}
            strokeWidth={4}
            filter="url(#rm1-mint-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={RAMAC_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={30}
            fontWeight={900}
          >
            1 foto • 5 MB 📱
          </text>
        </g>

        {/* Badge derecho "> 1.000 kg • 1956 ⚖️" */}
        <g
          transform={`translate(762, 206) scale(${interpolate(dropProgress, [0, 1], [0.6, 1])})`}
          opacity={dropProgress}
        >
          <rect
            x={-204}
            y={-34}
            width={408}
            height={68}
            rx={34}
            fill={RAMAC_STAGE_PALETTE.coral}
            stroke="#FFF7ED"
            strokeWidth={4}
            filter="url(#rm1-coral-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={30}
            fontWeight={900}
          >
            &gt; 1.000 kg • 1956 ⚖️
          </text>
        </g>
      </svg>
    </RamacCrossSectionStage>
  );
};
