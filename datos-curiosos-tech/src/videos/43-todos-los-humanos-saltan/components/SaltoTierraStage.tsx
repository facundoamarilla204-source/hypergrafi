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
import { HUMANOS_SALTAN_CONFIG, SubtitleChunk } from "../script";

export const SALTO_PALETTE = {
  bgSpace: "#060B18",
  skyBlue: "#2563EB",
  cyan: "#38BDF8",
  alertRed: "#DC2626",
  goldWord: "#FFD23F",
  mint: "#10B981",
  amber: "#D97706",
  white: "#FFFDF7",
  ink: "#0B0D14",
  mutedWord: "rgba(255, 253, 247, 0.56)",
} as const;

export type ComicBadgeProps = {
  text: string;
  accentColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const SaltoBadge: React.FC<ComicBadgeProps> = ({
  text,
  accentColor = SALTO_PALETTE.skyBlue,
  top = 425,
  appearAtFrame = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearAtFrame) return null;

  const pop = spring({
    frame: frame - appearAtFrame,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.65 },
  });

  const wobble = Math.sin((frame - appearAtFrame) * 0.1) * 1.25;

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
          color: SALTO_PALETTE.white,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 41,
          fontWeight: 900,
          padding: "14px 36px",
          borderRadius: 999,
          border: `6px solid ${SALTO_PALETTE.ink}`,
          boxShadow: `0 10px 0 ${SALTO_PALETTE.ink}, 0 18px 34px rgba(0,0,0,0.48)`,
          transform: `scale(${interpolate(pop, [0, 1], [0.45, 1])}) rotate(${wobble}deg)`,
          opacity: pop,
          letterSpacing: "0.01em",
        }}
      >
        {text}
      </div>
    </div>
  );
};

type SaltoTierraStageProps = {
  videoStartSec: number;
  videoEndSec: number;
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  badge?: ComicBadgeProps;
};

export const SaltoTierraStage: React.FC<SaltoTierraStageProps> = ({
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
    enterTransform = `scale(${interpolate(enter, [0, 1], [1.08, 1])})`;
  } else if (transitionIn === "zoomOut") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [0.94, 1])})`;
  } else if (transitionIn === "slideLeft") {
    enterTransform = `translateX(${interpolate(enter, [0, 1], [85, 0])}px)`;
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
        backgroundColor: SALTO_PALETTE.bgSpace,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: enterTransform }}>
        <OffthreadVideo
          src={staticFile(HUMANOS_SALTAN_CONFIG.cartoonVideoSrc)}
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
            "linear-gradient(180deg, rgba(6, 11, 24, 0.82) 0%, rgba(6, 11, 24, 0.34) 22%, rgba(6, 11, 24, 0) 40%, rgba(6, 11, 24, 0) 80%, rgba(6, 11, 24, 0.56) 100%)",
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
              ? SALTO_PALETTE.goldWord
              : word.highlight
                ? "#7DD3FC"
                : isPast
                  ? SALTO_PALETTE.white
                  : SALTO_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 56,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color,
                  WebkitTextStroke: `3px ${SALTO_PALETTE.ink}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 6px 0 ${SALTO_PALETTE.ink}, 0 12px 24px rgba(0,0,0,0.68)`,
                  transform: isActive ? "scale(1.09)" : "scale(1)",
                  display: "inline-block",
                }}
              >
                {word.w}
              </span>
            );
          })}
        </div>
      ) : null}

      {badge ? <SaltoBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
