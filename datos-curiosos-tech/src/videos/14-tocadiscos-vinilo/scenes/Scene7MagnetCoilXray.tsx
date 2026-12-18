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
import { TOCADISCOS_VINILO_SCENES } from "../script";
import { MagnetCoilXraySvg } from "../svg/TocadiscosIllustrations";

export const Scene7MagnetCoilXray: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TOCADISCOS_VINILO_SCENES.scene7MagnetCoilXray;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const magnetBadgePop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const coilBadgePop = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const waveBadgePop = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 190),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const wobble = Math.sin(frame * 0.28);
  const wavePhase = frame * 0.24;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={22}
      >
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 58,
            right: 58,
            height: 830,
            borderRadius: 46,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "32px 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Badges descriptivos superiores */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                padding: "12px 24px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
                transform: `scale(${interpolate(magnetBadgePop, [0, 1], [0.45, 1])})`,
                opacity: magnetBadgePop,
              }}
            >
              N / S 🧲
            </div>

            <div
              style={{
                backgroundColor: "#FED7AA",
                color: "#9A3412",
                border: "4px solid #EA580C",
                padding: "10px 24px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
                transform: `scale(${interpolate(coilBadgePop, [0, 1], [0.45, 1])})`,
                opacity: coilBadgePop,
              }}
            >
              Bobina de cobre
            </div>

            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.skyBlue,
                color: "#FFFFFF",
                padding: "12px 24px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
                transform: `scale(${interpolate(waveBadgePop, [0, 1], [0.45, 1])})`,
                opacity: waveBadgePop,
              }}
            >
              Señal ⚡
            </div>
          </div>

          {/* Radiografía animada: aguja -> imán -> bobina -> corriente azul */}
          <MagnetCoilXraySvg
            width={820}
            wobble={wobble}
            wavePhase={wavePhase}
          />

          {/* Nota inferior de la tarjeta */}
          <div
            style={{
              backgroundColor: "#EFF6FF",
              border: `4px solid ${FRIENDLY_COLORS.skyBlue}`,
              borderRadius: 26,
              padding: "14px 28px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 26,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
            }}
          >
            Inducción electromagnética en miniatura 🧲⚡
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
            text="Mover un imán cerca de cobre siempre crea corriente"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Un"
        highlight="micro imán"
        suffix="genera electricidad"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
