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
import { MEMORIA_VIEJA_CONFIG, SubtitleChunk } from "../script";

export const MEMORIA_PALETTE = {
  bgWarm: "#140D0B",
  gold: "#FBBF24",
  goldLight: "#FDE68A",
  cream: "#FFF9F0",
  slateMuted: "#94A3B8",
  slateDark: "#334155",
  alertRed: "#EF4444",
  ink: "#0D0A12",
  mutedWord: "rgba(255, 249, 240, 0.54)",
} as const;

export type ComicBadgeProps = {
  text: string;
  accentColor?: string;
  textColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const ComicBadge: React.FC<ComicBadgeProps> = ({
  text,
  accentColor = MEMORIA_PALETTE.gold,
  textColor = MEMORIA_PALETTE.ink,
  top = 420,
  appearAtFrame = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < appearAtFrame) return null;

  const pop = spring({
    frame: frame - appearAtFrame,
    fps,
    config: { damping: 13, stiffness: 255, mass: 0.65 },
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
        zIndex: 24,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: accentColor,
          color: textColor,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 42,
          fontWeight: 900,
          padding: "14px 36px",
          borderRadius: 999,
          border: `5px solid ${MEMORIA_PALETTE.ink}`,
          boxShadow: `0 9px 0 ${MEMORIA_PALETTE.ink}, 0 16px 32px rgba(0,0,0,0.48)`,
          transform: `scale(${interpolate(pop, [0, 1], [0.5, 1])})`,
          opacity: pop,
        }}
      >
        {text}
      </div>
    </div>
  );
};

type MemoriaStageProps = {
  videoStartSec: number;
  videoEndSec: number;
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  badge?: ComicBadgeProps;
  overlay?: React.ReactNode;
};

export const MemoriaStage: React.FC<MemoriaStageProps> = ({
  videoStartSec,
  videoEndSec,
  durationInFrames,
  subtitles = [],
  transitionIn = "cut",
  badge,
  overlay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 235, mass: 0.7 },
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
        config: { damping: 16, stiffness: 250, mass: 0.6 },
      })
    : 1;

  const clipFrames = Math.max(1, (videoEndSec - videoStartSec) * fps);
  const playbackRate = Number((clipFrames / Math.max(1, durationInFrames)).toFixed(4));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: MEMORIA_PALETTE.bgWarm,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: enterTransform }}>
        <OffthreadVideo
          src={staticFile(MEMORIA_VIEJA_CONFIG.cartoonVideoSrc)}
          startFrom={Math.round(videoStartSec * fps)}
          endAt={Math.round(videoEndSec * fps)}
          playbackRate={playbackRate}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Viñeta superior/inferior para contraste de subtítulos flotantes */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(16, 10, 8, 0.82) 0%, rgba(16, 10, 8, 0.34) 22%, rgba(16, 10, 8, 0) 40%, rgba(16, 10, 8, 0) 78%, rgba(16, 10, 8, 0.62) 100%)",
          pointerEvents: "none",
          zIndex: 18,
        }}
      />

      {/* Overlays gráficos específicos de cada escena */}
      {overlay}

      {/* Subtítulos flotantes en tercio superior (embedded-captions) */}
      {activeChunk ? (
        <div
          style={{
            position: "absolute",
            top: 165,
            left: 54,
            right: 54,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px 16px",
            zIndex: 26,
            transform: `scale(${interpolate(chunkPop, [0, 1], [0.92, 1])}) translateY(${interpolate(chunkPop, [0, 1], [12, 0])}px)`,
            opacity: chunkPop,
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive = frame >= word.s && frame <= word.e;
            const isPast = frame > word.e;
            const color = isActive
              ? MEMORIA_PALETTE.gold
              : word.highlight
                ? MEMORIA_PALETTE.goldLight
                : isPast
                  ? MEMORIA_PALETTE.cream
                  : MEMORIA_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 54,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color,
                  WebkitTextStroke: `3px ${MEMORIA_PALETTE.ink}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 6px 0 ${MEMORIA_PALETTE.ink}, 0 12px 24px rgba(0,0,0,0.68)`,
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

      {badge ? <ComicBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
