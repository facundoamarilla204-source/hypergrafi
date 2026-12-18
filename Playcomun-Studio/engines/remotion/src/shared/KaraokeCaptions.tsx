import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { REELS_SAFE_ZONES, TUTORIAL_COLORS, TUTORIAL_FONTS } from "./theme";

export interface WordTimestamp {
  word: string;
  startSec: number;
  endSec: number;
}

export interface CaptionSegment {
  startSec: number;
  endSec: number;
  words: WordTimestamp[];
}

export interface KaraokeCaptionsProps {
  segments: CaptionSegment[];
  bottomPx?: number;
}

/**
 * Convierte frases con startSec/endSec en segmentos con timestamps palabra por palabra.
 * Pensado para reemplazar fácilmente con timestamps exactos de Whisper / ElevenLabs luego.
 */
export const buildCaptionSegments = (
  phrases: Array<{ startSec: number; endSec: number; text: string }>
): CaptionSegment[] => {
  return phrases.map((phrase) => {
    const rawWords = phrase.text.trim().split(/\s+/).filter(Boolean);
    const totalChars = rawWords.reduce((acc, w) => acc + Math.max(2, w.length), 0);
    const totalDuration = Math.max(0.25, phrase.endSec - phrase.startSec);

    let cursor = phrase.startSec;
    const words: WordTimestamp[] = rawWords.map((word, index) => {
      const weight = Math.max(2, word.length) / totalChars;
      const duration = totalDuration * weight;
      const startSec = cursor;
      const endSec = index === rawWords.length - 1 ? phrase.endSec : cursor + duration;
      cursor = endSec;
      return { word, startSec, endSec };
    });

    return {
      startSec: phrase.startSec,
      endSec: phrase.endSec,
      words,
    };
  });
};

export const KaraokeCaptions: React.FC<KaraokeCaptionsProps> = ({
  segments,
  bottomPx = REELS_SAFE_ZONES.captionBottom,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSegment = segments.find(
    (seg) => currentSec >= seg.startSec && currentSec <= seg.endSec
  );

  if (!activeSegment) return null;

  const opacity = interpolate(
    currentSec,
    [
      activeSegment.startSec,
      activeSegment.startSec + 0.12,
      activeSegment.endSec - 0.12,
      activeSegment.endSec,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: REELS_SAFE_ZONES.left,
        right: REELS_SAFE_ZONES.right,
        bottom: bottomPx,
        zIndex: 100,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 904,
          padding: "16px 26px",
          borderRadius: 22,
          backgroundColor: "rgba(255, 255, 255, 0.96)",
          border: `1.5px solid ${TUTORIAL_COLORS.border}`,
          boxShadow: "0 16px 40px rgba(17, 17, 17, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 32,
            fontWeight: 600,
            lineHeight: 1.28,
            color: TUTORIAL_COLORS.text,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {activeSegment.words.map((item, idx) => {
            const isActive = currentSec >= item.startSec && currentSec < item.endSec;
            const activeEmphasis = isActive
              ? interpolate(
                  currentSec,
                  [item.startSec, Math.min(item.endSec, item.startSec + 0.09)],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                )
              : 0;

            return (
              <span
                key={`${activeSegment.startSec}-${idx}`}
                style={{
                  display: "inline-block",
                  margin: "0 5px",
                  color: isActive ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.text,
                  transform: `scale(${1 + activeEmphasis * 0.05})`,
                }}
              >
                {item.word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
