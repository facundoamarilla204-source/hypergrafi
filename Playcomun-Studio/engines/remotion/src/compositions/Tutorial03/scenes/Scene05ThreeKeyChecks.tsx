import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  InfoCard,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  StepIndicator,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { MOBILE_CHECKLIST } from "../data";

/**
 * Escena 05 — Los 3 puntos clave a revisar (0:28.6 – 0:38.6 | frames 858–1158 | duration 300)
 */
export const Scene05ThreeKeyChecks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timings sincronizados exactamente con las 3 menciones en el voiceover:
  // 01: "que los textos no se corten" (~local 72)
  // 02: "que los botones sean fáciles de tocar" (~local 132)
  // 03: "barra de desplazamiento horizontal molesta" (~local 198)
  const cardDelays = [54, 122, 188];
  const checkDelays = [96, 160, 236];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TUTORIAL_COLORS.white,
        paddingTop: REELS_SAFE_ZONES.top,
        paddingBottom: REELS_SAFE_ZONES.bottom,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 26,
      }}
    >
      <StepIndicator step="04" label="Checklist rápido en celular" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            3 cosas clave para{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>revisar</span>
          </>
        }
        subtitle="Si estas tres pasan la prueba, tu web está lista para compartir."
      />

      {/* Three Sequential Checklist InfoCards */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          marginTop: 10,
        }}
      >
        {MOBILE_CHECKLIST.map((item, idx) => {
          const isChecked = frame >= checkDelays[idx];
          const checkSpring = spring({
            frame: Math.max(0, frame - checkDelays[idx]),
            fps,
            config: MOTION_SPRING.snappy,
          });

          return (
            <InfoCard
              key={item.step}
              variant={isChecked ? "accent" : "white"}
              padding="26px 28px"
              delayFrames={cardDelays[idx]}
              style={{
                border: isChecked
                  ? `2.5px solid ${TUTORIAL_COLORS.primary}`
                  : `1.5px solid ${TUTORIAL_COLORS.border}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <StepIndicator step={item.step} delayFrames={cardDelays[idx]} active />
                    <span
                      style={{
                        fontFamily: TUTORIAL_FONTS.display,
                        fontSize: 31,
                        fontWeight: 800,
                        color: TUTORIAL_COLORS.text,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {item.title}
                    </span>
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontFamily: TUTORIAL_FONTS.body,
                      fontSize: 22,
                      fontWeight: 500,
                      lineHeight: 1.38,
                      color: TUTORIAL_COLORS.textMuted,
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Violet Confirmation Check Badge */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 999,
                      backgroundColor: isChecked
                        ? TUTORIAL_COLORS.primary
                        : TUTORIAL_COLORS.lavender,
                      border: `2px solid ${
                        isChecked ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.border
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: isChecked
                        ? `scale(${interpolate(checkSpring, [0, 1], [0.65, 1])})`
                        : "scale(1)",
                      boxShadow: isChecked
                        ? "0 12px 26px rgba(124, 58, 237, 0.3)"
                        : "none",
                    }}
                  >
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke={isChecked ? "#FFFFFF" : TUTORIAL_COLORS.primaryLight}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: 99,
                      backgroundColor: isChecked
                        ? TUTORIAL_COLORS.white
                        : TUTORIAL_COLORS.lavender,
                      border: `1px solid ${TUTORIAL_COLORS.border}`,
                      fontFamily: TUTORIAL_FONTS.body,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TUTORIAL_COLORS.primary,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.badge}
                  </span>
                </div>
              </div>
            </InfoCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
