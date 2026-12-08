import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, FONT_BODY } from "../../../theme/brand";

export interface SubtitleFragment {
  id: string;
  sceneId: string;
  text: string;
  highlights: string[];
  startSec: number;
  endSec: number;
}

interface SyncedSubtitlesProps {
  fragments: SubtitleFragment[];
}

const cleanToken = (s: string) =>
  s
    .toLowerCase()
    .replace(/[¿?¡!.,:;"]/g, "")
    .trim();

/**
 * Subtítulos sincronizados con el audio real (Manrope Bold, palabras clave en rojo).
 * - Aparecen por fragmentos cortos.
 * - Respetan zonas seguras de Instagram Reels y TikTok (bottom: 232px, márgenes laterales amplios).
 * - Tamaño calibrado para lectura cómoda sin tapar jamás las ilustraciones.
 */
export const SyncedSubtitles: React.FC<SyncedSubtitlesProps> = ({
  fragments,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const active = fragments.find(
    (f) => currentSec >= f.startSec - 0.04 && currentSec <= f.endSec + 0.1
  );

  if (!active) {
    return null;
  }

  const localFrames = Math.max(0, (currentSec - active.startSec) * fps);
  const pop = spring({
    frame: localFrames,
    fps,
    config: { damping: 22, stiffness: 210, mass: 0.7 },
  });

  const fadeOut = interpolate(
    currentSec,
    [active.endSec - 0.08, active.endSec + 0.1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const words = active.text.split(" ");
  const dur = Math.max(0.25, active.endSec - active.startSec);
  const progress = Math.min(1, Math.max(0, (currentSec - active.startSec) / dur));
  const currentWordIndex = Math.min(
    words.length - 1,
    Math.floor(progress * words.length)
  );

  const highlightSet = new Set(
    active.highlights.flatMap((h) => h.split(" ").map(cleanToken))
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 78,
        right: 94,
        bottom: 232,
        zIndex: 80,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: Math.min(pop, fadeOut),
        transform: `translateY(${interpolate(pop, [0, 1], [10, 0])}px)`,
      }}
    >
      <div
        style={{
          maxWidth: 890,
          padding: "16px 28px",
          borderRadius: 20,
          backgroundColor: "rgba(255, 255, 255, 0.94)",
          border: `1.5px solid ${BRAND_COLORS.hairline}`,
          boxShadow: "0 12px 32px rgba(30, 30, 30, 0.07)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 1.28,
            letterSpacing: "-0.01em",
            color: BRAND_COLORS.graphite,
          }}
        >
          {words.map((word, idx) => {
            const isKeyword = highlightSet.has(cleanToken(word));
            const isSpokenNow = idx === currentWordIndex;
            const isSpokenAlready = idx <= currentWordIndex;

            return (
              <span
                key={`${active.id}-${idx}`}
                style={{
                  display: "inline-block",
                  margin: "0 4.5px",
                  fontWeight: isKeyword ? 800 : 700,
                  color: isKeyword
                    ? BRAND_COLORS.red
                    : isSpokenAlready
                    ? BRAND_COLORS.graphite
                    : "#57534E",
                  transform: isSpokenNow ? "scale(1.035)" : "scale(1)",
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
