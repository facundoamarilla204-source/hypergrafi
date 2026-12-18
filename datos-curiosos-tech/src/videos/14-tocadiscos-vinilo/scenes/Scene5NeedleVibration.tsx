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
import { TopDownGrooveVibrationSvg } from "../svg/TocadiscosIllustrations";

export const Scene5NeedleVibration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TOCADISCOS_VINILO_SCENES.scene5NeedleVibration;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const freqBadgePop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const instrumentsPop = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Surco pasando rápido + aguja siguiendo exactamente el centro en yNorm = 0.5
  const phase = frame * 0.28;
  const needleX =
    360 +
    Math.sin(0.5 * Math.PI * 5 + phase) * 48 +
    Math.sin(0.5 * Math.PI * 10 + phase * 1.3) * 14;

  const guitarVibe = Math.sin(frame * 0.9) * 5;
  const voiceVibe = Math.cos(frame * 0.85) * 5;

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
            padding: "32px 34px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Badge de frecuencia de vibración */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              color: "#FFFFFF",
              padding: "14px 32px",
              borderRadius: 999,
              border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
              transform: `scale(${interpolate(freqBadgePop, [0, 1], [0.45, 1])})`,
              opacity: freqBadgePop,
            }}
          >
            20 a 20.000 vibraciones/seg ⚡
          </div>

          {/* Vista superior del surco ondulado y la aguja vibrando */}
          <TopDownGrooveVibrationSvg
            width={780}
            phase={phase}
            needleX={needleX}
          />

          {/* Íconos de guitarra y voz vibrando suavemente */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
              transform: `scale(${interpolate(instrumentsPop, [0, 1], [0.55, 1])})`,
              opacity: instrumentsPop,
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: "#FFFBEB",
                border: `5px solid ${FRIENDLY_COLORS.yellow}`,
                borderRadius: 28,
                padding: "18px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                transform: `translateX(${guitarVibe}px)`,
              }}
            >
              <span style={{ fontSize: 44 }}>🎸</span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 28,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textNavy,
                }}
              >
                Guitarra
              </span>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: "#EFF6FF",
                border: `5px solid ${FRIENDLY_COLORS.skyBlue}`,
                borderRadius: 28,
                padding: "18px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                transform: `translateX(${voiceVibe}px)`,
              }}
            >
              <span style={{ fontSize: 44 }}>🎤</span>
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 28,
                  fontWeight: 900,
                  color: FRIENDLY_COLORS.textNavy,
                }}
              >
                Voz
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
            text="Si acercás el oído sin parlantes, ya se escucha bajito"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="La aguja"
        highlight="vibra"
        suffix="al chocar con las paredes"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
