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

export const Scene4CollectiveBrake: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TRAFICO_MAPS_SCENES.scene4CollectiveBrake;

  const topLaneEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomLaneEnter = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Alerta coral "¡Embotellamiento detectado!" salta cuando se llena la calle inferior
  const alertPop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 195),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Arriba: 4 puntitos azules moviéndose rápido
  const fastDots = [0, 1, 2, 3].map((idx) => {
    const x = 90 + ((frame * 7.8 + idx * 210) % 760);
    return x;
  });

  // Abajo: 11 puntitos juntos avanzando muy lento
  const slowDots = Array.from({ length: 11 }).map((_, idx) => {
    const x = 110 + ((frame * 0.85 + idx * 62) % 720);
    return x;
  });

  const alertPulse = 1 + Math.sin(Math.max(0, frame - 140) * 0.16) * 0.025;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* FASE 1 (Arriba): Tránsito fluido — puntitos azules moviéndose rápido */}
        <div
          style={{
            position: "absolute",
            top: 460,
            left: 68,
            right: 68,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            borderRadius: 40,
            border: `5px solid ${FRIENDLY_COLORS.mint}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "28px 34px 32px 34px",
            transform: `scale(${interpolate(topLaneEnter, [0, 1], [0.86, 1])})`,
            opacity: topLaneEnter,
            zIndex: 8,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Fluido • 50 km/h 🟢
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 22,
                fontWeight: 800,
                color: FRIENDLY_COLORS.mint,
                backgroundColor: "#ECFDF5",
                padding: "8px 18px",
                borderRadius: 999,
              }}
            >
              Separados y rápidos
            </span>
          </div>

          <svg width={876} height={110} viewBox="0 0 876 110" fill="none">
            <rect x={0} y={12} width={876} height={86} rx={43} fill="#E2E8F0" />
            <line
              x1={38}
              y1={55}
              x2={838}
              y2={55}
              stroke="#94A3B8"
              strokeWidth={5}
              strokeDasharray="18 16"
              strokeLinecap="round"
            />
            {fastDots.map((x, idx) => (
              <g key={idx}>
                {/* Estela rápida */}
                <line
                  x1={Math.max(46, x - 44)}
                  y1={55}
                  x2={x}
                  y2={55}
                  stroke={FRIENDLY_COLORS.skyBlue}
                  strokeWidth={10}
                  strokeLinecap="round"
                  opacity={0.35}
                />
                <circle
                  cx={x}
                  cy={55}
                  r={17}
                  fill={FRIENDLY_COLORS.skyBlue}
                  stroke="#FFFFFF"
                  strokeWidth={4}
                />
              </g>
            ))}
          </svg>
        </div>

        {/* FASE 2 (Abajo): Frenazo colectivo — muchos puntitos juntos avanzando lento */}
        <div
          style={{
            position: "absolute",
            top: 760,
            left: 68,
            right: 68,
            backgroundColor: "#FFF1ED",
            borderRadius: 40,
            border: `5px solid ${FRIENDLY_COLORS.coral}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "28px 34px 32px 34px",
            transform: `scale(${interpolate(bottomLaneEnter, [0, 1], [0.86, 1])})`,
            opacity: bottomLaneEnter,
            zIndex: 8,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Tránsito • 5 km/h 🔴
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 22,
                fontWeight: 800,
                color: "#FFFFFF",
                backgroundColor: FRIENDLY_COLORS.coral,
                padding: "8px 18px",
                borderRadius: 999,
              }}
            >
              Todos frenados
            </span>
          </div>

          <svg width={876} height={110} viewBox="0 0 876 110" fill="none">
            <rect x={0} y={12} width={876} height={86} rx={43} fill="#FECACA" />
            <line
              x1={38}
              y1={55}
              x2={838}
              y2={55}
              stroke={FRIENDLY_COLORS.coral}
              strokeWidth={14}
              strokeLinecap="round"
              opacity={0.45}
            />
            {slowDots.map((x, idx) => (
              <circle
                key={idx}
                cx={x}
                cy={55 + (idx % 2 === 0 ? -7 : 7)}
                r={15}
                fill={FRIENDLY_COLORS.coral}
                stroke="#FFFFFF"
                strokeWidth={3.5}
              />
            ))}
          </svg>
        </div>

        {/* Alerta coral "¡Embotellamiento detectado!" */}
        <div
          style={{
            position: "absolute",
            top: 1090,
            left: 110,
            right: 110,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(alertPop, [0, 1], [0.45, 1]) * alertPulse})`,
            opacity: alertPop,
            zIndex: 14,
          }}
        >
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.coral,
              color: "#FFFFFF",
              borderRadius: 32,
              border: "5px solid #1E293B",
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "22px 42px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              textAlign: "center",
            }}
          >
            ¡Embotellamiento detectado!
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
            text="Cuantos más autos frenan juntos, más oscuro el rojo"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Si todos frenan,"
        highlight="detecta el corte"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
