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
  CARD_SHADOW_DARK,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { CAMARA_TERMICA_SCENES } from "../script";
import { ThermalCharacterSvg } from "../svg/ThermalIllustrations";

export const Scene1DarkHeatMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAMARA_TERMICA_SCENES.scene1DarkHeatMystery;

  const roomEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const visorEnter = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const tempBadgePop = spring({
    frame: Math.max(0, frame - 180),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 340),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Movimiento suave del visor enfocando al personaje
  const visorOffsetX = interpolate(
    frame,
    [52, 115, 220, 300],
    [-120, 0, 12, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const visorOffsetY = Math.sin(frame * 0.06) * 6;
  const scanLineY = interpolate((frame - 70) % 90, [0, 90], [24, 416], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Escenario habitación oscura */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 84,
            right: 84,
            height: 760,
            borderRadius: 44,
            backgroundColor: "#0F172A",
            border: `5px solid ${FRIENDLY_COLORS.borderNight}`,
            boxShadow: CARD_SHADOW_DARK,
            overflow: "hidden",
            transform: `scale(${interpolate(roomEnter, [0, 1], [0.88, 1])})`,
            opacity: roomEnter,
            zIndex: 8,
          }}
        >
          {/* Badge superior izquierdo: "0% Luz visible 🌑" */}
          <div
            style={{
              position: "absolute",
              top: 30,
              left: 30,
              backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
              color: FRIENDLY_COLORS.textCream,
              padding: "12px 24px",
              borderRadius: 999,
              border: `3px solid ${FRIENDLY_COLORS.borderNight}`,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 800,
              zIndex: 14,
            }}
          >
            0% Luz visible 🌑
          </div>

          {/* Personaje en la oscuridad (silueta apagada) */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 230,
              transform: "translateX(-50%)",
              opacity: 0.9,
            }}
          >
            <ThermalCharacterSvg width={270} thermal={false} />
          </div>

          {/* Visor de cámara térmica redondeado */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 175 + visorOffsetY,
              width: 440,
              height: 450,
              marginLeft: -220 + visorOffsetX,
              borderRadius: 42,
              border: `6px solid ${FRIENDLY_COLORS.coral}`,
              backgroundColor: "#1E1B4B",
              boxShadow:
                "0 0 0 8px rgba(255, 107, 74, 0.2), 0 24px 50px rgba(0, 0, 0, 0.55)",
              overflow: "hidden",
              transform: `scale(${interpolate(visorEnter, [0, 1], [0.55, 1])})`,
              opacity: visorEnter,
              zIndex: 12,
            }}
          >
            {/* Silueta térmica alineada dentro del visor */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 55 - visorOffsetY,
                transform: `translateX(calc(-50% - ${visorOffsetX}px))`,
              }}
            >
              <ThermalCharacterSvg width={270} thermal={true} />
            </div>

            {/* Línea de escaneo suave */}
            {frame >= 70 ? (
              <div
                style={{
                  position: "absolute",
                  left: 16,
                  right: 16,
                  top: scanLineY,
                  height: 4,
                  borderRadius: 999,
                  background: `linear-gradient(90deg, transparent, ${FRIENDLY_COLORS.yellow}, transparent)`,
                  opacity: 0.75,
                }}
              />
            ) : null}

            {/* Esquinas del visor */}
            <div
              style={{
                position: "absolute",
                top: 18,
                left: 20,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 20,
                fontWeight: 900,
                color: FRIENDLY_COLORS.yellow,
                letterSpacing: "0.06em",
              }}
            >
              IR • REC
            </div>
          </div>

          {/* Etiqueta "36.5 °C 🔥" sobre el visor */}
          <div
            style={{
              position: "absolute",
              right: 52,
              top: 148 + visorOffsetY,
              backgroundColor: FRIENDLY_COLORS.yellow,
              color: FRIENDLY_COLORS.textNavy,
              padding: "14px 28px",
              borderRadius: 999,
              border: "4px solid #FFF9F0",
              boxShadow: CARD_SHADOW_DARK,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              transform: `scale(${interpolate(tempBadgePop, [0, 1], [0.4, 1])}) rotate(4deg)`,
              opacity: tempBadgePop,
              zIndex: 18,
            }}
          >
            36.5 °C 🔥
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
            text="No necesita ni una gota de luz para verte"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo puede una cámara"
        highlight="ver el calor"
        suffix="?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
