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

export const Scene3LocationSpeed: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TRAFICO_MAPS_SCENES.scene3LocationSpeed;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const posBadgePop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const speedBadgePop = spring({
    frame: Math.max(0, frame - 88),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 160),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Desplazamiento continuo del puntito azul sobre la línea de calle
  const dotProgress = interpolate(frame, [20, durationInFrames - 35], [0.06, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dotX = interpolate(dotProgress, [0, 1], [115, 795]);
  const radarPulse = ((frame % 48) / 48);
  const speedValue = Math.round(
    interpolate(frame, [88, 150], [32, 50], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={-20}
      >
        {/* Tarjeta limpia tipo radar / telemetría */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 68,
            right: 68,
            height: 520,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.85, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
          }}
        >
          <svg width={944} height={520} viewBox="0 0 944 520" fill="none">
            {/* Grilla suave de telemetría */}
            {[120, 240, 360, 480, 600, 720, 840].map((x) => (
              <line
                key={x}
                x1={x}
                y1={28}
                x2={x}
                y2={492}
                stroke="#F1F5F9"
                strokeWidth={3}
              />
            ))}
            {[110, 210, 310, 410].map((y) => (
              <line
                key={y}
                x1={32}
                y1={y}
                x2={912}
                y2={y}
                stroke="#F1F5F9"
                strokeWidth={3}
              />
            ))}

            {/* Encabezado sutil de cuadra */}
            <rect x={48} y={36} width={220} height={44} rx={22} fill="#FEF3C7" />
            <text
              x={158}
              y={66}
              textAnchor="middle"
              fill={FRIENDLY_COLORS.textNavy}
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize={24}
              fontWeight={900}
            >
              TELEMETRÍA GPS
            </text>

            {/* Marcadores de cuadras */}
            {[160, 472, 784].map((x, idx) => (
              <g key={idx}>
                <line
                  x1={x}
                  y1={170}
                  x2={x}
                  y2={350}
                  stroke="#CBD5E1"
                  strokeWidth={4}
                  strokeDasharray="10 10"
                />
                <text
                  x={x}
                  y={386}
                  textAnchor="middle"
                  fill={FRIENDLY_COLORS.textMuted}
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize={22}
                  fontWeight={800}
                >
                  {`Cuadra ${idx + 1}`}
                </text>
              </g>
            ))}

            {/* Línea de calle limpia */}
            <rect x={82} y={224} width={780} height={72} rx={36} fill="#E2E8F0" />
            <line
              x1={115}
              y1={260}
              x2={829}
              y2={260}
              stroke="#94A3B8"
              strokeWidth={6}
              strokeDasharray="20 18"
              strokeLinecap="round"
            />

            {/* Estela azul recorrida */}
            <line
              x1={115}
              y1={260}
              x2={dotX}
              y2={260}
              stroke={FRIENDLY_COLORS.skyBlue}
              strokeWidth={14}
              strokeLinecap="round"
            />

            {/* Ondas de radar alrededor del puntito azul */}
            <circle
              cx={dotX}
              cy={260}
              r={interpolate(radarPulse, [0, 1], [20, 74])}
              stroke={FRIENDLY_COLORS.skyBlue}
              strokeWidth={5}
              opacity={interpolate(radarPulse, [0, 0.25, 1], [0, 0.65, 0])}
            />
            <circle
              cx={dotX}
              cy={260}
              r={interpolate((radarPulse + 0.5) % 1, [0, 1], [20, 74])}
              stroke={FRIENDLY_COLORS.yellow}
              strokeWidth={4}
              opacity={interpolate((radarPulse + 0.5) % 1, [0, 0.25, 1], [0, 0.55, 0])}
            />

            {/* Puntito azul principal */}
            <circle
              cx={dotX}
              cy={260}
              r={22}
              fill={FRIENDLY_COLORS.skyBlue}
              stroke="#FFFFFF"
              strokeWidth={6}
            />
          </svg>
        </div>

        {/* Dos indicadores claros debajo de la tarjeta */}
        <div
          style={{
            position: "absolute",
            top: 1030,
            left: 68,
            right: 68,
            display: "flex",
            gap: 24,
            justifyContent: "space-between",
            zIndex: 12,
          }}
        >
          {/* Indicador 1: Posición 📍 */}
          <div
            style={{
              flex: 1,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 34,
              border: `5px solid ${FRIENDLY_COLORS.skyBlue}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "30px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              transform: `scale(${interpolate(posBadgePop, [0, 1], [0.6, 1])})`,
              opacity: posBadgePop,
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 38,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Posición 📍
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 25,
                fontWeight: 800,
                color: FRIENDLY_COLORS.skyBlue,
              }}
            >
              Punto exacto en la vía
            </span>
          </div>

          {/* Indicador 2: Velocidad: 50 km/h ⚡ */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FEF3C7",
              borderRadius: 34,
              border: `5px solid ${FRIENDLY_COLORS.yellow}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "30px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              transform: `scale(${interpolate(speedBadgePop, [0, 1], [0.6, 1])})`,
              opacity: speedBadgePop,
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 36,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              {`Velocidad: ${speedValue} km/h ⚡`}
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 25,
                fontWeight: 800,
                color: "#B45309",
              }}
            >
              Distancia ÷ Tiempo
            </span>
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1355,
            left: 58,
            right: 58,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Calcula cuánto tardan en cruzar cada cuadra"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
            borderColor="#1E293B"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Mide"
        highlight="a qué velocidad"
        suffix="avanzan"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
