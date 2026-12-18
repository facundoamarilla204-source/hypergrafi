import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebCrossSectionStage } from "../components/WebCrossSectionStage";
import { PRIMERA_WEB_SCENES, WEB_STAGE_PALETTE } from "../script";
import {
  CernOffice1991BackdropSvg,
  MinimalTimBernersLeeSvg,
  NextCubeServerSvg,
  VintageCrtMonitorSvg,
  WebGlowDefs,
} from "../svg/CernWebCrossSectionArt";

export const Scene2CernOffice1991: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEB_SCENES.scene2CernOffice1991;

  const plaquePop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const nameTagPop = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <WebCrossSectionStage
      subtitle="Fue creada en agosto de 1991 por el físico británico Tim Berners-Lee en el laboratorio CERN, en Suiza."
      keywords={["agosto", "1991", "Tim", "Berners-Lee", "CERN,", "Suiza."]}
      subtitleAccent={WEB_STAGE_PALETTE.amber}
      durationInFrames={durationInFrames}
      fromScale={0.995}
      toScale={1.035}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebGlowDefs prefix="w2" />

        <CernOffice1991BackdropSvg
          prefix="w2"
          frame={frame}
          floorY={860}
          showBookshelf
          showDeskLamp
        />

        {/* Placa limpia en la pared: "CERN, Suiza • Agosto 1991 🇨🇭" */}
        <g
          transform={`translate(454, 212) scale(${interpolate(plaquePop, [0, 1], [0.7, 1])})`}
          opacity={plaquePop}
        >
          <rect
            x={-284}
            y={-40}
            width={568}
            height={80}
            rx={22}
            fill="rgba(15, 23, 42, 0.94)"
            stroke={WEB_STAGE_PALETTE.amber}
            strokeWidth={4}
            filter="url(#w2-amber-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEB_STAGE_PALETTE.warmLamp}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={31}
            fontWeight={900}
          >
            CERN, Suiza • Agosto 1991 🇨🇭
          </text>
        </g>

        {/* Tim Berners-Lee minimalista sentado frente a su escritorio */}
        <MinimalTimBernersLeeSvg x={326} y={678} scale={1.12} frame={frame} />

        {/* Escritorio de madera europeo */}
        <g transform="translate(360, 668)">
          {/* Patas del escritorio */}
          <rect x={28} y={24} width={22} height={168} rx={6} fill="#4A2E20" />
          <rect x={548} y={24} width={22} height={168} rx={6} fill="#4A2E20" />
          {/* Tapa del escritorio */}
          <rect
            x={0}
            y={0}
            width={604}
            height={32}
            rx={10}
            fill="url(#w2-desk-wood)"
            stroke="#3A2318"
            strokeWidth={4}
          />
          {/* Teclado sobre el escritorio */}
          <rect x={64} y={-12} width={156} height={14} rx={5} fill="#CBD5E1" stroke="#475569" strokeWidth={2} />
          {/* Mouse vintage */}
          <rect x={236} y={-10} width={34} height={12} rx={6} fill="#94A3B8" />
        </g>

        {/* Monitor CRT sobre el escritorio */}
        <VintageCrtMonitorSvg
          x={482}
          y={416}
          width={254}
          height={216}
          prefix="w2"
          screenOn
        >
          <rect x={12} y={14} width={132} height={14} rx={4} fill="#0F172A" />
          <rect x={12} y={38} width={182} height={8} rx={4} fill="#64748B" />
          <rect x={12} y={54} width={166} height={8} rx={4} fill="#64748B" />
          <rect x={12} y={76} width={120} height={10} rx={4} fill={WEB_STAGE_PALETTE.electricBlue} />
          <rect x={12} y={96} width={144} height={10} rx={4} fill={WEB_STAGE_PALETTE.electricBlue} />
        </VintageCrtMonitorSvg>

        {/* Servidor NeXT Cube negro junto al monitor */}
        <NextCubeServerSvg
          x={764}
          y={496}
          size={168}
          prefix="w2"
          frame={frame}
          showWarningNote
        />

        {/* Etiqueta limpia de personaje "Tim Berners-Lee" */}
        <g
          transform={`translate(244, 456) scale(${interpolate(nameTagPop, [0, 1], [0.75, 1])})`}
          opacity={nameTagPop}
        >
          <rect
            x={-152}
            y={-28}
            width={304}
            height={56}
            rx={28}
            fill="rgba(15, 23, 42, 0.94)"
            stroke={WEB_STAGE_PALETTE.cyan}
            strokeWidth={3.5}
          />
          <text
            x={0}
            y={9}
            textAnchor="middle"
            fill={WEB_STAGE_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={24}
            fontWeight={800}
          >
            Tim Berners-Lee
          </text>
        </g>
      </svg>
    </WebCrossSectionStage>
  );
};
