import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY } from "../branding";

export interface CaptionPhrase {
  startSec: number;
  endSec: number;
  text: string;
}

export interface KaraokeOverlayProps {
  phrases: CaptionPhrase[];
  bottomPx?: number;
}

export const KaraokeOverlay: React.FC<KaraokeOverlayProps> = ({
  phrases,
  bottomPx = 385,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activePhrase = phrases.find(
    (p) => currentSec >= p.startSec && currentSec <= p.endSec
  );

  if (!activePhrase) return null;

  const words = activePhrase.text.split(" ");
  const duration = Math.max(0.2, activePhrase.endSec - activePhrase.startSec);
  const elapsed = currentSec - activePhrase.startSec;
  const activeWordIdx = Math.min(
    words.length - 1,
    Math.floor((elapsed / duration) * words.length)
  );

  const boxOpacity = interpolate(
    currentSec,
    [
      activePhrase.startSec,
      activePhrase.startSec + 0.14,
      activePhrase.endSec - 0.14,
      activePhrase.endSec,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 132,
        bottom: bottomPx,
        zIndex: 90,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: boxOpacity,
      }}
    >
      <div
        style={{
          width: "100%",
          minHeight: 112,
          padding: "16px 24px",
          borderRadius: 24,
          backgroundColor: "rgba(255, 255, 255, 0.96)",
          border: `2px solid ${COLORS.border}`,
          boxShadow: "0 18px 44px rgba(17, 17, 17, 0.09)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 33,
            fontWeight: 600,
            lineHeight: 1.28,
            color: COLORS.text,
          }}
        >
          {words.map((word, idx) => {
            const isActive = idx === activeWordIdx;
            return (
              <span
                key={`${activePhrase.startSec}-${idx}`}
                style={{
                  display: "inline-block",
                  margin: "0 5px",
                  color: isActive ? COLORS.primary : COLORS.text,
                  transform: isActive ? "scale(1.04)" : "scale(1)",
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
