import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CodeCard,
  MascotBot,
  ThumbnailIntro,
  UIFrame,
} from "../components";
import { IDE_COLORS, IDE_FONTS, IDE_SPRING, VIDEO_CONFIG } from "../theme/tokens";
import {
  DEFAULT_BIT_A_BIT_TIMELINE,
  MascotCue,
  resolveMascotTimelineState,
} from "../types/mascot";

export const VIDEO2_CSS_CENTER_CONFIG = {
  id: "video2",
  title: "Centrá un div bien",
  subtitle: "CSS · Grid vs Flexbox",
  language: "CSS",
  languageColor: "#38BDF8",
  topic: "Centrado Moderno",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 44.64s (2678f) + 0.5s portada + 1.0s cierre = 46.14s
  totalFrames: Math.round(46.14 * VIDEO_CONFIG.fps), // 2768 frames
  voiceover: {
    enabled: true,
    src: "audio/video2/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO2_CSS_CENTER_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO2_CSS_CENTER_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video2-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s
  p2Modern: sec(V + 6.68), // 7.18s -> "Hoy en producción se resuelve en dos líneas limpias."
  p3Dvh: sec(V + 9.6), // 10.10s -> min-height: 100dvh
  p4Grid: sec(V + 16.96), // 17.46s -> display: grid; place-items: center;
  p5Flex: sec(V + 25.17), // 25.67s -> display: flex + gap: 1rem (3 tarjetas)
  p6Ready: sec(V + 38.84), // 39.34s -> "Simple, responsive y listo para producción."
  p7Cta: sec(V + 41.64), // 42.14s -> CTA fijo obligatorio
} as const;

/**
 * Cues contextuales de MascotBot para video2:
 * - bottom-right (typing, talking) en el hook (manejado por capa base + errorPulse en parche viejo)
 * - left-mid (pointLeft, highlightSnap) en 100dvh + Grid
 * - right-mid (pointRight, thinking + consolePop) en Flex + 3 tarjetas
 * - bottom-left (celebrate, success) en el resultado alineado
 */
export const VIDEO2_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "hook-old-hack",
    fromSec: V + 2.2,
    toSec: V + 6.68,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    effect: "errorPulse",
    highlightTargetY: 760,
  },
  {
    id: "dvh-and-grid-left-mid",
    fromSec: V + 9.6,
    toSec: V + 25.17,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "pointLeft",
    effect: "highlightSnap",
    highlightTargetY: 780,
    offsetY: -55,
  },
  {
    id: "flex-gap-right-mid",
    fromSec: V + 25.17,
    toSec: V + 38.84,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    effect: "consolePop",
    highlightTargetY: 1180,
    offsetY: -55,
  },
  {
    id: "final-celebrate-bottom-left",
    fromSec: V + 38.84,
    toSec: V + 42.2,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1220,
  },
];

const CSS_OLD_HACK = [
  ".box {",
  "  position: absolute;",
  "  top: 50%;",
  "  left: 50%;",
  "  transform: translate(-50%, -50%);",
  "}",
];

const CSS_GRID_CODE = [
  ".container {",
  "  min-height: 100dvh;",
  "  display: grid;",
  "  place-items: center;",
  "}",
];

const CSS_FLEX_CODE = [
  ".container {",
  "  min-height: 100dvh;",
  "  display: flex;",
  "  justify-content: center;",
  "  align-items: center;",
  "  gap: 1rem;",
  "}",
];

