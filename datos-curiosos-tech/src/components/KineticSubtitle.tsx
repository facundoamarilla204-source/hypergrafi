import React, { useMemo } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS, PALETTE, VIDEO_CONFIG } from "../theme/palette";

type KineticSubtitleProps = {
  text: string;
  keywords?: string[];
  durationInFrames: number;
  startDelayFrames?: number;
  topicTag?: string;
};

function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,;:!?¿¡"()]/g, "");
}

export const KineticSubtitle: React.FC<KineticSubtitleProps> = ({
  text,
  keywords = [],
  durationInFrames,
  startDelayFrames = 14,
  topicTag,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const normalizedKeywords = useMemo(
    () => new Set(keywords.map((k) => normalizeWord(k))),
    [keywords]
  );

  // Distribución temporal fluida palabra por palabra ocupando ~76% de la escena
  const activeWindow = Math.max(60, Math.floor(durationInFrames * 0.76) - startDelayFrames);
  const framesPerWord = activeWindow / Math.max(1, words.length);

  // Entrada general del bloque
  const blockEnter = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 140, mass: 0.9 },
  });

  const blockExit = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeWordIndex = Math.floor((frame - startDelayFrames) / framesPerWord);

  return (
    <div
      style={{
        position: "absolute",
        top: VIDEO_CONFIG.safeArea.top + 36,
        left: VIDEO_CONFIG.safeArea.horizontal,
        right: VIDEO_CONFIG.safeArea.horizontal,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 22,
        opacity: Math.min(blockEnter, blockExit),
        transform: `translateY(${interpolate(blockEnter, [0, 1], [22, 0])}px)`,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      {topicTag ? (
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: PALETTE.cyan,
            padding: "8px 20px",
            borderRadius: 999,
            background: "rgba(6, 182, 212, 0.1)",
            border: "1px solid rgba(6, 182, 212, 0.28)",
          }}
        >
          {topicTag}
        </div>
      ) : null}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: 16,
          rowGap: 14,
          maxWidth: 920,
          textAlign: "center",
          fontFamily: FONTS.display,
          fontSize: 58,
          fontWeight: 800,
          lineHeight: 1.24,
          letterSpacing: "-0.02em",
        }}
      >
        {words.map((word, index) => {
          const wordStart = startDelayFrames + index * framesPerWord;
          const isReached = frame >= wordStart;
          const isCurrent = index === activeWordIndex;
          const isKeyword = normalizedKeywords.has(normalizeWord(word));

          const highlightSpring = spring({
            frame: Math.max(0, frame - wordStart),
            fps,
            config: { damping: 18, stiffness: 220, mass: 0.7 },
          });

          const showPill = isKeyword && isReached;
          const pillScale = showPill
            ? interpolate(highlightSpring, [0, 1], [0.86, isCurrent ? 1.05 : 1])
            : 1;

          const textColor = isReached ? PALETTE.textWhite : PALETTE.textMuted;

          return (
            <span
              key={`${word}-${index}`}
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: isKeyword ? "4px 18px" : "4px 2px",
                borderRadius: 16,
                color: textColor,
                transform: `scale(${
                  showPill
                    ? pillScale
                    : isCurrent
                    ? interpolate(highlightSpring, [0, 1], [0.97, 1.03])
                    : 1
                })`,
                textShadow: isReached
                  ? "0 4px 24px rgba(0, 0, 0, 0.55)"
                  : "none",
              }}
            >
              {/* Píldora azul #2563EB sobre la palabra clave activa */}
              {isKeyword ? (
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 16,
                    backgroundColor: PALETTE.subtitlePillBlue,
                    opacity: showPill ? interpolate(highlightSpring, [0, 1], [0, 1]) : 0,
                    boxShadow: showPill
                      ? `0 0 28px ${PALETTE.subtitlePillGlow}, inset 0 1px 0 rgba(255,255,255,0.28)`
                      : "none",
                    zIndex: -1,
                  }}
                />
              ) : null}
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
