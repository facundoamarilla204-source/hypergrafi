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
import { NAVIDAD_ROJA_CONFIG, SubtitleChunk } from "../script";

export const CARTOON_PALETTE = {
  bgNight: "#0A1020",
  christmasRed: "#E01E2B",
  gold: "#FFD23F",
  mint: "#34D399",
  cream: "#FFF9F0",
  ink: "#0D0A12",
  mutedWord: "rgba(255, 249, 240, 0.56)",
} as const;

type ComicBadgeProps = {
  text: string;
  accentColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const ComicBadge: React.FC<ComicBadgeProps> = ({
  text,
  accentColor = CARTOON_PALETTE.christmasRed,
  top = 415,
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

  const wobble = Math.sin((frame - appearAtFrame) * 0.1) * 1.4;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 24,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: accentColor,
          color: CARTOON_PALETTE.cream,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 44,
          fontWeight: 900,
          padding: "16px 38px",
          borderRadius: 999,
          border: `6px solid ${CARTOON_PALETTE.ink}`,
          boxShadow: `0 10px 0 ${CARTOON_PALETTE.ink}, 0 18px 34px rgba(0,0,0,0.45)`,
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

type CartoonStageProps = {
  videoStartSec: number;
  videoEndSec: number;
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  badge?: ComicBadgeProps;
};

/**
 * Escenario Full-Bleed 1080×1920 que integra el render 3D cel-shaded de anim-cartoon
 * con subtítulos flotantes en el tercio superior (estilo embedded-captions) y badges cómic.
 */
export const CartoonStage: React.FC<CartoonStageProps> = ({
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
    [durationInFrames - 5, durationInFrames],
    [1, 0.9],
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
        config: { damping: 16, stiffness: 260, mass: 0.58 },
      })
    : 1;

  const clipDurationFrames = Math.max(1, (videoEndSec - videoStartSec) * fps);
  const syncedPlaybackRate = Number(
    (clipDurationFrames / Math.max(1, durationInFrames)).toFixed(4)
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CARTOON_PALETTE.bgNight,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: enterTransform }}>
        <OffthreadVideo
          src={staticFile(NAVIDAD_ROJA_CONFIG.cartoonVideoSrc)}
          startFrom={Math.round(videoStartSec * fps)}
          endAt={Math.round(videoEndSec * fps)}
          playbackRate={syncedPlaybackRate}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Viñeta superior para contraste nítido de los subtítulos flotantes en el tercio superior */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(10, 16, 32, 0.78) 0%, rgba(10, 16, 32, 0.32) 22%, rgba(10, 16, 32, 0) 40%, rgba(10, 16, 32, 0) 82%, rgba(10, 16, 32, 0.55) 100%)",
          pointerEvents: "none",
          zIndex: 14,
        }}
      />

      {/* Subtítulos flotantes en el tercio superior (embedded-captions) */}
      {activeChunk ? (
        <div
          style={{
            position: "absolute",
            top: 170,
            left: 58,
            right: 58,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px 16px",
            zIndex: 25,
            transform: `scale(${interpolate(chunkPop, [0, 1], [0.9, 1])}) translateY(${interpolate(chunkPop, [0, 1], [14, 0])}px)`,
            opacity: chunkPop,
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive = frame >= word.s && frame <= word.e;
            const isPast = frame > word.e;
            const color = isActive
              ? CARTOON_PALETTE.gold
              : word.highlight
                ? "#FFE58F"
                : isPast
                  ? CARTOON_PALETTE.cream
                  : CARTOON_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 56,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color,
                  WebkitTextStroke: `3px ${CARTOON_PALETTE.ink}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 6px 0 ${CARTOON_PALETTE.ink}, 0 12px 24px rgba(0,0,0,0.65)`,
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

      {/* Badge cómic opcional */}
      {badge ? <ComicBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
