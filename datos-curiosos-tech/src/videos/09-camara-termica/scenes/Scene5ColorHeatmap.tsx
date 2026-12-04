import React from "react";
import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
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
import { THERMAL_GRID_MATRIX } from "./Scene4MicroSensorsGrid";

const getTargetCellColor = (temp: number): string => {
  if (temp >= 37) {
    return FRIENDLY_COLORS.coral; // Zonas más cálidas
  }
  if (temp >= 35) {
    return FRIENDLY_COLORS.yellow; // Cuerpo templado/cálido
  }
  return FRIENDLY_COLORS.skyBlue; // Fondo frío
};

export const Scene5ColorHeatmap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = CAMARA_TERMICA_SCENES.scene5ColorHeatmap;

  const cardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Transformación suave de cuadrícula numérica a mapa de colores
  const colorMorph = interpolate(frame, [35, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const legendPop = spring({
    frame: Math.max(0, frame - 145),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 260),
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
        {/* Mapa térmico resultante */}
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 110,
            right: 110,
            height: 640,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: 10,
              flex: 1,
            }}
          >
            {THERMAL_GRID_MATRIX.flatMap((row, rIdx) =>
              row.map((temp, cIdx) => {
                const startBg = temp >= 35 ? "#FFF7ED" : "#F1F5F9";
                const targetBg = getTargetCellColor(temp);
                const cellBg = interpolateColors(
                  colorMorph,
                  [0, 1],
                  [startBg, targetBg]
                );
                const numberOpacity = interpolate(colorMorph, [0, 0.7], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });

                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    style={{
                      borderRadius: 18,
                      backgroundColor: cellBg,
                      border: `3px solid ${
                        colorMorph > 0.6
                          ? "rgba(255, 255, 255, 0.55)"
                          : FRIENDLY_COLORS.borderSoft
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: BLUEPRINT_FONTS.sans,
                      fontSize: 28,
                      fontWeight: 900,
                      color: FRIENDLY_COLORS.textNavy,
                    }}
                  >
                    <span style={{ opacity: numberOpacity }}>{temp}°</span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Barra leyenda: "Frío 🔵 ➔ Templado 🟡 ➔ Caliente 🔴" */}
        <div
          style={{
            position: "absolute",
            top: 1148,
            left: 110,
            right: 110,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            transform: `scale(${interpolate(legendPop, [0, 1], [0.78, 1])})`,
            opacity: legendPop,
            zIndex: 10,
          }}
        >
          {/* Barra degradada */}
          <div
            style={{
              width: "100%",
              height: 28,
              borderRadius: 999,
              border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
              background: `linear-gradient(90deg, ${FRIENDLY_COLORS.skyBlue} 0%, ${FRIENDLY_COLORS.yellow} 50%, ${FRIENDLY_COLORS.coral} 100%)`,
              boxShadow: CARD_SHADOW_LIGHT,
            }}
          />
          <div
            style={{
              backgroundColor: FRIENDLY_COLORS.surfaceWhite,
              border: `4px solid ${FRIENDLY_COLORS.textNavy}`,
              borderRadius: 999,
              padding: "10px 30px",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              color: FRIENDLY_COLORS.textNavy,
              boxShadow: CARD_SHADOW_LIGHT,
            }}
          >
            Frío 🔵 ➔ Templado 🟡 ➔ Caliente 🔴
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
            text="Se usa en rescates, medicina y para detectar fugas de calor"
            bg={FRIENDLY_COLORS.mint}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Convierte temperaturas en"
        highlight="colores"
        accent="emerald"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
