import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { CrossSectionStage } from "../components/CrossSectionStage";
import { CROSS_SECTION_PALETTE, DISYUNTOR_CORTE_LUZ_SCENES } from "../script";
import {
  GlowFilterDefs,
  NightWindowSvg,
  Point2D,
  polylineToPathD,
  PulseDotsOnPath,
} from "../svg/HouseCrossSectionArt";

const UPPER_WIRE_IN: Point2D[] = [
  { x: 256, y: 404 },
  { x: 580, y: 404 },
  { x: 822, y: 404 },
  { x: 822, y: 558 },
];

const LOWER_WIRE_OUT: Point2D[] = [
  { x: 822, y: 696 },
  { x: 822, y: 806 },
  { x: 580, y: 806 },
  { x: 256, y: 806 },
];

export const Scene4CountInAndOut: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = DISYUNTOR_CORTE_LUZ_SCENES.scene4CountInAndOut;

  const badgeInPop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const badgeOutPop = spring({
    frame: Math.max(0, frame - 88),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const tvFlicker = 0.85 + Math.sin(frame * 0.22) * 0.15;

  return (
    <CrossSectionStage
      subtitle="Todo el tiempo cuenta la electricidad que entra y la que vuelve"
      keywords={["cuenta", "entra", "vuelve"]}
      subtitleAccent={CROSS_SECTION_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <GlowFilterDefs prefix="s4" />

        {/* Fondo exterior noche */}
        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Estructura de la casa en corte transversal (tablero izquierda + living derecha) */}
        <rect
          x={52}
          y={152}
          width={976}
          height={790}
          rx={24}
          fill="#1E293B"
          stroke="#475569"
          strokeWidth={10}
        />

        {/* Interior del living (derecha) */}
        <rect x={312} y={168} width={700} height={758} fill="#252740" />
        {/* Piso madera del living */}
        <rect x={312} y={884} width={700} height={42} fill="#4A3528" />

        {/* Pared técnica del tablero (izquierda) */}
        <rect x={68} y={168} width={244} height={758} fill="#182338" />
        <line x1={312} y1={168} x2={312} y2={926} stroke="#334155" strokeWidth={10} />

        {/* Ventana nocturna en el living */}
        <NightWindowSvg
          x={448}
          y={224}
          width={216}
          height={166}
          prefix="s4"
          frame={frame}
        />

        {/* Lámpara de pie cálida en el living */}
        <g transform="translate(888, 496)">
          {/* Cono de luz cálida */}
          <ellipse
            cx={0}
            cy={120}
            rx={190}
            ry={240}
            fill="url(#s4-lamp-cone)"
          />
          {/* Base y pie */}
          <rect x={-32} y={376} width={64} height={12} rx={6} fill="#64748B" />
          <line x1={0} y1={42} x2={0} y2={376} stroke="#94A3B8" strokeWidth={8} />
          {/* Pantalla cálida */}
          <path d="M -46 52 L -28 -22 L 28 -22 L 46 52 Z" fill="#FDE68A" />
          <ellipse cx={0} cy={52} rx={44} ry={10} fill="#F59E0B" opacity={0.7} />
        </g>

        {/* Mueble y televisor encendido en el living */}
        <g transform="translate(624, 524)">
          {/* Resplandor pantalla TV */}
          <rect
            x={-22}
            y={-18}
            width={254}
            height={176}
            rx={24}
            fill="rgba(56, 189, 248, 0.22)"
            opacity={tvFlicker}
            filter="url(#s4-cyan-glow)"
          />
          {/* Marco TV */}
          <rect
            x={0}
            y={0}
            width={210}
            height={140}
            rx={14}
            fill="#0F172A"
            stroke="#475569"
            strokeWidth={6}
          />
          {/* Pantalla encendida */}
          <rect
            x={10}
            y={10}
            width={190}
            height={120}
            rx={8}
            fill="#1D4ED8"
            opacity={0.78 * tvFlicker}
          />
          <circle cx={68} cy={62} r={24} fill="#38BDF8" opacity={0.65} />
          <path d="M 10 130 L 92 78 L 156 108 L 200 72 L 200 130 Z" fill="#0EA5E9" opacity={0.45} />
          {/* Pie TV */}
          <rect x={86} y={140} width={38} height={22} fill="#475569" />
          <rect x={54} y={158} width={102} height={10} rx={5} fill="#64748B" />

          {/* Mueble bajo */}
          <rect x={-18} y={168} width={246} height={96} rx={12} fill="#5C3D2E" />
          <line x1={105} y1={180} x2={105} y2={252} stroke="#3B261C" strokeWidth={4} />
          <rect x={-2} y={264} width={14} height={24} rx={4} fill="#3B261C" />
          <rect x={198} y={264} width={14} height={24} rx={4} fill="#3B261C" />
        </g>

        {/* =============================================================== */}
        {/* CABLES LUMINOSOS EN TRANSPARENCIA (IDA Y VUELTA)                */}
        {/* =============================================================== */}
        {/* Cable superior: Entrada 100% -> */}
        <path
          d={polylineToPathD(UPPER_WIRE_IN)}
          stroke={CROSS_SECTION_PALETTE.mint}
          strokeWidth={12}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.85}
          filter="url(#s4-mint-glow)"
        />
        <PulseDotsOnPath
          points={UPPER_WIRE_IN}
          frame={frame}
          count={7}
          speed={0.0085}
          color={CROSS_SECTION_PALETTE.mint}
          filterId="s4-mint-glow"
          radius={9}
        />

        {/* Cable inferior: Retorno <- 100% */}
        <path
          d={polylineToPathD(LOWER_WIRE_OUT)}
          stroke={CROSS_SECTION_PALETTE.cyan}
          strokeWidth={12}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.85}
          filter="url(#s4-cyan-glow)"
        />
        <PulseDotsOnPath
          points={LOWER_WIRE_OUT}
          frame={frame}
          count={7}
          speed={0.0085}
          color={CROSS_SECTION_PALETTE.cyan}
          filterId="s4-cyan-glow"
          radius={9}
        />

        {/* =============================================================== */}
        {/* TABLERO CON DISYUNTOR Y ANILLO CONTADOR EN LA PARED IZQUIERDA   */}
        {/* =============================================================== */}
        <g transform="translate(96, 344)">
          <rect
            x={0}
            y={0}
            width={186}
            height={514}
            rx={26}
            fill="#0F172A"
            stroke={CROSS_SECTION_PALETTE.mint}
            strokeWidth={5}
            filter="url(#s4-mint-glow)"
          />
          <text
            x={93}
            y={46}
            textAnchor="middle"
            fill={CROSS_SECTION_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={22}
            fontWeight={900}
          >
            DISYUNTOR
          </text>

          {/* Toroide interno midiendo entrada y retorno */}
          <circle
            cx={93}
            cy={262}
            r={62}
            stroke={CROSS_SECTION_PALETTE.mint}
            strokeWidth={18}
            fill="rgba(52, 211, 153, 0.1)"
            filter="url(#s4-mint-glow)"
          />
          <text
            x={93}
            y={272}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={30}
            fontWeight={900}
          >
            OK
          </text>

          {/* Indicadores de entrada / salida dentro del tablero */}
          <rect x={24} y={84} width={138} height={54} rx={14} fill="#1E293B" />
          <text
            x={93}
            y={120}
            textAnchor="middle"
            fill={CROSS_SECTION_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={26}
            fontWeight={900}
          >
            IN: 100%
          </text>

          <rect x={24} y={396} width={138} height={54} rx={14} fill="#1E293B" />
          <text
            x={93}
            y={432}
            textAnchor="middle"
            fill={CROSS_SECTION_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={26}
            fontWeight={900}
          >
            OUT: 100%
          </text>
        </g>

        {/* Píldora flotante "100% ➔" sobre el cable superior */}
        <g
          transform={`translate(546, 350) scale(${interpolate(badgeInPop, [0, 1], [0.55, 1])})`}
          opacity={badgeInPop}
        >
          <rect
            x={-110}
            y={-34}
            width={220}
            height={66}
            rx={33}
            fill={CROSS_SECTION_PALETTE.mint}
            stroke="#FFF9F0"
            strokeWidth={4}
            filter="url(#s4-mint-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            100% ➔
          </text>
        </g>

        {/* Píldora flotante "⬅ 100%" sobre el cable inferior */}
        <g
          transform={`translate(546, 862) scale(${interpolate(badgeOutPop, [0, 1], [0.55, 1])})`}
          opacity={badgeOutPop}
        >
          <rect
            x={-110}
            y={-34}
            width={220}
            height={66}
            rx={33}
            fill={CROSS_SECTION_PALETTE.cyan}
            stroke="#FFF9F0"
            strokeWidth={4}
            filter="url(#s4-cyan-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            ⬅ 100%
          </text>
        </g>
      </svg>
    </CrossSectionStage>
  );
};
