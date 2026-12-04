import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ACCENT_HEX,
  BLUEPRINT_COLORS,
  BLUEPRINT_FONTS,
  CARD_SHADOW_DARK,
  CARD_SHADOW_LIGHT,
  ENGINEERING_SPRING,
  SAFE_ZONES,
  type BlueprintAccent,
  type BlueprintMode,
} from "../theme/tokens";

type ContextPillProps = {
  label: string;
  accent?: BlueprintAccent;
  mode?: BlueprintMode;
  durationInFrames: number;
  delayFrames?: number;
};

export const ContextPill: React.FC<ContextPillProps> = ({
  label,
  accent = "orange",
  mode = "light",
  durationInFrames,
  delayFrames = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: ENGINEERING_SPRING.firm,
  });

  const exit = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const isDark = mode === "dark";
  const accentColor = ACCENT_HEX[accent];

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONES.pillTop,
        left: SAFE_ZONES.marginLeft,
        right: SAFE_ZONES.marginRight,
        height: SAFE_ZONES.pillBottom - SAFE_ZONES.pillTop,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        opacity: Math.min(enter, exit),
        transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          padding: "16px 26px",
          borderRadius: 12,
          backgroundColor: isDark
            ? BLUEPRINT_COLORS.surfaceDark
            : BLUEPRINT_COLORS.surfaceLight,
          border: `1.5px solid ${
            isDark ? BLUEPRINT_COLORS.borderDark : BLUEPRINT_COLORS.borderLight
          }`,
          boxShadow: isDark ? CARD_SHADOW_DARK : CARD_SHADOW_LIGHT,
        }}
      >
        {/* Indicador cuadrado técnico mate */}
        <span
          style={{
            width: 12,
            height: 12,
            borderRadius: 3,
            backgroundColor: accentColor,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: BLUEPRINT_FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: isDark ? BLUEPRINT_COLORS.inkLight : BLUEPRINT_COLORS.inkDark,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};
