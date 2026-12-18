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
import { COMO_FUNCIONA_NFC_SCENES } from "../script";
import { MicroChipWakeSvg } from "../svg/NfcIllustrations";

export const Scene5ChipWakeUp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = COMO_FUNCIONA_NFC_SCENES.scene5ChipWakeUp;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // El chip despierta en el frame 85 al recibir el pulso
  const awakeProgress = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const isAwake = frame >= 85;

  const stateBadgePop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 170),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.024}
        slideInX={-22}
      >
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 58,
            right: 58,
            height: 830,
            borderRadius: 46,
            backgroundColor: isAwake ? "#ECFDF5" : FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${isAwake ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "36px 36px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Indicador de transición Reposo -> Activo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                backgroundColor: isAwake ? "#E2E8F0" : FRIENDLY_COLORS.textNavy,
                color: isAwake ? "#64748B" : "#FFFFFF",
                padding: "12px 28px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
              }}
            >
              Reposo 💤
            </div>

            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 36,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              ➔
            </span>

            <div
              style={{
                backgroundColor: isAwake ? FRIENDLY_COLORS.mint : "#E2E8F0",
                color: isAwake ? "#FFFFFF" : "#64748B",
                padding: "12px 30px",
                borderRadius: 999,
                border: isAwake
                  ? `4px solid ${FRIENDLY_COLORS.textNavy}`
                  : "4px solid transparent",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                transform: `scale(${isAwake ? interpolate(stateBadgePop, [0, 1], [0.7, 1.06]) : 1})`,
              }}
            >
              ¡Activo! ⚡
            </div>
          </div>

          {/* Zoom al micro chip */}
          <MicroChipWakeSvg
            width={500}
            awakeProgress={awakeProgress}
            pulsePhase={frame * 0.25}
          />

          {/* Dato de velocidad */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              border: `4px solid ${isAwake ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.borderSoft}`,
              borderRadius: 999,
              padding: "12px 32px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
            }}
          >
            Arranca en menos de 0,05 segundos ⏱️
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
            text="Tiene energía justa para hacer una sola operación"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="El chip"
        highlight="despierta"
        suffix="en milésimas de segundo"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
