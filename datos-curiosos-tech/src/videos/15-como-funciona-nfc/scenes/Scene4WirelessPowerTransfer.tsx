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
import { WirelessInductionSvg } from "../svg/NfcIllustrations";

export const Scene4WirelessPowerTransfer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    COMO_FUNCIONA_NFC_SCENES.scene4WirelessPowerTransfer;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Nivel de energía recibida por inducción magnética
  const chargeLevel = interpolate(frame, [45, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inductionBadgePop = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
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
            padding: "34px 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Etiqueta superior */}
          <div
            style={{
              backgroundColor: "#EFF6FF",
              color: "#1D4ED8",
              border: `4px solid ${FRIENDLY_COLORS.skyBlue}`,
              padding: "10px 28px",
              borderRadius: 999,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            Como un mini cargador inalámbrico 📡
          </div>

          {/* Diagrama de inducción electromagnética */}
          <WirelessInductionSvg
            width={820}
            wavePhase={frame * 0.04}
            chargeLevel={chargeLevel}
          />

          {/* Badge Inducción magnética ⚡ */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.yellow,
              color: FRIENDLY_COLORS.textNavy,
              padding: "16px 38px",
              borderRadius: 999,
              border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              transform: `scale(${interpolate(inductionBadgePop, [0, 1], [0.45, 1])})`,
              opacity: inductionBadgePop,
            }}
          >
            Inducción magnética ⚡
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
            text="Alimenta el chip sin necesidad de tocarse"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="El lector le manda"
        highlight="energía por el aire"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
