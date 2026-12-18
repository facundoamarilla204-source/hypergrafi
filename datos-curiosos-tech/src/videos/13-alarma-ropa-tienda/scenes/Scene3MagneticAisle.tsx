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
import { SecurityTowerSvg } from "../svg/AlarmaIllustrations";

export const Scene3MagneticAisle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = ALARMA_ROPA_SCENES.scene3MagneticAisle;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const freqBadgePop = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Ondas azules continuas viajando de izquierda a derecha
  const waveShift = (frame * 5.2) % 90;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.02}
        slideInX={24}
      >
        {/* Vista frontal del pasillo magnético */}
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
            overflow: "hidden",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
          }}
        >
          {/* Zona sombreada del campo magnético entre las dos antenas */}
          <div
            style={{
              position: "absolute",
              left: 196,
              right: 196,
              top: 135,
              bottom: 135,
              borderRadius: 34,
              backgroundColor: "rgba(59, 130, 246, 0.1)",
              border: `4px dashed ${FRIENDLY_COLORS.skyBlue}`,
              overflow: "hidden",
            }}
          >
            {/* Ondas azules uniformes atravesando el pasillo */}
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 560 540"
              fill="none"
              preserveAspectRatio="none"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
                const x = -40 + idx * 90 + waveShift;
                const opacity = interpolate(x, [-40, 80, 480, 560], [0, 0.9, 0.9, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <path
                    key={idx}
                    d={`M ${x} 36 Q ${x + 36} 150 ${x} 270 Q ${x + 36} 390 ${x} 504`}
                    stroke={FRIENDLY_COLORS.skyBlue}
                    strokeWidth={8}
                    strokeLinecap="round"
                    opacity={opacity}
                  />
                );
              })}
            </svg>
          </div>

          {/* Indicador central de frecuencia "58 kHz ⚡" */}
          <div
            style={{
              position: "absolute",
              top: "44%",
              left: "50%",
              transform: `translate(-50%, -50%) scale(${interpolate(freqBadgePop, [0, 1], [0.45, 1])})`,
              opacity: freqBadgePop,
              backgroundColor: FRIENDLY_COLORS.skyBlue,
              color: "#FFFFFF",
              padding: "22px 44px",
              borderRadius: 34,
              border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
              boxShadow: CARD_SHADOW_LIGHT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              zIndex: 14,
            }}
          >
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 54,
                fontWeight: 900,
                lineHeight: 1,
              }}
            >
              58 kHz ⚡
            </span>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 22,
                fontWeight: 800,
                color: "#DBEAFE",
              }}
            >
              Campo magnético activo
            </span>
          </div>

          {/* Piso */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 118,
              backgroundColor: "#F1F5F9",
              borderTop: `5px solid ${FRIENDLY_COLORS.borderSoft}`,
            }}
          />

          {/* Antena emisora (izquierda) */}
          <div
            style={{
              position: "absolute",
              left: 52,
              bottom: 92,
              zIndex: 10,
            }}
          >
            <SecurityTowerSvg
              width={132}
              accentColor={FRIENDLY_COLORS.skyBlue}
              roleLabel="EMISORA"
            />
          </div>

          {/* Antena receptora (derecha) */}
          <div
            style={{
              position: "absolute",
              right: 52,
              bottom: 92,
              zIndex: 10,
            }}
          >
            <SecurityTowerSvg
              width={132}
              accentColor={FRIENDLY_COLORS.yellow}
              roleLabel="RECEPTORA"
            />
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
            text="El pasillo está lleno de energía invisible todo el día"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Las antenas crean un"
        highlight="pasillo magnético"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
