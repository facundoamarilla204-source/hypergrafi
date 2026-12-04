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

const BANDS = [
  {
    label: "Agudos",
    color: FRIENDLY_COLORS.skyBlue,
    levels: [0.35, 0.72, 0.45, 0.9, 0.55, 0.8, 0.4, 0.65],
  },
  {
    label: "Medios",
    color: FRIENDLY_COLORS.yellow,
    levels: [0.6, 0.92, 0.5, 0.78, 0.95, 0.48, 0.85, 0.62],
  },
  {
    label: "Graves",
    color: FRIENDLY_COLORS.coral,
    levels: [0.9, 0.65, 0.88, 0.52, 0.76, 0.96, 0.58, 0.82],
  },
] as const;

export const Scene2SpectrogramMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SHAZAM_CANCIONES_SCENES.scene2SpectrogramMap;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 275),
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
        {/* Onda de sonido entrando desde la izquierda */}
        <svg
          width={200}
          height={360}
          viewBox="0 0 200 360"
          style={{
            position: "absolute",
            left: 36,
            top: 630,
            zIndex: 10,
            overflow: "visible",
          }}
        >
          {[0.3, 0.6, 0.95, 0.7, 0.4, 0.85, 0.5, 0.75].map((amp, idx) => {
            const x = 16 + idx * 20;
            const barH =
              44 +
              amp * 130 * (0.75 + 0.25 * Math.sin(frame * 0.18 + idx * 0.9));
            return (
              <rect
                key={idx}
                x={x}
                y={180 - barH / 2}
                width={12}
                height={barH}
                rx={6}
                fill={
                  idx % 2 === 0
                    ? FRIENDLY_COLORS.coral
                    : FRIENDLY_COLORS.skyBlue
                }
              />
            );
          })}
        </svg>

        {/* Tarjeta limpia tipo espectrograma */}
        <div
          style={{
            position: "absolute",
            top: 475,
            left: 220,
            right: 68,
            height: 675,
            borderRadius: 42,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "32px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.85, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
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
                fontSize: 30,
                fontWeight: 900,
                color: FRIENDLY_COLORS.textNavy,
              }}
            >
              Mapa de frecuencias
            </span>
            <span
              style={{
                backgroundColor: "#FFEDD5",
                color: "#9A3412",
                padding: "6px 18px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 22,
                fontWeight: 900,
              }}
            >
              Tiempo ➔
            </span>
          </div>

          {/* 3 filas: Agudos, Medios, Graves */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              flex: 1,
              justifyContent: "center",
              marginTop: 12,
            }}
          >
            {BANDS.map((band, bIdx) => (
              <div
                key={band.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 112,
                    fontFamily: BLUEPRINT_FONTS.sans,
                    fontSize: 24,
                    fontWeight: 900,
                    color: FRIENDLY_COLORS.textNavy,
                  }}
                >
                  {band.label}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(8, 1fr)",
                    gap: 10,
                    flex: 1,
                  }}
                >
                  {band.levels.map((lvl, cIdx) => {
                    const blockPop = spring({
                      frame: Math.max(0, frame - (28 + cIdx * 18 + bIdx * 12)),
                      fps,
                      config: FRIENDLY_SPRING.bouncy,
                    });
                    const pulse =
                      0.82 + 0.18 * Math.sin(frame * 0.1 + cIdx + bIdx);

                    return (
                      <div
                        key={cIdx}
                        style={{
                          height: 118,
                          borderRadius: 16,
                          backgroundColor: band.color,
                          opacity: blockPop * (0.35 + lvl * 0.65) * pulse,
                          transform: `scale(${interpolate(blockPop, [0, 1], [0.5, 1])})`,
                          border: "3px solid rgba(30, 41, 59, 0.12)",
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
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
            text="No escucha la letra: analiza la energía de cada nota"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Convierte el audio en un"
        highlight="mapa de frecuencias"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
