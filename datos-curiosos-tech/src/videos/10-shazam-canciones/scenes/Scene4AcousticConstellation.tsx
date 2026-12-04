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
import { SHAZAM_CANCIONES_SCENES } from "../script";
import { ConstellationSvg } from "../svg/ShazamIllustrations";

export const Scene4AcousticConstellation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } =
    SHAZAM_CANCIONES_SCENES.scene4AcousticConstellation;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const lineProgress = interpolate(frame, [30, 155], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const idBadgePop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 220),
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
        {/* Tarjeta de constelación acústica */}
        <div
          style={{
            position: "absolute",
            top: 475,
            left: 72,
            right: 72,
            height: 675,
            borderRadius: 42,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "42px 32px",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
          }}
        >
          {/* Constelación conectando los 6 puntos */}
          <div style={{ marginTop: 32 }}>
            <ConstellationSvg
              width={860}
              height={360}
              lineProgress={lineProgress}
              strokeColor={FRIENDLY_COLORS.skyBlue}
              showPoints={true}
            />
          </div>

          {/* Badge de huella digital */}
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.bgNight,
              color: FRIENDLY_COLORS.textCream,
              padding: "16px 34px",
              borderRadius: 999,
              border: `4px solid ${FRIENDLY_COLORS.skyBlue}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
              transform: `scale(${interpolate(idBadgePop, [0, 1], [0.55, 1])})`,
              opacity: idBadgePop,
            }}
          >
            Huella acústica #492-A 🧬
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
            text="Cada canción tiene un dibujo distinto e irrepetible"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Arma una"
        highlight="constelación única"
        suffix="de puntos"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
