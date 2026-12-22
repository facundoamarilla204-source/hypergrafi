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

export const PIE_SEIS_PALETTE = {
  bgDeep: "#0B1220",
  bgSlate: "#0F172A",
  cyanClockwise: "#38BDF8",
  cyanLight: "#BAE6FD",
  coralConflict: "#FF6B4A",
  mintBrain: "#34D399",
  amberSix: "#FBBF24",
  amberLight: "#FDE68A",
  cream: "#FFF9F0",
  mutedWord: "rgba(226, 232, 240, 0.45)",
} as const;

type FullBleedStageProps = {
  subtitles?: SubtitleChunk[];
  durationInFrames: number;
  transitionIn?: "zoom" | "slideUp" | "slideLeft" | "cut";
  shakeIntensity?: number; // micro-shake en px (0 = sin shake)
  children: React.ReactNode;
};

/**
 * Nueva dirección visual FULL-BLEED 1080×1920 (0px–1920px sin recuadro central):
 * - La ilustración ocupa el 100% de la pantalla de borde a borde.
 * - Viñeta sutil arriba/abajo para lectura perfecta de subtítulos flotantes.
 * - Subtítulos dinámicos flotantes en tercio superior (top: 190px) directamente sobre la escena.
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
    config: { damping: 18, stiffness: 220, mass: 0.72 },
  });

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0.85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  let enterTransform = "";
  if (transitionIn === "zoom") {
    const s = interpolate(enter, [0, 1], [1.08, 1]);
    enterTransform = `scale(${s})`;
  } else if (transitionIn === "slideUp") {
    const y = interpolate(enter, [0, 1], [95, 0]);
    enterTransform = `translateY(${y}px)`;
  } else if (transitionIn === "slideLeft") {
    const x = interpolate(enter, [0, 1], [110, 0]);
    enterTransform = `translateX(${x}px)`;
  }

  const shakeX =
    shakeIntensity > 0 ? Math.sin(frame * 2.9) * shakeIntensity : 0;
  const shakeY =
    shakeIntensity > 0 ? Math.cos(frame * 3.4) * shakeIntensity * 0.7 : 0;

  const activeChunk =
    subtitles.length > 0
      ? subtitles.find((c) => frame >= c.from && frame < c.to) ??
        subtitles[subtitles.length - 1]
      : null;

  const chunkEnter = activeChunk
    ? spring({
        frame: Math.max(0, frame - activeChunk.from),
        fps,
        config: { damping: 18, stiffness: 230, mass: 0.65 },
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PIE_SEIS_PALETTE.bgDeep,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      {/* Capa visual 100% Full-Bleed (0px a 1920px) con cámara/transición */}
      <AbsoluteFill
        style={{
          transform: `${enterTransform} translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Viñeta cinematográfica superior e inferior (sutil, sin cortar la escena) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11, 18, 32, 0.78) 0%, rgba(11, 18, 32, 0.32) 24%, rgba(11, 18, 32, 0) 44%, rgba(11, 18, 32, 0) 76%, rgba(11, 18, 32, 0.65) 100%)",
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
              columnGap: 16,
              rowGap: 10,
              maxWidth: 968,
              textAlign: "center",
              fontFamily: BLUEPRINT_FONTS.sans,
              fontSize: 56,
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
                config: { damping: 14, stiffness: 250, mass: 0.5 },
              });

              const color = !isReached
                ? PIE_SEIS_PALETTE.mutedWord
                : item.highlight
                  ? PIE_SEIS_PALETTE.mintBrain
                  : "#FFFFFF";

              const scale = isSpeaking
                ? interpolate(pop, [0, 1], [0.93, 1.09])
                : 1;

              const textShadow = !isReached
                ? "0 2px 8px rgba(0, 0, 0, 0.55)"
                : item.highlight
                  ? "0 0 26px rgba(52, 211, 153, 0.6), 0 4px 16px rgba(0, 0, 0, 0.92)"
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
                      ? "1.2px rgba(11, 18, 32, 0.72)"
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
