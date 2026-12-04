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
import { CONSTELLATION_PEAKS } from "../svg/ShazamIllustrations";

// Bloques de ruido de fondo que se atenúan a gris claro
const NOISE_CELLS = Array.from({ length: 32 }).map((_, i) => ({
  x: 65 + (i % 8) * 105,
  y: 70 + Math.floor(i / 8) * 78,
  w: 78,
  h: 52,
}));

export const Scene3StrongestPeaks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SHAZAM_CANCIONES_SCENES.scene3StrongestPeaks;

  const panelEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const filterProgress = interpolate(frame, [55, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const filterBadgePop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 310),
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
        {/* Contenedor del mapa filtrado */}
        <div
          style={{
            position: "absolute",
            top: 475,
            left: 72,
            right: 72,
            height: 680,
            borderRadius: 42,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            overflow: "hidden",
            transform: `scale(${interpolate(panelEnter, [0, 1], [0.88, 1])})`,
            opacity: panelEnter,
            zIndex: 8,
          }}
        >
          {/* Badge superior izquierdo */}
          <div
            style={{
              position: "absolute",
              top: 26,
              left: 30,
              backgroundColor: "#F1F5F9",
              color: FRIENDLY_COLORS.textMuted,
              padding: "10px 22px",
              borderRadius: 999,
              border: `3px solid ${FRIENDLY_COLORS.borderSoft}`,
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 24,
              fontWeight: 900,
              transform: `scale(${interpolate(filterBadgePop, [0, 1], [0.6, 1])})`,
              opacity: filterBadgePop,
              zIndex: 10,
            }}
          >
            Ruido de fondo filtrado 🔇
          </div>

          <svg
            width={936}
            height={520}
            viewBox="0 0 900 420"
            style={{ position: "absolute", top: 120, left: 0 }}
          >
            {/* Bloques de ruido atenuándose a gris claro */}
            {NOISE_CELLS.map((cell, idx) => (
              <rect
                key={idx}
                x={cell.x}
                y={cell.y}
                width={cell.w}
                height={cell.h}
                rx={14}
                fill={filterProgress > 0.5 ? "#E2E8F0" : "#FED7AA"}
                opacity={interpolate(filterProgress, [0, 1], [0.75, 0.28])}
              />
            ))}

            {/* 6 puntos brillantes en coral y azul */}
            {CONSTELLATION_PEAKS.map((pt, idx) => {
              const peakPop = spring({
                frame: Math.max(0, frame - (135 + idx * 18)),
                fps,
                config: FRIENDLY_SPRING.bouncy,
              });
              const pulse = 1 + Math.sin(frame * 0.14 + idx) * 0.1;

              return (
                <g
                  key={idx}
                  transform={`translate(${pt.x}, ${pt.y + 40}) scale(${interpolate(peakPop, [0, 1], [0.3, 1]) * pulse})`}
                  opacity={peakPop}
                >
                  <circle cx={0} cy={0} r={pt.r + 14} fill={pt.color} opacity={0.25} />
                  <circle
                    cx={0}
                    cy={0}
                    r={pt.r + 3}
                    fill={pt.color}
                    stroke="#FFFFFF"
                    strokeWidth={5}
                  />
                </g>
              );
            })}
          </svg>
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
            text="Las charlas y el ruido ambiente quedan descartados"
            bg={FRIENDLY_COLORS.yellow}
            textColor={FRIENDLY_COLORS.textNavy}
            borderColor={FRIENDLY_COLORS.textNavy}
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Se queda solo con los"
        highlight="picos más fuertes"
        accent="yellow"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
