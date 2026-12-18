import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUEPRINT_FONTS, FRIENDLY_SPRING } from "../../../theme/tokens";
import { MICROWAVE_STAGE_PALETTE } from "../script";

type DynamicTopSubtitleProps = {
  text: string;
  keywords?: string[];
  accentColor?: string;
  durationInFrames: number;
  startDelayFrames?: number;
};

function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,;:!?¿¡"()]/g, "");
}

const DynamicTopSubtitle: React.FC<DynamicTopSubtitleProps> = ({
  text,
  keywords = [],
  accentColor = MICROWAVE_STAGE_PALETTE.mint,
  durationInFrames,
  startDelayFrames = 6,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const normalizedKeywords = useMemo(
    () => new Set(keywords.map((k) => normalizeWord(k))),
    [keywords]
  );

  const activeWindow = Math.max(
    60,
    Math.floor(durationInFrames * 0.78) - startDelayFrames
  );
  const framesPerWord = activeWindow / Math.max(1, words.length);
  const activeWordIndex = Math.floor((frame - startDelayFrames) / framesPerWord);

  const enter = spring({
    frame,
    fps,
    config: FRIENDLY_SPRING.gentle,
  });

  const exit = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const fontSize = words.length > 18 ? 48 : words.length > 13 ? 54 : 62;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 1080,
        height: 420,
        backgroundColor: MICROWAVE_STAGE_PALETTE.bgDeep,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "96px 64px 28px 64px",
        boxSizing: "border-box",
        zIndex: 30,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: 14,
          rowGap: 8,
          maxWidth: 952,
          textAlign: "center",
          fontFamily: BLUEPRINT_FONTS.sans,
          fontSize,
          fontWeight: 900,
          lineHeight: 1.16,
          letterSpacing: "-0.015em",
          opacity: Math.min(enter, exit),
          transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
        }}
      >
        {words.map((word, index) => {
          const wordStart = startDelayFrames + index * framesPerWord;
          const isReached = frame >= wordStart;
          const isCurrent = index === activeWordIndex;
          const isKeyword = normalizedKeywords.has(normalizeWord(word));

          const pop = spring({
            frame: Math.max(0, frame - wordStart),
            fps,
            config: { damping: 16, stiffness: 230, mass: 0.65 },
          });

          const scale = isCurrent
            ? interpolate(pop, [0, 1], [0.92, 1.07])
            : isReached
              ? 1
              : 0.96;

          const color = !isReached
            ? "rgba(248, 250, 252, 0.34)"
            : isKeyword
              ? accentColor
              : MICROWAVE_STAGE_PALETTE.textWhite;

          const textShadow = !isReached
            ? "none"
            : isKeyword
              ? `0 6px 26px ${accentColor}77, 0 2px 10px rgba(0,0,0,0.65)`
              : "0 6px 22px rgba(0, 0, 0, 0.65)";

          return (
            <span
              key={`${word}-${index}`}
              style={{
                display: "inline-block",
                color,
                transform: `scale(${scale})`,
                textShadow,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

type MicrowaveCrossSectionStageProps = {
  subtitle: string;
  keywords?: string[];
  subtitleAccent?: string;
  durationInFrames: number;
  fromScale?: number;
  toScale?: number;
  children: React.ReactNode;
};

/**
 * Contenedor "Illustrated Cross-Section Explainer" (1080×1920):
 * - 0px–420px: Techo oscuro profundo (#0F172A) exclusivo para subtítulos dinámicos
 * - 420px–1520px: Cocina ilustrada en corte transversal (1080×1100px)
 * - 1520px–1920px: Base oscura (#0F172A) limpia para interfaz de TikTok/Reels/Shorts
 */
export const MicrowaveCrossSectionStage: React.FC<
  MicrowaveCrossSectionStageProps
> = ({
  subtitle,
  keywords,
  subtitleAccent = MICROWAVE_STAGE_PALETTE.mint,
  durationInFrames,
  fromScale = 0.995,
  toScale = 1.028,
  children,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const stageScale = interpolate(
    frame,
    [0, durationInFrames],
    [fromScale, toScale],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: MICROWAVE_STAGE_PALETTE.bgDeep,
        overflow: "hidden",
      }}
    >
      <DynamicTopSubtitle
        text={subtitle}
        keywords={keywords}
        accentColor={subtitleAccent}
        durationInFrames={durationInFrames}
      />

      <div
        style={{
          position: "absolute",
          top: 420,
          left: 0,
          width: 1080,
          height: 1100,
          overflow: "hidden",
          backgroundColor: MICROWAVE_STAGE_PALETTE.bgStageNight,
          opacity: Math.min(fadeIn, fadeOut),
        }}
      >
        <div
          style={{
            width: 1080,
            height: 1100,
            transform: `scale(${stageScale})`,
            transformOrigin: "center center",
          }}
        >
          {children}
        </div>

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 36,
            background:
              "linear-gradient(180deg, #0F172A 0%, rgba(15, 23, 42, 0) 100%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 44,
            background:
              "linear-gradient(0deg, #0F172A 0%, rgba(15, 23, 42, 0) 100%)",
            pointerEvents: "none",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 1520,
          left: 0,
          width: 1080,
          height: 400,
          backgroundColor: MICROWAVE_STAGE_PALETTE.bgDeep,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
