import React from "react";
import {
  AbsoluteFill,
  Easing,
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
import { ANC_SCENES } from "../script";
import {
  ActiveHeadphoneWaveIconSvg,
  FoamPadIconSvg,
} from "../svg/NoiseCancelIllustrations";

export const Scene2MoreSound: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ANC_SCENES.scene2MoreSound;

  const leftCardPop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const rightCardPop = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Barras de reducción animadas
  const passiveBarFill = interpolate(frame, [46, 92], [0, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const activeBarFill = interpolate(frame, [88, 146], [0, 95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const wavePhase = (frame % 48) / 48;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={26}
      >
        {/* Comparación lado a lado en 2 tarjetas redondeadas limpias */}
        <div
          style={{
            position: "absolute",
            top: 520,
            left: 74,
            right: 74,
            display: "flex",
            gap: 28,
            alignItems: "stretch",
            zIndex: 8,
          }}
        >
          {/* Izquierda: Aislamiento pasivo (-20%) */}
          <div
            style={{
              flex: 1,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 38,
              padding: "42px 26px 38px",
              border: `5px solid ${FRIENDLY_COLORS.yellow}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              transform: `scale(${interpolate(leftCardPop, [0, 1], [0.76, 1])})`,
              opacity: leftCardPop,
            }}
          >
            <FoamPadIconSvg size={156} />

            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 36,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
                textAlign: "center",
                lineHeight: 1.15,
              }}
            >
              Aislamiento pasivo
            </div>

            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 700,
                color: FRIENDLY_COLORS.textMuted,
                textAlign: "center",
              }}
            >
              Solo espuma física
            </div>

            {/* Barra que reduce solo un poco (-20%) */}
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  width: "100%",
                  height: 36,
                  borderRadius: 999,
                  backgroundColor: "#F1F5F9",
                  border: "3.5px solid #1E293B",
                  overflow: "hidden",
                  padding: 4,
                }}
              >
                <div
                  style={{
                    width: `${passiveBarFill}%`,
                    height: "100%",
                    borderRadius: 999,
                    backgroundColor: FRIENDLY_COLORS.yellow,
                  }}
                />
              </div>

              <div
                style={{
                  alignSelf: "center",
                  padding: "10px 26px",
                  borderRadius: 999,
                  backgroundColor: "#FEF3C7",
                  color: "#B45309",
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                -20%
              </div>
            </div>
          </div>

          {/* Derecha: Cancelación activa (-95% Ruido) */}
          <div
            style={{
              flex: 1,
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              borderRadius: 38,
              padding: "42px 26px 38px",
              border: `5px solid ${FRIENDLY_COLORS.skyBlue}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              transform: `scale(${interpolate(rightCardPop, [0, 1], [0.76, 1])})`,
              opacity: rightCardPop,
            }}
          >
            <ActiveHeadphoneWaveIconSvg size={156} wavePhase={wavePhase} />

            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 36,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
                textAlign: "center",
                lineHeight: 1.15,
              }}
            >
              Cancelación activa
            </div>

            <div
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 700,
                color: FRIENDLY_COLORS.skyBlue,
                textAlign: "center",
              }}
            >
              Emite onda anti-ruido
            </div>

            {/* Barra verde (-95% Ruido) */}
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  width: "100%",
                  height: 36,
                  borderRadius: 999,
                  backgroundColor: "#F1F5F9",
                  border: "3.5px solid #1E293B",
                  overflow: "hidden",
                  padding: 4,
                }}
              >
                <div
                  style={{
                    width: `${activeBarFill}%`,
                    height: "100%",
                    borderRadius: 999,
                    backgroundColor: FRIENDLY_COLORS.mint,
                  }}
                />
              </div>

              <div
                style={{
                  alignSelf: "center",
                  padding: "10px 26px",
                  borderRadius: 999,
                  backgroundColor: "#D1FAE5",
                  color: FRIENDLY_COLORS.mint,
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 900,
                }}
              >
                -95% Ruido
              </div>
            </div>
          </div>
        </div>

        {/* Píldora inferior */}
        <div
          style={{
            position: "absolute",
            top: 1350,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(bottomPillPop, [0, 1], [24, 0])}px)`,
            opacity: bottomPillPop,
          }}
        >
          <FriendlyBadgePill
            text="No bloquean el ruido: lo neutralizan"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Los tapan usando"
        highlight="más sonido"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
