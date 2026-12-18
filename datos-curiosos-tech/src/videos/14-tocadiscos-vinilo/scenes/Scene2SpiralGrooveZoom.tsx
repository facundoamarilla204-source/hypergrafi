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
import { VinylMagnifierSvg } from "../svg/TocadiscosIllustrations";

export const Scene2SpiralGrooveZoom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = TOCADISCOS_VINILO_SCENES.scene2SpiralGrooveZoom;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const zoomPop = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Recorrido continuo de afuera hacia adentro del surco
  const travelProgress = interpolate(frame, [65, 350], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const distanceBadgePop = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 190),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.022}
        slideInX={22}
      >
        {/* Tarjeta principal con el borde del vinilo y la lupa haciendo zoom */}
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
            overflow: "hidden",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Encabezado de tarjeta */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 6,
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
              Zoom microscópico 🔍
            </span>
            <span
              style={{
                backgroundColor: "#DBEAFE",
                color: "#1D4ED8",
                padding: "8px 22px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              De afuera ➔ adentro
            </span>
          </div>

          {/* Ilustración lupa + vinilo */}
          <div style={{ marginTop: 10 }}>
            <VinylMagnifierSvg
              width={780}
              zoomProgress={zoomPop}
              travelProgress={travelProgress}
            />
          </div>

          {/* Marcador de distancia */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              color: "#FFFFFF",
              padding: "16px 36px",
              borderRadius: 999,
              border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              transform: `scale(${interpolate(distanceBadgePop, [0, 1], [0.45, 1])})`,
              opacity: distanceBadgePop,
              zIndex: 10,
            }}
          >
            ~500 metros de recorrido 📏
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
            text="Un solo camino continuo lleva todo el álbum"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Tiene un"
        highlight="surco en espiral"
        suffix="de 500 metros"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
