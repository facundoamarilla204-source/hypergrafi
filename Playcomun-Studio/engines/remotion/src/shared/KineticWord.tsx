import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_EASE, MOTION_SPRING, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface KineticWordProps {
  /** Primary heavy line (Plus Jakarta Sans ExtraBold in #111111) */
  primary: string;
  /** Accent punchline (Plus Jakarta Sans Bold Italic in #7C3AED) */
  accent: string;
  layout?: "stacked" | "inline";
  align?: "center" | "left";
  primarySize?: number;
  accentSize?: number;
  delayFrames?: number;
  accentDelayFrames?: number;
  showUnderline?: boolean;
  style?: React.CSSProperties;
}

/**
 * Two-level kinetic typography for Playcomun's dynamic editorial rhythm:
 * Heavy upright anchor word + italic violet punchline with spring pop.
 */
export const KineticWord: React.FC<KineticWordProps> = ({
  primary,
  accent,
  layout = "stacked",
  align = "center",
  primarySize = 68,
  accentSize,
  delayFrames = 0,
  accentDelayFrames = 8,
  showUnderline = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localPrimary = Math.max(0, frame - delayFrames);
  const localAccent = Math.max(0, frame - (delayFrames + accentDelayFrames));

  const primarySpring = spring({
    frame: localPrimary,
    fps,
    config: MOTION_SPRING.snappy,
  });

  const accentSpring = spring({
    frame: localAccent,
    fps,
    config: { damping: 16, stiffness: 280, mass: 0.75 },
  });

  const underlineProgress = interpolate(localAccent, [4, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const resolvedAccentSize = accentSize ?? Math.round(primarySize * 1.04);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: layout === "stacked" ? "column" : "row",
        flexWrap: layout === "inline" ? "wrap" : "nowrap",
        alignItems:
          layout === "stacked"
            ? align === "center"
              ? "center"
              : "flex-start"
            : "baseline",
        justifyContent: align === "center" ? "center" : "flex-start",
        textAlign: align,
        gap: layout === "stacked" ? 2 : 16,
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: TUTORIAL_FONTS.display,
          fontSize: primarySize,
          fontWeight: 800,
          lineHeight: 1.04,
          letterSpacing: "-0.03em",
          color: TUTORIAL_COLORS.text,
          opacity: primarySpring,
          transform: `translateY(${interpolate(primarySpring, [0, 1], [24, 0])}px)`,
          display: "inline-block",
        }}
      >
        {primary}
      </span>

      <span
        style={{
          position: "relative",
          fontFamily: TUTORIAL_FONTS.display,
          fontSize: resolvedAccentSize,
          fontWeight: 800,
          fontStyle: "italic",
          lineHeight: 1.06,
          letterSpacing: "-0.025em",
          color: TUTORIAL_COLORS.primary,
          opacity: accentSpring,
          transform: `translateY(${interpolate(accentSpring, [0, 1], [20, 0])}px) scale(${interpolate(
            accentSpring,
            [0, 1],
            [0.9, 1]
          )})`,
          display: "inline-block",
        }}
      >
        {accent}
        {showUnderline ? (
          <svg
            width="100%"
            height="14"
            viewBox="0 0 220 14"
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              left: 0,
              bottom: -8,
              width: "100%",
              height: 12,
              overflow: "visible",
            }}
          >
            <path
              d="M4 10 Q 110 2 216 9"
              stroke={TUTORIAL_COLORS.primaryLight}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - underlineProgress}
            />
          </svg>
        ) : null}
      </span>
    </div>
  );
};
