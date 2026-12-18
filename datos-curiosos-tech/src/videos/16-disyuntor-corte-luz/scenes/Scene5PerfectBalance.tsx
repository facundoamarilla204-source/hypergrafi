import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { CrossSectionStage } from "../components/CrossSectionStage";
import { CROSS_SECTION_PALETTE, DISYUNTOR_CORTE_LUZ_SCENES } from "../script";
import {
  GlowFilterDefs,
  MinimalCharacterSvg,
  NightWindowSvg,
  Point2D,
  polylineToPathD,
  PulseDotsOnPath,
} from "../svg/HouseCrossSectionArt";

const CIRCUIT_TOP_LOOP: Point2D[] = [
  { x: 64, y: 204 },
  { x: 964, y: 204 },
  { x: 964, y: 650 },
];

const CIRCUIT_BOTTOM_LOOP: Point2D[] = [
  { x: 964, y: 740 },
  { x: 964, y: 892 },
  { x: 64, y: 892 },
];

export const Scene5PerfectBalance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = DISYUNTOR_CORTE_LUZ_SCENES.scene5PerfectBalance;

  const badgePop = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const tvPulse = 0.84 + Math.sin(frame * 0.18) * 0.16;
  const calmBreath = 1 + Math.sin(frame * 0.08) * 0.02;

  return (
    <CrossSectionStage
      subtitle="Si entra lo mismo que sale, el equilibrio es perfecto"
      keywords={["entra", "sale", "equilibrio", "perfecto"]}
      subtitleAccent={CROSS_SECTION_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={1.0}
      toScale={1.035}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <GlowFilterDefs prefix="s5" />

        {/* Fondo noche */}
        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Plano medio del living nocturno cálido en corte transversal */}
        <rect
          x={48}
          y={156}
          width={984}
          height={782}
          rx={26}
          fill="#28263E"
          stroke="#475569"
          strokeWidth={10}
        />

        {/* Piso madera cálida */}
        <rect x={58} y={856} width={964} height={72} fill="#4E382A" />
        {/* Alfombra acogedora */}
        <rect x={210} y={864} width={660} height={24} rx={12} fill="#334155" />

        {/* Ventana nocturna centrada en la pared del living */}
        <NightWindowSvg
          x={414}
          y={246}
          width={236}
          height={186}
          prefix="s5"
          frame={frame}
        />

        {/* Lámpara de pie cálida junto al sillón (izquierda) */}
        <g transform="translate(178, 444)">
          <ellipse cx={42} cy={140} rx={250} ry={280} fill="url(#s5-lamp-cone)" />
          <rect x={-36} y={404} width={72} height={14} rx={7} fill="#64748B" />
          <line x1={0} y1={52} x2={0} y2={404} stroke="#94A3B8" strokeWidth={10} />
          <path d="M -52 60 L -32 -28 L 32 -28 L 52 60 Z" fill="#FDE68A" />
          <ellipse cx={0} cy={60} rx={50} ry={12} fill="#F59E0B" opacity={0.75} />
        </g>

        {/* Sillón acogedor */}
        <g transform="translate(226, 636)">
          {/* Respaldo */}
          <rect x={0} y={0} width={274} height={146} rx={32} fill="#3B4F6B" />
          {/* Asiento */}
          <rect x={16} y={102} width={242} height={78} rx={22} fill="#4B6485" />
          {/* Apoyabrazos izquierdo */}
          <rect x={-16} y={76} width={44} height={118} rx={20} fill="#334660" />
          {/* Apoyabrazos derecho */}
          <rect x={246} y={76} width={44} height={118} rx={20} fill="#334660" />
          {/* Patitas */}
          <rect x={12} y={190} width={16} height={26} rx={6} fill="#3B261C" />
          <rect x={246} y={190} width={16} height={26} rx={6} fill="#3B261C" />
        </g>

        {/* Personaje minimalista sentado relajado mirando la tele */}
        <MinimalCharacterSvg
          x={354}
          y={672}
          scale={1.32}
          pose="sitting"
          shirtColor="#60A5FA"
        />

        {/* Televisor moderno en mueble (derecha) */}
        <g transform="translate(766, 514)">
          {/* Haz de luz suave de la tele hacia el living */}
          <polygon
            points="0,24 -280,-20 -280,260 0,164"
            fill="rgba(56, 189, 248, 0.1)"
            opacity={tvPulse}
          />
          {/* Pantalla TV (de perfil/tres cuartos) */}
          <rect
            x={0}
            y={0}
            width={154}
            height={178}
            rx={16}
            fill="#0F172A"
            stroke="#475569"
            strokeWidth={6}
          />
          <rect
            x={10}
            y={12}
            width={120}
            height={154}
            rx={8}
            fill="#0284C7"
            opacity={0.76 * tvPulse}
          />
          <circle cx={68} cy={72} r={24} fill="#38BDF8" opacity={0.7} />
          {/* Mueble */}
          <rect x={-12} y={192} width={180} height={142} rx={14} fill="#5C3D2E" />
          <rect x={16} y={214} width={124} height={42} rx={8} fill="#462E22" />
        </g>

        {/* =============================================================== */}
        {/* CIRCUITO LUMINOSO EN EQUILIBRIO PERFECTO IDA Y VUELTA           */}
        {/* =============================================================== */}
        <path
          d={polylineToPathD(CIRCUIT_TOP_LOOP)}
          stroke={CROSS_SECTION_PALETTE.mint}
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.78}
          filter="url(#s5-mint-glow)"
        />
        <PulseDotsOnPath
          points={CIRCUIT_TOP_LOOP}
          frame={frame}
          count={8}
          speed={0.0065}
          color={CROSS_SECTION_PALETTE.mint}
          filterId="s5-mint-glow"
          radius={8}
        />

        <path
          d={polylineToPathD(CIRCUIT_BOTTOM_LOOP)}
          stroke={CROSS_SECTION_PALETTE.cyan}
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.78}
          filter="url(#s5-cyan-glow)"
        />
        <PulseDotsOnPath
          points={CIRCUIT_BOTTOM_LOOP}
          frame={frame}
          count={8}
          speed={0.0065}
          color={CROSS_SECTION_PALETTE.cyan}
          filterId="s5-cyan-glow"
          radius={8}
        />

        {/* Tarjeta flotante "Entra = Sale ✅" en la parte inferior del escenario */}
        <g
          transform={`translate(540, 1006) scale(${interpolate(badgePop, [0, 1], [0.65, 1]) * calmBreath})`}
          opacity={badgePop}
        >
          <rect
            x={-240}
            y={-40}
            width={480}
            height={80}
            rx={40}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={CROSS_SECTION_PALETTE.mint}
            strokeWidth={5}
            filter="url(#s5-mint-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={38}
            fontWeight={900}
          >
            Entra = Sale ✅
          </text>
        </g>
      </svg>
    </CrossSectionStage>
  );
};
