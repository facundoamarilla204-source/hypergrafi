import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, interFont, monoFont, SAFE_PADDING } from "../theme";

type SceneChromeProps = {
  accentColor?: string;
  stepLabel?: string;
  stepNumber?: number;
  totalSteps?: number;
  children: React.ReactNode;
};

export const SceneChrome: React.FC<SceneChromeProps> = ({
  accentColor = COLORS.orange,
  stepLabel,
  stepNumber,
  totalSteps = 3,
  children,
}) => {
  const frame = useCurrentFrame();

  const glowScale = interpolate(frame, [0, 90], [0.95, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.37, 0, 0.63, 1),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: interFont,
        color: COLORS.white,
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural dot/grid background */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          opacity: 0.6,
        }}
      />

      {/* Ambient radial glow */}
      <div
        style={{
          position: "absolute",
          top: -180,
          left: "50%",
          width: 900,
          height: 900,
          marginLeft: -450,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}2E 0%, ${accentColor}08 48%, transparent 72%)`,
          scale: glowScale,
          pointerEvents: "none",
        }}
      />

      {/* Bottom subtle glow */}
      <div
        style={{
          position: "absolute",
          bottom: -260,
          left: "50%",
          width: 800,
          height: 600,
          marginLeft: -400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}1A 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Safe-area content container */}
      <AbsoluteFill
        style={{
          paddingTop: SAFE_PADDING.top,
          paddingBottom: SAFE_PADDING.bottom,
          paddingLeft: SAFE_PADDING.horizontal,
          paddingRight: SAFE_PADDING.horizontal,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {stepLabel && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 32,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 122, 26, 0.14)",
                border: `1px solid ${COLORS.borderOrange}`,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: COLORS.orange,
                }}
              />
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: COLORS.orangeLight,
                  textTransform: "uppercase",
                }}
              >
                {stepLabel}
              </span>
            </div>

            {typeof stepNumber === "number" && (
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                {Array.from({ length: totalSteps }).map((_, idx) => {
                  const active = idx < stepNumber;
                  return (
                    <div
                      key={idx}
                      style={{
                        width: idx + 1 === stepNumber ? 44 : 18,
                        height: 10,
                        borderRadius: 999,
                        backgroundColor: active
                          ? COLORS.orange
                          : "rgba(255,255,255,0.16)",
                      }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}

        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
