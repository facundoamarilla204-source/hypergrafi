import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WifiCrossSectionStage } from "../components/WifiCrossSectionStage";
import { VECINO_ROBA_WIFI_SCENES, WIFI_STAGE_PALETTE } from "../script";
import { WifiGlowDefs } from "../svg/WifiCrossSectionArt";

const URL_TEXT = "http://192.168.1.1";

const CLIENT_ROWS = [
  { ip: "192.168.1.10", name: "Tu Celular", status: "Activo", color: WIFI_STAGE_PALETTE.mint, delay: 92 },
  { ip: "192.168.1.11", name: "Smart TV Living", status: "Activo", color: WIFI_STAGE_PALETTE.mint, delay: 126 },
  { ip: "192.168.1.12", name: "Notebook", status: "Activo", color: WIFI_STAGE_PALETTE.mint, delay: 160 },
  { ip: "192.168.1.24", name: "Desconocido", status: "85% red", color: WIFI_STAGE_PALETTE.coral, delay: 205 },
];

export const Scene4BrowserAdminPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = VECINO_ROBA_WIFI_SCENES.scene4BrowserAdminPanel;

  const windowEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Tipeo progresivo de 192.168.1.1 en la barra de dirección
  const typedCount = Math.floor(
    interpolate(frame, [16, 72], [0, URL_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const shownUrl = URL_TEXT.slice(0, typedCount);
  const showCursor = frame < 84 && Math.floor(frame / 10) % 2 === 0;

  // Escaneo en tiempo real de la tabla de clientes activos
  const scanY = interpolate((frame - 80) % 140, [0, 140], [360, 825], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const showScan = frame >= 80 && frame <= 320;

  return (
    <WifiCrossSectionStage
      subtitle="Método 2: entrá desde el navegador a 192.168.1.1"
      keywords={["navegador", "192.168.1.1"]}
      subtitleAccent={WIFI_STAGE_PALETTE.cyan}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WifiGlowDefs prefix="w4" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* Resplandor ambiental cian detrás de la ventana del navegador */}
        <circle
          cx={540}
          cy={540}
          r={430}
          fill="rgba(56, 189, 248, 0.08)"
          filter="url(#w4-cyan-glow)"
        />

        {/* Ventana del navegador */}
        <g
          transform={`translate(540, 540) scale(${interpolate(windowEnter, [0, 1], [0.88, 1])}) translate(-540, -540)`}
          opacity={windowEnter}
        >
          <rect
            x={64}
            y={128}
            width={952}
            height={824}
            rx={32}
            fill="#162136"
            stroke={WIFI_STAGE_PALETTE.cyan}
            strokeWidth={5}
            filter="url(#w4-cyan-glow)"
          />

          {/* Barra superior del navegador */}
          <rect x={64} y={128} width={952} height={96} rx={32} fill="#1E293B" />
          <rect x={64} y={192} width={952} height={32} fill="#1E293B" />
          {/* Botones de ventana */}
          <circle cx={114} cy={176} r={11} fill="#FF6B4A" />
          <circle cx={150} cy={176} r={11} fill="#FBBF24" />
          <circle cx={186} cy={176} r={11} fill="#34D399" />

          {/* Barra de dirección con 192.168.1.1 */}
          <rect
            x={230}
            y={146}
            width={742}
            height={60}
            rx={30}
            fill="#0F172A"
            stroke={WIFI_STAGE_PALETTE.cyan}
            strokeWidth={3}
          />
          <text
            x={268}
            y={186}
            fill="#FFFFFF"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={30}
            fontWeight={900}
          >
            🔒 {shownUrl}
            {showCursor ? "|" : ""}
          </text>

          {/* Cabecera del panel de administración del router */}
          <rect x={96} y={252} width={888} height={84} rx={18} fill="#0F172A" />
          <text
            x={130}
            y={304}
            fill={WIFI_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={30}
            fontWeight={900}
          >
            Panel del Router • Clientes Activos
          </text>
          <rect x={764} y={272} width={192} height={44} rx={22} fill="rgba(52, 211, 153, 0.16)" stroke={WIFI_STAGE_PALETTE.mint} strokeWidth={2.5} />
          <text
            x={860}
            y={301}
            textAnchor="middle"
            fill={WIFI_STAGE_PALETTE.mint}
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={22}
            fontWeight={900}
          >
            EN VIVO ●
          </text>

          {/* Encabezado de columnas */}
          <text x={132} y={388} fill="#94A3B8" fontFamily={BLUEPRINT_FONTS.sans} fontSize={22} fontWeight={800}>
            DIRECCIÓN IP
          </text>
          <text x={420} y={388} fill="#94A3B8" fontFamily={BLUEPRINT_FONTS.sans} fontSize={22} fontWeight={800}>
            DISPOSITIVO
          </text>
          <text x={820} y={388} fill="#94A3B8" fontFamily={BLUEPRINT_FONTS.sans} fontSize={22} fontWeight={800}>
            ESTADO
          </text>

          {/* Filas de la tabla cargando en tiempo real */}
          {CLIENT_ROWS.map((row, idx) => {
            const rowPop = spring({
              frame: Math.max(0, frame - row.delay),
              fps,
              config: FRIENDLY_SPRING.pop,
            });
            const y = 414 + idx * 108;
            const isAlert = row.color === WIFI_STAGE_PALETTE.coral;
            return (
              <g
                key={row.ip}
                transform={`translate(0, ${interpolate(rowPop, [0, 1], [22, 0])})`}
                opacity={rowPop}
              >
                <rect
                  x={96}
                  y={y}
                  width={888}
                  height={88}
                  rx={18}
                  fill={isAlert ? "rgba(255, 107, 74, 0.14)" : "#1E293B"}
                  stroke={row.color}
                  strokeWidth={isAlert ? 4 : 2.5}
                  filter={isAlert ? "url(#w4-coral-glow)" : undefined}
                />
                <text
                  x={132}
                  y={y + 54}
                  fill="#CBD5E1"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={26}
                  fontWeight={800}
                >
                  {row.ip}
                </text>
                <text
                  x={420}
                  y={y + 54}
                  fill="#FFFFFF"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={28}
                  fontWeight={900}
                >
                  {row.name}
                </text>
                <rect
                  x={786}
                  y={y + 20}
                  width={166}
                  height={48}
                  rx={24}
                  fill={row.color}
                />
                <text
                  x={869}
                  y={y + 52}
                  textAnchor="middle"
                  fill={isAlert ? "#FFFFFF" : "#0F172A"}
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={23}
                  fontWeight={900}
                >
                  {row.status}
                </text>
              </g>
            );
          })}

          {/* Línea de escaneo en tiempo real */}
          {showScan ? (
            <line
              x1={96}
              y1={scanY}
              x2={984}
              y2={scanY}
              stroke={WIFI_STAGE_PALETTE.cyan}
              strokeWidth={4}
              opacity={0.75}
              filter="url(#w4-cyan-glow)"
            />
          ) : null}
        </g>

        {/* Píldora inferior de ayuda */}
        <rect
          x={208}
          y={986}
          width={664}
          height={66}
          rx={33}
          fill="rgba(15, 23, 42, 0.94)"
          stroke={WIFI_STAGE_PALETTE.cyan}
          strokeWidth={3.5}
        />
        <text
          x={540}
          y={1029}
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={28}
          fontWeight={900}
        >
          Tabla de clientes conectados en tiempo real 🔍
        </text>
      </svg>
    </WifiCrossSectionStage>
  );
};
