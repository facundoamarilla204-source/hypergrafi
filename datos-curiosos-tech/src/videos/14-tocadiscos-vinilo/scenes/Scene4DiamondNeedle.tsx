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
import { TOCADISCOS_VINILO_SCENES } from "../script";
import { IsometricDiamondStylusSvg } from "../svg/TocadiscosIllustrations";

export const Scene4DiamondNeedle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TOCADISCOS_VINILO_SCENES.scene4DiamondNeedle;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const rpmBadgePop = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const tipBadgePop = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Movimiento continuo del surco avanzando + ligera oscilación de la aguja siguiendo el canal en V
  const scrollOffset = frame * 4.5;
  const swayX = Math.sin(frame * 0.24) * 7 + Math.sin(frame * 0.55) * 3;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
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
            padding: "32px 34px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Fila superior con badge 33⅓ RPM */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: "#FFF1F2",
                color: FRIENDLY_COLORS.coral,
                border: `4px solid ${FRIENDLY_COLORS.coral}`,
                padding: "10px 24px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
                transform: `scale(${interpolate(tipBadgePop, [0, 1], [0.5, 1])})`,
                opacity: tipBadgePop,
              }}
            >
              Punta de diamante 💎
            </div>

            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.textNavy,
                color: FRIENDLY_COLORS.yellow,
                padding: "12px 26px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                transform: `scale(${interpolate(rpmBadgePop, [0, 1], [0.45, 1])})`,
                opacity: rpmBadgePop,
              }}
            >
              33⅓ RPM 🔄
            </div>
          </div>

          {/* Corte isométrico 3D de la aguja en el canal en V */}
          <IsometricDiamondStylusSvg
            width={780}
            scrollOffset={scrollOffset}
            swayX={swayX}
          />

          {/* Leyenda de escala fina */}
          <div
            style={{
              backgroundColor: "#F1F5F9",
              color: FRIENDLY_COLORS.textNavy,
              padding: "12px 30px",
              borderRadius: 999,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            Canal en V • ~0,05 mm de ancho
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
            text="Es tan fina que entra en un canal más delgado que un cabello"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="La"
        highlight="aguja de diamante"
        suffix="sigue cada curva"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
