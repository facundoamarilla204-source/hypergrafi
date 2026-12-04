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
import { CORRECTOR_TECLADO_SCENES } from "../script";

export const Scene5InstantMatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CORRECTOR_TECLADO_SCENES.scene5InstantMatch;

  const pieceLeftEnter = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const pieceRightEnter = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Encaje de las dos piezas en el centro (frames 80..135)
  const lockTogether = spring({
    frame: Math.max(0, frame - 80),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const resultBadgePop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const sentMsgPop = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 250),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const leftShift = interpolate(lockTogether, [0, 1], [-46, 0]);
  const rightShift = interpolate(lockTogether, [0, 1], [46, 0]);

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={-18}
      >
        {/* Diagrama de dos piezas redondeadas encajando en el centro */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 68,
            right: 68,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            zIndex: 10,
          }}
        >
          {/* Fila de las 2 piezas encajando */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              width: "100%",
            }}
          >
            {/* Pieza 1: Distancia de teclas 📍 */}
            <div
              style={{
                flex: 1,
                backgroundColor: "#DBEAFE",
                borderRadius: 34,
                border: `5px solid ${FRIENDLY_COLORS.skyBlue}`,
                boxShadow: CARD_SHADOW_LIGHT,
                padding: "34px 24px",
                textAlign: "center",
                transform: `translateX(${leftShift}px) scale(${interpolate(pieceLeftEnter, [0, 1], [0.6, 1])})`,
                opacity: pieceLeftEnter,
              }}
            >
              <div
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 33,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textNavy,
                  lineHeight: 1.25,
                }}
              >
                Distancia de teclas 📍
              </div>
            </div>

            {/* Signo + */}
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: "50%",
                backgroundColor: FRIENDLY_COLORS.yellow,
                border: "4px solid #1E293B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
                flexShrink: 0,
                transform: `scale(${interpolate(lockTogether, [0, 1], [0.5, 1])})`,
              }}
            >
              +
            </div>

            {/* Pieza 2: Contexto de frase 🧠 */}
            <div
              style={{
                flex: 1,
                backgroundColor: "#FFF1ED",
                borderRadius: 34,
                border: `5px solid ${FRIENDLY_COLORS.coral}`,
                boxShadow: CARD_SHADOW_LIGHT,
                padding: "34px 24px",
                textAlign: "center",
                transform: `translateX(${rightShift}px) scale(${interpolate(pieceRightEnter, [0, 1], [0.6, 1])})`,
                opacity: pieceRightEnter,
              }}
            >
              <div
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 33,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textNavy,
                  lineHeight: 1.25,
                }}
              >
                Contexto de frase 🧠
              </div>
            </div>
          </div>

          {/* Flecha hacia abajo + Resultado "Corrección exacta ⚡" */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.mint,
              borderRadius: 999,
              border: "5px solid #1E293B",
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "20px 46px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              color: "#FFFFFF",
              transform: `scale(${interpolate(resultBadgePop, [0, 1], [0.45, 1])})`,
              opacity: resultBadgePop,
            }}
          >
            = Corrección exacta ⚡
          </div>

          {/* Mensaje limpio enviado debajo sin errores */}
          <div
            style={{
              marginTop: 14,
              width: "100%",
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 38,
              border: "5px solid #1E293B",
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "30px 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `translateY(${interpolate(sentMsgPop, [0, 1], [28, 0])}px) scale(${interpolate(sentMsgPop, [0, 1], [0.85, 1])})`,
              opacity: sentMsgPop,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                  color: FRIENDLY_COLORS.mint,
                }}
              >
                MENSAJE ENVIADO SIN ERRORES
              </span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 34,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textNavy,
                }}
              >
                “¡Hola! Vamos a tomar un café ☕”
              </span>
            </div>

            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                backgroundColor: FRIENDLY_COLORS.mint,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 34,
                color: "#FFFFFF",
                flexShrink: 0,
              }}
            >
              ✓✓
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 1355,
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
            text="Y además aprende las palabras que más usás vos"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Cruza"
        highlight="posición + sentido"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
