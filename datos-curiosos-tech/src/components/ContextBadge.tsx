import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  FONTS,
  hexToRgba,
  PALETTE,
  SEMANTIC_COLORS,
  VIDEO_CONFIG,
  type SemanticTone,
} from "../theme/palette";

type ContextBadgeProps = {
  label: string;
  sublabel?: string;
  tone?: SemanticTone;
  durationInFrames: number;
  delayFrames?: number;
};

export const ContextBadge: React.FC<ContextBadgeProps> = ({
  label,
  sublabel,
  tone = "cyan",
  durationInFrames,
  delayFrames = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = SEMANTIC_COLORS[tone];

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 20, stiffness: 160, mass: 0.85 },
  });

  const exit = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const pulse = 0.55 + 0.45 * Math.sin((frame / fps) * 6.0);

  return (
    <div
      style={{
        position: "absolute",
        bottom: VIDEO_CONFIG.safeArea.bottom + 36,
        left: VIDEO_CONFIG.safeArea.horizontal,
        right: VIDEO_CONFIG.safeArea.horizontal,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        opacity: Math.min(enter, exit),
        transform: `translateY(${interpolate(enter, [0, 1], [28, 0])}px)`,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          padding: "18px 34px",
          borderRadius: 999,
          backgroundColor: PALETTE.surfaceDark,
          border: `1.5px solid ${hexToRgba(accent, 0.42)}`,
          boxShadow: `0 12px 40px rgba(0, 0, 0, 0.55), 0 0 28px ${hexToRgba(accent, 0.22)}`,
        }}
      >
        {/* Indicador LED pulsante */}
        <span
          style={{
            position: "relative",
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: accent,
            boxShadow: `0 0 ${10 + pulse * 10}px ${accent}`,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: PALETTE.textWhite,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
      </div>

      {sublabel ? (
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 21,
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: PALETTE.textMuted,
          }}
        >
          {sublabel}
        </div>
      ) : null}
    </div>
  );
};
