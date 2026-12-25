import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { KaraokeLineGroup } from "../captions";
import { REEL_COLORS, REEL_FONTS, REEL_SAFE_ZONE } from "../tokens";

export interface KaraokeCaptionsProps {
  segments: KaraokeLineGroup[];
  bottomPx?: number;
}

/**
 * Subtítulos karaoke sin contenedor ni caja: tipografía limpia en Work Sans SemiBold,
 * máximo 2 líneas, palabra activa destacada en #7C3AED directamente sobre el lienzo claro.
 */
export const KaraokeCaptions: React.FC<KaraokeCaptionsProps> = ({
  segments,
  bottomPx = REEL_SAFE_ZONE.captionBottom,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const active = segments.find(
    (seg) => currentSec >= seg.startSec && currentSec <= seg.endSec
  );

  if (!active) return null;

  const opacity = interpolate(
    currentSec,
    [
      active.startSec,
      active.startSec + 0.1,
      active.endSec - 0.1,
      active.endSec,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(
    currentSec,
    [active.startSec, active.startSec + 0.14],
    [8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: REEL_SAFE_ZONE.left,
        right: REEL_SAFE_ZONE.right,
        bottom: bottomPx,
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        textAlign: "center",
        pointerEvents: "none",
        opacity,
        translate: `0px ${translateY}px`,
      }}
    >
      {active.lines.map((line, lineIdx) => (
        <div
          key={`${active.id}-line-${lineIdx}`}
          style={{
            fontFamily: REEL_FONTS.body,
            fontSize: 36,
            fontWeight: 600,
            lineHeight: 1.24,
            letterSpacing: "-0.015em",
            color: REEL_COLORS.ink,
            whiteSpace: "nowrap",
          }}
        >
          {line.map((item, wordIdx) => {
            const isActive =
              currentSec >= item.startSec && currentSec < item.endSec;
            const isSpoken = currentSec >= item.endSec;
            const emphasis = isActive
              ? interpolate(
                  currentSec,
                  [item.startSec, Math.min(item.endSec, item.startSec + 0.08)],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                )
              : 0;

            return (
              <span
                key={`${active.id}-${lineIdx}-${wordIdx}`}
                style={{
                  display: "inline-block",
                  margin: "0 5px",
                  color: isActive
                    ? REEL_COLORS.primary
                    : isSpoken
                      ? REEL_COLORS.ink
                      : "#3F3F46",
                  scale: `${1 + emphasis * 0.04}`,
                }}
              >
                {item.word}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
