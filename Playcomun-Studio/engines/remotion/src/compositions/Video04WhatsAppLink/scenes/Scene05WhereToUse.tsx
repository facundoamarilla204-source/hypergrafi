import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DashedConnector,
  InfoCard,
  KineticWord,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
} from "../../../shared";
import { WA_PLACEMENTS } from "../data";

const PlacementIcon: React.FC<{ id: string }> = ({ id }) => {
  if (id === "ig-bio") {
    return (
      <svg width="46" height="46" viewBox="0 0 36 36" fill="none">
        <rect x="5" y="5" width="26" height="26" rx="8" stroke={TUTORIAL_COLORS.text} strokeWidth="2.4" />
        <circle cx="18" cy="18" r="6" stroke={TUTORIAL_COLORS.primary} strokeWidth="2.4" />
        <circle cx="25.5" cy="10.5" r="1.8" fill={TUTORIAL_COLORS.primary} />
      </svg>
    );
  }
  if (id === "web-cta") {
    return (
      <svg width="46" height="46" viewBox="0 0 36 36" fill="none">
        <rect x="4" y="6" width="28" height="24" rx="5" stroke={TUTORIAL_COLORS.text} strokeWidth="2.4" />
        <path d="M4 13H32" stroke={TUTORIAL_COLORS.border} strokeWidth="2.2" />
        <rect x="10" y="18" width="16" height="7" rx="3.5" stroke={TUTORIAL_COLORS.primary} strokeWidth="2.4" />
      </svg>
    );
  }
  return (
    <svg width="46" height="46" viewBox="0 0 36 36" fill="none">
      <rect x="5" y="5" width="10" height="10" rx="2.5" stroke={TUTORIAL_COLORS.text} strokeWidth="2.4" />
      <rect x="21" y="5" width="10" height="10" rx="2.5" stroke={TUTORIAL_COLORS.text} strokeWidth="2.4" />
      <rect x="5" y="21" width="10" height="10" rx="2.5" stroke={TUTORIAL_COLORS.text} strokeWidth="2.4" />
      <rect x="21" y="21" width="4.5" height="4.5" rx="1" fill={TUTORIAL_COLORS.primary} />
      <rect x="27" y="27" width="4.5" height="4.5" rx="1" fill={TUTORIAL_COLORS.primary} />
      <rect x="27" y="21" width="4.5" height="4.5" rx="1" fill={TUTORIAL_COLORS.primaryLight} />
      <rect x="21" y="27" width="4.5" height="4.5" rx="1" fill={TUTORIAL_COLORS.primaryLight} />
    </svg>
  );
};

/**
 * Escena 05 — Dónde usarlo (Grilla progresiva) (0:35.97 – 0:41.07 | frames 1079–1232 | duration 153)
 * 3 bloques que aparecen de a uno con spring pop al ritmo de la voz,
 * conectados por finas líneas punteadas violetas.
 */
export const Scene05WhereToUse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TUTORIAL_COLORS.white} 0%, ${TUTORIAL_COLORS.lavender} 100%)`,
        paddingTop: REELS_SAFE_ZONES.top + 20,
        paddingBottom: REELS_SAFE_ZONES.bottom + 20,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      {/* Kinetic Header */}
      <KineticWord
        primary="Usalo en"
        accent="todos lados"
        primarySize={68}
        accentSize={74}
        delayFrames={2}
        accentDelayFrames={10}
      />

      {/* Progressive 3-block vertical stack with curved dashed violet connectors */}
      <div
        style={{
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {WA_PLACEMENTS.map((item, idx) => {
          const isVisible = frame >= item.triggerFrame;
          const cardPop = isVisible
            ? spring({
                frame: frame - item.triggerFrame,
                fps,
                config: MOTION_SPRING.snappy,
              })
            : 0;

          const isLatest =
            isVisible &&
            (idx === WA_PLACEMENTS.length - 1 || frame < WA_PLACEMENTS[idx + 1].triggerFrame);

          return (
            <React.Fragment key={item.id}>
              {idx > 0 ? (
                <DashedConnector
                  idSuffix={`s5-link-${idx}`}
                  width={260}
                  height={56}
                  d={
                    idx === 1
                      ? "M 130 4 C 130 28, 178 28, 130 52"
                      : "M 130 4 C 130 28, 82 28, 130 52"
                  }
                  color={TUTORIAL_COLORS.primary}
                  strokeWidth={3.2}
                  delayFrames={item.triggerFrame - 10}
                  durationFrames={12}
                  endDot={{ x: 130, y: 52 }}
                />
              ) : null}

              <div
                style={{
                  width: "100%",
                  maxWidth: 780,
                  opacity: cardPop,
                  transform: `scale(${interpolate(cardPop, [0, 1], [0.88, 1])}) translateY(${interpolate(
                    cardPop,
                    [0, 1],
                    [22, 0]
                  )}px)`,
                }}
              >
                <InfoCard
                  variant={isLatest ? "accent" : "white"}
                  padding="26px 32px"
                  delayFrames={item.triggerFrame}
                  style={{
                    border: `2px solid ${
                      isLatest ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.border
                    }`,
                    backgroundColor: TUTORIAL_COLORS.white,
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                  }}
                >
                  <div
                    style={{
                      width: 82,
                      height: 82,
                      borderRadius: 22,
                      backgroundColor: TUTORIAL_COLORS.lavender,
                      border: `1.5px solid ${TUTORIAL_COLORS.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <PlacementIcon id={item.id} />
                  </div>

                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div
                      style={{
                        fontFamily: TUTORIAL_FONTS.display,
                        fontSize: 36,
                        fontWeight: 800,
                        color: TUTORIAL_COLORS.text,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontFamily: TUTORIAL_FONTS.body,
                        fontSize: 23,
                        fontWeight: 500,
                        color: TUTORIAL_COLORS.textMuted,
                      }}
                    >
                      {item.subtitle}
                    </div>
                  </div>

                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 999,
                      backgroundColor: isLatest ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.lavender,
                      color: isLatest ? TUTORIAL_COLORS.white : TUTORIAL_COLORS.primary,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TUTORIAL_FONTS.display,
                      fontSize: 22,
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    0{idx + 1}
                  </div>
                </InfoCard>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      <div style={{ height: 12 }} />
    </AbsoluteFill>
  );
};
