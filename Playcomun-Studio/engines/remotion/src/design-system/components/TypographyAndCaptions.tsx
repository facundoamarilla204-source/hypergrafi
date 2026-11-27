import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, EASE_EDITORIAL, FONT_BODY, FONT_DISPLAY, TOKENS } from "../tokens";

// ============================================================================
// 1. KineticTitle
// ============================================================================
export interface KineticTitleProps {
  text: string;
  highlightWords?: string[];
  variant?: "mask" | "words" | "stagger";
  level?: "hook" | "title";
  align?: "left" | "center";
  fontSize?: number;
  color?: string;
  highlightColor?: string;
  delayFrames?: number;
  staggerFrames?: number;
  maxWidth?: number;
}

export const KineticTitle: React.FC<KineticTitleProps> = ({
  text,
  highlightWords = [],
  variant = "words",
  level = "title",
  align = "left",
  fontSize,
  color = COLORS.text,
  highlightColor = COLORS.primary,
  delayFrames = 0,
  staggerFrames = 3,
  maxWidth = 900,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const resolvedSize =
    fontSize ?? (level === "hook" ? TOKENS.typography.scale.hook.default : TOKENS.typography.scale.title.default);
  const weight = level === "hook" ? TOKENS.typography.weights.hook : TOKENS.typography.weights.title;
  const lineHeight = level === "hook" ? 1.05 : 1.1;

  const words = text.split(" ");
  const normalizedHighlights = highlightWords.map((w) => w.toLowerCase().replace(/[.,¿?¡!:;]/g, ""));

  if (variant === "mask") {
    const progress = interpolate(frame, [delayFrames, delayFrames + 16], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_EDITORIAL,
    });
    return (
      <div style={{ overflow: "hidden", maxWidth, textAlign: align }}>
        <h1
          style={{
            margin: 0,
            fontFamily: FONT_DISPLAY,
            fontSize: resolvedSize,
            fontWeight: weight,
            lineHeight,
            color,
            transform: `translateY(${interpolate(progress, [0, 1], [100, 0])}%)`,
            opacity: interpolate(progress, [0, 0.35, 1], [0, 0.9, 1]),
          }}
        >
          {words.map((word, idx) => {
            const clean = word.toLowerCase().replace(/[.,¿?¡!:;]/g, "");
            const isHi = normalizedHighlights.includes(clean);
            return (
              <span key={`${word}-${idx}`} style={{ color: isHi ? highlightColor : color }}>
                {word}
                {idx < words.length - 1 ? " " : ""}
              </span>
            );
          })}
        </h1>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: Math.round(resolvedSize * 0.24),
        rowGap: Math.round(resolvedSize * 0.08),
        maxWidth,
      }}
    >
      {words.map((word, idx) => {
        const clean = word.toLowerCase().replace(/[.,¿?¡!:;]/g, "");
        const isHi = normalizedHighlights.includes(clean);
        const start = delayFrames + idx * (variant === "stagger" ? staggerFrames + 2 : staggerFrames);
        const p = spring({
          frame: Math.max(0, frame - start),
          fps,
          config: TOKENS.motion.spring.snappy,
        });

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: "inline-block",
              fontFamily: FONT_DISPLAY,
              fontSize: resolvedSize,
              fontWeight: weight,
              lineHeight,
              color: isHi ? highlightColor : color,
              opacity: interpolate(p, [0, 0.5, 1], [0, 0.9, 1]),
              transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px) scale(${interpolate(
                p,
                [0, 1],
                [TOKENS.motion.scaleFrom, 1]
              )})`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

// ============================================================================
// 2. KaraokeCaptions
// ============================================================================
export interface CaptionWord {
  word: string;
  startMs: number;
  endMs: number;
}

export interface CaptionPhrase {
  id: string;
  startMs: number;
  endMs: number;
  words: CaptionWord[];
}

export interface KaraokeCaptionsProps {
  phrases: CaptionPhrase[];
  fontSize?: number;
  maxWidth?: number;
  bottomOffset?: number;
  inverted?: boolean;
}

export const KaraokeCaptions: React.FC<KaraokeCaptionsProps> = ({
  phrases,
  fontSize = TOKENS.typography.scale.caption.default,
  maxWidth = 860,
  bottomOffset = 0,
  inverted = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const activePhrase = phrases.find((p) => currentMs >= p.startMs && currentMs <= p.endMs);
  if (!activePhrase) return null;

  const baseColor = inverted ? COLORS.onPrimary : COLORS.text;
  const activeColor = inverted ? COLORS.secondary : COLORS.primary;

  return (
    <div
      style={{
        width: "100%",
        maxWidth,
        margin: "0 auto",
        paddingBottom: bottomOffset,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: 14,
        rowGap: 8,
        textAlign: "center",
      }}
    >
      {activePhrase.words.map((w, idx) => {
        const isActive = currentMs >= w.startMs && currentMs <= w.endMs;
        const isPast = currentMs > w.endMs;
        const popScale = isActive ? 1.07 : 1;

        return (
          <span
            key={`${activePhrase.id}-${idx}`}
            style={{
              display: "inline-block",
              fontFamily: FONT_BODY,
              fontSize,
              fontWeight: TOKENS.typography.weights.subtitle,
              lineHeight: 1.24,
              color: isActive ? activeColor : baseColor,
              opacity: isActive || isPast ? 1 : 0.42,
              transform: `scale(${popScale})`,
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
