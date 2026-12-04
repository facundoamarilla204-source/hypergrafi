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
import { SHAZAM_CANCIONES_SCENES } from "../script";
import { ShazamPhoneSvg } from "../svg/ShazamIllustrations";

export const Scene1NoisyBarMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SHAZAM_CANCIONES_SCENES.scene1NoisyBarMystery;

  const phoneEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bubble1Pop = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bubble2Pop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bubble3Pop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const foundPop = spring({
    frame: Math.max(0, frame - 270),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 345),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const pulseScale = 1 + Math.sin(frame * 0.14) * 0.1;
  const floatA = Math.sin(frame * 0.06) * 8;
  const floatB = Math.cos(frame * 0.07) * 8;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Tarjeta verde arriba: "¡Canción encontrada! ✅" */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(foundPop, [0, 1], [0.45, 1])}) translateY(${interpolate(foundPop, [0, 1], [24, 0])}px)`,
            opacity: foundPop,
            zIndex: 16,
          }}
        >
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.mint,
              color: "#FFFFFF",
              padding: "16px 34px",
              borderRadius: 999,
              border: "4px solid #FFF9F0",
              boxShadow: CARD_SHADOW_DARK,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
            }}
          >
            ¡Canción encontrada! ✅
          </div>
        </div>

        {/* Celular redondeado en el centro */}
        <div
          style={{
            position: "absolute",
            left: 540 - 145,
            top: 590 + floatA * 0.4,
            transform: `scale(${interpolate(phoneEnter, [0, 1], [0.76, 1])})`,
            opacity: phoneEnter,
            zIndex: 8,
          }}
        >
          <ShazamPhoneSvg width={290} pulseScale={pulseScale} />
          {/* Etiqueta dentro del celular */}
          <div
            style={{
              position: "absolute",
              bottom: 66,
              left: 26,
              right: 26,
              textAlign: "center",
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              color: "#FFFFFF",
              padding: "10px 14px",
              borderRadius: 999,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 22,
              fontWeight: 900,
            }}
          >
            Escuchando... 3s 🎵
          </div>
        </div>

        {/* Burbujas suaves de ruido alrededor */}
        <div
          style={{
            position: "absolute",
            left: 72,
            top: 660 + floatA,
            backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
            color: FRIENDLY_COLORS.textCream,
            padding: "16px 26px",
            borderRadius: 28,
            border: `4px solid ${FRIENDLY_COLORS.borderNight}`,
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 30,
            fontWeight: 800,
            transform: `scale(${interpolate(bubble1Pop, [0, 1], [0.4, 1])}) rotate(-5deg)`,
            opacity: bubble1Pop,
            zIndex: 12,
          }}
        >
          Charlas 💬
        </div>

        <div
          style={{
            position: "absolute",
            right: 72,
            top: 720 + floatB,
            backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
            color: FRIENDLY_COLORS.textCream,
            padding: "16px 26px",
            borderRadius: 28,
            border: `4px solid ${FRIENDLY_COLORS.borderNight}`,
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 30,
            fontWeight: 800,
            transform: `scale(${interpolate(bubble2Pop, [0, 1], [0.4, 1])}) rotate(5deg)`,
            opacity: bubble2Pop,
            zIndex: 12,
          }}
        >
          Vasos 🥂
        </div>

        <div
          style={{
            position: "absolute",
            left: 84,
            top: 995 - floatB * 0.8,
            backgroundColor: FRIENDLY_COLORS.coral,
            color: "#FFFFFF",
            padding: "16px 28px",
            borderRadius: 28,
            border: "4px solid #FFF9F0",
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 30,
            fontWeight: 900,
            transform: `scale(${interpolate(bubble3Pop, [0, 1], [0.4, 1])}) rotate(3deg)`,
            opacity: bubble3Pop,
            zIndex: 12,
          }}
        >
          Música 🎶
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
            text="Lo logra incluso si el volumen está bajo"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo adivina"
        highlight="Shazam"
        suffix="una canción entre tanto ruido?"
        accent="blue"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
