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
import { StereoVGrooveSvg } from "../svg/TocadiscosIllustrations";

export const Scene8StereoGrooveWalls: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TOCADISCOS_VINILO_SCENES.scene8StereoGrooveWalls;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const leftBadgePop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const rightBadgePop = spring({
    frame: Math.max(0, frame - 86),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Pulsos independientes en cada pared (estéreo L y R)
  const leftPulse = 0.5 + 0.5 * Math.sin(frame * 0.24);
  const rightPulse = 0.5 + 0.5 * Math.sin(frame * 0.34 + 1.8);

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
            borderRadius: 46,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "32px 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Badges de Canal Izquierdo L y Canal Derecho R */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div
              style={{
                flex: 1,
                textAlign: "center",
                backgroundColor: FRIENDLY_COLORS.skyBlue,
                color: "#FFFFFF",
                padding: "14px 20px",
                borderRadius: 28,
                border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 27,
                fontWeight: 900,
                transform: `scale(${interpolate(leftBadgePop, [0, 1], [0.45, 1]) * (1 + leftPulse * 0.03)})`,
                opacity: leftBadgePop,
              }}
            >
              Canal Izquierdo L 🎧
            </div>

            <div
              style={{
                flex: 1,
                textAlign: "center",
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                padding: "14px 20px",
                borderRadius: 28,
                border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 27,
                fontWeight: 900,
                transform: `scale(${interpolate(rightBadgePop, [0, 1], [0.45, 1]) * (1 + rightPulse * 0.03)})`,
                opacity: rightBadgePop,
              }}
            >
              Canal Derecho R 🎧
            </div>
          </div>

          {/* Corte en V del surco a 45° con paredes iluminadas */}
          <StereoVGrooveSvg
            width={790}
            leftPulse={leftPulse}
            rightPulse={rightPulse}
          />

          {/* Resumen de los 2 canales en 1 surco */}
          <div
            style={{
              backgroundColor: "#F1F5F9",
              color: FRIENDLY_COLORS.textNavy,
              padding: "12px 30px",
              borderRadius: 999,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            2 canales independientes en 1 solo surco en V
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
            text="Una sola aguja lee dos pistas independientes al mismo tiempo"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Dos paredes ="
        highlight="sonido estéreo"
        suffix="real"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
