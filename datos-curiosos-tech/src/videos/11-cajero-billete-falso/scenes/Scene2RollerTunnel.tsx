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
import { CAJERO_BILLETE_SCENES } from "../script";
import { BanknoteSvg, RollerWheelSvg } from "../svg/CajeroIllustrations";

const SENSORS = [
  { num: "1", label: "Tamaño", x: 160, triggerFrame: 58, color: FRIENDLY_COLORS.skyBlue },
  { num: "2", label: "Luz UV", x: 355, triggerFrame: 112, color: FRIENDLY_COLORS.yellow },
  { num: "3", label: "Infrarrojo", x: 550, triggerFrame: 166, color: FRIENDLY_COLORS.coral },
  { num: "4", label: "Imán", x: 745, triggerFrame: 220, color: FRIENDLY_COLORS.mint },
] as const;

export const Scene2RollerTunnel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAJERO_BILLETE_SCENES.scene2RollerTunnel;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Desplazamiento horizontal continuo del billete a lo largo del túnel
  const billX = interpolate(frame, [24, 265], [-190, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Giro constante de los rodillos mientras pasa el billete
  const rollerAngle = interpolate(frame, [10, 290], [0, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Tarjeta limpia: Corte transversal del túnel de rodillos y 4 sensores */}
        <div
          style={{
            position: "absolute",
            top: 475,
            left: 68,
            right: 68,
            height: 690,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "30px 28px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
            overflow: "hidden",
          }}
        >
          {/* Cabecera del diagrama */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 8px",
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Mecanismo interno
            </span>
            <span
              style={{
                backgroundColor: "#DBEAFE",
                color: "#1E40AF",
                padding: "8px 20px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 22,
                fontWeight: 900,
              }}
            >
              4 sensores activos ⚡
            </span>
          </div>

          {/* Corte transversal SVG */}
          <div
            style={{
              position: "relative",
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width={880}
              height={510}
              viewBox="0 0 880 510"
              fill="none"
              style={{ overflow: "visible" }}
            >
              <defs>
                <clipPath id="tunnel-clip">
                  <rect x={24} y={135} width={832} height={240} rx={30} />
                </clipPath>
              </defs>

              {/* Estructura exterior del túnel */}
              <rect
                x={20}
                y={130}
                width={840}
                height={250}
                rx={34}
                fill="#F8FAFC"
                stroke={FRIENDLY_COLORS.textNavy}
                strokeWidth={5}
              />

              {/* Riel superior e inferior */}
              <line
                x1={44}
                y1={202}
                x2={836}
                y2={202}
                stroke={FRIENDLY_COLORS.borderSoft}
                strokeWidth={8}
                strokeDasharray="16 14"
                strokeLinecap="round"
              />
              <line
                x1={44}
                y1={308}
                x2={836}
                y2={308}
                stroke={FRIENDLY_COLORS.borderSoft}
                strokeWidth={8}
                strokeDasharray="16 14"
                strokeLinecap="round"
              />

              {/* 4 arcos/puntos de escaneo numerados */}
              {SENSORS.map((sensor) => {
                const hit = spring({
                  frame: Math.max(0, frame - sensor.triggerFrame),
                  fps,
                  config: FRIENDLY_SPRING.bouncy,
                });
                const isActive = frame >= sensor.triggerFrame;

                return (
                  <g key={sensor.num}>
                    {/* Haz vertical de escaneo */}
                    <rect
                      x={sensor.x - 16}
                      y={142}
                      width={32}
                      height={226}
                      rx={14}
                      fill={sensor.color}
                      opacity={isActive ? 0.14 + hit * 0.18 : 0.06}
                    />
                    <line
                      x1={sensor.x}
                      y1={134}
                      x2={sensor.x}
                      y2={376}
                      stroke={sensor.color}
                      strokeWidth={isActive ? 5 : 3}
                      strokeDasharray="8 8"
                      opacity={isActive ? 0.95 : 0.35}
                    />

                    {/* Arco superior del sensor */}
                    <path
                      d={`M ${sensor.x - 36} 130 C ${sensor.x - 36} 96, ${sensor.x + 36} 96, ${sensor.x + 36} 130`}
                      fill={isActive ? sensor.color : "#E2E8F0"}
                      stroke={FRIENDLY_COLORS.textNavy}
                      strokeWidth={4.5}
                    />

                    {/* Círculo numerado (1, 2, 3, 4) */}
                    <g
                      transform={`translate(${sensor.x}, 68) scale(${
                        1 + (isActive ? Math.sin(Math.min(1, hit) * Math.PI) * 0.2 : 0)
                      })`}
                    >
                      <circle
                        cx={0}
                        cy={0}
                        r={28}
                        fill={isActive ? sensor.color : FRIENDLY_COLORS.surfaceWhite}
                        stroke={FRIENDLY_COLORS.textNavy}
                        strokeWidth={5}
                      />
                      <text
                        x={0}
                        y={10}
                        textAnchor="middle"
                        fill={
                          isActive && sensor.color !== FRIENDLY_COLORS.yellow
                            ? "#FFFFFF"
                            : FRIENDLY_COLORS.textNavy
                        }
                        fontFamily={BLUEPRINT_FONTS.sans}
                        fontSize={28}
                        fontWeight={900}
                      >
                        {sensor.num}
                      </text>
                    </g>

                    {/* Etiqueta corta debajo del túnel */}
                    <text
                      x={sensor.x}
                      y={422}
                      textAnchor="middle"
                      fill={
                        isActive
                          ? FRIENDLY_COLORS.textNavy
                          : FRIENDLY_COLORS.textMuted
                      }
                      fontFamily={BLUEPRINT_FONTS.sans}
                      fontSize={22}
                      fontWeight={900}
                    >
                      {sensor.label}
                    </text>
                  </g>
                );
              })}

              {/* Billete viajando horizontalmente por el túnel */}
              <g clipPath="url(#tunnel-clip)">
                <g transform={`translate(${billX}, 198)`}>
                  <BanknoteSvg width={240} height={115} />
                </g>
              </g>

              {/* Dos rodillos amigables que impulsan el billete */}
              <RollerWheelSvg
                cx={92}
                cy={168}
                r={30}
                rotationDeg={rollerAngle}
                accent={FRIENDLY_COLORS.skyBlue}
              />
              <RollerWheelSvg
                cx={92}
                cy={342}
                r={30}
                rotationDeg={-rollerAngle}
                accent={FRIENDLY_COLORS.skyBlue}
              />

              <RollerWheelSvg
                cx={788}
                cy={168}
                r={30}
                rotationDeg={rollerAngle}
                accent={FRIENDLY_COLORS.mint}
              />
              <RollerWheelSvg
                cx={788}
                cy={342}
                r={30}
                rotationDeg={-rollerAngle}
                accent={FRIENDLY_COLORS.mint}
              />

              {/* Flechas de dirección de viaje */}
              <text
                x={440}
                y={476}
                textAnchor="middle"
                fill={FRIENDLY_COLORS.skyBlue}
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize={24}
                fontWeight={900}
              >
                Velocidad de lectura: ~1 metro por segundo ➔
              </text>
            </svg>
          </div>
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
            text="Todo ocurre mientras el billete viaja a toda velocidad"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Pasa por un"
        highlight="túnel de 4 sensores"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
