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

export const Scene8CheckoutDeactivate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ALARMA_ROPA_SCENES.scene8CheckoutDeactivate;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // El producto se desliza sobre la almohadilla del mostrador entre frames 24 y 130
  const slideProgress = interpolate(frame, [24, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const productX = interpolate(slideProgress, [0, 1], [-220, 0]);

  // Pulso magnético en frame 145
  const zapFrame = 145;
  const isDeactivated = frame >= zapFrame;

  const pulseProgress = interpolate(frame, [zapFrame, zapFrame + 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sparkIntensity = interpolate(
    frame,
    [zapFrame, zapFrame + 8, zapFrame + 34],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const pulseBadgePop = spring({
    frame: Math.max(0, frame - zapFrame),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const statusPop = spring({
    frame: Math.max(0, frame - (zapFrame + 28)),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 245),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={22}
      >
        {/* Escena del mostrador y almohadilla desactivadora */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 60,
            right: 60,
            height: 825,
            borderRadius: 46,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${isDeactivated ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Badge de estado arriba: cambia de "Activa 🔴" a "Desactivada ✅" */}
          <div
            style={{
              position: "absolute",
              top: 38,
              left: "50%",
              transform: `translateX(-50%) scale(${isDeactivated ? interpolate(statusPop, [0, 1], [0.82, 1]) : 1})`,
              backgroundColor: isDeactivated
                ? FRIENDLY_COLORS.mint
                : FRIENDLY_COLORS.coral,
              color: "#FFFFFF",
              padding: "16px 38px",
              borderRadius: 999,
              border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 34,
              fontWeight: 900,
              whiteSpace: "nowrap",
              zIndex: 18,
            }}
          >
            {isDeactivated ? "Desactivada ✅" : "Activa 🔴"}
          </div>

          {/* Destello verde/amarillo saliendo de la almohadilla hacia arriba */}
          {pulseProgress > 0 && pulseProgress < 1 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 140,
                width: 440,
                height: 360,
                transform: `translateX(-50%) scale(${0.65 + pulseProgress * 0.65})`,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(251, 191, 36, 0.55) 0%, rgba(16, 185, 129, 0.35) 55%, transparent 75%)",
                opacity: 1 - pulseProgress,
                pointerEvents: "none",
                zIndex: 10,
              }}
            />
          ) : null}

          {/* Producto con la pegatina RF en radiografía pasando sobre la almohadilla */}
          <div
            style={{
              position: "absolute",
              top: 158,
              left: "50%",
              transform: `translateX(calc(-50% + ${productX}px))`,
              zIndex: 14,
            }}
          >
            <RfStickerSvg
              size={340}
              revealSpiral={1}
              bridgeCut={isDeactivated}
              sparkIntensity={sparkIntensity}
            />
          </div>

          {/* Badge "Pulso magnético ⚡" */}
          <div
            style={{
              position: "absolute",
              bottom: 220,
              left: "50%",
              transform: `translateX(-50%) scale(${interpolate(pulseBadgePop, [0, 1], [0.45, 1])})`,
              opacity: pulseBadgePop,
              backgroundColor: FRIENDLY_COLORS.yellow,
              color: FRIENDLY_COLORS.textNavy,
              padding: "12px 30px",
              borderRadius: 999,
              border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              whiteSpace: "nowrap",
              zIndex: 16,
            }}
          >
            Pulso magnético ⚡
          </div>

          {/* Mostrador y almohadilla desactivadora abajo */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 195,
              backgroundColor: "#E2E8F0",
              borderTop: `6px solid ${FRIENDLY_COLORS.textNavy}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            {/* Almohadilla del escáner */}
            <div
              style={{
                width: 470,
                height: 74,
                borderRadius: 24,
                backgroundColor: FRIENDLY_COLORS.bgNight,
                border: `5px solid ${isDeactivated ? FRIENDLY_COLORS.mint : FRIENDLY_COLORS.yellow}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  backgroundColor: isDeactivated
                    ? FRIENDLY_COLORS.mint
                    : FRIENDLY_COLORS.yellow,
                }}
              />
              <span
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 26,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                Almohadilla desactivadora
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
            text="Por eso sigue pegada al producto pero ya no suena"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="La caja la"
        highlight="desactiva"
        suffix="con un pulso"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
