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
import { CAMARA_TERMICA_SCENES } from "../script";

// Matriz 6x6 compartida con la Escena 5 para mostrar una silueta cálida sobre fondo fresco
export const THERMAL_GRID_MATRIX: readonly (readonly number[])[] = [
  [21, 21, 36, 36, 21, 21],
  [21, 22, 37, 37, 22, 21],
  [21, 35, 37, 37, 35, 21],
  [22, 35, 36, 37, 35, 22],
  [21, 22, 36, 36, 22, 21],
  [21, 21, 35, 35, 21, 21],
];

export const Scene4MicroSensorsGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAMARA_TERMICA_SCENES.scene4MicroSensorsGrid;

  const chipEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 330),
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
        {/* Rayos de calor llegando desde la izquierda */}
        <svg
          width={240}
          height={560}
          viewBox="0 0 240 560"
          style={{
            position: "absolute",
            left: 34,
            top: 525,
            zIndex: 10,
            overflow: "visible",
          }}
        >
          {[95, 195, 295, 395, 495].map((y, idx) => {
            const cycle = ((frame * 0.022 + idx * 0.2) % 1 + 1) % 1;
            const xEnd = interpolate(cycle, [0, 1], [15, 215]);
            const opacity = interpolate(cycle, [0, 0.2, 0.85, 1], [0, 1, 0.9, 0]);

            return (
              <g key={y} opacity={opacity}>
                <path
                  d={`M 0 ${y} Q 55 ${y - 14} 110 ${y} T ${xEnd} ${y}`}
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={7}
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx={xEnd} cy={y} r={8} fill={FRIENDLY_COLORS.yellow} />
              </g>
            );
          })}
        </svg>

        {/* Tarjeta del sensor microbolómetro (cuadrícula de píxeles térmicos) */}
        <div
          style={{
            position: "absolute",
            top: 475,
            left: 225,
            right: 68,
            height: 670,
            borderRadius: 42,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(chipEnter, [0, 1], [0.85, 1])})`,
            opacity: chipEnter,
            zIndex: 8,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 6px",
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
              Sensor microbolómetro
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
              36 celdas
            </span>
          </div>

          {/* Cuadrícula 6x6 con lecturas numéricas */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: 12,
              flex: 1,
              marginTop: 20,
            }}
          >
            {THERMAL_GRID_MATRIX.flatMap((row, rIdx) =>
              row.map((temp, cIdx) => {
                const cellDelay = 30 + (rIdx + cIdx) * 14;
                const cellPop = spring({
                  frame: Math.max(0, frame - cellDelay),
                  fps,
                  config: FRIENDLY_SPRING.bouncy,
                });
                const isWarm = temp >= 35;

                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    style={{
                      borderRadius: 16,
                      backgroundColor: isWarm ? "#FFF7ED" : "#F1F5F9",
                      border: `3px solid ${
                        isWarm ? FRIENDLY_COLORS.coral : FRIENDLY_COLORS.borderSoft
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: BLUEPRINT_FONTS.sans,
                      fontSize: 28,
                      fontWeight: 900,
                      color: isWarm ? "#C2410C" : FRIENDLY_COLORS.textNavy,
                      transform: `scale(${interpolate(cellPop, [0, 1], [0.55, 1])})`,
                      opacity: cellPop,
                    }}
                  >
                    {temp}°
                  </div>
                );
              })
            )}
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
            text="Cada píxel funciona como un termómetro en miniatura"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Miles de"
        highlight="micro sensores"
        suffix="miden cada punto"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
