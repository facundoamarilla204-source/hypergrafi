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

export const Scene4SentenceContext: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CORRECTOR_TECLADO_SCENES.scene4SentenceContext;

  const sentenceEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const option1Pop = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const option2Pop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Selección de la opción correcta ("café ☕ (88%)") en el frame 185
  const selectWin = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 240),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const isSelected = selectWin > 0.4;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Tarjeta superior con la oración y la palabra mal escrita "cafr" */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 68,
            right: 68,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            borderRadius: 42,
            border: "6px solid #1E293B",
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "38px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            transform: `scale(${interpolate(sentenceEnter, [0, 1], [0.85, 1])})`,
            opacity: sentenceEnter,
            zIndex: 8,
          }}
        >
          <span
            style={{
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
              textAlign: "center",
              lineHeight: 1.25,
            }}
          >
            “Vamos a tomar un{" "}
            <span
              style={{
                display: "inline-block",
                padding: "4px 20px",
                borderRadius: 18,
                backgroundColor: isSelected ? "#ECFDF5" : "#FFF1ED",
                color: isSelected ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.coral,
                border: `4px solid ${isSelected ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.coral}`,
              }}
            >
              {isSelected ? "café" : "___"}
            </span>
            ”
          </span>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              backgroundColor: "#FFF1ED",
              borderRadius: 999,
              padding: "10px 26px",
              border: `3px solid ${FRIENDLY_COLORS.coral}`,
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                color: FRIENDLY_COLORS.textMuted,
              }}
            >
              Escribiste:
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: FRIENDLY_COLORS.coral,
              }}
            >
              “cafr”
            </span>
          </div>
        </div>

        {/* Comparación de dos opciones en tarjetas redondeadas */}
        <div
          style={{
            position: "absolute",
            top: 810,
            left: 68,
            right: 68,
            display: "flex",
            flexDirection: "column",
            gap: 26,
            zIndex: 12,
          }}
        >
          {/* Opción 1: carro 🚗 (12%) en gris suave */}
          <div
            style={{
              backgroundColor: "#F1F5F9",
              borderRadius: 34,
              border: "4px solid #CBD5E1",
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "28px 38px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${interpolate(option1Pop, [0, 1], [0.7, 1])})`,
              opacity: option1Pop * (isSelected ? 0.58 : 1),
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textMuted,
              }}
            >
              carro 🚗
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 34,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textMuted,
                backgroundColor: "#E2E8F0",
                padding: "10px 24px",
                borderRadius: 999,
              }}
            >
              12%
            </span>
          </div>

          {/* Opción 2: café ☕ (88%) resaltada en verde menta (#10B981) */}
          <div
            style={{
              backgroundColor: isSelected ? "#ECFDF5" : FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 34,
              border: `6px solid ${FRIENDLY_COLORS.mint}`,
              boxShadow: CARD_SHADOW_LIGHT,
              padding: "30px 38px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${interpolate(option2Pop, [0, 1], [0.7, 1]) * (isSelected ? 1.03 : 1)})`,
              opacity: option2Pop,
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 42,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              café ☕
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 36,
                fontWeight: 900,
                color: "#FFFFFF",
                backgroundColor: FRIENDLY_COLORS.mint,
                padding: "10px 26px",
                borderRadius: 999,
              }}
            >
              88% ✅
            </span>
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
            text="Analiza las palabras anteriores para elegir la más lógica"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Lee el"
        highlight="contexto"
        suffix="de tu frase"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
