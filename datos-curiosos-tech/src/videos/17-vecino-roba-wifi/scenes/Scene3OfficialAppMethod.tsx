import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WifiCrossSectionStage } from "../components/WifiCrossSectionStage";
import { VECINO_ROBA_WIFI_SCENES, WIFI_STAGE_PALETTE } from "../script";
import {
  MinimalCharacterSvg,
  NightWindowSvg,
  WifiGlowDefs,
} from "../svg/WifiCrossSectionArt";

export const Scene3OfficialAppMethod: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = VECINO_ROBA_WIFI_SCENES.scene3OfficialAppMethod;

  const phoneZoom = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 84),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const pulseScale = 1 + Math.sin(frame * 0.1) * 0.025;

  return (
    <WifiCrossSectionStage
      subtitle="Método 1: abrí la app oficial de tu router o compañía"
      keywords={["Método", "1:", "app", "oficial"]}
      subtitleAccent={WIFI_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.035}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WifiGlowDefs prefix="w3" />

        {/* Fondo ambiente living nocturno cálido */}
        <rect width={1080} height={1100} fill="#141E33" />
        <rect x={0} y={140} width={1080} height={820} fill={WIFI_STAGE_PALETTE.homeLeftWall} opacity={0.78} />
        <rect x={0} y={910} width={1080} height={190} fill="#3A2A20" opacity={0.65} />

        {/* Ventana nocturna en segundo plano (izquierda) */}
        <NightWindowSvg x={74} y={204} width={196} height={164} prefix="w3" frame={frame} />

        {/* Sillón y personaje sosteniendo el celular (izquierda) */}
        <g transform="translate(68, 622)">
          <ellipse cx={160} cy={-120} rx={220} ry={240} fill="url(#w3-lamp-cone)" opacity={0.55} />
          <rect x={0} y={0} width={274} height={166} rx={34} fill="#3B4F6B" />
          <rect x={16} y={114} width={242} height={86} rx={24} fill="#4B6485" />
          <MinimalCharacterSvg
            x={142}
            y={52}
            scale={1.34}
            pose="sittingPhone"
            shirtColor="#60A5FA"
          />
        </g>

        {/* Línea de conexión luminosa desde el celular en mano hacia la interfaz ampliada */}
        <path
          d="M 278 666 C 344 640 374 560 442 520"
          stroke={WIFI_STAGE_PALETTE.mint}
          strokeWidth={5}
          strokeDasharray="10 8"
          opacity={phoneZoom}
          filter="url(#w3-mint-glow)"
        />

        {/* =============================================================== */}
        {/* INTERFAZ AMPLIADA DE LA APP OFICIAL DE WI-FI (DERECHA)          */}
        {/* =============================================================== */}
        <g
          transform={`translate(722, 542) scale(${interpolate(phoneZoom, [0, 1], [0.68, 1])})`}
          opacity={phoneZoom}
        >
          {/* Halo menta detrás del teléfono */}
          <rect
            x={-248}
            y={-392}
            width={496}
            height={784}
            rx={62}
            fill="rgba(52, 211, 153, 0.1)"
            stroke={WIFI_STAGE_PALETTE.mint}
            strokeWidth={5}
            filter="url(#w3-mint-glow)"
          />
          {/* Cuerpo del smartphone */}
          <rect
            x={-236}
            y={-380}
            width={472}
            height={760}
            rx={54}
            fill="#0F172A"
            stroke="#475569"
            strokeWidth={8}
          />
          {/* Notch */}
          <rect x={-72} y={-356} width={144} height={24} rx={12} fill="#1E293B" />

          {/* Cabecera App */}
          <text
            x={0}
            y={-284}
            textAnchor="middle"
            fill={WIFI_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={34}
            fontWeight={900}
          >
            Mi Wi-Fi 📱
          </text>
          <text
            x={0}
            y={-246}
            textAnchor="middle"
            fill="#94A3B8"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={22}
            fontWeight={700}
          >
            Red: Hogar_5G • Activa
          </text>

          {/* Indicador circular central de equipos conectados */}
          <g transform={`translate(0, -108) scale(${pulseScale})`}>
            <circle
              cx={0}
              cy={0}
              r={96}
              fill="rgba(52, 211, 153, 0.12)"
              stroke={WIFI_STAGE_PALETTE.mint}
              strokeWidth={10}
              filter="url(#w3-mint-glow)"
            />
            <text
              x={0}
              y={8}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={72}
              fontWeight={900}
            >
              5
            </text>
            <text
              x={0}
              y={44}
              textAnchor="middle"
              fill={WIFI_STAGE_PALETTE.mint}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={22}
              fontWeight={800}
            >
              EQUIPOS
            </text>
          </g>

          {/* Tarjeta destacada: "Mi Wi-Fi • 5 equipos conectados 📱" */}
          <g
            transform={`translate(0, 56) scale(${interpolate(badgePop, [0, 1], [0.75, 1])})`}
            opacity={badgePop}
          >
            <rect
              x={-196}
              y={-36}
              width={392}
              height={72}
              rx={22}
              fill="#1E293B"
              stroke={WIFI_STAGE_PALETTE.cyan}
              strokeWidth={3.5}
            />
            <text
              x={0}
              y={9}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={24}
              fontWeight={900}
            >
              5 equipos conectados 📱
            </text>
          </g>

          {/* Filas rápidas de estado en la app */}
          {[
            { y: 146, label: "Celular • Smart TV • Notebook", color: WIFI_STAGE_PALETTE.mint },
            { y: 222, label: "Tablet • 1 equipo extraño (?)", color: WIFI_STAGE_PALETTE.coral },
          ].map((row, idx) => (
            <g key={idx} transform={`translate(0, ${row.y})`}>
              <rect
                x={-196}
                y={-28}
                width={392}
                height={58}
                rx={16}
                fill="#162238"
                stroke={row.color}
                strokeWidth={2.5}
              />
              <circle cx={-168} cy={1} r={8} fill={row.color} />
              <text
                x={-146}
                y={9}
                fill="#E2E8F0"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={21}
                fontWeight={800}
              >
                {row.label}
              </text>
            </g>
          ))}

          {/* Botón CTA interno de la app */}
          <rect
            x={-150}
            y={286}
            width={300}
            height={54}
            rx={27}
            fill={WIFI_STAGE_PALETTE.mint}
          />
          <text
            x={0}
            y={321}
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={23}
            fontWeight={900}
          >
            Ver lista completa →
          </text>
        </g>
      </svg>
    </WifiCrossSectionStage>
  );
};
