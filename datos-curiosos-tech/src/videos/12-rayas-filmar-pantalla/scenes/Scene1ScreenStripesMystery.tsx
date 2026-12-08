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
import { RAYAS_PANTALLA_SCENES } from "../script";
import { CleanMonitorSvg, FilmingPhoneSvg } from "../svg/PantallaIllustrations";

export const Scene1ScreenStripesMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = RAYAS_PANTALLA_SCENES.scene1ScreenStripesMystery;

  const monitorEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const eyeBadgePop = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // El celular aparece delante del monitor filmando
  const phoneEnter = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const camBadgePop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 190),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const floatA = Math.sin(frame * 0.06) * 6;
  const phase = frame * 0.14;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Etiqueta superior del monitor: "Ojo humano: normal 👁️" */}
        <div
          style={{
            position: "absolute",
            top: 472,
            left: 88,
            backgroundColor: FRIENDLY_COLORS.mint,
            color: "#FFFFFF",
            padding: "14px 28px",
            borderRadius: 999,
            border: "4px solid #FFF9F0",
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            transform: `scale(${interpolate(eyeBadgePop, [0, 1], [0.45, 1])}) rotate(-3deg)`,
            opacity: eyeBadgePop,
            zIndex: 14,
          }}
        >
          Ojo humano: normal 👁️
        </div>

        {/* Monitor limpio de computadora al fondo */}
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 560 + floatA * 0.4,
            transform: `scale(${interpolate(monitorEnter, [0, 1], [0.8, 1])})`,
            opacity: monitorEnter,
            zIndex: 6,
          }}
        >
          <CleanMonitorSvg width={540} darkBorder={true} showMoire={false} />
        </div>

        {/* Celular delante filmando con franjas onduladas */}
        <div
          style={{
            position: "absolute",
            right: 84,
            top: 710 - floatA * 0.5,
            transform: `translateY(${interpolate(phoneEnter, [0, 1], [120, 0])}px) scale(${interpolate(phoneEnter, [0, 1], [0.75, 1])}) rotate(4deg)`,
            opacity: phoneEnter,
            zIndex: 12,
          }}
        >
          <FilmingPhoneSvg width={275} phase={phase} />
        </div>

        {/* Etiqueta del celular: "Cámara: rayas y parpadeo 📱" */}
        <div
          style={{
            position: "absolute",
            left: 72,
            top: 1095,
            backgroundColor: FRIENDLY_COLORS.coral,
            color: "#FFFFFF",
            padding: "16px 28px",
            borderRadius: 999,
            border: "4px solid #FFF9F0",
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            transform: `scale(${interpolate(camBadgePop, [0, 1], [0.45, 1])}) rotate(-2deg)`,
            opacity: camBadgePop,
            zIndex: 16,
          }}
        >
          Cámara: rayas y parpadeo 📱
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
            text="Tu pantalla anda perfecto: el choque ocurre en el sensor"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Por qué salen"
        highlight="rayas raras"
        suffix="al filmar una pantalla?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
