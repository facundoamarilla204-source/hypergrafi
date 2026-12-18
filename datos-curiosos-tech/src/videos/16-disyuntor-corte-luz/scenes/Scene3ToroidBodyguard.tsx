import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { CrossSectionStage } from "../components/CrossSectionStage";
import { CROSS_SECTION_PALETTE, DISYUNTOR_CORTE_LUZ_SCENES } from "../script";
import {
  GlowFilterDefs,
  Point2D,
  polylineToPathD,
  PulseDotsOnPath,
} from "../svg/HouseCrossSectionArt";

const FASE_WIRE: Point2D[] = [
  { x: 468, y: 60 },
  { x: 468, y: 540 },
  { x: 468, y: 1020 },
];

const NEUTRO_WIRE: Point2D[] = [
  { x: 612, y: 1020 },
  { x: 612, y: 540 },
  { x: 612, y: 60 },
];

export const Scene3ToroidBodyguard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    DISYUNTOR_CORTE_LUZ_SCENES.scene3ToroidBodyguard;

  const xrayReveal = interpolate(frame, [20, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const labelPop = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomBadgePop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const toroidPulse = 1 + Math.sin(frame * 0.09) * 0.028;

  return (
    <CrossSectionStage
      subtitle="Por su anillo magnético pasan los dos cables de toda tu casa"
      keywords={["anillo", "magnético", "dos", "cables"]}
      subtitleAccent={CROSS_SECTION_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.98}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <GlowFilterDefs prefix="s3" />

        {/* Fondo radial oscuro con resplandor menta central */}
        <rect width={1080} height={1100} fill="#101A2F" />
        <circle
          cx={540}
          cy={540}
          r={410}
          fill="rgba(52, 211, 153, 0.08)"
          filter="url(#s3-warm-glow)"
        />

        {/* Carcasa del disyuntor abierta en transparencia (rayos X limpio) */}
        <rect
          x={236}
          y={132}
          width={608}
          height={790}
          rx={44}
          fill="rgba(30, 41, 59, 0.84)"
          stroke={CROSS_SECTION_PALETTE.mint}
          strokeWidth={5}
          filter="url(#s3-mint-glow)"
        />
        <rect
          x={262}
          y={160}
          width={556}
          height={734}
          rx={30}
          fill="#0F172A"
          stroke="#334155"
          strokeWidth={3}
        />

        {/* Cabecera del módulo con botón T */}
        <text
          x={318}
          y={216}
          fill="#94A3B8"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={24}
          fontWeight={900}
        >
          DISYUNTOR DIFERENCIAL
        </text>
        <g transform="translate(714, 180)">
          <rect
            x={0}
            y={0}
            width={64}
            height={48}
            rx={10}
            fill="#1E293B"
            stroke={CROSS_SECTION_PALETTE.mint}
            strokeWidth={3}
          />
          <text
            x={32}
            y={34}
            textAnchor="middle"
            fill={CROSS_SECTION_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={28}
            fontWeight={900}
          >
            T
          </text>
        </g>

        {/* Parte trasera del toroide (detrás de los cables para dar profundidad 3D) */}
        <g
          transform={`translate(540, 540) scale(${toroidPulse})`}
          opacity={xrayReveal}
        >
          <ellipse
            cx={0}
            cy={0}
            rx={172}
            ry={148}
            stroke="#1E293B"
            strokeWidth={56}
            fill="none"
          />
          <ellipse
            cx={0}
            cy={0}
            rx={172}
            ry={148}
            stroke={CROSS_SECTION_PALETTE.mint}
            strokeWidth={44}
            fill="none"
            opacity={0.28}
          />
        </g>

        {/* =============================================================== */}
        {/* DOS CABLES PRINCIPALES ATRAVESANDO EL ANILLO MAGNÉTICO          */}
        {/* =============================================================== */}
        {/* Cable izquierdo: Fase / Entrada (baja hacia la casa) */}
        <path
          d={polylineToPathD(FASE_WIRE)}
          stroke={CROSS_SECTION_PALETTE.mint}
          strokeWidth={18}
          strokeLinecap="round"
          filter="url(#s3-mint-glow)"
        />
        <PulseDotsOnPath
          points={FASE_WIRE}
          frame={frame}
          count={7}
          speed={0.0085}
          color={CROSS_SECTION_PALETTE.mint}
          filterId="s3-mint-glow"
          radius={9}
        />

        {/* Cable derecho: Neutro / Retorno (vuelve de la casa) */}
        <path
          d={polylineToPathD(NEUTRO_WIRE)}
          stroke={CROSS_SECTION_PALETTE.cyan}
          strokeWidth={18}
          strokeLinecap="round"
          filter="url(#s3-cyan-glow)"
        />
        <PulseDotsOnPath
          points={NEUTRO_WIRE}
          frame={frame}
          count={7}
          speed={0.0085}
          color={CROSS_SECTION_PALETTE.cyan}
          filterId="s3-cyan-glow"
          radius={9}
        />

        {/* Arco frontal del anillo magnético (pasa por delante de los cables) */}
        <g
          transform={`translate(540, 540) scale(${toroidPulse})`}
          opacity={xrayReveal}
        >
          <path
            d="M -172 0 A 172 148 0 0 0 172 0"
            stroke="#334155"
            strokeWidth={52}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M -172 0 A 172 148 0 0 0 172 0"
            stroke={CROSS_SECTION_PALETTE.mint}
            strokeWidth={8}
            strokeLinecap="round"
            fill="none"
            filter="url(#s3-mint-glow)"
          />
          {/* Bobina sensora enrollada en el costado derecho del toroide */}
          {[-44, -22, 0, 22, 44].map((dy) => (
            <ellipse
              key={dy}
              cx={164}
              cy={dy}
              rx={28}
              ry={9}
              stroke="#F59E0B"
              strokeWidth={6}
              fill="none"
            />
          ))}
          {/* Cablecito sensor hacia el mecanismo disparador */}
          <path
            d="M 192 -32 L 236 -32 L 236 -180 L 184 -180"
            stroke="#F59E0B"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Relé disparador interno */}
          <rect
            x={124}
            y={-216}
            width={68}
            height={72}
            rx={12}
            fill="#1E293B"
            stroke="#F59E0B"
            strokeWidth={4}
          />
          <circle cx={158} cy={-180} r={12} fill={CROSS_SECTION_PALETTE.mint} filter="url(#s3-mint-glow)" />
        </g>

        {/* Tapa frontal translúcida que se abre al inicio */}
        {xrayReveal < 0.98 ? (
          <rect
            x={262}
            y={160}
            width={556}
            height={734}
            rx={30}
            fill="#1E293B"
            opacity={1 - xrayReveal}
          />
        ) : null}

        {/* Etiquetas limpias de entrada, retorno y toroide */}
        <g opacity={labelPop}>
          {/* Entrada (Fase) */}
          <rect
            x={64}
            y={284}
            width={230}
            height={66}
            rx={33}
            fill="rgba(15, 23, 42, 0.94)"
            stroke={CROSS_SECTION_PALETTE.mint}
            strokeWidth={3.5}
          />
          <text
            x={179}
            y={327}
            textAnchor="middle"
            fill={CROSS_SECTION_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={28}
            fontWeight={900}
          >
            Entrada ↓
          </text>

          {/* Retorno (Neutro) */}
          <rect
            x={786}
            y={284}
            width={230}
            height={66}
            rx={33}
            fill="rgba(15, 23, 42, 0.94)"
            stroke={CROSS_SECTION_PALETTE.cyan}
            strokeWidth={3.5}
          />
          <text
            x={901}
            y={327}
            textAnchor="middle"
            fill={CROSS_SECTION_PALETTE.cyan}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={28}
            fontWeight={900}
          >
            Retorno ↑
          </text>

          {/* Etiqueta del anillo magnético */}
          <rect
            x={338}
            y={742}
            width={404}
            height={68}
            rx={34}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={CROSS_SECTION_PALETTE.mint}
            strokeWidth={4}
            filter="url(#s3-mint-glow)"
          />
          <text
            x={540}
            y={786}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={30}
            fontWeight={900}
          >
            Anillo magnético (Toroide)
          </text>
        </g>

        {/* Píldora inferior de concepto clave */}
        <g
          transform={`translate(540, 1004) scale(${interpolate(bottomBadgePop, [0, 1], [0.7, 1])})`}
          opacity={bottomBadgePop}
        >
          <rect
            x={-266}
            y={-36}
            width={532}
            height={72}
            rx={36}
            fill={CROSS_SECTION_PALETTE.mint}
            stroke="#FFF9F0"
            strokeWidth={4}
            filter="url(#s3-mint-glow)"
          />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={31}
            fontWeight={900}
          >
            El guardaespaldas de toda tu casa 🛡️
          </text>
        </g>
      </svg>
    </CrossSectionStage>
  );
};
