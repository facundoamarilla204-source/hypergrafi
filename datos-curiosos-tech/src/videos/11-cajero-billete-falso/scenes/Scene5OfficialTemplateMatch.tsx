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
import { CAJERO_BILLETE_SCENES } from "../script";

const CHECKLIST_ITEMS = [
  { label: "Tamaño ✅", color: FRIENDLY_COLORS.skyBlue, startFrame: 22 },
  { label: "Luz UV ✅", color: FRIENDLY_COLORS.yellow, startFrame: 52 },
  { label: "Infrarrojo ✅", color: FRIENDLY_COLORS.coral, startFrame: 82 },
  { label: "Magnetismo ✅", color: FRIENDLY_COLORS.mint, startFrame: 112 },
] as const;

export const Scene5OfficialTemplateMatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAJERO_BILLETE_SCENES.scene5OfficialTemplateMatch;

  const cardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const acceptedPop = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const rejectHintPop = spring({
    frame: Math.max(0, frame - 172),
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
        toScale={1.018}
        slideInX={22}
      >
        {/* Tarjeta principal de checklist limpio */}
        <div
          style={{
            position: "absolute",
            top: 468,
            left: 72,
            right: 72,
            height: 715,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "30px 34px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
          }}
        >
          {/* Encabezado */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: "#ECFDF5",
                color: "#065F46",
                padding: "10px 24px",
                borderRadius: 999,
                border: `3px solid ${FRIENDLY_COLORS.mint}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
              }}
            >
              Molde oficial 🏦
            </div>
            <span
              style={{
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 800,
                color: FRIENDLY_COLORS.textMuted,
              }}
            >
              4 / 4 controles
            </span>
          </div>

          {/* 4 barras de checklist que se van tildando */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            {CHECKLIST_ITEMS.map((item) => {
              const barProgress = spring({
                frame: Math.max(0, frame - item.startFrame),
                fps,
                config: FRIENDLY_SPRING.snap,
              });
              const checkPop = spring({
                frame: Math.max(0, frame - (item.startFrame + 14)),
                fps,
                config: FRIENDLY_SPRING.bouncy,
              });

              return (
                <div
                  key={item.label}
                  style={{
                    backgroundColor: "#F8FAFC",
                    borderRadius: 24,
                    border: `3.5px solid ${
                      checkPop > 0.5
                        ? FRIENDLY_COLORS.mint
                        : FRIENDLY_COLORS.borderSoft
                    }`,
                    padding: "14px 22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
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
                        fontSize: 28,
                        fontWeight: 900,
                        color: FRIENDLY_COLORS.textNavy,
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      style={{
                        fontFamily: BLUEPRINT_FONTS.sans,
                        fontSize: 22,
                        fontWeight: 900,
                        color: FRIENDLY_COLORS.mint,
                        transform: `scale(${interpolate(checkPop, [0, 1], [0.4, 1])})`,
                        opacity: checkPop,
                      }}
                    >
                      100% OK
                    </span>
                  </div>

                  {/* Barra de progreso */}
                  <div
                    style={{
                      height: 16,
                      borderRadius: 999,
                      backgroundColor: "#E2E8F0",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.round(barProgress * 100)}%`,
                        height: "100%",
                        borderRadius: 999,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fila de resultado: "Billete aceptado 💰" + pequeño indicador lateral de expulsión */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: FRIENDLY_COLORS.mint,
                color: "#FFFFFF",
                padding: "16px 26px",
                borderRadius: 999,
                textAlign: "center",
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                boxShadow: CARD_SHADOW_LIGHT,
                transform: `scale(${interpolate(acceptedPop, [0, 1], [0.55, 1])})`,
                opacity: acceptedPop,
              }}
            >
              Billete aceptado 💰
            </div>

            {/* Pequeño indicador lateral: si falla una, sale expulsado */}
            <div
              style={{
                backgroundColor: "#FFF1F2",
                color: FRIENDLY_COLORS.coral,
                border: `3.5px solid ${FRIENDLY_COLORS.coral}`,
                padding: "12px 18px",
                borderRadius: 24,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 20,
                fontWeight: 900,
                lineHeight: 1.2,
                textAlign: "center",
                maxWidth: 250,
                transform: `scale(${interpolate(rejectHintPop, [0, 1], [0.55, 1])})`,
                opacity: rejectHintPop,
              }}
            >
              Si falla 1 ❌
              <br />
              ➔ Expulsado ↩️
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
            text="Por eso rechaza al instante billetes falsos o muy rotos"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Compara todo con el"
        highlight="molde oficial"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
