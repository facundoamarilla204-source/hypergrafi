import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS } from "../../../theme/tokens";
import {
  ComicBadgeProps,
  SnowOverlay,
  TREGUA_PALETTE,
  TreguaBadge,
} from "../../38-tregua-navidad-1914-p1/components/TreguaStage";
import { SubtitleChunk, TREGUA_P2_CONFIG } from "../script";

type TreguaP2StageProps = {
  previewImageSrc: string;
  videoStartSec: number;
  videoEndSec: number;
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  kenBurns?: "in" | "out" | "panRight" | "panLeft";
  badge?: ComicBadgeProps;
  snowDensity?: number;
};

export const TreguaP2Stage: React.FC<TreguaP2StageProps> = ({
  previewImageSrc,
  videoStartSec,
  videoEndSec,
  durationInFrames,
  subtitles = [],
  transitionIn = "cut",
  kenBurns = "in",
  badge,
  snowDensity = 24,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 230, mass: 0.72 },
  });

  let enterTransform = "";
  if (transitionIn === "zoom") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [1.08, 1])})`;
  } else if (transitionIn === "zoomOut") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [0.94, 1])})`;
  } else if (transitionIn === "slideLeft") {
    enterTransform = `translateX(${interpolate(enter, [0, 1], [85, 0])}px)`;
  }

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let kbTransform = "";
  if (!TREGUA_P2_CONFIG.useRenderedCartoonVideo) {
    if (kenBurns === "in") {
      kbTransform = `scale(${interpolate(progress, [0, 1], [1.0, 1.07])})`;
    } else if (kenBurns === "out") {
      kbTransform = `scale(${interpolate(progress, [0, 1], [1.08, 1.0])})`;
    } else if (kenBurns === "panRight") {
      kbTransform = `scale(1.07) translateX(${interpolate(progress, [0, 1], [-22, 22])}px)`;
    } else if (kenBurns === "panLeft") {
      kbTransform = `scale(1.07) translateX(${interpolate(progress, [0, 1], [22, -22])}px)`;
    }
  }

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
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
        backgroundColor: TREGUA_PALETTE.bgNight,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill style={{ transform: `${enterTransform} ${kbTransform}` }}>
        {TREGUA_P2_CONFIG.useRenderedCartoonVideo ? (
          <OffthreadVideo
            src={staticFile(TREGUA_P2_CONFIG.cartoonVideoSrc)}
            startFrom={Math.round(videoStartSec * fps)}
            endAt={Math.round(videoEndSec * fps)}
            playbackRate={playbackRate}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <Img
            src={staticFile(previewImageSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
      </AbsoluteFill>

      <SnowOverlay frame={frame} density={snowDensity} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(9, 16, 31, 0.8) 0%, rgba(9, 16, 31, 0.32) 22%, rgba(9, 16, 31, 0) 40%, rgba(9, 16, 31, 0) 80%, rgba(9, 16, 31, 0.58) 100%)",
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
              ? TREGUA_PALETTE.candleGold
              : word.highlight
                ? TREGUA_PALETTE.candleLight
                : isPast
                  ? TREGUA_PALETTE.snowWhite
                  : TREGUA_PALETTE.mutedWord;

            return (
              <span
                key={`${word.w}-${idx}`}
                style={{
                  fontFamily: BLUEPRINT_FONTS.sans,
                  fontSize: 55,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color,
                  WebkitTextStroke: `3px ${TREGUA_PALETTE.ink}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 6px 0 ${TREGUA_PALETTE.ink}, 0 12px 24px rgba(0,0,0,0.68)`,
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

      {badge ? <TreguaBadge {...badge} /> : null}
    </AbsoluteFill>
  );
};
