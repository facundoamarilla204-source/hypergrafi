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
import { ALARMA_ROPA_SCENES } from "../script";
import {
  FriendlyBellSvg,
  RigidSecurityTagSvg,
} from "../svg/AlarmaIllustrations";

export const Scene2RigidTagXray: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ALARMA_ROPA_SCENES.scene2RigidTagXray;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Apertura de radiografía suave entre frames 45 y 110
  const xrayAmount = interpolate(frame, [45, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stripBadgePop = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bellCardPop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 240),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bellSwing = Math.sin(frame * 0.22) * 11;
  const microVibe = xrayAmount > 0.7 ? Math.sin(frame * 0.55) * 2.2 : 0;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Tarjeta superior: Radiografía del broche rígido */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 66,
            right: 66,
            height: 445,
            borderRadius: 42,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "26px 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.85, 1])})`,
            opacity: cardEnter,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Radiografía del broche
            </span>
            <span
              style={{
                backgroundColor: "#DBEAFE",
                color: "#1E40AF",
                padding: "8px 20px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 22,
                fontWeight: 900,
              }}
            >
              Acustomagnético
            </span>
          </div>

          <RigidSecurityTagSvg
            width={430}
            xrayAmount={xrayAmount}
            vibrateOffset={microVibe}
          />

          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              color: "#FFFFFF",
              padding: "12px 28px",
              borderRadius: 999,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 26,
              fontWeight: 900,
              transform: `scale(${interpolate(stripBadgePop, [0, 1], [0.5, 1])})`,
              opacity: stripBadgePop,
            }}
          >
            Tiras metálicas • Sin batería 🔋❌
          </div>
        </div>

        {/* Tarjeta inferior: Comparación visual con una campana amarilla */}
        <div
          style={{
            position: "absolute",
            top: 948,
            left: 66,
            right: 66,
            height: 350,
            borderRadius: 42,
            backgroundColor: "#FFFBEB",
            border: `6px solid ${FRIENDLY_COLORS.yellow}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "24px 36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 28,
            transform: `translateY(${interpolate(bellCardPop, [0, 1], [40, 0])}px) scale(${interpolate(bellCardPop, [0, 1], [0.86, 1])})`,
            opacity: bellCardPop,
          }}
        >
          <div style={{ flexShrink: 0 }}>
            <FriendlyBellSvg size={190} ringAngle={bellSwing} />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              flex: 1,
            }}
          >
            <span
              style={{
                display: "inline-block",
                alignSelf: "flex-start",
                backgroundColor: FRIENDLY_COLORS.yellow,
                color: FRIENDLY_COLORS.textNavy,
                padding: "8px 22px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              Igual que una campana 🔔
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 32,
                fontWeight: 800,
                lineHeight: 1.25,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Solo espera el impulso justo para ponerse a vibrar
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
            text="No tiene GPS, ni chips inteligentes, ni pilas"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Adentro tiene una"
        highlight="campana invisible"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
