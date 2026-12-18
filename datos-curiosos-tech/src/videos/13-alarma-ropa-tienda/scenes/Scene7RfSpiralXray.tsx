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
import { RfStickerSvg } from "../svg/AlarmaIllustrations";

export const Scene7RfSpiralXray: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ALARMA_ROPA_SCENES.scene7RfSpiralXray;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // La pegatina blanca se vuelve translúcida revelando la espiral entre frames 42 y 120
  const revealSpiral = interpolate(frame, [42, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const spiralLabelPop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bridgeLabelPop = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 245),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const rfPulse = revealSpiral > 0.8 ? 0.5 + 0.5 * Math.sin(frame * 0.25) : 0;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={22}
      >
        {/* Tarjeta central: Radiografía de la pegatina RF */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 62,
            right: 62,
            height: 825,
            borderRadius: 46,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Halo RF suave cuando ya se reveló la espiral */}
          {revealSpiral > 0.7 ? (
            <div
              style={{
                position: "absolute",
                width: 510,
                height: 510,
                borderRadius: "50%",
                border: `5px dashed ${FRIENDLY_COLORS.skyBlue}`,
                opacity: 0.22 + rfPulse * 0.28,
                transform: `scale(${1 + rfPulse * 0.05})`,
                pointerEvents: "none",
              }}
            />
          ) : null}

          {/* Callout superior izquierdo: Antena en espiral */}
          <div
            style={{
              position: "absolute",
              top: 48,
              left: 48,
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              color: "#FFFFFF",
              padding: "14px 28px",
              borderRadius: 999,
              border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              transform: `scale(${interpolate(spiralLabelPop, [0, 1], [0.45, 1])}) rotate(-2deg)`,
              opacity: spiralLabelPop,
              zIndex: 14,
            }}
          >
            Antena en espiral 🌀
          </div>

          {/* Pegatina RF grande en el centro */}
          <div style={{ zIndex: 10 }}>
            <RfStickerSvg size={440} revealSpiral={revealSpiral} />
          </div>

          {/* Callout inferior derecho: Micro puente */}
          <div
            style={{
              position: "absolute",
              bottom: 52,
              right: 48,
              backgroundColor: FRIENDLY_COLORS.coral,
              color: "#FFFFFF",
              padding: "14px 28px",
              borderRadius: 999,
              border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              transform: `scale(${interpolate(bridgeLabelPop, [0, 1], [0.45, 1])}) rotate(2deg)`,
              opacity: bridgeLabelPop,
              zIndex: 14,
            }}
          >
            Micro puente ⚡
          </div>

          {/* Etiqueta técnica amigable abajo a la izquierda */}
          <div
            style={{
              position: "absolute",
              bottom: 56,
              left: 48,
              backgroundColor: "#DBEAFE",
              color: "#1E40AF",
              padding: "12px 24px",
              borderRadius: 999,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 24,
              fontWeight: 900,
              opacity: spiralLabelPop,
            }}
          >
            Aluminio + cobre • 8.2 MHz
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
            text="Funciona por radiofrecuencia (RF) al cruzar la puerta"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Esconden una"
        highlight="espiral de aluminio"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
