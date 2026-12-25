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
import { SubtitleChunk, TREGUA_P1_CONFIG } from "../script";

export const TREGUA_PALETTE = {
  bgNight: "#09101F",
  candleGold: "#FBBF24",
  candleLight: "#FDE68A",
  snowWhite: "#F8FAFC",
  khaki: "#9C7C4E",
  slateDark: "#334155",
  ink: "#0D0A12",
  mutedWord: "rgba(248, 250, 252, 0.56)",
} as const;

export type ComicBadgeProps = {
  text: string;
  accentColor?: string;
  top?: number;
  appearAtFrame?: number;
};

export const SnowOverlay: React.FC<{ frame: number; density?: number }> = ({
  frame,
  density = 28,
}) => {
  const flakes = Array.from({ length: density }, (_, i) => {
    const baseX = ((i * 157 + 43) % 1040) + 20;
    const sway = Math.sin(frame * 0.03 + i) * 18;
    const speed = 1.9 + (i % 5) * 0.65;
    const y = ((frame * speed + i * 113) % 1980) - 30;
    const r = 3 + (i % 4) * 2;
    const opacity = 0.35 + (i % 3) * 0.2;
    return { x: baseX + sway, y, r, opacity };
  });

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 18 }}
    >
      {flakes.map((f, idx) => (
        <circle
          key={idx}
          cx={f.x}
          cy={f.y}
          r={f.r}
          fill={TREGUA_PALETTE.snowWhite}
          opacity={f.opacity}
        />
      ))}
    </svg>
  );
};

export const FloatingNotesOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const notes = ["♪", "♫", "♪", "♫", "♪", "♫"];
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 19,
        overflow: "hidden",
      }}
    >
      {notes.map((sym, i) => {
        const progress = ((frame * 0.7 + i * 75) % 420) / 420;
        const y = interpolate(progress, [0, 1], [1180, 420]);
        const x = 160 + i * 145 + Math.sin(progress * Math.PI * 3 + i) * 32;
        const opacity = interpolate(progress, [0, 0.15, 0.82, 1], [0, 0.92, 0.85, 0]);
        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              fontSize: 56 + (i % 2) * 14,
              fontWeight: 900,
              color: i % 2 === 0 ? TREGUA_PALETTE.candleGold : TREGUA_PALETTE.candleLight,
              WebkitTextStroke: `2.5px ${TREGUA_PALETTE.ink}`,
              textShadow: `0 4px 14px rgba(251, 191, 36, 0.65)`,
              opacity,
            }}
          >
            {sym}
          </span>
        );
      })}
    </div>
  );
};

export const TreguaBadge: React.FC<ComicBadgeProps> = ({
  text,
  accentColor = "#1E293B",
  top = 420,
  appearAtFrame = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < appearAtFrame) return null;

  const pop = spring({
    frame: frame - appearAtFrame,
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.65 },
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
          color: TREGUA_PALETTE.snowWhite,
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize: 42,
          fontWeight: 900,
          padding: "14px 36px",
          borderRadius: 999,
          border: `5px solid ${TREGUA_PALETTE.ink}`,
          boxShadow: `0 9px 0 ${TREGUA_PALETTE.ink}, 0 16px 32px rgba(0,0,0,0.5)`,
          transform: `scale(${interpolate(pop, [0, 1], [0.55, 1])})`,
          opacity: pop,
          letterSpacing: "0.015em",
        }}
      >
        {text}
      </div>
    </div>
  );
};

type TreguaStageProps = {
  previewImageSrc: string;
  videoStartSec: number;
  videoEndSec: number;
  durationInFrames: number;
  subtitles?: SubtitleChunk[];
  transitionIn?: "zoom" | "zoomOut" | "slideLeft" | "cut";
  kenBurns?: "in" | "out" | "panRight" | "panLeft";
  badge?: ComicBadgeProps;
  showNotes?: boolean;
};

export const TreguaStage: React.FC<TreguaStageProps> = ({
  previewImageSrc,
  videoStartSec,
  videoEndSec,
  durationInFrames,
  subtitles = [],
  transitionIn = "cut",
  kenBurns = "in",
  badge,
  showNotes = false,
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
  if (!TREGUA_P1_CONFIG.useRenderedCartoonVideo) {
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
        {TREGUA_P1_CONFIG.useRenderedCartoonVideo ? (
          <OffthreadVideo
            src={staticFile(TREGUA_P1_CONFIG.cartoonVideoSrc)}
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

      {/* Nieve cayendo suave en toda la noche de 1914 */}
      <SnowOverlay frame={frame} density={26} />

      {/* Notas musicales flotantes en Escenas 4 y 5 */}
      {showNotes ? <FloatingNotesOverlay frame={frame} /> : null}

      {/* Viñeta superior/inferior para contraste de subtítulos */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(9, 16, 31, 0.82) 0%, rgba(9, 16, 31, 0.34) 22%, rgba(9, 16, 31, 0) 40%, rgba(9, 16, 31, 0) 80%, rgba(9, 16, 31, 0.62) 100%)",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      {/* Subtítulos flotantes en tercio superior (embedded-captions) */}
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
