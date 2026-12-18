import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WebCrossSectionStage } from "../components/WebCrossSectionStage";
import { PRIMERA_WEB_SCENES, WEB_STAGE_PALETTE } from "../script";
import { WebGlowDefs } from "../svg/CernWebCrossSectionArt";

export const Scene6LivingMuseumOnline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = PRIMERA_WEB_SCENES.scene6LivingMuseumOnline;

  // Calendario avanzando rápidamente de 1991 a 2026
  const yearFloat = interpolate(frame, [16, 118], [1991, 2026], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const displayYear = Math.round(yearFloat);
  const yearDone = frame >= 118;

  const phonePop = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const relicPulse = 0.65 + Math.sin(frame * 0.12) * 0.35;

  return (
    <WebCrossSectionStage
      subtitle="Hoy el CERN la mantiene en línea tal cual se veía en 1991, como un museo vivo de internet."
      keywords={["CERN", "en", "línea", "1991,", "museo", "vivo", "internet."]}
      subtitleAccent={WEB_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.032}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WebGlowDefs prefix="w6" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Marco exterior de museo digital */}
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

        {/* Halo de relicario digital detrás del celular */}
        <ellipse
          cx={706}
          cy={512}
          rx={250}
          ry={310}
          fill={WEB_STAGE_PALETTE.mint}
          opacity={0.14 * relicPulse}
          filter="url(#w6-mint-glow)"
        />

        {/* Calendario animado a la izquierda: 1991 -> 2026 */}
        <g transform="translate(248, 434)">
          {/* Tarjeta calendario */}
          <rect
            x={-146}
            y={-130}
            width={292}
            height={260}
            rx={26}
            fill="#1E293B"
            stroke={yearDone ? WEB_STAGE_PALETTE.mint : WEB_STAGE_PALETTE.amber}
            strokeWidth={5}
            filter={yearDone ? "url(#w6-mint-glow)" : "url(#w6-amber-glow)"}
          />
          {/* Cabecera roja/ámbar del calendario */}
          <path
            d="M -146 -104 Q -146 -130 -120 -130 L 120 -130 Q 146 -130 146 -104 L 146 -56 L -146 -56 Z"
            fill={yearDone ? "#059669" : "#D97706"}
          />
          {/* Anillas */}
          <rect x={-92} y={-148} width={22} height={42} rx={11} fill="#E2E8F0" />
          <rect x={70} y={-148} width={22} height={42} rx={11} fill="#E2E8F0" />

          <text
            x={0}
            y={-82}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={24}
            fontWeight={900}
            letterSpacing="0.06em"
          >
            {yearDone ? "HOY EN LÍNEA" : "PASO DEL TIEMPO"}
          </text>

          {/* Número del año */}
          <text
            x={0}
            y={42}
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={88}
            fontWeight={900}
          >
            {displayYear}
          </text>

          <line x1={-120} y1={14} x2={120} y2={14} stroke="rgba(15,23,42,0.45)" strokeWidth={3} />

          <text
            x={0}
            y={100}
            textAnchor="middle"
            fill={yearDone ? WEB_STAGE_PALETTE.mint : WEB_STAGE_PALETTE.warmLamp}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={22}
            fontWeight={800}
          >
            1991 ➔ 2026
          </text>
        </g>

        {/* Flecha luminosa conectando el calendario al celular */}
        <g transform="translate(454, 434)" opacity={phonePop}>
          <path
            d="M -32 0 L 28 0 M 10 -18 L 30 0 L 10 18"
            stroke={WEB_STAGE_PALETTE.cyan}
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#w6-cyan-glow)"
          />
        </g>

        {/* Celular moderno abriendo la misma página exacta como relicario digital */}
        <g
          transform={`translate(716, 488) scale(${interpolate(phonePop, [0, 1], [0.76, 1])})`}
          opacity={phonePop}
        >
          {/* Pedestal luminoso de museo */}
          <ellipse
            cx={0}
            cy={312}
            rx={178}
            ry={24}
            fill="rgba(52, 211, 153, 0.2)"
            stroke={WEB_STAGE_PALETTE.mint}
            strokeWidth={3}
          />

          {/* Cuerpo del smartphone moderno */}
          <rect
            x={-196}
            y={-316}
            width={392}
            height={612}
            rx={48}
            fill="#0B1120"
            stroke={WEB_STAGE_PALETTE.cyan}
            strokeWidth={6}
            filter="url(#w6-cyan-glow)"
          />
          {/* Pantalla interna */}
          <rect x={-178} y={-298} width={356} height={576} rx={36} fill="#F8FAFC" />

          {/* Isla dinámica / cámara */}
          <rect x={-52} y={-284} width={104} height={22} rx={11} fill="#0F172A" />

          {/* Barra de URL exacta */}
          <rect
            x={-160}
            y={-248}
            width={320}
            height={44}
            rx={12}
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth={2}
          />
          <text
            x={0}
            y={-221}
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={BLUEPRINT_FONTS.mono}
            fontSize={12.5}
            fontWeight={800}
          >
            info.cern.ch/hypertext/WWW/TheProject.html
          </text>

          {/* La misma web de 1991 intacta dentro del celular */}
          <text
            x={-152}
            y={-150}
            fill="#0F172A"
            fontFamily="Georgia, serif"
            fontSize={34}
            fontWeight={900}
          >
            World Wide Web
          </text>
          <text
            x={-152}
            y={-106}
            fill="#334155"
            fontFamily="Georgia, serif"
            fontSize={18}
          >
            The WorldWideWeb (W3) is a wide-area
          </text>
          <text
            x={-152}
            y={-80}
            fill="#334155"
            fontFamily="Georgia, serif"
            fontSize={18}
          >
            hypermedia information retrieval
          </text>
          <text
            x={-152}
            y={-54}
            fill="#334155"
            fontFamily="Georgia, serif"
            fontSize={18}
          >
            initiative aiming to give universal
          </text>
          <text
            x={-152}
            y={-28}
            fill="#334155"
            fontFamily="Georgia, serif"
            fontSize={18}
          >
            access to a large universe of documents.
          </text>

          {/* Enlaces azules subrayados intactos */}
          {[
            { y: 26, label: "What's out there?" },
            { y: 66, label: "Help" },
            { y: 106, label: "Software Products" },
            { y: 146, label: "Technical" },
            { y: 186, label: "People" },
          ].map((item, idx) => (
            <text
              key={idx}
              x={-152}
              y={item.y}
              fill={WEB_STAGE_PALETTE.electricBlue}
              fontFamily="Georgia, serif"
              fontSize={22}
              fontWeight={800}
              textDecoration="underline"
            >
              {item.label}
            </text>
          ))}

          {/* Indicador inferior del celular */}
          <rect x={-56} y={258} width={112} height={8} rx={4} fill="#94A3B8" />
        </g>

        {/* Badge principal: "Online hace +35 años ✅" */}
        <g
          transform={`translate(540, 912) scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`}
          opacity={badgePop}
        >
          <rect
            x={-284}
            y={-38}
            width={568}
            height={76}
            rx={38}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WEB_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#w6-mint-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill={WEB_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            Online hace +35 años ✅
          </text>
        </g>
      </svg>
    </WebCrossSectionStage>
  );
};
