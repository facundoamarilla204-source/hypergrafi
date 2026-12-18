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

export const Scene6FiveMbOnePhoto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = DISCO_DURO_5MB_SCENES.scene6FiveMbOnePhoto;

  const arrowPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  return (
    <RamacCrossSectionStage
      subtitle="Y todo ese despliegue guardaba apenas cinco megabytes: literalmente una sola foto moderna."
      keywords={["apenas", "cinco", "megabytes:", "una", "sola", "foto"]}
      subtitleAccent={RAMAC_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.995}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <RamacGlowDefs prefix="rm6" />

        <rect width={1080} height={1100} fill="#0F172A" />
        <rect
          x={44}
          y={104}
          width={992}
          height={760}
          rx={28}
          fill="#162136"
          stroke="#334155"
          strokeWidth={7}
        />

        {/* IZQUIERDA: Gabinete gigante IBM RAMAC 350 */}
        <g transform="translate(88, 224)">
          <RamacCabinetSvg
            x={0}
            y={0}
            width={344}
            height={478}
            xrayAlpha={0.35}
            frame={frame}
            prefix="rm6"
          />
          <text
            x={172}
            y={522}
            textAnchor="middle"
            fill={RAMAC_STAGE_PALETTE.amber}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={28}
            fontWeight={900}
          >
            1.000 kg (1956)
          </text>
        </g>

        {/* FLECHA VERDE LUMINOSA EN EL CENTRO */}
        <g
          transform={`translate(540, 462) scale(${interpolate(arrowPop, [0, 1], [0.5, 1])})`}
          opacity={arrowPop}
        >
          <line
            x1={-76}
            y1={0}
            x2={56}
            y2={0}
            stroke={RAMAC_STAGE_PALETTE.mint}
            strokeWidth={14}
            strokeLinecap="round"
            filter="url(#rm6-mint-glow)"
          />
          <polyline
            points="22,-32 64,0 22,32"
            stroke={RAMAC_STAGE_PALETTE.mint}
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            filter="url(#rm6-mint-glow)"
          />
          <text
            x={0}
            y={-52}
            textAnchor="middle"
            fill={RAMAC_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={36}
            fontWeight={900}
            filter="url(#rm6-mint-glow)"
          >
            = 5 MB
          </text>
        </g>

        {/* DERECHA: Celular moderno mostrando 1 única foto + chip microSD */}
        <g transform="translate(812, 466)">
          <circle
            cx={0}
            cy={0}
            r={196}
            fill="rgba(52, 211, 153, 0.16)"
            filter="url(#rm6-mint-glow)"
          />
          <ModernPhotoPhoneSvg x={0} y={-10} scale={1.06} prefix="rm6" />
          <text
            x={0}
            y={280}
            textAnchor="middle"
            fill={RAMAC_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={28}
            fontWeight={900}
          >
            1 sola foto moderna
          </text>
        </g>

        {/* Badge inferior "Capacidad total: 5 MB = 1 foto moderna 🤯" */}
        <g
          transform={`translate(540, 956) scale(${interpolate(badgePop, [0, 1], [0.58, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-414}
            y={-40}
            width={828}
            height={80}
            rx={40}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={RAMAC_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#rm6-mint-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={32}
            fontWeight={900}
          >
            Capacidad total: 5 MB = 1 foto moderna 🤯
          </text>
        </g>
      </svg>
    </RamacCrossSectionStage>
  );
};
