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

export const Scene2WavesThroughWall: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = VECINO_ROBA_WIFI_SCENES.scene2WavesThroughWall;

  const neighborGlowPop = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const wallLabelPop = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const coralPulse = 0.65 + Math.sin(frame * 0.14) * 0.35;

  return (
    <WifiCrossSectionStage
      subtitle="Las ondas de tu Wi-Fi atraviesan la pared medianera sin freno"
      keywords={["ondas", "Wi-Fi", "atraviesan", "pared"]}
      subtitleAccent={WIFI_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.985}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WifiGlowDefs prefix="w2" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Techo compartido sobre los dos departamentos/casas */}
        <path
          d="M 34 196 L 540 74 L 1046 196 Z"
          fill="#1E293B"
          stroke="#334155"
          strokeWidth={8}
          strokeLinejoin="round"
        />

        {/* Contenedor de las dos casas lado a lado */}
        <rect
          x={44}
          y={192}
          width={992}
          height={720}
          rx={18}
          fill="#1E293B"
          stroke="#475569"
          strokeWidth={10}
        />

        {/* =============================================================== */}
        {/* IZQUIERDA: TU CASA (x: 56 .. 524)                               */}
        {/* =============================================================== */}
        <rect
          x={56}
          y={204}
          width={468}
          height={696}
          fill={WIFI_STAGE_PALETTE.homeLeftWall}
        />
        <rect x={56} y={856} width={468} height={44} fill={WIFI_STAGE_PALETTE.floorWood} />

        {/* Ventana nocturna tu casa */}
        <NightWindowSvg x={108} y={266} width={156} height={132} prefix="w2" frame={frame} />

        {/* Etiqueta "TU CASA" */}
        <rect x={92} y={218} width={156} height={40} rx={20} fill="rgba(15,23,42,0.85)" stroke={WIFI_STAGE_PALETTE.mint} strokeWidth={2.5} />
        <text x={170} y={245} textAnchor="middle" fill={WIFI_STAGE_PALETTE.mint} fontFamily={BLUEPRINT_FONTS.sans} fontSize={20} fontWeight={900}>
          TU CASA
        </text>

        {/* Mueble + Router emisor junto a la pared medianera */}
        <rect x={324} y={678} width={166} height={178} rx={12} fill="#5C3D2E" />
        {/* Tu personaje en silla/sillón */}
        <rect x={96} y={692} width={164} height={164} rx={24} fill="#3B4F6B" />
        <MinimalCharacterSvg x={182} y={718} scale={1.06} pose="sitting" shirtColor="#60A5FA" />

        {/* =============================================================== */}
        {/* DERECHA: CASA DEL VECINO (x: 556 .. 1024)                       */}
        {/* =============================================================== */}
        <rect
          x={556}
          y={204}
          width={468}
          height={696}
          fill={WIFI_STAGE_PALETTE.homeRightWall}
        />
        <rect x={556} y={856} width={468} height={44} fill="#3D3028" />

        {/* Ventana nocturna vecino */}
        <NightWindowSvg x={818} y={266} width={156} height={132} prefix="w2" frame={frame} />

        {/* Etiqueta "VECINO" */}
        <rect x={832} y={218} width={156} height={40} rx={20} fill="rgba(15,23,42,0.85)" stroke={WIFI_STAGE_PALETTE.coral} strokeWidth={2.5} />
        <text x={910} y={245} textAnchor="middle" fill={WIFI_STAGE_PALETTE.coral} fontFamily={BLUEPRINT_FONTS.sans} fontSize={20} fontWeight={900}>
          VECINO
        </text>

        {/* Televisor del vecino (iluminado usando tu señal) */}
        <g transform="translate(814, 520)">
          <rect
            x={-10}
            y={-10}
            width={184}
            height={136}
            rx={18}
            fill="none"
            stroke={WIFI_STAGE_PALETTE.coral}
            strokeWidth={5}
            opacity={neighborGlowPop * coralPulse}
            filter="url(#w2-coral-glow)"
          />
          <rect x={0} y={0} width={164} height={116} rx={12} fill="#0F172A" stroke="#475569" strokeWidth={5} />
          <rect x={10} y={10} width={144} height={96} rx={6} fill="#0284C7" opacity={0.8} />
          <rect x={12} y={128} width={140} height={208} rx={10} fill="#4A3528" />
        </g>

        {/* Sillón y vecino con celular envuelto en tu Wi-Fi */}
        <rect x={598} y={692} width={174} height={164} rx={24} fill="#334155" />
        <MinimalCharacterSvg
          x={684}
          y={718}
          scale={1.06}
          pose="sittingPhone"
          shirtColor="#94A3B8"
        />

        {/* Halo coral sobre el celular del vecino */}
        <circle
          cx={736}
          cy={712}
          r={48}
          fill="rgba(255, 107, 74, 0.2)"
          stroke={WIFI_STAGE_PALETTE.coral}
          strokeWidth={4}
          opacity={neighborGlowPop * coralPulse}
          filter="url(#w2-coral-glow)"
        />

        {/* =============================================================== */}
        {/* PARED MEDIANERA CENTRAL (semi-transparente al paso de ondas)    */}
        {/* =============================================================== */}
        <rect x={524} y={196} width={32} height={712} fill="#475569" />
        <line x1={540} y1={204} x2={540} y2={900} stroke="#64748B" strokeWidth={3} strokeDasharray="12 10" />

        {/* =============================================================== */}
        {/* GRANDES ANILLOS CONCÉNTRICOS DE WI-FI ATRAVESANDO LA PARED      */}
        {/* =============================================================== */}
        <WifiRingsSvg
          cx={408}
          cy={654}
          frame={frame}
          maxRadius={560}
          ringCount={6}
          speed={0.0075}
          color={WIFI_STAGE_PALETTE.mint}
          secondaryColor={WIFI_STAGE_PALETTE.cyan}
          filterId="w2-mint-glow"
          opacity={0.92}
        />

        {/* Router emisor principal */}
        <RouterSvg
          x={408}
          y={654}
          scale={1.08}
          frame={frame}
          accentColor={WIFI_STAGE_PALETTE.mint}
          prefix="w2"
        />

        {/* Píldora inferior explicativa */}
        <g
          transform={`translate(540, 998) scale(${interpolate(wallLabelPop, [0, 1], [0.65, 1])})`}
          opacity={wallLabelPop}
        >
          <rect
            x={-290}
            y={-38}
            width={580}
            height={76}
            rx={38}
            fill="rgba(15, 23, 42, 0.96)"
            stroke={WIFI_STAGE_PALETTE.mint}
            strokeWidth={4.5}
            filter="url(#w2-mint-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={31}
            fontWeight={900}
          >
            Tu señal cruza paredes y llega al vecino 📡
          </text>
        </g>
      </svg>
    </WifiCrossSectionStage>
  );
};
