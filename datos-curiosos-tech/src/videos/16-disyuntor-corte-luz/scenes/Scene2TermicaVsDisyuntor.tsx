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

const THERMAL_WIRE_DOWN: Point2D[] = [
  { x: 328, y: 618 },
  { x: 328, y: 748 },
];

const DIFF_WIRE_DOWN: Point2D[] = [
  { x: 752, y: 618 },
  { x: 752, y: 748 },
];

export const Scene2TermicaVsDisyuntor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    DISYUNTOR_CORTE_LUZ_SCENES.scene2TermicaVsDisyuntor;

  const panelZoom = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const thermalFocus = spring({
    frame: Math.max(0, frame - 44),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const diffFocus = spring({
    frame: Math.max(0, frame - 160),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const diffGlowPulse = 0.72 + Math.sin(frame * 0.1) * 0.28;
  const heatWaveOffset = Math.sin(frame * 0.16) * 6;

  return (
    <CrossSectionStage
      subtitle="No son lo mismo: la térmica cuida cables, el disyuntor te cuida a vos"
      keywords={["térmica", "disyuntor", "cuida", "vos"]}
      subtitleAccent={
        frame >= 160 ? CROSS_SECTION_PALETTE.mint : CROSS_SECTION_PALETTE.cyan
      }
      durationInFrames={durationInFrames}
      fromScale={0.96}
      toScale={1.03}
    >
      <div
        style={{
          width: 1080,
          height: 1100,
          transform: `scale(${interpolate(panelZoom, [0, 1], [0.92, 1])})`,
          transformOrigin: "center center",
        }}
      >
        <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
          <GlowFilterDefs prefix="s2" />

          {/* Pared interior de la casa con conductos visibles en transparencia */}
          <rect width={1080} height={1100} fill="#162136" />
          {/* Textura sutil de ladrillo/pared */}
          <rect x={0} y={0} width={1080} height={1100} fill="#1E293B" opacity={0.45} />

          {/* Cables principales bajando desde el techo hacia el tablero */}
          <line
            x1={328}
            y1={0}
            x2={328}
            y2={208}
            stroke="rgba(56, 189, 248, 0.45)"
            strokeWidth={12}
          />
          <line
            x1={752}
            y1={0}
            x2={752}
            y2={208}
            stroke="rgba(52, 211, 153, 0.48)"
            strokeWidth={12}
          />

          {/* Gabinete del tablero eléctrico abierto */}
          <rect
            x={92}
            y={124}
            width={896}
            height={556}
            rx={34}
            fill="#1E293B"
            stroke="#475569"
            strokeWidth={8}
          />
          <rect
            x={124}
            y={156}
            width={832}
            height={492}
            rx={22}
            fill="#0F172A"
            stroke="#334155"
            strokeWidth={4}
          />

          {/* Riel DIN metálico horizontal */}
          <rect x={144} y={376} width={792} height={44} rx={6} fill="#334155" />
          <rect x={144} y={388} width={792} height={20} fill="#475569" />

          {/* =============================================================== */}
          {/* IZQUIERDA: LLAVE TÉRMICA (acento azul #38BDF8)                  */}
          {/* =============================================================== */}
          <g transform="translate(206, 206)">
            {/* Halo azul suave */}
            <rect
              x={-10}
              y={-10}
              width={264}
              height={412}
              rx={28}
              fill="none"
              stroke={CROSS_SECTION_PALETTE.cyan}
              strokeWidth={5}
              opacity={interpolate(thermalFocus, [0, 1], [0.15, 0.85])}
              filter="url(#s2-cyan-glow)"
            />
            {/* Cuerpo de la llave térmica */}
            <rect
              x={0}
              y={0}
              width={244}
              height={392}
              rx={22}
              fill="#E2E8F0"
              stroke="#334155"
              strokeWidth={5}
            />
            {/* Banda superior identificatoria */}
            <rect x={0} y={0} width={244} height={62} rx={22} fill="#0284C7" />
            <rect x={0} y={40} width={244} height={22} fill="#0284C7" />
            <text
              x={122}
              y={42}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={24}
              fontWeight={900}
            >
              LLAVE TÉRMICA
            </text>

            {/* Código técnico simple */}
            <text
              x={122}
              y={114}
              textAnchor="middle"
              fill="#334155"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={30}
              fontWeight={900}
            >
              C16 • 16A
            </text>

            {/* Ranura y palanca azul */}
            <rect x={54} y={146} width={136} height={142} rx={18} fill="#CBD5E1" />
            <rect
              x={68}
              y={164}
              width={108}
              height={52}
              rx={12}
              fill={CROSS_SECTION_PALETTE.cyan}
              stroke="#0369A1"
              strokeWidth={4}
            />
            <text
              x={122}
              y={264}
              textAnchor="middle"
              fill="#475569"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={22}
              fontWeight={800}
            >
              ON
            </text>

            {/* Bornes inferiores */}
            <circle cx={72} cy={356} r={14} fill="#64748B" />
            <circle cx={172} cy={356} r={14} fill="#64748B" />
          </g>

          {/* Cable saliendo de la Térmica hacia enchufes sobrecargados */}
          <path
            d={polylineToPathD(THERMAL_WIRE_DOWN)}
            stroke={CROSS_SECTION_PALETTE.cyan}
            strokeWidth={10}
            strokeLinecap="round"
          />
          <PulseDotsOnPath
            points={THERMAL_WIRE_DOWN}
            frame={frame}
            count={3}
            speed={0.015}
            color={CROSS_SECTION_PALETTE.cyan}
            filterId="s2-cyan-glow"
            radius={7}
          />

          {/* Zapatilla / múltiples enchufes sobrecargados debajo de la Térmica */}
          <g transform="translate(154, 742)">
            {/* Ondas de calor por sobrecarga */}
            <path
              d={`M 92 ${-8 + heatWaveOffset} Q 106 ${-26 + heatWaveOffset} 92 ${-42 + heatWaveOffset}`}
              stroke={CROSS_SECTION_PALETTE.coral}
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.85}
              filter="url(#s2-coral-glow)"
            />
            <path
              d={`M 174 ${-12 - heatWaveOffset} Q 188 ${-30 - heatWaveOffset} 174 ${-46 - heatWaveOffset}`}
              stroke="#F59E0B"
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.85}
            />
            <path
              d={`M 256 ${-8 + heatWaveOffset} Q 270 ${-26 + heatWaveOffset} 256 ${-42 + heatWaveOffset}`}
              stroke={CROSS_SECTION_PALETTE.coral}
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.85}
              filter="url(#s2-coral-glow)"
            />

            {/* Cuerpo de zapatilla eléctrica sobrecargada */}
            <rect
              x={0}
              y={0}
              width={348}
              height={96}
              rx={22}
              fill="#263348"
              stroke={CROSS_SECTION_PALETTE.coral}
              strokeWidth={4}
            />
            {/* 3 enchufes conectados */}
            {[56, 146, 236].map((px) => (
              <g key={px} transform={`translate(${px}, 20)`}>
                <rect x={0} y={0} width={56} height={56} rx={12} fill="#0F172A" />
                <rect x={14} y={14} width={28} height={28} rx={7} fill="#38BDF8" />
                <circle cx={28} cy={28} r={5} fill="#0F172A" />
              </g>
            ))}
          </g>

          {/* Badge debajo de la Térmica: "Cuida los cables 🔥" */}
          <g
            transform={`translate(328, 922) scale(${interpolate(thermalFocus, [0, 1], [0.65, 1])})`}
            opacity={thermalFocus}
          >
            <rect
              x={-186}
              y={-36}
              width={372}
              height={74}
              rx={37}
              fill="rgba(15, 23, 42, 0.94)"
              stroke={CROSS_SECTION_PALETTE.cyan}
              strokeWidth={4}
              filter="url(#s2-cyan-glow)"
            />
            <text
              x={0}
              y={11}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={31}
              fontWeight={900}
            >
              Cuida los cables 🔥
            </text>
          </g>

          {/* =============================================================== */}
          {/* DERECHA: DISYUNTOR DIFERENCIAL (acento verde menta #34D399)     */}
          {/* =============================================================== */}
          <g transform="translate(612, 206)">
            {/* Aura menta brillante al destacarse */}
            <rect
              x={-14}
              y={-14}
              width={308}
              height={420}
              rx={30}
              fill="rgba(52, 211, 153, 0.1)"
              stroke={CROSS_SECTION_PALETTE.mint}
              strokeWidth={6}
              opacity={interpolate(diffFocus, [0, 1], [0.2, diffGlowPulse])}
              filter="url(#s2-mint-glow)"
            />

            {/* Cuerpo del Disyuntor */}
            <rect
              x={0}
              y={0}
              width={280}
              height={392}
              rx={22}
              fill="#F8FAFC"
              stroke={CROSS_SECTION_PALETTE.mint}
              strokeWidth={5}
            />
            {/* Banda superior menta */}
            <rect x={0} y={0} width={280} height={62} rx={22} fill="#059669" />
            <rect x={0} y={40} width={280} height={22} fill="#059669" />
            <text
              x={140}
              y={42}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={24}
              fontWeight={900}
            >
              DISYUNTOR
            </text>

            {/* Botón "T" característico del disyuntor diferencial */}
            <g transform="translate(36, 94)">
              <rect
                x={0}
                y={0}
                width={64}
                height={52}
                rx={12}
                fill="#1E293B"
                stroke={CROSS_SECTION_PALETTE.mint}
                strokeWidth={3.5}
              />
              <text
                x={32}
                y={37}
                textAnchor="middle"
                fill={CROSS_SECTION_PALETTE.mint}
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={30}
                fontWeight={900}
              >
                T
              </text>
            </g>

            {/* Sensibilidad 30 mA */}
            <text
              x={192}
              y={128}
              textAnchor="middle"
              fill="#0F172A"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={30}
              fontWeight={900}
            >
              30 mA
            </text>

            {/* Ranura y palanca menta */}
            <rect x={68} y={168} width={144} height={132} rx={18} fill="#CBD5E1" />
            <rect
              x={84}
              y={184}
              width={112}
              height={52}
              rx={12}
              fill={CROSS_SECTION_PALETTE.mint}
              stroke="#047857"
              strokeWidth={4}
              filter="url(#s2-mint-glow)"
            />
            <text
              x={140}
              y={278}
              textAnchor="middle"
              fill="#047857"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={22}
              fontWeight={900}
            >
              ACTIVO
            </text>

            {/* Bornes inferiores */}
            <circle cx={78} cy={356} r={14} fill="#64748B" />
            <circle cx={202} cy={356} r={14} fill="#64748B" />
          </g>

          {/* Cable menta saliendo hacia la protección personal */}
          <path
            d={polylineToPathD(DIFF_WIRE_DOWN)}
            stroke={CROSS_SECTION_PALETTE.mint}
            strokeWidth={10}
            strokeLinecap="round"
            filter="url(#s2-mint-glow)"
          />
          <PulseDotsOnPath
            points={DIFF_WIRE_DOWN}
            frame={frame}
            count={3}
            speed={0.015}
            color={CROSS_SECTION_PALETTE.mint}
            filterId="s2-mint-glow"
            radius={7}
          />

          {/* Escudo protector ilustrado debajo del Disyuntor */}
          <g
            transform={`translate(752, 790) scale(${interpolate(diffFocus, [0, 1], [0.6, 1])})`}
            opacity={diffFocus}
          >
            <circle
              cx={0}
              cy={0}
              r={54}
              fill="rgba(52, 211, 153, 0.16)"
              stroke={CROSS_SECTION_PALETTE.mint}
              strokeWidth={4}
              filter="url(#s2-mint-glow)"
            />
            {/* Silueta persona minimalista protegida */}
            <circle cx={0} cy={-16} r={14} fill="#FBD5B5" />
            <path
              d="M -22 26 C -20 6 -10 2 0 2 C 10 2 20 6 22 26 Z"
              fill={CROSS_SECTION_PALETTE.mint}
            />
          </g>

          {/* Badge debajo del Disyuntor: "Te cuida a vos 🛡️" */}
          <g
            transform={`translate(752, 922) scale(${interpolate(diffFocus, [0, 1], [0.65, 1])})`}
            opacity={diffFocus}
          >
            <rect
              x={-186}
              y={-36}
              width={372}
              height={74}
              rx={37}
              fill={CROSS_SECTION_PALETTE.mint}
              stroke="#FFF9F0"
              strokeWidth={4}
              filter="url(#s2-mint-glow)"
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
              Te cuida a vos 🛡️
            </text>
          </g>
        </svg>
      </div>
    </CrossSectionStage>
  );
};
