import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebCrossSectionStage } from "../components/WebCrossSectionStage";
import { PRIMERA_WEB_SCENES, WEB_STAGE_PALETTE } from "../script";
import {
  CernOffice1991BackdropSvg,
  NextCubeServerSvg,
  WebGlowDefs,
} from "../svg/CernWebCrossSectionArt";

export const Scene4NextCubeWarningLabel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEB_SCENES.scene4NextCubeWarningLabel;

  // Cámara baja hacia el costado del escritorio y luego hace zoom a la etiqueta
  const cubeFocus = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 90, mass: 1 },
  });

  const labelZoom = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const cubeY = interpolate(cubeFocus, [0, 1], [60, 0]);
  const noteCardScale = interpolate(labelZoom, [0, 1], [0.45, 1]);
  const warningPulse = 0.65 + Math.sin(frame * 0.18) * 0.35;

  return (
    <WebCrossSectionStage
      subtitle="Su servidor original era una computadora NeXT Cube negra, y encima le pegaron una etiqueta que decía: esta máquina es un servidor, no apagar."
      keywords={["NeXT", "Cube", "etiqueta", "servidor,", "no", "apagar."]}
      subtitleAccent={WEB_STAGE_PALETTE.amber}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.032}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebGlowDefs prefix="w4" />

        <CernOffice1991BackdropSvg
          prefix="w4"
          frame={frame}
          floorY={880}
          showBookshelf={false}
          showDeskLamp={false}
        />

        {/* Costado del escritorio en corte transversal */}
        <g transform="translate(54, 770)">
          <rect
            x={0}
            y={0}
            width={972}
            height={38}
            rx={10}
            fill="url(#w4-desk-wood)"
            stroke="#3A2318"
            strokeWidth={4}
          />
          <rect x={84} y={38} width={28} height={108} fill="#4A2E20" />
          <rect x={860} y={38} width={28} height={108} fill="#4A2E20" />
        </g>

        {/* Cables traseros del servidor NeXT Cube */}
        <path
          d="M 730 660 C 830 660 850 740 940 740"
          stroke="#334155"
          strokeWidth={12}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 730 695 C 820 695 840 755 935 755"
          stroke={WEB_STAGE_PALETTE.cyan}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="10 10"
          strokeDashoffset={-frame * 1.4}
          fill="none"
          opacity={0.75}
        />

        {/* NeXT Cube negro brillante en primer plano */}
        <g transform={`translate(340, ${378 + cubeY})`}>
          <NextCubeServerSvg
            x={0}
            y={0}
            size={380}
            prefix="w4"
            frame={frame}
            showWarningNote
            ledColor={WEB_STAGE_PALETTE.amber}
          />
        </g>

        {/* Badge superior "NeXT Cube • 1991" */}
        <g
          transform={`translate(540, 198) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-216}
            y={-36}
            width={432}
            height={72}
            rx={36}
            fill="rgba(15, 23, 42, 0.95)"
            stroke={WEB_STAGE_PALETTE.cyan}
            strokeWidth={4}
            filter="url(#w4-cyan-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEB_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={32}
            fontWeight={800}
          >
            NeXT Cube • Servidor #1
          </text>
        </g>

        {/* Zoom destacado de la famosa etiqueta pegada con cinta roja y amarilla */}
        <g
          transform={`translate(540, 650) scale(${noteCardScale})`}
          opacity={labelZoom}
        >
          {/* Halo de advertencia ámbar */}
          <rect
            x={-356}
            y={-152}
            width={712}
            height={304}
            rx={22}
            fill="none"
            stroke={WEB_STAGE_PALETTE.amber}
            strokeWidth={6}
            opacity={warningPulse}
            filter="url(#w4-amber-glow)"
          />

          {/* Cartel de papel real con ligera inclinación artesanal */}
          <g transform="rotate(-1.8)">
            <rect
              x={-344}
              y={-140}
              width={688}
              height={280}
              rx={16}
              fill="#FEFCE8"
              stroke="#D97706"
              strokeWidth={5}
            />

            {/* Cinta roja izquierda y cinta amarilla derecha */}
            <rect
              x={-260}
              y={-160}
              width={156}
              height={36}
              rx={4}
              fill={WEB_STAGE_PALETTE.tapeRed}
              opacity={0.92}
              transform="rotate(-5 -182 -142)"
            />
            <rect
              x={110}
              y={-160}
              width={156}
              height={36}
              rx={4}
              fill={WEB_STAGE_PALETTE.amber}
              opacity={0.95}
              transform="rotate(4 188 -142)"
            />

            <text
              x={0}
              y={-42}
              textAnchor="middle"
              fill="#1E293B"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={36}
              fontWeight={800}
            >
              This machine is a server.
            </text>

            <rect
              x={-292}
              y={-10}
              width={584}
              height={88}
              rx={14}
              fill="#DC2626"
            />
            <text
              x={0}
              y={48}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={38}
              fontWeight={900}
              letterSpacing="0.02em"
            >
              DO NOT POWER IT DOWN!!
            </text>

            <text
              x={0}
              y={114}
              textAnchor="middle"
              fill="#64748B"
              fontFamily={BLUEPRINT_FONTS.mono}
              fontSize={22}
              fontWeight={700}
            >
              — Tim Berners-Lee • CERN, 1991
            </text>
          </g>
        </g>
      </svg>
    </WebCrossSectionStage>
  );
};
