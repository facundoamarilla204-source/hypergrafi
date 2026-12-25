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

export const MOSQUITO_PALETTE = {
  bgDeep: "#0B1220",
  bgSlate: "#0F172A",
  patioNight: "#121A2E",
  patioWarm: "#241E2C",
  cyanRadar: "#38BDF8",
  cyanLight: "#7DD3FC",
  coralHeat: "#FF6B4A",
  coralDark: "#991B1B",
  mintBacteria: "#34D399",
  mintLight: "#6EE7B7",
  amberLactic: "#FBBF24",
  amberLight: "#FDE68A",
  warmBulb: "#FCD34D",
  mutedWord: "rgba(226, 232, 240, 0.45)",
} as const;

type FullBleedStageProps = {
  subtitles?: SubtitleChunk[];
  durationInFrames: number;
  transitionIn?: "zoom" | "zoomOut" | "slideUp" | "slideLeft" | "cut";
  shakeIntensity?: number;
  children: React.ReactNode;
};

/**
 * Escenario Full-Bleed 1080×1920 (0px–1920px de borde a borde, sin recuadros ni franjas vacías).
 * Subtítulos flotantes en tercio superior (top: 195px) con sombra marcada y palabra activa en verde menta (#34D399).
 */
export const FullBleedStage: React.FC<FullBleedStageProps> = ({
  subtitles = [],
  durationInFrames,
  transitionIn = "zoom",
  shakeIntensity = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 225, mass: 0.72 },
  });

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0.86],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  let enterTransform = "";
  if (transitionIn === "zoom") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [1.09, 1])})`;
  } else if (transitionIn === "zoomOut") {
    enterTransform = `scale(${interpolate(enter, [0, 1], [0.92, 1])})`;
  } else if (transitionIn === "slideUp") {
    enterTransform = `translateY(${interpolate(enter, [0, 1], [95, 0])}px)`;
  } else if (transitionIn === "slideLeft") {
    enterTransform = `translateX(${interpolate(enter, [0, 1], [110, 0])}px)`;
  }

  const shakeX =
    shakeIntensity > 0 ? Math.sin(frame * 3.1) * shakeIntensity : 0;
  const shakeY =
    shakeIntensity > 0 ? Math.cos(frame * 3.7) * shakeIntensity * 0.75 : 0;

  const activeChunk =
    subtitles.length > 0
      ? subtitles.find((c) => frame >= c.from && frame < c.to) ??
        subtitles[subtitles.length - 1]
      : null;

  const chunkEnter = activeChunk
    ? spring({
        frame: Math.max(0, frame - activeChunk.from),
        fps,
        config: { damping: 18, stiffness: 240, mass: 0.62 },
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: MOSQUITO_PALETTE.bgDeep,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <AbsoluteFill
        style={{
          transform: `${enterTransform} translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Viñeta sutil para contraste óptimo de los subtítulos flotantes */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 18, 32, 0.84) 0%, rgba(11, 18, 32, 0.34) 24%, rgba(11, 18, 32, 0) 44%, rgba(11, 18, 32, 0) 76%, rgba(11, 18, 32, 0.66) 100%)",
          pointerEvents: "none",
          zIndex: 15,
        }}
      />

      {/* Subtítulos dinámicos flotantes en tercio superior (top: 195px) */}
      {activeChunk ? (
        <div
          style={{
            position: "absolute",
            top: 195,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "center",
            zIndex: 25,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              columnGap: 20,
              rowGap: 10,
              maxWidth: 968,
              textAlign: "center",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 54,
              fontWeight: 900,
              lineHeight: 1.18,
              letterSpacing: "-0.015em",
              opacity: chunkEnter,
              transform: `translateY(${interpolate(chunkEnter, [0, 1], [16, 0])}px)`,
            }}
          >
            {activeChunk.words.map((item, idx) => {
              const isReached = frame >= item.s;
              const isSpeaking = frame >= item.s && frame <= item.e + 8;

              const pop = spring({
                frame: Math.max(0, frame - item.s),
                fps,
                config: { damping: 14, stiffness: 260, mass: 0.48 },
              });

              const color = !isReached
                ? MOSQUITO_PALETTE.mutedWord
                : isSpeaking || item.highlight
                  ? MOSQUITO_PALETTE.mintBacteria
                  : "#FFFFFF";

              const scale = isSpeaking
                ? interpolate(pop, [0, 1], [0.92, 1.1])
                : 1;

              const textShadow = !isReached
                ? "0 2px 8px rgba(0, 0, 0, 0.55)"
                : isSpeaking || item.highlight
                  ? "0 0 28px rgba(52, 211, 153, 0.65), 0 4px 16px rgba(0, 0, 0, 0.94)"
                  : "0 4px 18px rgba(0, 0, 0, 0.92), 0 2px 6px rgba(0, 0, 0, 0.85)";

              return (
                <span
                  key={`${item.w}-${idx}-${item.s}`}
                  style={{
                    display: "inline-block",
                    color,
                    transform: `scale(${scale})`,
                    textShadow,
                    WebkitTextStroke: isReached
                      ? "1.2px rgba(11, 18, 32, 0.78)"
                      : "none",
                  }}
                >
                  {item.w}
                </span>
              );
            })}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