export const Video02CssCenter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO2_MASCOT_CUES,
  });

  const isHookPhase = frame >= TIMING.thumbEnd && frame < TIMING.p2Modern;
  const isGridPhase = frame >= TIMING.p2Modern && frame < TIMING.p5Flex;
  const isFlexPhase = frame >= TIMING.p5Flex;
  const showCta = frame >= TIMING.p7Cta;

  let activeLines: number[] = [];
  let sectionLabel = "// EVITÁ EL PARCHE VIEJO";
  let sectionTitle = "No uses position: absolute para centrar";

  if (isGridPhase) {
    if (frame < TIMING.p3Dvh) {
      activeLines = [2, 3, 4];
      sectionLabel = "// CSS MODERNO EN PRODUCCIÓN";
      sectionTitle = "Limpio, predecible y en 2 líneas";
    } else if (frame < TIMING.p4Grid) {
      activeLines = [2];
      sectionLabel = "// TIP MOBILE · 100DVH VS 100VH";
      sectionTitle = "100dvh evita saltos en móviles";
    } else {
      activeLines = [3, 4];
      sectionLabel = "// 1 ELEMENTO · CSS GRID";
      sectionTitle = "display: grid + place-items: center";
    }
  } else if (isFlexPhase) {
    activeLines = frame < TIMING.p5Flex + sec(5.5) ? [3, 4, 5] : [6];
    sectionLabel = "// VARIOS EN FILA · FLEXBOX + GAP";
    sectionTitle = "Controlá el espacio con gap: 1rem";
  }

  // Animación de tachado del código viejo en el hook
  const strikeProgress = isHookPhase
    ? interpolate(frame, [TIMING.thumbEnd + sec(1.6), TIMING.thumbEnd + sec(2.4)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Animación del preview visual: caja saltando al centro en Grid -> 3 tarjetas en Flex
  const gridCenterSpring =
    frame >= TIMING.p4Grid
      ? spring({
          frame: frame - TIMING.p4Grid,
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  const flexCardsSpring =
    frame >= TIMING.p5Flex
      ? spring({
          frame: frame - TIMING.p5Flex,
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  const boxX = interpolate(gridCenterSpring, [0, 1], [-220, 0]);
  const boxY = interpolate(gridCenterSpring, [0, 1], [-72, 0]);

  const ctaSpring = showCta
    ? spring({
        frame: frame - TIMING.p7Cta,
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: IDE_COLORS.bg }}>
      {/* Voz en off ElevenLabs */}
      {VIDEO2_CSS_CENTER_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO2_CSS_CENTER_CONFIG.voiceover.src)}
            volume={VIDEO2_CSS_CENTER_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX en public/audio/video2/ */}
      <Sequence from={TIMING.thumbEnd} durationInFrames={24} name="sfx-enter">
        <Audio src={staticFile("audio/video2/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={TIMING.p3Dvh} durationInFrames={18} name="sfx-dvh">
        <Audio src={staticFile("audio/video2/ui-tick.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.p4Grid} durationInFrames={20} name="sfx-grid-snap">
        <Audio src={staticFile("audio/video2/keystroke.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.p5Flex} durationInFrames={24} name="sfx-flex-switch">
        <Audio src={staticFile("audio/video2/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={TIMING.p6Ready} durationInFrames={45} name="sfx-success">
        <Audio src={staticFile("audio/video2/success-chime.wav")} volume={0.24} />
      </Sequence>

      {/* 0.0–0.5s: ThumbnailIntro limpia */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO2_CSS_CENTER_CONFIG.language}
          languageColor={VIDEO2_CSS_CENTER_CONFIG.languageColor}
          subtitle="CSS · Nivel Senior"
          title={VIDEO2_CSS_CENTER_CONFIG.title}
          showMascot={false}
          previewCode={[
            "min-height: 100dvh;",
            "display: grid; place-items: center;",
          ]}
          previewResult="✓ Centrado perfecto en 2 líneas"
        />
      </Sequence>

      {/* 0.5s–Fin: Cuerpo del tutorial */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO2_CSS_CENTER_CONFIG.language}
          languageColor={VIDEO2_CSS_CENTER_CONFIG.languageColor}
          topic={VIDEO2_CSS_CENTER_CONFIG.topic}
          showMascot={false}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 26,
              marginBottom: 155,
            }}
          >
            {/* Encabezado */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span
                style={{
                  fontFamily: IDE_FONTS.mono,
                  fontSize: 23,
                  fontWeight: 600,
                  color: isHookPhase ? IDE_COLORS.error : IDE_COLORS.accent,
                  letterSpacing: "0.04em",
                }}
              >
                {sectionLabel}
              </span>
              <h2
                style={{
                  margin: 0,
                  fontSize: 46,
                  lineHeight: 1.12,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: IDE_COLORS.textPrimary,
                }}
              >
                {sectionTitle}
              </h2>
            </div>

            {/* CodeCard (con tachado rojo en el hook) */}
            <div style={{ position: "relative" }}>
              <CodeCard
                filename={isHookPhase ? "viejo.css" : "layout.css"}
                lines={
                  isHookPhase
                    ? CSS_OLD_HACK
                    : isGridPhase
                      ? CSS_GRID_CODE
                      : CSS_FLEX_CODE
                }
                activeLines={activeLines}
                fontSize={27}
                enterAtFrame={0}
              />

              {/* Overlay de tachado en el hook */}
              {isHookPhase && strikeProgress > 0 ? (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: `${strikeProgress * 88}%`,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: IDE_COLORS.error,
                      transform: "rotate(-6deg)",
                      boxShadow: "0 0 22px rgba(248, 81, 73, 0.65)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 22,
                      right: 26,
                      padding: "6px 16px",
                      borderRadius: 999,
                      backgroundColor: "rgba(248, 81, 73, 0.16)",
                      border: `1.5px solid ${IDE_COLORS.error}`,
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 20,
                      fontWeight: 700,
                      color: IDE_COLORS.error,
                      opacity: strikeProgress,
                    }}
                  >
                    ✕ EVITALO
                  </div>
                </div>
              ) : null}
            </div>

            {/* Preview visual interactivo del viewport (Grid 1 caja -> Flex 3 tarjetas) */}
            {!isHookPhase ? (
              <div
                style={{
                  backgroundColor: IDE_COLORS.surface,
                  border: `1.5px solid ${IDE_COLORS.border}`,
                  borderRadius: 22,
                  overflow: "hidden",
                  boxShadow: "0 18px 44px rgba(0, 0, 0, 0.42)",
                }}
              >
                {/* Barra de preview */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 24px",
                    backgroundColor: IDE_COLORS.surfaceElevated,
                    borderBottom: `1px solid ${IDE_COLORS.border}`,
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 19,
                    color: IDE_COLORS.textSecondary,
                  }}
                >
                  <span>
                    {isFlexPhase
                      ? "PREVIEW · display: flex + gap: 1rem"
                      : "PREVIEW · min-height: 100dvh · grid"}
                  </span>
                  <span style={{ color: IDE_COLORS.accent, fontWeight: 700 }}>
                    {isFlexPhase ? "3 ITEMS" : "1 ITEM"}
                  </span>
                </div>

                {/* Lienzo visual de centrado */}
                <div
                  style={{
                    position: "relative",
                    height: 270,
                    backgroundColor: IDE_COLORS.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  {/* Guías de ejes cian sutiles */}
                  <div
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: 0,
                      bottom: 0,
                      width: 1,
                      backgroundColor: "rgba(56, 189, 248, 0.22)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: 0,
                      right: 0,
                      height: 1,
                      backgroundColor: "rgba(56, 189, 248, 0.22)",
                    }}
                  />

                  {!isFlexPhase ? (
                    /* Modo 1 elemento: caja saltando al centro exacto */
                    <div
                      style={{
                        width: 150,
                        height: 110,
                        borderRadius: 18,
                        backgroundColor: IDE_COLORS.surface,
                        border: `2.5px solid ${IDE_COLORS.accent}`,
                        boxShadow: "0 0 32px rgba(56, 189, 248, 0.28)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 24,
                        fontWeight: 700,
                        color: IDE_COLORS.textPrimary,
                        transform: `translate(${boxX}px, ${boxY}px)`,
                      }}
                    >
                      .box
                    </div>
                  ) : (
                    /* Modo Flex: 3 tarjetas alineadas en fila con gap: 1rem */
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 28,
                      }}
                    >
                      {["Card 1", "Card 2", "Card 3"].map((label, idx) => {
                        const cardScale = interpolate(
                          flexCardsSpring,
                          [0, 1],
                          [idx === 1 ? 1 : 0.65, 1]
                        );
                        const cardOpacity = interpolate(
                          flexCardsSpring,
                          [0, 1],
                          [idx === 1 ? 1 : 0, 1]
                        );
                        return (
                          <div
                            key={label}
                            style={{
                              width: 205,
                              height: 120,
                              borderRadius: 18,
                              backgroundColor: IDE_COLORS.surface,
                              border: `2px solid ${IDE_COLORS.accent}`,
                              boxShadow: "0 0 24px rgba(56, 189, 248, 0.20)",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: 8,
                              fontFamily: IDE_FONTS.mono,
                              transform: `scale(${cardScale})`,
                              opacity: cardOpacity,
                            }}
                          >
                            <span
                              style={{
                                fontSize: 22,
                                fontWeight: 700,
                                color: IDE_COLORS.textPrimary,
                              }}
                            >
                              {label}
                            </span>
                            <span
                              style={{
                                fontSize: 16,
                                color: IDE_COLORS.accent,
                              }}
                            >
                              gap: 1rem
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ) : null}

            {/* CTA fijo obligatorio */}
            {showCta ? (
              <div
                style={{
                  alignSelf: "center",
                  marginTop: 2,
                  padding: "16px 28px",
                  borderRadius: 22,
                  backgroundColor: IDE_COLORS.surface,
                  border: `2px solid ${IDE_COLORS.accent}`,
                  boxShadow: "0 12px 34px rgba(56, 189, 248, 0.24)",
                  textAlign: "center",
                  transform: `translateY(${interpolate(ctaSpring, [0, 1], [28, 0])}px)`,
                  opacity: interpolate(ctaSpring, [0, 0.5, 1], [0, 0.9, 1]),
                }}
              >
                <span
                  style={{
                    fontFamily: IDE_FONTS.ui,
                    fontSize: 25,
                    lineHeight: 1.3,
                    fontWeight: 800,
                    color: IDE_COLORS.textPrimary,
                  }}
                >
                  Guardalo para cuando te toque codear
                  <br />
                  <span style={{ color: IDE_COLORS.accent }}>
                    y seguime para más código.
                  </span>
                </span>
              </div>
            ) : null}
          </div>
        </UIFrame>
      </Sequence>

      {/* Capa unificada de MascotBot */}
      <div
        style={{
          position: "absolute",
          left: mascot.x,
          top: mascot.y,
          transform: "translate(-50%, -50%)",
          opacity: mascot.opacity,
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <MascotBot
          size={mascot.size}
          poseMode="full"
          mood={mascot.mood}
          action={mascot.action}
          facing={mascot.facing}
          floating={mascot.floating}
          effect={mascot.effect}
          effectStartFrame={mascot.effectStartFrame}
          moodStartFrame={mascot.moodStartFrame}
          actionStartFrame={mascot.actionStartFrame}
          highlightTargetY={mascot.highlightTargetY}
        />
      </div>
    </AbsoluteFill>
  );
};
