import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebCrossSectionStage } from "../components/WebCrossSectionStage";
import { PRIMERA_WEB_SCENES, WEB_STAGE_PALETTE } from "../script";
import {
  VintageCrtMonitorSvg,
  WebGlowDefs,
} from "../svg/CernWebCrossSectionArt";

export const Scene1FirstWebHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEB_SCENES.scene1FirstWebHook;

  // Íconos modernos oscurecidos/apagados flotando arriba
  const modernFade = interpolate(frame, [0, 20, 62, 105], [0, 0.52, 0.52, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Monitor CRT se enciende de golpe en el centro
  const monitorPop = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const powerOnFlash = interpolate(frame, [62, 72, 86], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const screenOn = frame >= 64;
  const screenGlow = interpolate(frame, [64, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const floatA = Math.sin(frame * 0.06) * 8;
  const floatB = Math.cos(frame * 0.055 + 1.4) * 9;
  const floatC = Math.sin(frame * 0.065 + 2.6) * 7;

  return (
    <WebCrossSectionStage
      subtitle="Antes de TikTok, Google o YouTube, existió una sola página web en todo el planeta. Y lo más loco es que todavía podés visitarla hoy mismo."
      keywords={["TikTok,", "Google", "YouTube,", "sola", "página", "web", "hoy", "mismo."]}
      subtitleAccent={WEB_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.032}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebGlowDefs prefix="w1" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Marco de escena en corte transversal */}
        <rect
          x={44}
          y={86}
          width={992}
          height={924}
          rx={28}
          fill="#162035"
          stroke="#334155"
          strokeWidth={8}
        />

        {/* Escritorio en corte transversal abajo */}
        <rect x={52} y={818} width={976} height={184} rx={16} fill="#1E293B" />
        <rect
          x={136}
          y={792}
          width={808}
          height={34}
          rx={10}
          fill="url(#w1-desk-wood)"
          stroke="#3F271B"
          strokeWidth={4}
        />

        {/* Íconos modernos oscurecidos/apagados flotando arriba */}
        <g opacity={modernFade}>
          {/* TikTok (apagado) */}
          <g transform={`translate(230, ${224 + floatA})`}>
            <rect
              x={-58}
              y={-58}
              width={116}
              height={116}
              rx={28}
              fill="#1E293B"
              stroke="#475569"
              strokeWidth={4}
            />
            <path
              d="M 8 -28 L 8 12 A 16 16 0 1 1 -8 -4 L -8 8 A 6 6 0 1 0 -2 14 L -2 -28 L 10 -28 C 12 -18 20 -12 30 -12 L 30 -2 C 20 -2 13 -6 8 -12 Z"
              fill="#64748B"
            />
            <line x1={-46} y1={-46} x2={46} y2={46} stroke="#475569" strokeWidth={5} strokeLinecap="round" />
          </g>

          {/* Google / Buscador (apagado) */}
          <g transform={`translate(540, ${188 + floatB})`}>
            <rect
              x={-62}
              y={-62}
              width={124}
              height={124}
              rx={30}
              fill="#1E293B"
              stroke="#475569"
              strokeWidth={4}
            />
            <circle cx={-6} cy={-6} r={24} stroke="#64748B" strokeWidth={9} />
            <line x1={12} y1={12} x2={30} y2={30} stroke="#64748B" strokeWidth={9} strokeLinecap="round" />
            <line x1={-48} y1={-48} x2={48} y2={48} stroke="#475569" strokeWidth={5} strokeLinecap="round" />
          </g>

          {/* YouTube (apagado) */}
          <g transform={`translate(850, ${224 + floatC})`}>
            <rect
              x={-64}
              y={-48}
              width={128}
              height={96}
              rx={24}
              fill="#1E293B"
              stroke="#475569"
              strokeWidth={4}
            />
            <polygon points="-14,-20 -14,20 22,0" fill="#64748B" />
            <line x1={-50} y1={-38} x2={50} y2={38} stroke="#475569" strokeWidth={5} strokeLinecap="round" />
          </g>
        </g>

        {/* Halo luminoso detrás del monitor al encenderse */}
        <ellipse
          cx={540}
          cy={548}
          rx={320}
          ry={210}
          fill={WEB_STAGE_PALETTE.cyan}
          opacity={screenOn ? 0.14 * screenGlow : 0}
          filter="url(#w1-cyan-glow)"
        />

        {/* Monitor CRT vintage en el centro */}
        <g
          transform={`translate(540, 560) scale(${interpolate(monitorPop, [0, 1], [0.84, 1])}) translate(-245, -196)`}
        >
          <VintageCrtMonitorSvg
            x={0}
            y={0}
            width={490}
            height={392}
            prefix="w1"
            screenOn={screenOn}
            screenGlowOpacity={screenGlow}
          >
            {/* Interfaz minimalista brillante de 1991 */}
            <rect x={0} y={0} width={406} height={36} rx={6} fill="#CBD5E1" />
            <circle cx={20} cy={18} r={6} fill="#64748B" />
            <rect x={38} y={10} width={220} height={16} rx={5} fill="#F8FAFC" />
            <text
              x={48}
              y={22}
              fill="#0F172A"
              fontFamily={BLUEPRINT_FONTS.mono}
              fontSize={12}
              fontWeight={700}
            >
              http://info.cern.ch
            </text>

            <text
              x={24}
              y={86}
              fill="#0F172A"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={34}
              fontWeight={900}
            >
              World Wide Web
            </text>
            <rect x={24} y={104} width={336} height={10} rx={5} fill="#475569" />
            <rect x={24} y={124} width={286} height={10} rx={5} fill="#64748B" />

            {/* Enlace azul subrayado brillante */}
            <text
              x={24}
              y={170}
              fill={WEB_STAGE_PALETTE.electricBlue}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={22}
              fontWeight={800}
              textDecoration="underline"
            >
              What&apos;s out there?
            </text>
            <text
              x={24}
              y={204}
              fill={WEB_STAGE_PALETTE.electricBlue}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={22}
              fontWeight={800}
              textDecoration="underline"
            >
              HyperMedia Project
            </text>

            {/* Destello blanco de encendido CRT */}
            {powerOnFlash > 0 ? (
              <rect
                x={0}
                y={0}
                width={406}
                height={266}
                rx={10}
                fill="#FFFFFF"
                opacity={powerOnFlash * 0.85}
              />
            ) : null}
          </VintageCrtMonitorSvg>
        </g>

        {/* Badge principal "info.cern.ch • 1991" */}
        <g
          transform={`translate(540, 888) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-258}
            y={-38}
            width={516}
            height={76}
            rx={38}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WEB_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#w1-mint-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEB_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={34}
            fontWeight={800}
          >
            info.cern.ch • 1991
          </text>
        </g>
      </svg>
    </WebCrossSectionStage>
  );
};
