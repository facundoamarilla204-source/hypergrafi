import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlueprintBackground,
  BlueprintCamera,
  EditorialHeadline,
} from "../../../components";
import {
  BLUEPRINT_FONTS,
  CARD_SHADOW_LIGHT,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { AIRTAG_RASTREADOR_SCENES } from "../script";
import { FriendlyCloudSvg, MapPinSvg } from "../svg/AirtagIllustrations";

export const Scene5PrivateMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AIRTAG_RASTREADOR_SCENES.scene5PrivateMap;

  const sceneEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Llave privada bajando desde la nube / descifrando (frames 45..135)
  const keyPop = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Tarjeta final "Mochila encontrada • Hace 1 min ✅" (frame 150)
  const foundCardPop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 245),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Latido del pin sobre el mapa
  const pinPulse = 1 + Math.sin(Math.max(0, frame - 150) * 0.14) * 0.09;
  const ringLoop = (Math.max(0, frame - 150) % 60) / 60;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={-18}
      >
        {/* Contenedor principal: Nube + Tu llave privada -> Celular con mapa */}
        <div
          style={{
            position: "absolute",
            top: 460,
            left: 68,
            right: 68,
            height: 690,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(sceneEnter, [0, 1], [0.86, 1])})`,
            opacity: sceneEnter,
            zIndex: 8,
          }}
        >
          <svg width={944} height={690} viewBox="0 0 944 690" fill="none">
            {/* Fondo suave de mapa dentro de la tarjeta */}
            <rect x={0} y={0} width={944} height={690} fill="#F8FAFC" />
            <rect x={60} y={240} width={230} height={170} rx={26} fill="#ECFDF5" />
            <rect x={650} y={240} width={230} height={170} rx={26} fill="#EFF6FF" />
            <rect x={80} y={470} width={210} height={150} rx={26} fill="#E2E8F0" />
            <rect x={650} y={470} width={210} height={150} rx={26} fill="#E2E8F0" />
            <path
              d="M 0 430 H 944 M 472 190 V 690"
              stroke="#CBD5E1"
              strokeWidth={24}
              strokeLinecap="round"
            />

            {/* Nube arriba a la izquierda + flecha hacia tu llave privada */}
            <g transform="translate(86, 28)">
              <FriendlyCloudSvg
                width={185}
                accentColor={FRIENDLY_COLORS.mint}
                label="Dato 🔒"
              />
            </g>

            {/* Flecha punteada hacia el badge "Tu llave privada 🔑" */}
            <path
              d="M 285 92 L 352 92"
              stroke={FRIENDLY_COLORS.mint}
              strokeWidth={7}
              strokeDasharray="10 8"
              strokeLinecap="round"
            />

            {/* Badge "Tu llave privada 🔑" */}
            <g
              transform={`translate(366, 54) scale(${interpolate(keyPop, [0, 1], [0.6, 1])})`}
              opacity={keyPop}
              style={{ transformOrigin: "230px 38px" }}
            >
              <rect
                x={0}
                y={0}
                width={470}
                height={76}
                rx={38}
                fill={FRIENDLY_COLORS.mint}
                stroke="#1E293B"
                strokeWidth={5}
              />
              <text
                x={235}
                y={48}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={30}
                fontWeight={900}
              >
                Tu llave privada 🔑
              </text>
            </g>

            {/* Halo expansivo del pin latiendo sobre el mapa */}
            {frame >= 150 ? (
              <circle
                cx={472}
                cy={420}
                r={interpolate(ringLoop, [0, 1], [28, 130])}
                stroke={FRIENDLY_COLORS.mint}
                strokeWidth={6}
                opacity={interpolate(ringLoop, [0, 0.2, 1], [0, 0.75, 0])}
                fill="rgba(16, 185, 129, 0.12)"
              />
            ) : null}

            {/* Pin latiendo sobre el mapa */}
            <g
              transform={`translate(${472 - 48}, ${326}) scale(${pinPulse})`}
              style={{ transformOrigin: "48px 90px" }}
            >
              <MapPinSvg size={96} color={FRIENDLY_COLORS.mint} />
            </g>

            {/* Tarjeta final: "Mochila encontrada • Hace 1 min ✅" */}
            <g
              transform={`translate(112, 548) scale(${interpolate(foundCardPop, [0, 1], [0.65, 1])})`}
              opacity={foundCardPop}
              style={{ transformOrigin: "360px 48px" }}
            >
              <rect
                x={0}
                y={0}
                width={720}
                height={96}
                rx={32}
                fill="#1E293B"
                stroke={FRIENDLY_COLORS.mint}
                strokeWidth={5}
              />
              <text
                x={360}
                y={58}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={30}
                fontWeight={900}
              >
                Mochila encontrada • Hace 1 min ✅
              </text>
            </g>
          </svg>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1365,
            left: 54,
            right: 54,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Nadie más puede rastrear tu ubicación, ni siquiera la marca"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Solo"
        highlight="vos"
        suffix="ves el punto en el mapa"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
