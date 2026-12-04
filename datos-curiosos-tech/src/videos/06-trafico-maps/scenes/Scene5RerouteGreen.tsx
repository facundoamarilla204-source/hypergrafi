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
import { TRAFICO_MAPS_SCENES } from "../script";

export const Scene5RerouteGreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TRAFICO_MAPS_SCENES.scene5RerouteGreen;

  const mapEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Trazado automático del desvío paralelo en verde menta (frames 45..155)
  const greenRouteDraw = interpolate(frame, [45, 155], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Etiqueta "Ruta más rápida • -15 min ✅"
  const fastBadgePop = spring({
    frame: Math.max(0, frame - 130),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 240),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Marcador avanzando por el desvío paralelo verde menta
  const markerT = interpolate(frame, [95, durationInFrames - 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const markerX = interpolate(markerT, [0, 0.25, 0.75, 1], [150, 150, 740, 740]);
  const markerY = interpolate(markerT, [0, 0.25, 0.75, 1], [470, 165, 165, 165]);

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={-18}
      >
        {/* Mapa limpio con tramo principal rojo y desvío paralelo verde menta */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 68,
            right: 68,
            height: 670,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(mapEnter, [0, 1], [0.85, 1])})`,
            opacity: mapEnter,
            zIndex: 8,
          }}
        >
          <svg width={944} height={670} viewBox="0 0 944 670" fill="none">
            {/* Fondo suave de mapa y manzanas */}
            <rect x={0} y={0} width={944} height={670} fill="#F8FAFC" />
            <rect x={210} y={220} width={520} height={190} rx={28} fill="#E2E8F0" />
            <rect x={54} y={60} width={110} height={90} rx={22} fill="#DCFCE7" />
            <rect x={780} y={60} width={110} height={90} rx={22} fill="#DBEAFE" />
            <rect x={54} y={525} width={220} height={90} rx={22} fill="#E2E8F0" />
            <rect x={670} y={525} width={220} height={90} rx={22} fill="#E2E8F0" />

            {/* Calles de base */}
            <path
              d="M 150 560 V 165 H 790 V 470 M 150 470 H 790"
              stroke="#CBD5E1"
              strokeWidth={44}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />

            {/* Tramo principal congestionado pintado de coral/rojo */}
            <path
              d="M 150 470 H 790"
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={28}
              strokeLinecap="round"
            />
            {/* Ícono de tránsito lento sobre la calle roja */}
            <rect x={392} y={442} width={160} height={56} rx={28} fill="#1E293B" />
            <text
              x={472}
              y={479}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={25}
              fontWeight={900}
            >
              🚗 5 km/h
            </text>

            {/* Desvío paralelo en verde menta dibujado automáticamente */}
            <path
              d="M 150 470 V 165 H 740"
              stroke={FRIENDLY_COLORS.mint}
              strokeWidth={28}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              strokeDasharray="920"
              strokeDashoffset={interpolate(greenRouteDraw, [0, 1], [920, 0])}
            />

            {/* Línea guía blanca sobre el desvío verde */}
            <path
              d="M 150 470 V 165 H 740"
              stroke="#FFFFFF"
              strokeWidth={5}
              strokeDasharray="14 16"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity={greenRouteDraw * 0.85}
            />

            {/* Pin de destino */}
            <g transform="translate(772, 152)">
              <path
                d="M 0 34 C -15 20 -22 8 -22 -4 C -22 -17 -12 -27 0 -27 C 12 -27 22 -17 22 -4 C 22 8 15 20 0 34 Z"
                fill={FRIENDLY_COLORS.mint}
                stroke="#1E293B"
                strokeWidth={4.5}
              />
              <circle cx={0} cy={-4} r={8} fill="#FFFFFF" />
            </g>

            {/* Marcador azul del usuario avanzando por el desvío verde */}
            <g transform={`translate(${markerX}, ${markerY})`}>
              <circle cx={0} cy={0} r={34} fill="rgba(59, 130, 246, 0.24)" />
              <circle
                cx={0}
                cy={0}
                r={20}
                fill={FRIENDLY_COLORS.skyBlue}
                stroke="#FFFFFF"
                strokeWidth={5}
              />
            </g>
          </svg>

          {/* Etiqueta flotante "Ruta más rápida • -15 min ✅" */}
          <div
            style={{
              position: "absolute",
              top: 56,
              left: 245,
              backgroundColor: FRIENDLY_COLORS.mint,
              color: "#FFFFFF",
              borderRadius: 999,
              border: "4px solid #1E293B",
              padding: "14px 32px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
              boxShadow: CARD_SHADOW_LIGHT,
              transform: `scale(${interpolate(fastBadgePop, [0, 1], [0.45, 1])})`,
              opacity: fastBadgePop,
            }}
          >
            Ruta más rápida • -15 min ✅
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1355,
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
            text="Waze además suma reportes manuales de conductores"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Pinta la calle y"
        highlight="recalcula tu ruta"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
