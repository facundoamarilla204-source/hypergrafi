import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WifiCrossSectionStage } from "../components/WifiCrossSectionStage";
import { VECINO_ROBA_WIFI_SCENES, WIFI_STAGE_PALETTE } from "../script";
import {
  MinimalCharacterSvg,
  WifiGlowDefs,
} from "../svg/WifiCrossSectionArt";

const DEVICES = [
  { icon: "📱", label: "Tu Celular ✅", isIntruder: false, delay: 18 },
  { icon: "📺", label: "Smart TV Living ✅", isIntruder: false, delay: 50 },
  { icon: "💻", label: "Notebook ✅", isIntruder: false, delay: 82 },
  {
    icon: "🚨",
    label: "Dispositivo Desconocido",
    sublabel: "85% uso 🚨",
    isIntruder: true,
    delay: 126,
  },
];

export const Scene5DetectIntruder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = VECINO_ROBA_WIFI_SCENES.scene5DetectIntruder;

  const intruderAlert = spring({
    frame: Math.max(0, frame - 134),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const alertPulse = 0.68 + Math.sin(frame * 0.2) * 0.32;

  return (
    <WifiCrossSectionStage
      subtitle="Ahí detectás al dispositivo intruso comiéndose tu señal"
      keywords={["detectás", "intruso", "comiéndose"]}
      subtitleAccent={WIFI_STAGE_PALETTE.coral}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WifiGlowDefs prefix="w5" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Corte transversal: Panel de dispositivos (izq) + Casa vecina con intruso (der) */}
        <rect
          x={38}
          y={132}
          width={1004}
          height={824}
          rx={26}
          fill="#162136"
          stroke="#475569"
          strokeWidth={8}
        />

        {/* Lado izquierdo: Lista de 4 dispositivos */}
        <text
          x={80}
          y={202}
          fill={WIFI_STAGE_PALETTE.mint}
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={30}
          fontWeight={900}
        >
          Equipos en tu red:
        </text>

        {DEVICES.map((dev, idx) => {
          const pop = spring({
            frame: Math.max(0, frame - dev.delay),
            fps,
            config: dev.isIntruder ? FRIENDLY_SPRING.bouncy : FRIENDLY_SPRING.pop,
          });
          const y = 232 + idx * 168;
          const isCoral = dev.isIntruder;

          return (
            <g
              key={dev.label}
              transform={`translate(0, ${interpolate(pop, [0, 1], [24, 0])})`}
              opacity={pop}
            >
              <rect
                x={74}
                y={y}
                width={588}
                height={isCoral ? 156 : 138}
                rx={28}
                fill={isCoral ? "rgba(255, 107, 74, 0.18)" : "#1E293B"}
                stroke={isCoral ? WIFI_STAGE_PALETTE.coral : WIFI_STAGE_PALETTE.mint}
                strokeWidth={isCoral ? 6 : 3.5}
                filter={isCoral ? "url(#w5-coral-glow)" : undefined}
              />

              {/* Ícono redondeado */}
              <circle
                cx={146}
                cy={y + (isCoral ? 78 : 69)}
                r={40}
                fill={isCoral ? WIFI_STAGE_PALETTE.coral : "rgba(52, 211, 153, 0.16)"}
              />
              <text
                x={146}
                y={y + (isCoral ? 92 : 82)}
                textAnchor="middle"
                fontSize={38}
              >
                {dev.icon}
              </text>

              {/* Texto */}
              <text
                x={208}
                y={y + (isCoral ? 66 : 79)}
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={isCoral ? 30 : 32}
                fontWeight={900}
              >
                {dev.label}
              </text>

              {isCoral && dev.sublabel ? (
                <>
                  <rect
                    x={208}
                    y={y + 84}
                    width={216}
                    height={44}
                    rx={22}
                    fill={WIFI_STAGE_PALETTE.coral}
                  />
                  <text
                    x={316}
                    y={y + 114}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily={BLUEPRINT_FONTS.sans}
                    fontSize={24}
                    fontWeight={900}
                  >
                    {dev.sublabel}
                  </text>
                </>
              ) : null}
            </g>
          );
        })}

        {/* Pared medianera divisoria */}
        <rect x={688} y={138} width={26} height={812} fill="#475569" />

        {/* Lado derecho: Habitación del vecino con teléfono iluminado en coral */}
        <rect x={714} y={142} width={318} height={804} fill={WIFI_STAGE_PALETTE.homeRightWall} />
        <rect x={714} y={890} width={318} height={56} fill="#3A2D26" />

        <rect x={772} y={176} width={200} height={46} rx={23} fill="rgba(15,23,42,0.88)" stroke={WIFI_STAGE_PALETTE.coral} strokeWidth={3} />
        <text x={872} y={207} textAnchor="middle" fill={WIFI_STAGE_PALETTE.coral} fontFamily={BLUEPRINT_FONTS.sans} fontSize={22} fontWeight={900}>
          CASA VECINA
        </text>

        {/* Sillón y vecino con el teléfono intruso */}
        <rect x={762} y={674} width={224} height={216} rx={30} fill="#334155" />
        <MinimalCharacterSvg
          x={892}
          y={718}
          scale={1.34}
          pose="sittingLeftPhone"
          shirtColor="#64748B"
        />

        {/* Anillos corales de alerta sobre el teléfono del vecino */}
        <g opacity={intruderAlert}>
          <circle
            cx={822}
            cy={704}
            r={76}
            fill="rgba(255, 107, 74, 0.24)"
            stroke={WIFI_STAGE_PALETTE.coral}
            strokeWidth={6}
            opacity={alertPulse}
            filter="url(#w5-coral-glow)"
          />
          <circle
            cx={822}
            cy={704}
            r={118}
            fill="none"
            stroke={WIFI_STAGE_PALETTE.coral}
            strokeWidth={4}
            strokeDasharray="12 10"
            opacity={alertPulse * 0.75}
          />
          {/* Arco de conexión coral desde la fila del intruso hasta el teléfono vecino */}
          <path
            d="M 662 814 C 724 814 752 740 802 716"
            stroke={WIFI_STAGE_PALETTE.coral}
            strokeWidth={7}
            strokeLinecap="round"
            fill="none"
            filter="url(#w5-coral-glow)"
          />
        </g>
      </svg>
    </WifiCrossSectionStage>
  );
};
