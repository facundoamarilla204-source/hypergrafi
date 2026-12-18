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

export const Scene6EncryptedOneTimeCode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    COMO_FUNCIONA_NFC_SCENES.scene6EncryptedOneTimeCode;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const codeSendProgress = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const lockPop = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const oldCodePop = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const waveShift = ((frame * 0.04) % 1) * 38;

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
            padding: "36px 34px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Diagrama: Tarjeta (der) devuelve onda verde con candado hacia Posnet (izq) */}
          <svg width={820} height={380} viewBox="0 0 820 380" fill="none">
            {/* Posnet recibiendo a la izquierda */}
            <rect
              x="24"
              y="60"
              width="190"
              height="256"
              rx="32"
              fill={FRIENDLY_COLORS.bgNight}
              stroke={FRIENDLY_COLORS.textNavy}
              strokeWidth="7"
            />
            <rect
              x="46"
              y="84"
              width="146"
              height="108"
              rx="18"
              fill={FRIENDLY_COLORS.mint}
              stroke="#FFF9F0"
              strokeWidth="4"
            />
            <path
              d="M 96 138 L 114 156 L 146 122"
              stroke="#FFFFFF"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={codeSendProgress}
            />
            <text
              x="119"
              y="264"
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize="26"
              fontWeight="900"
              fill="#CBD5E1"
            >
              POSNET
            </text>

            {/* Ondas verdes regresando desde la tarjeta al posnet */}
            {[0, 1, 2].map((i) => {
              const x = 515 - i * 56 - waveShift;
              return (
                <path
                  key={i}
                  d={`M ${x} 118 Q ${x - 28} 188 ${x} 258`}
                  stroke={FRIENDLY_COLORS.mint}
                  strokeWidth="9"
                  strokeLinecap="round"
                  opacity={codeSendProgress * (0.45 + i * 0.2)}
                />
              );
            })}

            {/* Tarjeta enviando el código a la derecha */}
            <rect
              x="570"
              y="84"
              width="226"
              height="208"
              rx="30"
              fill={FRIENDLY_COLORS.skyBlue}
              stroke={FRIENDLY_COLORS.textNavy}
              strokeWidth="7"
            />
            <rect
              x="604"
              y="134"
              width="66"
              height="52"
              rx="12"
              fill={FRIENDLY_COLORS.yellow}
              stroke={FRIENDLY_COLORS.textNavy}
              strokeWidth="5"
            />
            <text
              x="683"
              y="246"
              textAnchor="middle"
              fontFamily={BLUEPRINT_FONTS.sans}
              fontSize="26"
              fontWeight="900"
              fill="#FFFFFF"
            >
              CHIP NFC
            </text>
          </svg>

          {/* Píldora verde con el código actual "Código #9A4F 🔒" */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.mint,
              color: "#FFFFFF",
              padding: "18px 42px",
              borderRadius: 999,
              border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              transform: `scale(${interpolate(lockPop, [0, 1], [0.45, 1])})`,
              opacity: lockPop,
            }}
          >
            Código #9A4F 🔒
          </div>

          {/* Tarjeta inferior mostrando el código anterior vencido y tachado */}
          <div
            style={{
              width: "100%",
              backgroundColor: "#FEF2F2",
              border: `5px solid ${FRIENDLY_COLORS.coral}`,
              borderRadius: 30,
              padding: "20px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `translateY(${interpolate(oldCodePop, [0, 1], [28, 0])}px) scale(${interpolate(oldCodePop, [0, 1], [0.85, 1])})`,
              opacity: oldCodePop,
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Código anterior (vencido):
            </span>
            <span
              style={{
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                padding: "10px 26px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                textDecoration: "line-through",
              }}
            >
              #8B1C ❌
            </span>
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
            text="Evita que puedan copiar la señal en el aire"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Envía un"
        highlight="código secreto"
        suffix="que cambia siempre"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
