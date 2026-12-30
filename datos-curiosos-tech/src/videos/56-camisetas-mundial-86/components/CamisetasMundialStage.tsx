import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import { CAMISETAS_MUNDIAL_CONFIG, SubtitleChunk } from "../script";

export const CAMISETAS_MUNDIAL_PALETTE = {
  bgNight: "#0B1C36",
  skyArg: "#38A1E8",
  skyLight: "#74C0F4",
  goldSun: "#F2C230",
  terracotta: "#C95B3C",
  alertRed: "#DC2626",
  slate: "#1E293B",
  cream: "#FFF7E0",
  ink: "#0B1C36",
  mutedWord: "rgba(255, 247, 224, 0.56)",
} as const;

export type ChronoBadgeProps = {
  text: string;
  accentColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const ChronoBadge: React.FC<ChronoBadgeProps> = ({
  text,
  accentColor = CAMISETAS_MUNDIAL_PALETTE.skyArg,
  top = 425,
  appearAtFrame = 16,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearAtFrame) return null;

  const pop = spring({
    frame: frame - appearAtFrame,
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 26,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: accentColor,
          color: CAMISETAS_MUNDIAL_PALETTE.cream,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 38,
          fontWeight: 900,
          padding: "12px 32px",
          borderRadius: 999,
          border: `5px solid ${CAMISETAS_MUNDIAL_PALETTE.ink}`,
          boxShadow: `0 9px 0 ${CAMISETAS_MUNDIAL_PALETTE.ink}, 0 18px 34px rgba(0,0,0,0.48)`,
          transform: `scale(${interpolate(pop, [0, 1], [0.55, 1])})`,
          opacity: pop,
          letterSpacing: "0.02em",
        }}
      >
        {text}
      </div>
    </div>
  );
};

type CamisetasMundialStageProps = {
  videoStartSec: number;
  videoEndSec: number;
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  badge?: ChronoBadgeProps;
};

export const CamisetasMundialStage: React.FC<CamisetasMundialStageProps> = ({
  videoStartSec,
  videoEndSec,
  durationInFrames,
  subtitles = [],
  transitionIn = "cut",
  badge,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 240, mass: 0.7 },
  });

  let enterTransform = "";
  if (transitionIn === "zoom") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [1.07, 1])})`;
  } else if (transitionIn === "zoomOut") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [0.95, 1])})`;
  } else if (transitionIn === "slideLeft") {
    enterTransform = `translateX(${interpolate(enter, [0, 1], [75, 0])}px)`;
  }

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeChunk =
    subtitles.length > 0
      ? subtitles.find((c) => frame >= c.from && frame < c.to) ??
        subtitles[subtitles.length - 1]
      : null;

  const chunkPop = activeChunk
    ? spring({
        frame: Math.max(0, frame - activeChunk.from),
        fps,
        config: { damping: 16, stiffness: 255, mass: 0.58 },
      })
    : 1;

  const clipFrames = Math.max(1, (videoEndSec - videoStartSec) * fps);
  const playbackRate = Number(
    (clipFrames / Math.max(1, durationInFrames)).toFixed(4)
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CAMISETAS_MUNDIAL_PALETTE.bgNight,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: enterTransform }}>
        <OffthreadVideo
          src={staticFile(CAMISETAS_MUNDIAL_CONFIG.cartoonVideoSrc)}
          startFrom={Math.round(videoStartSec * fps)}
          endAt={Math.round(videoEndSec * fps)}
          playbackRate={playbackRate}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 28, 54, 0.84) 0%, rgba(11, 28, 54, 0.34) 22%, rgba(11, 28, 54, 0) 40%, rgba(11, 28, 54, 0) 80%, rgba(11, 28, 54, 0.56) 100%)",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      {activeChunk ? (
        <div
          style={{
            position: "absolute",
            top: 170,
            left: 56,
            right: 56,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px 16px",
            zIndex: 25,
            transform: `scale(${interpolate(chunkPop, [0, 1], [0.92, 1])}) translateY(${interpolate(chunkPop, [0, 1], [12, 0])}px)`,
            opacity: chunkPop,
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive = frame >= word.s && frame <= word.e;
            const isPast = frame > word.e;
            const color = isActive
              ? CAMISETAS_MUNDIAL_PALETTE.goldSun
              : word.highlight
                ? CAMISETAS_MUNDIAL_PALETTE.skyLight
                : isPast
                  ? CAMISETAS_MUNDIAL_PALETTE.cream
                  : CAMISETAS_MUNDIAL_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 55,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color,
                  WebkitTextStroke: `3px ${CAMISETAS_MUNDIAL_PALETTE.ink}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 6px 0 ${CAMISETAS_MUNDIAL_PALETTE.ink}, 0 12px 24px rgba(0,0,0,0.68)`,
                  transform: isActive ? "scale(1.08)" : "scale(1)",
                  display: "inline-block",
                }}
              >
                {word.w}
              </span>
            );
          })}
        </div>
      ) : null}

      {badge ? <ChronoBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
