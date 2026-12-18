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

const SUMMARY_ITEMS = [
  {
    text: "1. Sin internet ni batería ⚡",
    sub: "El lector energiza el chip en el acto",
    delay: 22,
  },
  {
    text: "2. Código cifrado único 🔒",
    sub: "Cambia en cada pago para evitar copias",
    delay: 88,
  },
  {
    text: "3. Solo funciona a < 4 cm (nadie te cobra al pasar) ✅",
    sub: "El campo magnético no llega lejos",
    delay: 154,
  },
] as const;

export const Scene9FastAndSafeSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = COMO_FUNCIONA_NFC_SCENES.scene9FastAndSafeSummary;

  const cardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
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
            padding: "40px 36px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 24,
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {SUMMARY_ITEMS.map((item) => {
            const pop = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: FRIENDLY_SPRING.bouncy,
            });
            return (
              <div
                key={item.text}
                style={{
                  flex: 1,
                  borderRadius: 34,
                  backgroundColor: "#ECFDF5",
                  border: `5px solid ${FRIENDLY_COLORS.mint}`,
                  padding: "24px 30px",
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  transform: `translateY(${interpolate(pop, [0, 1], [32, 0])}px) scale(${interpolate(pop, [0, 1], [0.85, 1])})`,
                  opacity: pop,
                }}
              >
                {/* Check verde menta */}
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    backgroundColor: FRIENDLY_COLORS.mint,
                    border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width={38} height={38} viewBox="0 0 38 38" fill="none">
                    <path
                      d="M 8 20 L 16 28 L 30 12"
                      stroke="#FFFFFF"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: BLUEPRINT_FONTS.sans,
                      fontSize: 32,
                      fontWeight: 900,
                      lineHeight: 1.18,
                      color: FRIENDLY_COLORS.textNavy,
                    }}
                  >
                    {item.text}
                  </span>
                  <span
                    style={{
                      fontFamily: BLUEPRINT_FONTS.sans,
                      fontSize: 24,
                      fontWeight: 700,
                      color: FRIENDLY_COLORS.textMuted,
                    }}
                  >
                    {item.sub}
                  </span>
                </div>
              </div>
            );
          })}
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
            text="La misma tecnología abre puertas y valida boletos"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Por qué es"
        highlight="tan rápido y seguro"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
