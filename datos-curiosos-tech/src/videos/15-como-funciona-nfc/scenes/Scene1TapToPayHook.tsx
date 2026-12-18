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
import {
  PosnetPhoneTapSvg,
  TransitCardReaderSvg,
} from "../svg/NfcIllustrations";

export const Scene1TapToPayHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = COMO_FUNCIONA_NFC_SCENES.scene1TapToPayHook;

  // Golpe 1 (izquierda): Tarjeta SUBE -> "¡BIP! ✅"
  const leftCardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });
  const subeTap = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const subeApproved = frame >= 62;
  const subeBadgePop = spring({
    frame: Math.max(0, frame - 62),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Golpe 2 (derecha): Celular -> Posnet -> "Pago aprobado • 0.4s ⚡"
  const rightCardEnter = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: FRIENDLY_SPRING.pop,
  });
  const phoneTap = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const posnetApproved = frame >= 152;
  const posnetBadgePop = spring({
    frame: Math.max(0, frame - 152),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 200),
    fps,
    config: FRIENDLY_SPRING.pop,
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
        {/* Dos tarjetas lado a lado para los 2 golpes dinámicos */}
        <div
          style={{
            position: "absolute",
            top: 472,
            left: 50,
            right: 50,
            height: 820,
            display: "flex",
            gap: 24,
          }}
        >
          {/* Golpe 1: Transporte / SUBE */}
          <div
            style={{
              flex: 1,
              borderRadius: 44,
              backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
              border: `6px solid ${subeApproved ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.borderNight}`,
              boxShadow: CARD_SHADOW_DARK,
              padding: "28px 22px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${interpolate(leftCardEnter, [0, 1], [0.84, 1])})`,
              opacity: leftCardEnter,
            }}
          >
            <span
              style={{
                backgroundColor: "#1E293B",
                color: FRIENDLY_COLORS.textCream,
                padding: "10px 24px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              Transporte 🚌
            </span>

            <TransitCardReaderSvg
              width={360}
              tapProgress={subeTap}
              approved={subeApproved}
            />

            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.mint,
                color: "#FFFFFF",
                padding: "14px 28px",
                borderRadius: 999,
                border: "4px solid #FFF9F0",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                transform: `scale(${interpolate(subeBadgePop, [0, 1], [0.4, 1])})`,
                opacity: subeBadgePop,
              }}
            >
              ¡BIP! ✅
            </div>
          </div>

          {/* Golpe 2: Celular + Posnet */}
          <div
            style={{
              flex: 1,
              borderRadius: 44,
              backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
              border: `6px solid ${posnetApproved ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.borderNight}`,
              boxShadow: CARD_SHADOW_DARK,
              padding: "28px 22px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${interpolate(rightCardEnter, [0, 1], [0.84, 1])})`,
              opacity: rightCardEnter,
            }}
          >
            <span
              style={{
                backgroundColor: "#1E293B",
                color: FRIENDLY_COLORS.textCream,
                padding: "10px 24px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              Comercio 💳
            </span>

            <PosnetPhoneTapSvg
              width={360}
              tapProgress={phoneTap}
              approved={posnetApproved}
            />

            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.mint,
                color: "#FFFFFF",
                padding: "14px 22px",
                borderRadius: 999,
                border: "4px solid #FFF9F0",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
                textAlign: "center",
                transform: `scale(${interpolate(posnetBadgePop, [0, 1], [0.4, 1])})`,
                opacity: posnetBadgePop,
              }}
            >
              Pago aprobado • 0.4s ⚡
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
            text="Funciona sin Wi-Fi, sin datos y sin batería en la tarjeta"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo pagás en"
        highlight="medio segundo"
        suffix="sin contacto?"
        accent="emerald"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
