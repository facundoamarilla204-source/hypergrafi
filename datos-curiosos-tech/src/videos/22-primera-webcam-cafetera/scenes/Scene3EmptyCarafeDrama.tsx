import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebcamCrossSectionStage } from "../components/WebcamCrossSectionStage";
import { PRIMERA_WEBCAM_SCENES, WEBCAM_STAGE_PALETTE } from "../script";
import {
  CambridgeThreeFloorBuildingSvg,
  MinimalScientistSvg,
  WebcamGlowDefs,
} from "../svg/CambridgeCoffeeArt";

export const Scene3EmptyCarafeDrama: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEBCAM_SCENES.scene3EmptyCarafeDrama;

  // Recorrido del científico bajando 3 pisos (frames 12 -> 148) y caminando hacia la cafetera (148 -> 200)
  const walkY = interpolate(frame, [12, 148], [306, 862], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stairSway =
    frame >= 12 && frame <= 148 ? Math.sin(frame * 0.28) * 18 : 0;
  const walkX = interpolate(frame, [148, 200], [142, 466], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stepBounce =
    frame >= 12 && frame <= 200 ? Math.abs(Math.sin(frame * 0.32)) * -7 : 0;

  const arrived = frame >= 200;

  const emptyAlertPop = spring({
    frame: Math.max(0, frame - 206),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const coralPulse = 0.65 + Math.sin(frame * 0.22) * 0.35;

  return (
    <WebcamCrossSectionStage
      subtitle="El problema era bajar tres pisos esperando un buen café y encontrarse la jarra completamente vacía."
      keywords={["bajar", "tres", "pisos", "jarra", "completamente", "vacía."]}
      subtitleAccent={WEBCAM_STAGE_PALETTE.coral}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.032}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebcamGlowDefs prefix="wc3" />

        <CambridgeThreeFloorBuildingSvg
          prefix="wc3"
          frame={frame}
          coffeeFill={0}
          highlightEmpty={arrived}
        />

        {/* Flecha punteada bajando por la escalera (3 pisos) */}
        <path
          d="M 142 260 L 142 840"
          stroke={WEBCAM_STAGE_PALETTE.amber}
          strokeWidth={6}
          strokeDasharray="12 12"
          strokeDashoffset={-frame * 2.2}
          opacity={arrived ? 0.25 : 0.72}
        />

        {/* Personaje minimalista bajando las escaleras con taza vacía */}
        <MinimalScientistSvg
          x={walkX + stairSway}
          y={walkY + stepBounce}
          scale={1.06}
          shirtColor="#38BDF8"
          holdingMug
          sad={arrived}
          frame={frame}
        />

        {/* Cartel coral brillante "VACÍA ❌" al llegar a la jarra vacía */}
        <g
          transform={`translate(768, 706) scale(${interpolate(emptyAlertPop, [0, 1], [0.5, 1])})`}
          opacity={emptyAlertPop}
        >
          <rect
            x={-164}
            y={-42}
            width={328}
            height={84}
            rx={24}
            fill={WEBCAM_STAGE_PALETTE.coral}
            stroke="#FFF1F2"
            strokeWidth={5}
            opacity={coralPulse}
            filter="url(#wc3-coral-glow)"
          />
          <text
            x={0}
            y={14}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={42}
            fontWeight={900}
            letterSpacing="0.04em"
          >
            VACÍA ❌
          </text>
        </g>

        {/* Etiqueta inferior de contexto */}
        <g transform="translate(540, 1028)">
          <rect
            x={-240}
            y={-32}
            width={480}
            height={64}
            rx={32}
            fill="rgba(15, 23, 42, 0.94)"
            stroke={arrived ? WEBCAM_STAGE_PALETTE.coral : WEBCAM_STAGE_PALETTE.amber}
            strokeWidth={4}
          />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill={arrived ? WEBCAM_STAGE_PALETTE.coral : WEBCAM_STAGE_PALETTE.warmLamp}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={29}
            fontWeight={900}
          >
            {arrived ? "3 pisos bajados para nada 😫" : "Bajando 3 pisos por café... 🚶"}
          </text>
        </g>
      </svg>
    </WebcamCrossSectionStage>
  );
};
