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

export const Scene4TwoGridsClash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = RAYAS_PANTALLA_SCENES.scene4TwoGridsClash;

  const cardEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  // Las dos rejillas se acercan hasta superponerse en el centro
  const mergeProgress = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 16, stiffness: 85, mass: 0.9 },
  });

  const leftGridX = interpolate(mergeProgress, [0, 1], [-175, 0]);
  const rightGridX = interpolate(mergeProgress, [0, 1], [175, 0]);
  const rightGridAngle = interpolate(mergeProgress, [0, 1], [0, 7.5]) + Math.sin(frame * 0.05) * 1.2;

  // Ondas de interferencia visuales que aparecen al cruzarse
  const moireOpacity = interpolate(mergeProgress, [0.55, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const bottomPillPop = spring({
    frame: Math.max(0, frame - 215),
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
        {/* Tarjeta central: Superposición de dos rejillas */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 68,
            right: 68,
            height: 710,
            borderRadius: 44,
            backgroundColor: FRIENDLY_COLORS.surfaceWhite,
            border: `6px solid ${FRIENDLY_COLORS.textNavy}`,
            boxShadow: CARD_SHADOW_LIGHT,
            padding: "28px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.86, 1])})`,
            opacity: cardEnter,
            zIndex: 8,
            overflow: "hidden",
          }}
        >
          {/* Leyenda de las dos rejillas */}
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
                backgroundColor: "#DBEAFE",
                color: "#1E40AF",
                padding: "10px 22px",
                borderRadius: 999,
                border: `3px solid ${FRIENDLY_COLORS.skyBlue}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              🟦 Píxeles pantalla
            </div>

            <div
              style={{
                backgroundColor: "#FFE4E6",
                color: "#9F1239",
                padding: "10px 22px",
                borderRadius: 999,
                border: `3px solid ${FRIENDLY_COLORS.coral}`,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              🟥 Sensor cámara
            </div>
          </div>

          {/* Lienzo SVG con las dos rejillas cruzándose */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width={820}
              height={430}
              viewBox="0 0 820 430"
              fill="none"
              style={{ overflow: "visible" }}
            >
              {/* Rejilla 1: Azul (píxeles de la pantalla) */}
              <g transform={`translate(${410 + leftGridX}, 215)`}>
                <rect
                  x={-165}
                  y={-165}
                  width={330}
                  height={330}
                  rx={28}
                  fill="rgba(59, 130, 246, 0.08)"
                  stroke={FRIENDLY_COLORS.skyBlue}
                  strokeWidth={5}
                />
                {Array.from({ length: 13 }, (_, i) => {
                  const pos = -144 + i * 24;
                  return (
                    <g key={`b-${i}`}>
                      <line
                        x1={pos}
                        y1={-155}
                        x2={pos}
                        y2={155}
                        stroke={FRIENDLY_COLORS.skyBlue}
                        strokeWidth={3.5}
                        opacity={0.75}
                      />
                      <line
                        x1={-155}
                        y1={pos}
                        x2={155}
                        y2={pos}
                        stroke={FRIENDLY_COLORS.skyBlue}
                        strokeWidth={3.5}
                        opacity={0.75}
                      />
                    </g>
                  );
                })}
              </g>

              {/* Rejilla 2: Coral (sensor de cámara) con leve ángulo */}
              <g
                transform={`translate(${410 + rightGridX}, 215) rotate(${rightGridAngle})`}
              >
                <rect
                  x={-165}
                  y={-165}
                  width={330}
                  height={330}
                  rx={28}
                  fill="rgba(255, 107, 74, 0.08)"
                  stroke={FRIENDLY_COLORS.coral}
                  strokeWidth={5}
                />
                {Array.from({ length: 13 }, (_, i) => {
                  const pos = -144 + i * 24;
                  return (
                    <g key={`c-${i}`}>
                      <line
                        x1={pos}
                        y1={-155}
                        x2={pos}
                        y2={155}
                        stroke={FRIENDLY_COLORS.coral}
                        strokeWidth={3.5}
                        opacity={0.72}
                      />
                      <line
                        x1={-155}
                        y1={pos}
                        x2={155}
                        y2={pos}
                        stroke={FRIENDLY_COLORS.coral}
                        strokeWidth={3.5}
                        opacity={0.72}
                      />
                    </g>
                  );
                })}
              </g>

              {/* Ondas curvas visuales que emergen en el centro al superponerse */}
              {moireOpacity > 0.01 ? (
                <g opacity={moireOpacity}>
                  {[0, 1, 2, 3, 4].map((idx) => {
                    const y = 105 + idx * 54 + Math.sin(frame * 0.1 + idx) * 6;
                    return (
                      <path
                        key={idx}
                        d={`M 255 ${y} Q 332 ${y - 26}, 410 ${y} T 565 ${y}`}
                        stroke={FRIENDLY_COLORS.textNavy}
                        strokeWidth={9}
                        strokeLinecap="round"
                        fill="none"
                        opacity={0.34}
                      />
                    );
                  })}
                </g>
              ) : null}
            </svg>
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
                backgroundColor: FRIENDLY_COLORS.coral,
                color: "#FFFFFF",
                padding: "14px 34px",
                borderRadius: 999,
                fontFamily: BLUEPRINT_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                boxShadow: CARD_SHADOW_LIGHT,
              }}
            >
              Desfase de frecuencias 〰️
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
            text="Es como mirar a través de dos mosquiteros superpuestos"
            bg={FRIENDLY_COLORS.coral}
            textColor="#FFFFFF"
          />
        </div>
      </BlueprintCamera>

      <EditorialHeadline
        prefix="Dos"
        highlight="ritmos distintos"
        suffix="se cruzan"
        accent="orange"
        mode="light"
        durationInFrames={durationInFrames}
      />
    </AbsoluteFill>
  );
};
