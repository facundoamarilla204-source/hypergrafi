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
import { RAYAS_PANTALLA_SCENES } from "../script";
import { CleanMonitorSvg } from "../svg/PantallaIllustrations";

export const Scene5MoireFixTrick: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = RAYAS_PANTALLA_SCENES.scene5MoireFixTrick;

  const cardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badCardPop = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const goodCardPop = spring({
    frame: Math.max(0, frame - 92),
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
        toScale={1.018}
        slideInX={22}
      >
        {/* Tarjeta principal con nombre "Efecto Muaré ✨" y comparación */}
        <div
          style={{
            position: "absolute",
            top: 468,
            left: 68,
            right: 68,
            height: 715,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
          }}
        >
          {/* Título badge dentro de la tarjeta */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                backgroundColor: "#ECFDF5",
                color: "#065F46",
                padding: "12px 32px",
                borderRadius: 999,
                border: `4px solid ${FRIENDLY_COLORS.mint}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
              }}
            >
              Efecto Muaré ✨
            </div>
          </div>

          {/* Comparación en 2 bloques */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 22,
              flex: 1,
              marginTop: 22,
            }}
          >
            {/* Izquierda: De frente y cerca ❌ (con rayas) */}
            <div
              style={{
                borderRadius: 30,
                backgroundColor: "#FFF1F2",
                border: `4.5px solid ${FRIENDLY_COLORS.coral}`,
                padding: "22px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${interpolate(badCardPop, [0, 1], [0.75, 1])})`,
                opacity: badCardPop,
              }}
            >
              <div
                style={{
                  backgroundColor: FRIENDLY_COLORS.coral,
                  color: "#FFFFFF",
                  padding: "10px 20px",
                  borderRadius: 999,
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 24,
                  fontWeight: 900,
                  textAlign: "center",
                }}
              >
                De frente y cerca ❌
              </div>

              <div style={{ margin: "12px 0" }}>
                <CleanMonitorSvg
                  width={310}
                  darkBorder={false}
                  showMoire={true}
                  moirePhase={frame * 0.14}
                />
              </div>

              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#9F1239",
                  textAlign: "center",
                }}
              >
                Rayas y ondas visibles
              </span>
            </div>

            {/* Derecha: Cambiando el ángulo o alejándote ✅ (nítida y limpia) */}
            <div
              style={{
                borderRadius: 30,
                backgroundColor: "#ECFDF5",
                border: `4.5px solid ${FRIENDLY_COLORS.mint}`,
                padding: "22px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${interpolate(goodCardPop, [0, 1], [0.75, 1])})`,
                opacity: goodCardPop,
              }}
            >
              <div
                style={{
                  backgroundColor: FRIENDLY_COLORS.mint,
                  color: "#FFFFFF",
                  padding: "10px 18px",
                  borderRadius: 999,
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 900,
                  textAlign: "center",
                  lineHeight: 1.2,
                }}
              >
                Cambiando el ángulo o alejándote ✅
              </div>

              <div
                style={{
                  margin: "12px 0",
                  transform: "perspective(500px) rotateY(-12deg) scale(0.95)",
                }}
              >
                <CleanMonitorSvg
                  width={310}
                  darkBorder={false}
                  showMoire={false}
                />
              </div>

              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#065F46",
                  textAlign: "center",
                }}
              >
                Imagen nítida y limpia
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
            text="Mover apenas el ángulo del celular rompe el patrón"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Se llama"
        highlight="efecto muaré"
        suffix="(y tiene truco)"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
