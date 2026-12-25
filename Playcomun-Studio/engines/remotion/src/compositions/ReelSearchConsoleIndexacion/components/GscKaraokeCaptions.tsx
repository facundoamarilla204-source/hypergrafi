import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { GscCaptionBlock } from "../captions";
import { GSC_COLORS, GSC_FONTS, GSC_SAFE_ZONE } from "../tokens";

export interface GscKaraokeCaptionsProps {
  segments: GscCaptionBlock[];
  bottomPx?: number;
}

/**
 * Subtítulos tipo karaoke sin contenedor, sincronizados por frames.
 * Work Sans SemiBold, máximo 2 líneas, palabra activa en #7C3AED.
 */
export const GscKaraokeCaptions: React.FC<GscKaraokeCaptionsProps> = ({
  segments,
  bottomPx = GSC_SAFE_ZONE.captionBottom,
}) => {
  const frame = useCurrentFrame();

  const active = segments.find(
    (seg) => frame >= seg.startFrame && frame <= seg.endFrame
  );

  if (!active) return null;

  const opacity = interpolate(
    frame,
    [
      active.startFrame,
      active.startFrame + 4,
      active.endFrame - 4,
      active.endFrame,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(
    frame,
    [active.startFrame, active.startFrame + 5],
    [6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: GSC_SAFE_ZONE.left,
        right: GSC_SAFE_ZONE.right,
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
            fontFamily: GSC_FONTS.body,
            fontSize: 33,
            fontWeight: 600,
            lineHeight: 1.26,
            letterSpacing: "-0.015em",
            color: GSC_COLORS.ink,
          }}
        >
          {line.map((item, wordIdx) => {
            const isActive =
              frame >= item.startFrame && frame < item.endFrame;
            const isSpoken = frame >= item.endFrame;
            const emphasis = isActive
              ? interpolate(
                  frame,
                  [
                    item.startFrame,
                    Math.min(item.endFrame, item.startFrame + 3),
                  ],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                )
              : 0;

            return (
              <span
                key={`${active.id}-${lineIdx}-${wordIdx}`}
                style={{
                  display: "inline-block",
                  margin: "0 4px",
                  color: isActive
                    ? GSC_COLORS.primary
                    : isSpoken
                      ? GSC_COLORS.ink
                      : "#3F3F46",
                  scale: `${1 + emphasis * 0.035}`,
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
