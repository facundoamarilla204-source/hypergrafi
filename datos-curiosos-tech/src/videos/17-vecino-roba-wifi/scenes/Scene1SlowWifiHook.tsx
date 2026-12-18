import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WifiCrossSectionStage } from "../components/WifiCrossSectionStage";
import { VECINO_ROBA_WIFI_SCENES, WIFI_STAGE_PALETTE } from "../script";
import {
  MinimalCharacterSvg,
  NightWindowSvg,
  RouterSvg,
  WifiGlowDefs,
  WifiRingsSvg,
} from "../svg/WifiCrossSectionArt";

export const Scene1SlowWifiHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = VECINO_ROBA_WIFI_SCENES.scene1SlowWifiHook;

  // Rotación lenta del spinner de carga en la TV
  const spinnerDeg = (frame * 3.8) % 360;

  const loadingBadgePop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const neighborReveal = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const questionPop = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  return (
    <WifiCrossSectionStage
      subtitle="¿Tu internet anda lentísimo y sospechás de tu vecino?"
      keywords={["lentísimo", "sospechás", "vecino?"]}
      subtitleAccent={WIFI_STAGE_PALETTE.coral}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WifiGlowDefs prefix="w1" />

        {/* Fondo cielo nocturno */}
        <rect width={1080} height={1100} fill="#0F172A" />
        <circle cx={120} cy={92} r={2.8} fill="#FEF9C3" opacity={0.7} />
        <circle cx={930} cy={84} r={2.6} fill="#E0F2FE" opacity={0.65} />

        {/* Estructura exterior en corte transversal: Tu living (izq) + asomo casa vecina (der) */}
        <rect
          x={42}
          y={158}
          width={996}
          height={782}
          rx={24}
          fill="#1E293B"
          stroke="#475569"
          strokeWidth={10}
        />

        {/* Tu living nocturno (izquierda: x 54 .. 792) */}
        <rect
          x={54}
          y={170}
          width={738}
          height={758}
          fill={WIFI_STAGE_PALETTE.homeLeftWall}
        />
        <rect x={54} y={874} width={738} height={54} fill={WIFI_STAGE_PALETTE.floorWood} />

        {/* Asomo de la casa vecina detrás de la pared medianera (derecha: x 814 .. 1026) */}
        <rect
          x={814}
          y={170}
          width={212}
          height={758}
          fill={WIFI_STAGE_PALETTE.homeRightWall}
          opacity={interpolate(neighborReveal, [0, 1], [0.22, 1])}
        />
        <rect
          x={814}
          y={874}
          width={212}
          height={54}
          fill="#3A2D26"
          opacity={interpolate(neighborReveal, [0, 1], [0.22, 1])}
        />

        {/* Silueta iluminada del vecino usando internet al otro lado de la pared */}
        <g opacity={interpolate(neighborReveal, [0, 1], [0.15, 0.95])}>
          {/* Halo coral sutil del celular del vecino */}
          <circle
            cx={916}
            cy={640}
            r={95}
            fill="rgba(255, 107, 74, 0.22)"
            filter="url(#w1-coral-glow)"
          />
          {/* Sillón del vecino */}
          <rect x={872} y={670} width={132} height={198} rx={24} fill="#2A3B52" />
          <MinimalCharacterSvg
            x={944}
            y={712}
            scale={1.12}
            pose="sittingLeftPhone"
            shirtColor="#475569"
          />
        </g>

        {/* Pared medianera divisoria */}
        <rect x={792} y={164} width={22} height={770} fill="#475569" />

        {/* Ventana nocturna en tu living */}
        <NightWindowSvg
          x={268}
          y={236}
          width={204}
          height={162}
          prefix="w1"
          frame={frame}
        />

        {/* Lámpara de pie cálida */}
        <g transform="translate(132, 466)">
          <ellipse cx={45} cy={136} rx={210} ry={250} fill="url(#w1-lamp-cone)" />
          <rect x={-30} y={394} width={60} height={12} rx={6} fill="#64748B" />
          <line x1={0} y1={48} x2={0} y2={394} stroke="#94A3B8" strokeWidth={8} />
          <path d="M -46 54 L -28 -24 L 28 -24 L 46 54 Z" fill="#FDE68A" />
        </g>

        {/* Sillón y personaje mirando la tele trabada */}
        <g transform="translate(154, 654)">
          <rect x={0} y={0} width={236} height={138} rx={28} fill="#3B4F6B" />
          <rect x={14} y={96} width={208} height={74} rx={20} fill="#4B6485" />
          <rect x={-14} y={70} width={38} height={112} rx={18} fill="#334660" />
          <rect x={212} y={70} width={38} height={112} rx={18} fill="#334660" />
          <rect x={12} y={182} width={14} height={38} rx={5} fill="#3B261C" />
          <rect x={210} y={182} width={14} height={38} rx={5} fill="#3B261C" />
        </g>

        <MinimalCharacterSvg
          x={270}
          y={690}
          scale={1.22}
          pose="sitting"
          shirtColor="#60A5FA"
        />

        {/* Televisor en mueble con ícono de carga girando lento en coral */}
        <g transform="translate(508, 496)">
          <rect
            x={0}
            y={0}
            width={236}
            height={162}
            rx={16}
            fill="#0F172A"
            stroke="#475569"
            strokeWidth={6}
          />
          <rect x={12} y={12} width={212} height={138} rx={8} fill="#172033" />

          {/* Spinner coral girando lento */}
          <g transform={`translate(118, 72) rotate(${spinnerDeg})`}>
            <circle
              cx={0}
              cy={0}
              r={32}
              stroke="#334155"
              strokeWidth={8}
              fill="none"
            />
            <path
              d="M 0 -32 A 32 32 0 0 1 32 0"
              stroke={WIFI_STAGE_PALETTE.coral}
              strokeWidth={8}
              strokeLinecap="round"
              fill="none"
              filter="url(#w1-coral-glow)"
            />
          </g>

          {/* Pie TV y mueble */}
          <rect x={98} y={162} width={40} height={24} fill="#475569" />
          <rect x={68} y={182} width={100} height={10} rx={5} fill="#64748B" />
          <rect x={-16} y={194} width={268} height={184} rx={14} fill="#5C3D2E" />
          <line x1={118} y1={206} x2={118} y2={364} stroke="#3B261C" strokeWidth={4} />
        </g>

        {/* Router parpadeando rápido sobre la mesa junto a la tele */}
        <WifiRingsSvg
          cx={684}
          cy={642}
          frame={frame}
          maxRadius={170}
          ringCount={3}
          speed={0.012}
          color={WIFI_STAGE_PALETTE.mint}
          secondaryColor={WIFI_STAGE_PALETTE.coral}
          filterId="w1-mint-glow"
          opacity={0.55}
        />
        <RouterSvg
          x={684}
          y={668}
          scale={0.86}
          frame={frame}
          fastBlink
          accentColor={WIFI_STAGE_PALETTE.mint}
          prefix="w1"
        />

        {/* Píldora "Cargando... 🐢" sobre la TV */}
        <g
          transform={`translate(626, 444) scale(${interpolate(loadingBadgePop, [0, 1], [0.55, 1])})`}
          opacity={loadingBadgePop}
        >
          <rect
            x={-136}
            y={-32}
            width={272}
            height={64}
            rx={32}
            fill={WIFI_STAGE_PALETTE.coral}
            stroke="#FFF9F0"
            strokeWidth={4}
            filter="url(#w1-coral-glow)"
          />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={30}
            fontWeight={900}
          >
            Cargando... 🐢
          </text>
        </g>

        {/* Pregunta flotante hacia la casa vecina */}
        <g
          transform={`translate(736, 998) scale(${interpolate(questionPop, [0, 1], [0.65, 1])})`}
          opacity={questionPop}
        >
          <rect
            x={-268}
            y={-38}
            width={536}
            height={76}
            rx={38}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WIFI_STAGE_PALETTE.coral}
            strokeWidth={4.5}
            filter="url(#w1-coral-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={33}
            fontWeight={900}
          >
            ¿Alguien más conectado? 🤔
          </text>
        </g>
      </svg>
    </WifiCrossSectionStage>
  );
};
