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
import { COMO_FUNCIONA_NFC_SCENES } from "../script";
import { WalletDevicesSvg } from "../svg/NfcIllustrations";

export const Scene7PhoneWatchWallet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = COMO_FUNCIONA_NFC_SCENES.scene7PhoneWatchWallet;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const walletBadgePop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const shieldBadgePop = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.24);

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        <div
          style={{
            position: "absolute",
            top: 468,
            left: 58,
            right: 58,
            height: 830,
            borderRadius: 48,
            backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
            border: `6px solid ${FRIENDLY_COLORS.borderNight}`,
            boxShadow: CARD_SHADOW_DARK,
            padding: "36px 34px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Badge Apple Pay / Google Wallet */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.bgNight,
              color: FRIENDLY_COLORS.textCream,
              padding: "14px 34px",
              borderRadius: 999,
              border: `4px solid ${FRIENDLY_COLORS.yellow}`,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
              transform: `scale(${interpolate(walletBadgePop, [0, 1], [0.45, 1])})`,
              opacity: walletBadgePop,
            }}
          >
            Apple Pay / Google Wallet 📱⌚
          </div>

          {/* Celular y Smartwatch redondeados */}
          <WalletDevicesSvg width={740} pulse={pulse} />

          {/* Insignia "Nunca envía tu tarjeta real 🛡️" */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.mint,
              color: "#FFFFFF",
              padding: "16px 36px",
              borderRadius: 999,
              border: "5px solid #FFF9F0",
              boxShadow: CARD_SHADOW_DARK,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              transform: `scale(${interpolate(shieldBadgePop, [0, 1], [0.45, 1])})`,
              opacity: shieldBadgePop,
            }}
          >
            Nunca envía tu tarjeta real 🛡️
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
            text="El comercio jamás ve los 16 números de tu plástico"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Y si pagás con el"
        highlight="celular o reloj"
        suffix="?"
        accent="yellow"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
