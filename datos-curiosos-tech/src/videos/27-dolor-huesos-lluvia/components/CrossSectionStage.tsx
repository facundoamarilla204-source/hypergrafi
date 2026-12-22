import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { SubtitleChunk } from "../script";

export const HUESOS_PALETTE = {
  bgDeep: "#0F172A",
  cyanPressure: "#38BDF8",
  cyanLight: "#BAE6FD",
  coralNerve: "#FF6B4A",
  amberTissue: "#FBBF24",
  amberLight: "#FDE68A",
  mintScience: "#34D399",
  cream: "#FFF9F0",
  mutedWord: "rgba(226, 232, 240, 0.42)",
} as const;

type CrossSectionStageProps = {
  subtitles: SubtitleChunk[];
  durationInFrames: number;
  stageBackground?: string;
  stageBorderColor?: string;
  children: React.ReactNode;
};

/**
 * Layout vertical "Illustrated Cross-Section Explainer" (1080x1920 @ 60fps):
 * - Zona superior (0px–420px): #0F172A limpio, exclusivo para subtítulos dinámicos grandes.
 * - Zona central (420px–1520px): Escenario ilustrado en corte transversal (1100px alto).
 * - Zona inferior (1520px–1920px): #0F172A limpio para respetar UI de TikTok/Reels/Shorts.
 */
export const CrossSectionStage: React.FC<CrossSectionStageProps> = ({
  subtitles,
  durationInFrames,
  stageBackground = "linear-gradient(180deg, #172036 0%, #1F243B 68%, #14192B 100%)",
  stageBorderColor = "rgba(56, 189, 248, 0.24)",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stageEnter = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 150, mass: 0.85 },
  });

  const sceneFadeOut = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeChunk =
    subtitles.find((c) => frame >= c.from && frame < c.to) ??
    subtitles[subtitles.length - 1];

  const chunkEnter = activeChunk
    ? spring({
        frame: Math.max(0, frame - activeChunk.from),
        fps,
        config: { damping: 20, stiffness: 200, mass: 0.7 },
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: HUESOS_PALETTE.bgDeep,
        opacity: sceneFadeOut,
      }}
    >
      {/* ================================================================= */}
      {/* ZONA SUPERIOR (0px–420px): SUBTÍTULOS DINÁMICOS GRANDES           */}
      {/* ================================================================= */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 420,
          backgroundColor: HUESOS_PALETTE.bgDeep,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "74px 64px 26px 64px",
          zIndex: 20,
        }}
      >
        {activeChunk ? (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              columnGap: 16,
              rowGap: 10,
              maxWidth: 952,
              textAlign: "center",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 52,
              fontWeight: 900,
              lineHeight: 1.2,
              letterSpacing: "-0.015em",
              opacity: chunkEnter,
              transform: `translateY(${interpolate(chunkEnter, [0, 1], [14, 0])}px)`,
            }}
          >
            {activeChunk.words.map((item, idx) => {
              const isReached = frame >= item.s;
              const isSpeaking = frame >= item.s && frame <= item.e + 8;

              const pop = spring({
                frame: Math.max(0, frame - item.s),
                fps,
                config: { damping: 14, stiffness: 240, mass: 0.55 },
              });

              const color = !isReached
                ? HUESOS_PALETTE.mutedWord
                : item.highlight
                  ? HUESOS_PALETTE.mintScience
                  : "#FFFFFF";

              const scale = isSpeaking
                ? interpolate(pop, [0, 1], [0.94, 1.08])
                : 1;

              const textShadow = !isReached
                ? "none"
                : item.highlight
                  ? "0 4px 22px rgba(52, 211, 153, 0.45), 0 2px 10px rgba(0,0,0,0.65)"
                  : "0 4px 18px rgba(0, 0, 0, 0.7)";

              return (
                <span
                  key={`${item.w}-${idx}-${item.s}`}
                  style={{
                    display: "inline-block",
                    color,
                    transform: `scale(${scale})`,
                    textShadow,
                    transition: "color 60ms linear",
                  }}
                >
                  {item.w}
                </span>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* ================================================================= */}
      {/* ZONA CENTRAL (420px–1520px): ESCENARIO EN CORTE TRANSVERSAL       */}
      {/* ================================================================= */}
      <div
        style={{
          position: "absolute",
          top: 420,
          left: 44,
          right: 44,
          height: 1100,
          borderRadius: 44,
          background: stageBackground,
          border: `3px solid ${stageBorderColor}`,
          boxShadow:
            "0 24px 70px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
          overflow: "hidden",
          transform: `scale(${interpolate(stageEnter, [0, 1], [0.965, 1])})`,
          opacity: stageEnter,
          zIndex: 10,
        }}
      >
        {children}
      </div>

      {/* ================================================================= */}
      {/* ZONA INFERIOR (1520px–1920px): BASE OSCURA LIMPIA (SAFE AREA)     */}
      {/* ================================================================= */}
      <div
        style={{
          position: "absolute",
          top: 1520,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: HUESOS_PALETTE.bgDeep,
          zIndex: 5,
        }}
      />
    </AbsoluteFill>
  );
};
