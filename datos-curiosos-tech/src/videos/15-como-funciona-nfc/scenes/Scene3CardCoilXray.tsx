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
import { NfcCardXraySvg } from "../svg/NfcIllustrations";

export const Scene3CardCoilXray: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = COMO_FUNCIONA_NFC_SCENES.scene3CardCoilXray;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Radiografía progresiva de la tarjeta
  const xrayAmount = interpolate(frame, [38, 102], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const antennaBadgePop = spring({
    frame: Math.max(0, frame - 88),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const chipBadgePop = spring({
    frame: Math.max(0, frame - 125),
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
        toScale={1.02}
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
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "34px 36px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Encabezado */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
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
              Radiografía de la tarjeta 🔍
            </span>
            <span
              style={{
                backgroundColor: "#FEF3C7",
                color: "#92400E",
                padding: "8px 22px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              Interior real
            </span>
          </div>

          {/* Tarjeta en radiografía */}
          <NfcCardXraySvg
            width={780}
            xrayAmount={xrayAmount}
            glowPhase={frame * 0.22}
          />

          {/* Badges de Antena en espiral + Sin pila */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                padding: "14px 30px",
                borderRadius: 999,
                border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                transform: `scale(${interpolate(antennaBadgePop, [0, 1], [0.45, 1])})`,
                opacity: antennaBadgePop,
              }}
            >
              Antena en espiral 🌀
            </div>

            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.skyBlue,
                color: "#FFFFFF",
                padding: "14px 30px",
                borderRadius: 999,
                border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                transform: `scale(${interpolate(chipBadgePop, [0, 1], [0.45, 1])})`,
                opacity: chipBadgePop,
              }}
            >
              Sin pila 🔋❌
            </div>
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
            text="El plástico entero es una antena escondida"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Adentro solo hay"
        highlight="cobre y un micro chip"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
