import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { WifiCrossSectionStage } from "../components/WifiCrossSectionStage";
import { VECINO_ROBA_WIFI_SCENES, WIFI_STAGE_PALETTE } from "../script";
import {
  MinimalCharacterSvg,
  RouterSvg,
  WifiGlowDefs,
  WifiRingsSvg,
} from "../svg/WifiCrossSectionArt";

const NEW_PASS = "NuevaClaveSegura2026!";

export const Scene6ChangePasswordWpa3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    VECINO_ROBA_WIFI_SCENES.scene6ChangePasswordWpa3;

  const SAVE_FRAME = 236;
  const isSaved = frame >= SAVE_FRAME;

  // Tipeo progresivo de la nueva contraseña larga
  const typedLen = Math.floor(
    interpolate(frame, [52, 188], [0, NEW_PASS.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const shownPass = NEW_PASS.slice(0, typedLen);

  // Pulso de botón "Guardar"
  const buttonPress =
    frame >= SAVE_FRAME - 6 && frame <= SAVE_FRAME + 10 ? 0.93 : 1;

  // Onda verde menta que sale del router al tocar Guardar
  const waveProgress = interpolate(
    frame,
    [SAVE_FRAME, SAVE_FRAME + 72],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const disconnectedPop = spring({
    frame: Math.max(0, frame - (SAVE_FRAME + 18)),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const speedPop = spring({
    frame: Math.max(0, frame - (SAVE_FRAME + 36)),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  return (
    <WifiCrossSectionStage
      subtitle="Cambiá la clave, activá WPA2/WPA3 y recuperá el 100%"
      keywords={["clave", "WPA2/WPA3", "100%"]}
      subtitleAccent={WIFI_STAGE_PALETTE.mint}
      durationInFrames={durationInFrames}
      fromScale={0.99}
      toScale={1.03}
    >
      <svg width={1080} height={1100} viewBox="0 0 1080 1100" fill="none">
        <WifiGlowDefs prefix="w6" />

        <rect width={1080} height={1100} fill="#0F172A" />

        {/* =============================================================== */}
        {/* MITAD SUPERIOR: PANEL DE SEGURIDAD DEL ROUTER (y: 66 .. 518)    */}
        {/* =============================================================== */}
        <rect
          x={68}
          y={66}
          width={944}
          height={446}
          rx={32}
          fill="#162136"
          stroke={WIFI_STAGE_PALETTE.mint}
          strokeWidth={5}
          filter="url(#w6-mint-glow)"
        />

        <text
          x={114}
          y={128}
          fill="#FFFFFF"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={32}
          fontWeight={900}
        >
          Seguridad Wi-Fi del Router
        </text>

        {/* Selector WPA2 / WPA3 */}
        <rect
          x={114}
          y={156}
          width={852}
          height={76}
          rx={20}
          fill="rgba(52, 211, 153, 0.14)"
          stroke={WIFI_STAGE_PALETTE.mint}
          strokeWidth={3.5}
        />
        <text
          x={146}
          y={205}
          fill={WIFI_STAGE_PALETTE.mint}
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={30}
          fontWeight={900}
        >
          Seguridad: WPA2 / WPA3 🔒
        </text>
        <rect x={824} y={172} width={120} height={44} rx={22} fill={WIFI_STAGE_PALETTE.mint} />
        <text
          x={884}
          y={202}
          textAnchor="middle"
          fill="#0F172A"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={22}
          fontWeight={900}
        >
          ACTIVO
        </text>

        {/* Campo de nueva contraseña larga */}
        <rect
          x={114}
          y={258}
          width={852}
          height={86}
          rx={22}
          fill="#0F172A"
          stroke={WIFI_STAGE_PALETTE.cyan}
          strokeWidth={3.5}
        />
        <text
          x={148}
          y={313}
          fill="#FFFFFF"
          fontFamily={BLUEPRINT_FONTS.sans}
          fontSize={34}
          fontWeight={900}
        >
          🔑 {shownPass}
          {!isSaved && Math.floor(frame / 10) % 2 === 0 ? "|" : ""}
        </text>

        {/* Botón Guardar */}
        <g
          transform={`translate(540, 424) scale(${buttonPress})`}
        >
          <rect
            x={-196}
            y={-38}
            width={392}
            height={76}
            rx={38}
            fill={isSaved ? WIFI_STAGE_PALETTE.mint : WIFI_STAGE_PALETTE.cyan}
            stroke="#FFF9F0"
            strokeWidth={4}
            filter="url(#w6-mint-glow)"
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={BLUEPRINT_FONTS.sans}
            fontSize={32}
            fontWeight={900}
          >
            {isSaved ? "¡Guardado! ✅" : "Guardar cambios"}
          </text>
        </g>

        {/* =============================================================== */}
        {/* MITAD INFERIOR: CORTE TRANSVERSAL DE AMBAS CASAS (y: 554..1030) */}
        {/* =============================================================== */}
        <rect
          x={52}
          y={554}
          width={976}
          height={476}
          rx={24}
          fill="#1E293B"
          stroke="#475569"
          strokeWidth={8}
        />

        {/* Izquierda: Tu living + TV + Router */}
        <rect x={64} y={566} width={462} height={452} fill={WIFI_STAGE_PALETTE.homeLeftWall} />
        <rect x={64} y={968} width={462} height={50} fill={WIFI_STAGE_PALETTE.floorWood} />

        {/* Derecha: Casa del vecino */}
        <rect x={554} y={566} width={462} height={452} fill={WIFI_STAGE_PALETTE.homeRightWall} />
        <rect x={554} y={968} width={462} height={50} fill="#3A2D26" />

        {/* Pared medianera */}
        <rect x={526} y={560} width={28} height={464} fill="#475569" />

        {/* Tu TV (vuelve a reproducir fluido al guardar) */}
        <g transform="translate(108, 696)">
          <rect
            x={0}
            y={0}
            width={220}
            height={146}
            rx={14}
            fill="#0F172A"
            stroke={isSaved ? WIFI_STAGE_PALETTE.mint : "#475569"}
            strokeWidth={6}
            filter={isSaved ? "url(#w6-mint-glow)" : undefined}
          />
          <rect
            x={10}
            y={10}
            width={200}
            height={126}
            rx={8}
            fill={isSaved ? "#0284C7" : "#1E293B"}
          />
          {/* Play fluido verde menta */}
          {isSaved ? (
            <polygon
              points="96,48 96,98 140,73"
              fill={WIFI_STAGE_PALETTE.mint}
              filter="url(#w6-mint-glow)"
            />
          ) : null}
          <rect x={20} y={156} width={180} height={116} rx={10} fill="#5C3D2E" />
        </g>

        {/* Router en tu casa */}
        <WifiRingsSvg
          cx={430}
          cy={836}
          frame={frame}
          maxRadius={isSaved ? 240 : 380}
          ringCount={4}
          speed={0.009}
          color={WIFI_STAGE_PALETTE.mint}
          secondaryColor={WIFI_STAGE_PALETTE.cyan}
          filterId="w6-mint-glow"
          opacity={0.78}
        />
        <RouterSvg
          x={430}
          y={852}
          scale={0.96}
          frame={frame}
          accentColor={WIFI_STAGE_PALETTE.mint}
          prefix="w6"
        />

        {/* Pulso verde menta expansivo al tocar Guardar */}
        {isSaved && waveProgress < 1 ? (
          <circle
            cx={430}
            cy={852}
            r={interpolate(waveProgress, [0, 1], [40, 560])}
            fill="none"
            stroke={WIFI_STAGE_PALETTE.mint}
            strokeWidth={12}
            opacity={1 - waveProgress}
            filter="url(#w6-mint-glow)"
          />
        ) : null}

        {/* Vecino a la derecha (se corta su conexión coral de golpe) */}
        <rect x={706} y={786} width={196} height={182} rx={26} fill="#334155" />
        <MinimalCharacterSvg
          x={822}
          y={822}
          scale={1.14}
          pose="sittingLeftPhone"
          shirtColor="#64748B"
        />

        {/* Conexión coral del vecino ANTES de guardar */}
        {!isSaved ? (
          <line
            x1={460}
            y1={838}
            x2={748}
            y2={812}
            stroke={WIFI_STAGE_PALETTE.coral}
            strokeWidth={6}
            strokeDasharray="10 8"
            filter="url(#w6-coral-glow)"
          />
        ) : null}

        {/* Badge "Desconectado ❌" sobre el vecino */}
        {isSaved ? (
          <g
            transform={`translate(788, 672) scale(${interpolate(disconnectedPop, [0, 1], [0.45, 1])})`}
            opacity={disconnectedPop}
          >
            <rect
              x={-166}
              y={-36}
              width={332}
              height={72}
              rx={36}
              fill={WIFI_STAGE_PALETTE.coral}
              stroke="#FFF9F0"
              strokeWidth={4}
              filter="url(#w6-coral-glow)"
            />
            <text
              x={0}
              y={11}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={30}
              fontWeight={900}
            >
              Desconectado ❌
            </text>
          </g>
        ) : null}

        {/* Badge "100% Velocidad ⚡" sobre tu TV */}
        {isSaved ? (
          <g
            transform={`translate(242, 628) scale(${interpolate(speedPop, [0, 1], [0.45, 1])})`}
            opacity={speedPop}
          >
            <rect
              x={-168}
              y={-36}
              width={336}
              height={72}
              rx={36}
              fill={WIFI_STAGE_PALETTE.mint}
              stroke="#FFF9F0"
              strokeWidth={4}
              filter="url(#w6-mint-glow)"
            />
            <text
              x={0}
              y={11}
              textAnchor="middle"
              fill="#0F172A"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={30}
              fontWeight={900}
            >
              100% Velocidad ⚡
            </text>
          </g>
        ) : null}
      </svg>
    </WifiCrossSectionStage>
  );
};
