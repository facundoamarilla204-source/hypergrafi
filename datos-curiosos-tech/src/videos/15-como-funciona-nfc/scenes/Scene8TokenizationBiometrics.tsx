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

export const Scene8TokenizationBiometrics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    COMO_FUNCIONA_NFC_SCENES.scene8TokenizationBiometrics;

  const step1Pop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const authCheckPop = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });
  const isAuthorized = frame >= 60;

  const step2Pop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const tokenPop = spring({
    frame: Math.max(0, frame - 145),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 190),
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
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 28,
          }}
        >
          {/* PASO 1 (Arriba): Huella / Face ID desbloqueando */}
          <div
            style={{
              height: 315,
              borderRadius: 42,
              backgroundColor: isAuthorized
                ? "#ECFDF5"
                : FRIENDLY_COLORS.surfaceWhite,
              border: `6px solid ${isAuthorized ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "26px 38px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 32,
              transform: `scale(${interpolate(step1Pop, [0, 1], [0.85, 1])})`,
              opacity: step1Pop,
            }}
          >
            {/* Ícono SVG limpio de Huella / Face ID */}
            <svg width={180} height={180} viewBox="0 0 180 180" fill="none">
              <circle
                cx="90"
                cy="90"
                r="78"
                fill={isAuthorized ? FRIENDLY_COLORS.mint : "#FEF2F2"}
                stroke={FRIENDLY_COLORS.textNavy}
                strokeWidth="7"
              />
              {isAuthorized ? (
                <path
                  d="M 54 92 L 78 116 L 128 66"
                  stroke="#FFFFFF"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <g
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth="8"
                  strokeLinecap="round"
                >
                  <path d="M 60 112 C 56 80 68 54 90 54 C 112 54 124 80 120 112" />
                  <path d="M 74 118 C 72 90 78 72 90 72 C 102 72 108 90 106 118" />
                  <path d="M 90 88 V 124" />
                </g>
              )}
            </svg>

            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: isAuthorized
                    ? FRIENDLY_COLORS.mint
                    : FRIENDLY_COLORS.coral,
                  color: "#FFFFFF",
                  padding: "10px 26px",
                  borderRadius: 999,
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 28,
                  fontWeight: 900,
                  transform: `scale(${isAuthorized ? interpolate(authCheckPop, [0, 1], [0.7, 1]) : 1})`,
                }}
              >
                Autorizado por vos 👆
              </span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 800,
                  lineHeight: 1.24,
                  color: FRIENDLY_COLORS.textNavy,
                }}
              >
                Huella digital o Face ID antes de habilitar el chip
              </span>
            </div>
          </div>

          {/* PASO 2 (Abajo): Tarjeta real -> Token virtual */}
          <div
            style={{
              flex: 1,
              borderRadius: 42,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "30px 36px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${interpolate(step2Pop, [0, 1], [0.85, 1])})`,
              opacity: step2Pop,
            }}
          >
            {/* Tarjeta real guardada */}
            <div
              style={{
                width: "100%",
                backgroundColor: "#F1F5F9",
                border: "4px solid #CBD5E1",
                borderRadius: 26,
                padding: "20px 30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 26,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textMuted,
                }}
              >
                Tarjeta real (oculta 🔒)
              </span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textNavy,
                  letterSpacing: "0.06em",
                }}
              >
                4517 •••• 8821
              </span>
            </div>

            {/* Flecha de transformación */}
            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 36,
                fontWeight: 900,
                color: FRIENDLY_COLORS.coral,
                lineHeight: 0.8,
              }}
            >
              ↓ Tokenización ↓
            </div>

            {/* Token virtual saliendo al posnet */}
            <div
              style={{
                width: "100%",
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
                borderRadius: 28,
                padding: "24px 30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${interpolate(tokenPop, [0, 1], [0.55, 1])})`,
                opacity: tokenPop,
              }}
            >
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 900,
                }}
              >
                Token virtual: 9901 •••• 3310 🎟️
              </span>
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
            text="Si perdés el celular, nadie puede pagar sin tu cara o huella"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Usa un"
        highlight="número virtual"
        suffix="y tu huella"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
