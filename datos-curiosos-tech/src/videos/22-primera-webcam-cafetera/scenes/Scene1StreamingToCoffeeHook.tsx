import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebcamCrossSectionStage } from "../components/WebcamCrossSectionStage";
import { PRIMERA_WEBCAM_SCENES, WEBCAM_STAGE_PALETTE } from "../script";
import { CoffeeMakerSvg, WebcamGlowDefs } from "../svg/CambridgeCoffeeArt";

export const Scene1StreamingToCoffeeHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEBCAM_SCENES.scene1StreamingToCoffeeHook;

  const crossProgress = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const spotlightReveal = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const floatA = Math.sin(frame * 0.06) * 6;
  const floatB = Math.cos(frame * 0.055 + 1.1) * 7;

  return (
    <WebcamCrossSectionStage
      subtitle="La primera webcam de la historia no se inventó para videollamadas ni para hacer streaming. Nació porque unos investigadores eran muy vagos para caminar por café."
      keywords={["primera", "webcam", "videollamadas", "streaming.", "vagos", "café."]}
      subtitleAccent={WEB_ACCENT_AMBER}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.032}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebcamGlowDefs prefix="wc1" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Marco de corte transversal de oficina vintage */}
        <rect
          x={44}
          y={84}
          width={992}
          height={928}
          rx={28}
          fill="#221E33"
          stroke="#475569"
          strokeWidth={8}
        />

        {/* Íconos rápidos de videollamada / streaming tachados con X suave arriba */}
        <g opacity={interpolate(spotlightReveal, [0, 1], [0.95, 0.35])}>
          {/* Videollamada */}
          <g transform={`translate(320, ${210 + floatA})`}>
            <rect
              x={-84}
              y={-56}
              width={168}
              height={112}
              rx={24}
              fill="#1E293B"
              stroke="#64748B"
              strokeWidth={4}
            />
            <rect x={-44} y={-24} width={58} height={48} rx={10} fill="#94A3B8" />
            <polygon points="18,-10 46,-24 46,24 18,10" fill="#94A3B8" />
            {/* X suave coral */}
            <g opacity={crossProgress} stroke={WEBCAM_STAGE_PALETTE.coral} strokeWidth={9} strokeLinecap="round">
              <line x1={-56} y1={-40} x2={56} y2={40} />
              <line x1={56} y1={-40} x2={-56} y2={40} />
            </g>
          </g>

          {/* Streaming LIVE */}
          <g transform={`translate(760, ${210 + floatB})`}>
            <rect
              x={-84}
              y={-56}
              width={168}
              height={112}
              rx={24}
              fill="#1E293B"
              stroke="#64748B"
              strokeWidth={4}
            />
            <circle cx={-34} cy={0} r={12} fill="#EF4444" />
            <text
              x={16}
              y={10}
              textAnchor="middle"
              fill="#CBD5E1"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={28}
              fontWeight={900}
            >
              LIVE
            </text>
            {/* X suave coral */}
            <g opacity={crossProgress} stroke={WEBCAM_STAGE_PALETTE.coral} strokeWidth={9} strokeLinecap="round">
              <line x1={-56} y1={-40} x2={56} y2={40} />
              <line x1={56} y1={-40} x2={-56} y2={40} />
            </g>
          </g>
        </g>

        {/* Foco de luz cálida bajando directo a la cafetera */}
        <g opacity={spotlightReveal}>
          <polygon
            points="490,92 590,92 840,840 240,840"
            fill="url(#wc1-lamp-cone)"
          />
          {/* Lámpara colgante */}
          <line x1={540} y1={88} x2={540} y2={140} stroke="#64748B" strokeWidth={5} />
          <path d="M 488 182 Q 540 128 592 182 Z" fill="#D97706" stroke="#FDE68A" strokeWidth={3} />
          <ellipse cx={540} cy={182} rx={44} ry={9} fill="#FEF3C7" />
        </g>

        {/* Mesa de oficina vintage abajo */}
        <rect x={52} y={840} width={976} height={164} rx={16} fill="#1E293B" />
        <rect
          x={144}
          y={796}
          width={792}
          height={38}
          rx={10}
          fill="url(#wc1-wood-table)"
          stroke="#3A2318"
          strokeWidth={4}
        />

        {/* Cafetera humeante protagonista */}
        <g
          transform={`translate(540, 626) scale(${interpolate(spotlightReveal, [0, 1], [0.85, 1.56])}) translate(-81, -104)`}
        >
          <CoffeeMakerSvg
            x={0}
            y={0}
            scale={1}
            fillLevel={0.82}
            frame={frame}
            prefix="wc1"
          />
        </g>

        {/* Taza vintage junto a la cafetera */}
        <g transform="translate(712, 740)" opacity={spotlightReveal}>
          <rect x={0} y={0} width={52} height={56} rx={10} fill="#F8FAFC" stroke="#475569" strokeWidth={4} />
          <path d="M 52 14 C 70 14 70 44 52 44" stroke="#475569" strokeWidth={6} fill="none" />
        </g>

        {/* Badge inferior: "Cambridge • 1991 ☕" */}
        <g
          transform={`translate(540, 912) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-246}
            y={-38}
            width={492}
            height={76}
            rx={38}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WEBCAM_STAGE_PALETTE.amber}
            strokeWidth={4.5}
            filter="url(#wc1-amber-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEBCAM_STAGE_PALETTE.warmLamp}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            Cambridge • 1991 ☕
          </text>
        </g>
      </svg>
    </WebcamCrossSectionStage>
  );
};

const WEB_ACCENT_AMBER = WEBCAM_STAGE_PALETTE.amber;
