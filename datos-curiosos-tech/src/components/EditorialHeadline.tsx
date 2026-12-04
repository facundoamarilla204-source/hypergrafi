import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ACCENT_HEX,
  BLUEPRINT_FONTS,
  FRIENDLY_COLORS,
  FRIENDLY_SPRING,
  SAFE_ZONES,
  type BlueprintAccent,
  type BlueprintMode,
} from "../theme/tokens";

type EditorialHeadlineProps = {
  prefix?: string;
  highlight: React.ReactNode;
  suffix?: string;
  accent?: BlueprintAccent;
  mode?: BlueprintMode;
  durationInFrames: number;
  delayFrames?: number;
};

export const EditorialHeadline: React.FC<EditorialHeadlineProps> = ({
  prefix,
  highlight,
  suffix,
  accent = "orange",
  mode = "light",
  durationInFrames,
  delayFrames = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: FRIENDLY_SPRING.pop,
  });

  const highlightPop = spring({
    frame: Math.max(0, frame - delayFrames - 7),
    fps,
    config: FRIENDLY_SPRING.bouncy,
  });

  const exit = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const inkColor =
    mode === "dark" ? FRIENDLY_COLORS.textCream : FRIENDLY_COLORS.textNavy;
  const accentBg = ACCENT_HEX[accent];
  const highlightTextColor =
    accent === "yellow" ? FRIENDLY_COLORS.textNavy : "#FFFFFF";
  const suffixStartsWithPunctuation = suffix ? /^[?!.,:;]/.test(suffix) : false;

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONES.headlineTop,
        left: SAFE_ZONES.marginLeft,
        right: SAFE_ZONES.marginRight,
        height: SAFE_ZONES.headlineBottom - SAFE_ZONES.headlineTop,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        textAlign: "center",
        opacity: Math.min(enter, exit),
        transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      <div
        style={{
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 66,
          fontWeight: 900,
          lineHeight: 1.24,
          letterSpacing: "0.005em",
          color: inkColor,
        }}
      >
        {prefix ? <span>{prefix} </span> : null}
        <span
          style={{
            display: "inline-block",
            backgroundColor: accentBg,
            color: highlightTextColor,
            padding: "8px 26px 10px 26px",
            borderRadius: 22,
            lineHeight: 1.12,
            transform: `scale(${interpolate(highlightPop, [0, 1], [0.84, 1])})`,
            transformOrigin: "center center",
            boxShadow: "0 10px 24px rgba(30, 41, 59, 0.14)",
          }}
        >
          {highlight}
        </span>
        {suffix ? (
          <span>{suffixStartsWithPunctuation ? suffix : ` ${suffix}`}</span>
        ) : null}
      </div>
    </div>
  );
};
