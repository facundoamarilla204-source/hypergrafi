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
  CARD_SHADOW_DARK,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
} from "../../../theme/tokens";
import { FriendlyBadgePill } from "../../01-face-id/svg/FriendlyIllustrations";
import { AIRTAG_RASTREADOR_SCENES } from "../script";
import { BackpackWithTrackerSvg, MapPinSvg } from "../svg/AirtagIllustrations";

export const Scene1TrackerMystery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = AIRTAG_RASTREADOR_SCENES.scene1TrackerMystery;

  const backpackEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Tarjeta "Sin GPS ❌" (pop frame 90)
  const noGpsPop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Tarjeta "Sin chip 4G ❌" (pop frame 180)
  const no4gPop = spring({
    frame: Math.max(0, frame - 180),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  // Pin de mapa coral arriba "Ubicación exacta 📍" (pop frame 285)
  const pinPop = spring({
    frame: Math.max(0, frame - 285),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 375),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const floatY = Math.sin(frame * 0.055) * 7;
  const tagSwingDeg = Math.sin(frame * 0.08) * 6;
  const pinBounceY = Math.sin(Math.max(0, frame - 285) * 0.1) * 6;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="dark" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={0}
      >
        {/* Pin de mapa coral arriba: "Ubicación exacta 📍" */}
        <div
          style={{
            position: "absolute",
            top: 445 + pinBounceY,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            transform: `scale(${interpolate(pinPop, [0, 1], [0.45, 1])}) translateY(${interpolate(pinPop, [0, 1], [24, 0])}px)`,
            opacity: pinPop,
            zIndex: 14,
          }}
        >
          <MapPinSvg size={94} color={FRIENDLY_COLORS.coral} />
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.coral,
              color: "#FFFFFF",
              padding: "14px 30px",
              borderRadius: 999,
              border: "4px solid #FFF9F0",
              boxShadow: CARD_SHADOW_DARK,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            Ubicación exacta 📍
          </div>
        </div>

        {/* Mochila ilustrada con disco rastreador colgando */}
        <div
          style={{
            position: "absolute",
            left: 540 - 205,
            top: 695 + floatY,
            transform: `scale(${interpolate(backpackEnter, [0, 1], [0.76, 1])}) translateY(${interpolate(backpackEnter, [0, 1], [36, 0])}px)`,
            opacity: backpackEnter,
            zIndex: 8,
          }}
        >
          <BackpackWithTrackerSvg width={410} tagSwingDeg={tagSwingDeg} />
        </div>

        {/* Tarjeta tachada izquierda: "Sin GPS ❌" */}
        <div
          style={{
            position: "absolute",
            left: 66,
            top: 760 + floatY * 0.6,
            backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
            color: FRIENDLY_COLORS.textCream,
            padding: "18px 28px",
            borderRadius: 26,
            border: `4px solid ${FRIENDLY_COLORS.coral}`,
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 30,
            fontWeight: 900,
            transform: `scale(${interpolate(noGpsPop, [0, 1], [0.4, 1])}) rotate(-4deg)`,
            opacity: noGpsPop,
            zIndex: 12,
          }}
        >
          <span style={{ textDecoration: "line-through", opacity: 0.85 }}>
            Sin GPS
          </span>{" "}
          ❌
        </div>

        {/* Tarjeta tachada derecha: "Sin chip 4G ❌" */}
        <div
          style={{
            position: "absolute",
            right: 64,
            top: 1085 - floatY * 0.6,
            backgroundColor: FRIENDLY_COLORS.surfaceNightCard,
            color: FRIENDLY_COLORS.textCream,
            padding: "18px 28px",
            borderRadius: 26,
            border: `4px solid ${FRIENDLY_COLORS.coral}`,
            boxShadow: CARD_SHADOW_DARK,
            fontFamily: BLUEPRINT_FONTS.sans,
            fontSize: 30,
            fontWeight: 900,
            transform: `scale(${interpolate(no4gPop, [0, 1], [0.4, 1])}) rotate(3deg)`,
            opacity: no4gPop,
            zIndex: 12,
          }}
        >
          <span style={{ textDecoration: "line-through", opacity: 0.85 }}>
            Sin chip 4G
          </span>{" "}
          ❌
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
            text="Pesa apenas unos gramos y su pila dura un año"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="¿Cómo te avisa"
        highlight="dónde está"
        suffix="sin tener internet?"
        accent="orange"
        mode="dark"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
