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
import { TRAFICO_MAPS_SCENES } from "../script";
import {
  CrossedSecurityCameraSvg,
  MapsPhoneRouteSvg,
} from "../svg/TraficoIllustrations";

export const Scene1MapRedMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TRAFICO_MAPS_SCENES.scene1MapRedMystery;

  const phoneEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // La ruta pasa de verde menta a rojo/coral entre los frames 85 y 175
  const redProgress = interpolate(frame, [85, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Avance suave del marcador sobre la ruta a lo largo de toda la escena
  const carProgress = interpolate(frame, [15, durationInFrames - 30], [0.08, 0.74], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tarjeta flotante "Demora: +18 min 🚗"
  const delayCardPop = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Ícono de cámara de seguridad tachada "Sin cámaras ❌"
  const camBadgePop = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 290),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const floatY = Math.sin(frame * 0.06) * 7;
  const camFloatY = Math.cos(frame * 0.07) * 6;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Celular redondeado amigable centrado-izquierda para dejar aire a la tarjeta y cámara */}
        <div
          style={{
            position: "absolute",
            left: 165,
            top: 470 + floatY,
            transform: `scale(${interpolate(phoneEnter, [0, 1], [0.78, 1])}) translateY(${interpolate(phoneEnter, [0, 1], [40, 0])}px)`,
            opacity: phoneEnter,
            zIndex: 8,
          }}
        >
          <MapsPhoneRouteSvg
            redProgress={redProgress}
            carProgress={carProgress}
            width={435}
          />
        </div>

        {/* Tarjeta flotante "Demora: +18 min 🚗" */}
        <div
          style={{
            position: "absolute",
            right: 68,
            top: 560 + floatY * 0.6,
            backgroundColor: FRIENDLY_COLORS.coral,
            color: "#FFFFFF",
            padding: "22px 32px",
            borderRadius: 30,
            border: "5px solid #FFF9F0",
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            transform: `scale(${interpolate(delayCardPop, [0, 1], [0.4, 1])}) rotate(-2deg)`,
            opacity: delayCardPop,
            zIndex: 14,
          }}
        >
          Demora: +18 min 🚗
        </div>

        {/* Ícono de cámara tachada + badge "Sin cámaras ❌" al costado */}
        <div
          style={{
            position: "absolute",
            right: 78,
            top: 840 + camFloatY,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            transform: `scale(${interpolate(camBadgePop, [0, 1], [0.45, 1])})`,
            opacity: camBadgePop,
            zIndex: 14,
          }}
        >
          <CrossedSecurityCameraSvg size={162} />
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
              color: FRIENDLY_COLORS.textCream,
              border: `4px solid ${FRIENDLY_COLORS.coral}`,
              borderRadius: 999,
              padding: "10px 24px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              boxShadow: CARD_SHADOW_DARK,
            }}
          >
            Sin cámaras ❌
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1355,
            left: 64,
            right: 64,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
            zIndex: 12,
          }}
        >
          <FriendlyBadgePill
            text="Lo detecta en tiempo real antes de que llegues"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo sabe"
        highlight="Google Maps"
        suffix="si hay tráfico?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
