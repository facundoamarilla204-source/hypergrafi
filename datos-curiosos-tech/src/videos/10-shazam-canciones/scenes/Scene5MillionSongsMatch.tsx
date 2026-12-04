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

export const Scene5MillionSongsMatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SHAZAM_CANCIONES_SCENES.scene5MillionSongsMatch;

  const libraryEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // La constelación azul baja y encaja sobre la tarjeta ganadora
  const snapProgress = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const matchPop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 250),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const overlayY = interpolate(snapProgress, [0, 1], [-120, 0]);
  const isMatched = frame >= 135;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Biblioteca gigante: "100M+ canciones ☁️" */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 80,
            right: 80,
            height: 700,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "30px 34px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(libraryEnter, [0, 1], [0.86, 1])})`,
            opacity: libraryEnter,
            zIndex: 8,
          }}
        >
          {/* Encabezado de la nube */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: "#EFF6FF",
                color: "#1E3A8A",
                padding: "10px 24px",
                borderRadius: 999,
                border: `3px solid ${FRIENDLY_COLORS.skyBlue}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
              }}
            >
              100M+ canciones ☁️
            </div>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 800,
                color: FRIENDLY_COLORS.textMuted,
              }}
            >
              Base global
            </span>
          </div>

          {/* Tarjetas secundarias de catálogo */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              opacity: 0.45,
            }}
          >
            {["Track #108-B", "Track #874-C"].map((name) => (
              <div
                key={name}
                style={{
                  height: 82,
                  borderRadius: 22,
                  backgroundColor: "#F1F5F9",
                  border: `3px solid ${FRIENDLY_COLORS.borderSoft}`,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 22px",
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 24,
                  fontWeight: 800,
                  color: FRIENDLY_COLORS.textMuted,
                }}
              >
                🎵 {name}
              </div>
            ))}
          </div>

          {/* Tarjeta coincidente donde encaja la constelación */}
          <div
            style={{
              position: "relative",
              height: 290,
              borderRadius: 32,
              backgroundColor: isMatched ? "#ECFDF5" : "#F8FAFC",
              border: `5px solid ${
                isMatched ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.skyBlue
              }`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Molde base en la biblioteca */}
            <div style={{ opacity: 0.28 }}>
              <ConstellationSvg
                width={680}
                height={250}
                lineProgress={1}
                strokeColor={FRIENDLY_COLORS.textNavy}
                showPoints={true}
              />
            </div>

            {/* Constelación azul del usuario encajando encima */}
            <div
              style={{
                position: "absolute",
                transform: `translateY(${overlayY}px)`,
                opacity: snapProgress,
              }}
            >
              <ConstellationSvg
                width={680}
                height={250}
                lineProgress={1}
                strokeColor={
                  isMatched ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.skyBlue
                }
                showPoints={true}
              />
            </div>
          </div>

          {/* Badge verde menta de coincidencia */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              transform: `scale(${interpolate(matchPop, [0, 1], [0.5, 1])})`,
              opacity: matchPop,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.mint,
                color: "#FFFFFF",
                padding: "14px 32px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                boxShadow: CARD_SHADOW_LIGHT,
              }}
            >
              Coincidencia 100% en 0.5s ⚡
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
            text="Por eso funciona casi al instante"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Compara ese molde entre"
        highlight="millones de temas"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
