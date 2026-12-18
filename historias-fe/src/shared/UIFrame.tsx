import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS } from "./fonts";
import { Subtitles } from "./Subtitles";
import { COLORS } from "./theme";
import type { SubtitleCue } from "./types";

interface UIFrameProps {
  seriesBadge?: string;
  subtitles: SubtitleCue[];
  highlightKeywords: string[];
}

const WAVEFORM_BAR_COUNT = 28;

const AnimatedWaveform: React.FC<{ isSpeaking: boolean }> = ({
  isSpeaking,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const bars = useMemo(() => {
    return Array.from({ length: WAVEFORM_BAR_COUNT }, (_, i) => {
      // Envelope peaks gently toward the center of the waveform
      const normalizedPos = (i / (WAVEFORM_BAR_COUNT - 1)) * 2 - 1;
      const centerWeight = 1 - normalizedPos * normalizedPos * 0.65;
      return { index: i, centerWeight };
    });
  }, []);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
        height: 30,
        marginTop: 14,
      }}
    >
      {bars.map(({ index, centerWeight }) => {
        const waveA = Math.sin(t * 7.2 + index * 0.62);
        const waveB = Math.cos(t * 4.5 - index * 0.41);
        const combined = (waveA * 0.6 + waveB * 0.4 + 1) / 2;

        const minHeight = 4;
        const maxHeight = isSpeaking ? 26 : 10;
        const height = Math.max(
          minHeight,
          minHeight + combined * (maxHeight - minHeight) * centerWeight,
        );

        const opacity = isSpeaking
          ? 0.48 + combined * 0.48
          : 0.28 + combined * 0.2;

        return (
          <div
            key={index}
            style={{
              width: 5,
              height,
              borderRadius: 999,
              backgroundColor: COLORS.gold,
              opacity,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Shared editorial UI overlay for the entire "Historias de Fe" vertical series:
 * - Top bar: "UN MINUTO CON DIOS" pill badge + thin 0% -> 100% golden progress bar
 * - Bottom card: semi-transparent container with soft #F5C26B border,
 *   Plus Jakarta Sans Bold subtitles, and animated audio waveform visualizer
 */
export const UIFrame: React.FC<UIFrameProps> = ({
  seriesBadge = "UN MINUTO CON DIOS",
  subtitles,
  highlightKeywords,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentTimeSec = frame / fps;

  const progressPercent = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const isSpeaking = subtitles.some(
    (cue) => currentTimeSec >= cue.startSec && currentTimeSec <= cue.endSec,
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* TOP BAR: Pill badge + thin horizontal progress bar */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 13, 18, 0.56)",
            border: "1.5px solid rgba(245, 194, 107, 0.55)",
            boxShadow: "0 8px 24px rgba(8, 10, 18, 0.35)",
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: COLORS.gold,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "0.24em",
              color: COLORS.cream,
              textTransform: "uppercase",
            }}
          >
            {seriesBadge}
          </span>
        </div>

        {/* Thin horizontal progress bar (0% -> 100%) */}
        <div
          style={{
            width: "100%",
            height: 4,
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.16)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.gold} 0%, ${COLORS.goldSoft} 100%)`,
            }}
          />
        </div>
      </div>

      {/* BOTTOM CONTAINER: Semi-transparent card with soft gold border, subtitles & waveform */}
      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: 76,
          right: 100,
          padding: "28px 36px 24px 36px",
          borderRadius: 28,
          backgroundColor: "rgba(11, 13, 18, 0.68)",
          border: "1.5px solid rgba(245, 194, 107, 0.48)",
          boxShadow: "0 16px 40px rgba(6, 8, 14, 0.5)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Subtitles cues={subtitles} highlightKeywords={highlightKeywords} />
        <AnimatedWaveform isSpeaking={isSpeaking} />
      </div>
    </AbsoluteFill>
  );
};
