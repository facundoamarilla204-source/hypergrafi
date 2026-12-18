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

export const Scene2NfcFourCmRule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = COMO_FUNCIONA_NFC_SCENES.scene2NfcFourCmRule;

  const badgePop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const rulerEnter = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const farZonePop = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 170),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.2);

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
            padding: "36px 36px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Siglas grandes y amigables NFC */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              color: "#FFFFFF",
              padding: "16px 56px",
              borderRadius: 34,
              border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 82,
              fontWeight: 900,
              letterSpacing: "0.08em",
              transform: `scale(${interpolate(badgePop, [0, 1], [0.45, 1])})`,
              opacity: badgePop,
            }}
          >
            NFC
          </div>

          {/* Diagrama de la regla geométrica < 4 cm */}
          <div
            style={{
              width: "100%",
              transform: `scale(${interpolate(rulerEnter, [0, 1], [0.88, 1])})`,
              opacity: rulerEnter,
            }}
          >
            <svg width={880} height={350} viewBox="0 0 880 350" fill="none">
              {/* Zona activa verde/azul corta (< 4 cm) */}
              <rect
                x="150"
                y="40"
                width="260"
                height="200"
                rx="32"
                fill="#DBEAFE"
                stroke={FRIENDLY_COLORS.skyBlue}
                strokeWidth="5"
                strokeDasharray="12 10"
              />

              {/* Lector a la izquierda */}
              <rect
                x="30"
                y="62"
                width="140"
                height="160"
                rx="26"
                fill={FRIENDLY_COLORS.bgNight}
                stroke={FRIENDLY_COLORS.textNavy}
                strokeWidth="6"
              />
              <text
                x="100"
                y="150"
                textAnchor="middle"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize="26"
                fontWeight="900"
                fill="#FFFFFF"
              >
                Lector
              </text>

              {/* Ondas cortas de campo cercano */}
              <g
                stroke={FRIENDLY_COLORS.skyBlue}
                strokeWidth="7"
                strokeLinecap="round"
                opacity={0.55 + pulse * 0.45}
              >
                <path d="M 196 112 A 36 36 0 0 1 196 172" />
                <path d="M 220 96 A 56 56 0 0 1 220 188" />
                <path d="M 244 82 A 76 76 0 0 1 244 202" />
              </g>

              {/* Tarjeta dentro de los 4 cm */}
              <rect
                x="284"
                y="84"
                width="108"
                height="116"
                rx="20"
                fill={FRIENDLY_COLORS.mint}
                stroke={FRIENDLY_COLORS.textNavy}
                strokeWidth="6"
              />
              <text
                x="338"
                y="150"
                textAnchor="middle"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize="28"
                fontWeight="900"
                fill="#FFFFFF"
              >
                OK ✓
              </text>

              {/* Zona exterior tachada (A 1 metro no llega ❌) */}
              <g opacity={farZonePop}>
                <rect
                  x="448"
                  y="40"
                  width="402"
                  height="200"
                  rx="32"
                  fill="#FEF2F2"
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth="5"
                  strokeDasharray="12 10"
                />
                <line
                  x1="482"
                  y1="72"
                  x2="816"
                  y2="208"
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0.35"
                />
                <line
                  x1="816"
                  y1="72"
                  x2="482"
                  y2="208"
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0.35"
                />
                <text
                  x="649"
                  y="148"
                  textAnchor="middle"
                  fontFamily={BLUEPRINT_FONTS.sans}
                  fontSize="30"
                  fontWeight="900"
                  fill={FRIENDLY_COLORS.coral}
                >
                  A 1 metro no llega ❌
                </text>
              </g>

              {/* Regla geométrica inferior marcando < 4 cm */}
              <line
                x1="170"
                y1="286"
                x2="392"
                y2="286"
                stroke={FRIENDLY_COLORS.textNavy}
                strokeWidth="7"
                strokeLinecap="round"
              />
              <line x1="170" y1="266" x2="170" y2="306" stroke={FRIENDLY_COLORS.textNavy} strokeWidth="7" strokeLinecap="round" />
              <line x1="392" y1="266" x2="392" y2="306" stroke={FRIENDLY_COLORS.textNavy} strokeWidth="7" strokeLinecap="round" />
              <rect
                x="208"
                y="258"
                width="148"
                height="56"
                rx="18"
                fill={FRIENDLY_COLORS.yellow}
                stroke={FRIENDLY_COLORS.textNavy}
                strokeWidth="5"
              />
              <text
                x="282"
                y="296"
                textAnchor="middle"
                fontFamily={BLUEPRINT_FONTS.sans}
                fontSize="28"
                fontWeight="900"
                fill={FRIENDLY_COLORS.textNavy}
              >
                {"< 4 cm 📏"}
              </text>
            </svg>
          </div>

          {/* Nota de alcance corto */}
          <div
            style={{
              backgroundColor: "#EFF6FF",
              border: `4px solid ${FRIENDLY_COLORS.skyBlue}`,
              borderRadius: 999,
              padding: "12px 32px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 27,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
            }}
          >
            Solo se conecta cuando los acercás casi pegados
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
            text="Near Field Communication (Comunicación de Campo Cercano)"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Usa"
        highlight="NFC"
        suffix=": conexión a menos de 4 cm"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
