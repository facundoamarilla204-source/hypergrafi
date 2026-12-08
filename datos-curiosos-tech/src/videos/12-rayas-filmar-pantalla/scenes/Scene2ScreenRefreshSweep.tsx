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
import { RAYAS_PANTALLA_SCENES } from "../script";

const ROWS = 9;
const COLS = 12;

export const Scene2ScreenRefreshSweep: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = RAYAS_PANTALLA_SCENES.scene2ScreenRefreshSweep;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 215),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Barrido cíclico rápido de arriba hacia abajo (cada 68 frames)
  const sweepCycle = (frame % 68) / 68;
  const activeRowFloat = sweepCycle * ROWS;
  const beamY = 18 + sweepCycle * 432;

  return (
    <AbsoluteFill>
      <BlueprintBackground mode="light" />

      <BlueprintCamera
        durationInFrames={durationInFrames}
        fromScale={0.985}
        toScale={1.018}
        slideInX={22}
      >
        {/* Primer plano limpio del monitor */}
        <div
          style={{
            position: "absolute",
            top: 472,
            left: 68,
            right: 68,
            height: 705,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "30px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
          }}
        >
          {/* Cabecera */}
          <div
            style={{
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
              Refresco de pantalla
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
              Fila por fila ↓
            </span>
          </div>

          {/* Pantalla con filas de píxeles encendiéndose al paso de la línea azul */}
          <div
            style={{
              position: "relative",
              height: 468,
              borderRadius: 30,
              backgroundColor: FRIENDLY_COLORS.bgNight,
              border: `5px solid ${FRIENDLY_COLORS.textNavy}`,
              padding: 18,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {Array.from({ length: ROWS }, (_, rowIdx) => {
              const dist = Math.abs(activeRowFloat - rowIdx);
              const isLit = dist < 1.25;
              const wasRecentlyLit = activeRowFloat > rowIdx && activeRowFloat - rowIdx < 3.5;

              return (
                <div
                  key={rowIdx}
                  style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${COLS}, 1fr)`,
                    gap: 8,
                    height: 38,
                  }}
                >
                  {Array.from({ length: COLS }, (_, colIdx) => {
                    const opacity = isLit
                      ? 1
                      : wasRecentlyLit
                      ? 0.55
                      : 0.16;

                    return (
                      <div
                        key={colIdx}
                        style={{
                          borderRadius: 9,
                          backgroundColor: isLit
                            ? "#60A5FA"
                            : FRIENDLY_COLORS.skyBlue,
                          opacity,
                          border: isLit
                            ? "2px solid #FFFFFF"
                            : "2px solid rgba(255,255,255,0.08)",
                        }}
                      />
                    );
                  })}
                </div>
              );
            })}

            {/* Línea luminosa azul barriendo de arriba hacia abajo */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: beamY,
                height: 14,
                backgroundColor: FRIENDLY_COLORS.skyBlue,
                boxShadow:
                  "0 0 24px rgba(59, 130, 246, 0.95), 0 0 48px rgba(96, 165, 250, 0.75)",
                borderTop: "3px solid #FFFFFF",
                borderBottom: "3px solid #FFFFFF",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Badge inferior dentro de la tarjeta */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              transform: `scale(${interpolate(badgePop, [0, 1], [0.5, 1])})`,
              opacity: badgePop,
            }}
          >
            <div
              style={{
                backgroundColor: FRIENDLY_COLORS.skyBlue,
                color: "#FFFFFF",
                padding: "14px 32px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                boxShadow: CARD_SHADOW_LIGHT,
              }}
            >
              60 a 144 veces por segundo ⚡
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
            text="Va tan rápido que tu ojo lo ve como una imagen fija"
            bg={FRIENDLY_COLORS.skyBlue}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="La pantalla"
        highlight="parpadea"
        suffix="muy rápido"
        accent="blue"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
