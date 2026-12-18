import React, { useMemo } from "react";
import {
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS } from "./fonts";
import { COLORS } from "./theme";
import type { SubtitleCue } from "./types";

interface SubtitlesProps {
  cues: SubtitleCue[];
  highlightKeywords: string[];
}

interface TextSegment {
  text: string;
  highlighted: boolean;
}

const escapeRegExp = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const splitHighlightedText = (
  text: string,
  keywords: string[],
): TextSegment[] => {
  const cleaned = keywords
    .map((k) => k.trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  if (cleaned.length === 0) {
    return [{ text, highlighted: false }];
  }

  const pattern = cleaned
    .map((kw) => `(?<![\\p{L}\\p{N}])${escapeRegExp(kw)}(?![\\p{L}\\p{N}])`)
    .join("|");

  const regex = new RegExp(`(${pattern})`, "giu");
  const parts = text.split(regex);

  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({
      text: part,
      highlighted: cleaned.some(
        (kw) => kw.toLocaleLowerCase("es") === part.toLocaleLowerCase("es"),
      ),
    }));
};

/**
 * Synchronized short-block subtitle display rendered inside the bottom UIFrame card.
 * Uses Plus Jakarta Sans Bold in crisp white with soft gold (#F5C26B) keyword accents.
 */
export const Subtitles: React.FC<SubtitlesProps> = ({
  cues,
  highlightKeywords,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeSec = frame / fps;

  const activeCue = useMemo(
    () =>
      cues.find(
        (cue) =>
          currentTimeSec >= cue.startSec && currentTimeSec <= cue.endSec,
      ) ?? null,
    [cues, currentTimeSec],
  );

  if (!activeCue) {
    return (
      <div
        style={{
          minHeight: 118,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      />
    );
  }

  const cueStartFrame = Math.round(activeCue.startSec * fps);
  const cueEndFrame = Math.round(activeCue.endSec * fps);
  const localFrame = frame - cueStartFrame;
  const cueDuration = Math.max(1, cueEndFrame - cueStartFrame);

  const fadeInFrames = Math.min(12, Math.floor(cueDuration / 3));
  const fadeOutFrames = Math.min(10, Math.floor(cueDuration / 3));

  const opacity = interpolate(
    localFrame,
    [
      0,
      fadeInFrames,
      Math.max(fadeInFrames + 1, cueDuration - fadeOutFrames),
      cueDuration,
    ],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const translateY = interpolate(localFrame, [0, fadeInFrames], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const segments = splitHighlightedText(activeCue.text, highlightKeywords);

  return (
    <div
      style={{
        minHeight: 118,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: FONTS.body,
        fontWeight: 700,
        fontSize: 48,
        lineHeight: 1.24,
        letterSpacing: "-0.01em",
        color: COLORS.white,
        opacity,
        translate: `0px ${translateY}px`,
        textShadow: "0 2px 10px rgba(7, 9, 15, 0.75)",
      }}
    >
      <span>
        {segments.map((seg, idx) =>
          seg.highlighted ? (
            <span
              key={idx}
              style={{
                color: COLORS.gold,
              }}
            >
              {seg.text}
            </span>
          ) : (
            <React.Fragment key={idx}>{seg.text}</React.Fragment>
          ),
        )}
      </span>
    </div>
  );
};
