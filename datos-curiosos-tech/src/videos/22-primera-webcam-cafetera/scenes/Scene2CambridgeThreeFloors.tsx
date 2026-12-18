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

export const Scene2CambridgeThreeFloors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEBCAM_SCENES.scene2CambridgeThreeFloors;

  const badgePop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const pulse = 0.55 + Math.sin(frame * 0.14) * 0.45;

  return (
    <WebcamCrossSectionStage
      subtitle="En 1991, en la Universidad de Cambridge, quince científicos trabajaban en distintos pisos y todos tomaban café de la misma cafetera."
      keywords={["1991,", "Cambridge,", "quince", "científicos", "misma", "cafetera."]}
      subtitleAccent={WEBCAM_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebcamGlowDefs prefix="wc2" />

        <CambridgeThreeFloorBuildingSvg
          prefix="wc2"
          frame={frame}
          coffeeFill={0.78}
        />

        {/* Investigadores en Piso 3 */}
        <MinimalScientistSvg x={244} y={306} scale={0.95} shirtColor="#3B82F6" frame={frame} />
        <MinimalScientistSvg x={534} y={306} scale={0.95} shirtColor="#10B981" frame={frame + 12} />
        <MinimalScientistSvg x={942} y={306} scale={0.95} shirtColor="#F59E0B" flipX frame={frame + 24} />

        {/* Investigadores en Piso 2 */}
        <MinimalScientistSvg x={260} y={588} scale={0.95} shirtColor="#8B5CF6" frame={frame + 6} />
        <MinimalScientistSvg x={582} y={588} scale={0.95} shirtColor="#38BDF8" frame={frame + 18} />
        <MinimalScientistSvg x={844} y={588} scale={0.95} shirtColor="#EC4899" flipX frame={frame + 30} />

        {/* Halo destacando la única cafetera en Planta Baja */}
        <circle
          cx={686}
          cy={814}
          r={74}
          stroke={WEBCAM_STAGE_PALETTE.amber}
          strokeWidth={5}
          strokeDasharray="10 8"
          strokeDashoffset={-frame * 1.2}
          opacity={pulse}
          filter="url(#wc2-amber-glow)"
        />

        {/* Badge superior: "15 científicos • 1 cafetera ☕" */}
        <g
          transform={`translate(540, 1028) scale(${interpolate(badgePop, [0, 1], [0.72, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-292}
            y={-36}
            width={584}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WEBCAM_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#wc2-mint-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEBCAM_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={33}
            fontWeight={900}
          >
            15 científicos • 1 cafetera ☕
          </text>
        </g>
      </svg>
    </WebcamCrossSectionStage>
  );
};
