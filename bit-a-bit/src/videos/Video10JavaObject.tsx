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
  ConsoleBox,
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

export const VIDEO10_JAVA_OBJECT_CONFIG = {
  id: "video10",
  title: "Qué es un objeto",
  subtitle: "Clase vs. instancia en memoria",
  language: "JAVA",
  languageColor: "#38BDF8",
  topic: "Qué es un objeto",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 43.12s (2587f) + 0.5s portada + 1.08s cierre = 44.7s
  totalFrames: Math.round(44.7 * VIDEO_CONFIG.fps), // 2682 frames
  voiceover: {
    enabled: true,
    src: "audio/video10/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO10_JAVA_OBJECT_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO10_JAVA_OBJECT_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video10-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s -> Apertura (Molde vs Objeto)
  hookMolde: sec(V + 3.76), // 4.26s -> "La clase es el molde..."
  hookObjeto: sec(V + 5.4), // 5.90s -> "...el objeto es cada pieza real..."
  p2Example: sec(V + 9.68), // 10.18s -> Clase Auto (velocidad + acelerar)
  p2New: sec(V + 14.48), // 14.98s -> "Cuando hacés new Auto dos veces..."
  p2Acelerar: sec(V + 19.2), // 19.70s -> "...si acelerás uno, el otro sigue en cero."
  p3Senior: sec(V + 21.92), // 22.42s -> Criterio senior (class mutable vs record)
  p3Record: sec(V + 27.96), // 28.46s -> "...elegí un record inmutable."
  p3Equals: sec(V + 29.8), // 30.30s -> "Y ojo: dos iguales compara direcciones..."
  p4Cierre: sec(V + 36.64), // 37.14s -> Cierre + resumen consola
  p4Cta: sec(V + 39.92), // 40.42s -> CTA fijo obligatorio
} as const;

/**
 * Cues contextuales de MascotBot para video10:
 * - 0.0–0.5s: portada centrada (idle, normal) por capa base
 * - 0.5–10.18s: bottom-right (typing, talking) en la apertura
 * - 10.18–22.42s: left-mid (pointLeft, highlightSnap) en el ejemplo con new
 * - 22.42–37.14s: right-mid (pointRight, thinking) en el matiz senior (+ errorPulse en ==)
 * - 37.14–43.00s: bottom-left (celebrate, success + consolePop)
 * - 43.00–44.70s: vuelve a idle al cortar (capa base outro)
 */
export const VIDEO10_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "hook-bottom-right",
    fromSec: V + 0.2,
    toSec: V + 9.68,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    highlightTargetY: 740,
  },
  {
    id: "ejemplo-new-left-mid",
    fromSec: V + 9.68,
    toSec: V + 21.92,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "pointLeft",
    effect: "highlightSnap",
    highlightTargetY: 700,
    offsetY: -55,
  },
  {
    id: "senior-class-record-right-mid",
    fromSec: V + 21.92,
    toSec: V + 29.8,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    highlightTargetY: 760,
    offsetY: -55,
  },
  {
    id: "senior-equals-warning-right-mid",
    fromSec: V + 29.8,
    toSec: V + 36.64,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    effect: "errorPulse",
    highlightTargetY: 980,
    offsetY: -55,
  },
  {
    id: "cierre-celebrate-bottom-left",
    fromSec: V + 36.64,
    toSec: 43.0,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1080,
  },
];

type Stage = "hook" | "example" | "senior" | "cierre";

const AUTO_CLASS_LINES = [
  "class Auto {",
  "  int velocidad = 0;",
  "",
  "  void acelerar(int kmh) {",
  "    this.velocidad += kmh;",
  "  }",
  "}",
];

const NEW_INSTANCES_LINES = [
  "Auto auto1 = new Auto();",
  "Auto auto2 = new Auto();",
  "",
  "auto1.acelerar(40);",
  "// auto1.velocidad => 40",
  "// auto2.velocidad => 0",
];

export const Video10JavaObject: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO10_MASCOT_CUES,
  });

  // Etapa activa según timestamps reales
  let stage: Stage = "hook";
  if (frame >= TIMING.p4Cierre) stage = "cierre";
  else if (frame >= TIMING.p3Senior) stage = "senior";
  else if (frame >= TIMING.p2Example) stage = "example";

  const showCta = frame >= TIMING.p4Cta;

  const headerMeta: Record<Stage, { tag: string; title: string }> = {
    hook: {
      tag: "// JAVA · CLASE VS. OBJETO",
      title: "El molde y la pieza real",
    },
    example: {
      tag: "// INSTANCIAS CON NEW",
      title: "Dos objetos, dos estados",
    },
    senior: {
      tag: "// CRITERIO SENIOR · PRODUCCIÓN",
      title: "Clase mutable vs. record",
    },
    cierre: {
      tag: "// RESUMEN · OBJETOS EN JAVA",
      title: "Molde para definir, objeto para vivir",
    },
  };

  const stageStart =
    stage === "hook"
      ? TIMING.thumbEnd
      : stage === "example"
        ? TIMING.p2Example
        : stage === "senior"
          ? TIMING.p3Senior
          : TIMING.p4Cierre;

  const stageSpring = spring({
    frame: Math.max(0, frame - stageStart),
    fps,
    config: IDE_SPRING.snappy,
  });

  // Sub-estados del ejemplo con new
  const showNewInstances = frame >= TIMING.p2New;
  const accelerated = frame >= TIMING.p2Acelerar;
  const accelSpring = accelerated
    ? spring({
        frame: frame - TIMING.p2Acelerar,
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

  // Sub-estados del matiz senior
  const recordLit = frame >= TIMING.p3Record;
  const showEqualsWarn = frame >= TIMING.p3Equals;
  const equalsSpring = showEqualsWarn
    ? spring({
        frame: frame - TIMING.p3Equals,
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

  // CTA
  const ctaSpring = showCta
    ? spring({
        frame: frame - TIMING.p4Cta,
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

  const auto1Speed = accelerated
    ? Math.round(interpolate(accelSpring, [0, 1], [0, 40]))
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: IDE_COLORS.bg }}>
      {/* Voz en off ElevenLabs */}
      {VIDEO10_JAVA_OBJECT_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO10_JAVA_OBJECT_CONFIG.voiceover.src)}
            volume={VIDEO10_JAVA_OBJECT_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX exclusivos en public/audio/video10/ */}
      <Sequence from={TIMING.thumbEnd + 4} durationInFrames={42} name="sfx-appear-pop">
        <Audio src={staticFile("audio/video10/appear-pop.mp3")} volume={0.34} />
      </Sequence>
      <Sequence from={TIMING.p2New + 4} durationInFrames={36} name="sfx-code-tick-new">
        <Audio src={staticFile("audio/video10/code-tick.mp3")} volume={0.36} />
      </Sequence>
      <Sequence from={TIMING.p3Equals + 4} durationInFrames={36} name="sfx-code-tick-eq">
        <Audio src={staticFile("audio/video10/code-tick.mp3")} volume={0.4} />
      </Sequence>
      <Sequence from={TIMING.p4Cierre + 4} durationInFrames={60} name="sfx-confirm-chime">
        <Audio src={staticFile("audio/video10/confirm-chime.mp3")} volume={0.34} />
      </Sequence>

      {/* 0,0–0,5s: Portada integrada (cuadro 0 limpio para tapa de TikTok) */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO10_JAVA_OBJECT_CONFIG.language}
          languageColor={VIDEO10_JAVA_OBJECT_CONFIG.languageColor}
          subtitle={VIDEO10_JAVA_OBJECT_CONFIG.subtitle}
          title={VIDEO10_JAVA_OBJECT_CONFIG.title}
          showMascot={false}
          previewCode={[
            "Auto a1 = new Auto();",
            "Auto a2 = new Auto();",
            "a1.acelerar(40); // a2 sigue en 0",
          ]}
          previewResult="✓ Cada objeto tiene su propio estado"
        />
      </Sequence>

      {/* 0,5s–Fin: Cuerpo visual */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO10_JAVA_OBJECT_CONFIG.language}
          languageColor={VIDEO10_JAVA_OBJECT_CONFIG.languageColor}
          topic={VIDEO10_JAVA_OBJECT_CONFIG.topic}
          showMascot={false}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              marginBottom: 190,
            }}
          >
            {/* Encabezado de etapa */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span
                style={{
                  fontFamily: IDE_FONTS.mono,
                  fontSize: 21,
                  fontWeight: 600,
                  color: IDE_COLORS.accent,
                  letterSpacing: "0.04em",
                }}
              >
                {headerMeta[stage].tag}
              </span>
              <h2
                style={{
                  margin: 0,
                  fontSize: 44,
                  lineHeight: 1.12,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: IDE_COLORS.textPrimary,
                }}
              >
                {headerMeta[stage].title}
              </h2>
            </div>

            {/* =========================================================== */}
            {/* ETAPA 1: APERTURA (CLASE = MOLDE, OBJETO = PIEZA REAL)      */}
            {/* =========================================================== */}
            {stage === "hook" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  transform: `translateY(${interpolate(stageSpring, [0, 1], [22, 0])}px)`,
                  opacity: interpolate(stageSpring, [0, 1], [0, 1]),
                }}
              >
                {/* Tarjeta 1: Clase (Molde) */}
                <div
                  style={{
                    backgroundColor: IDE_COLORS.surface,
                    border: `2px solid ${
                      frame >= TIMING.hookMolde && frame < TIMING.hookObjeto
                        ? IDE_COLORS.accent
                        : IDE_COLORS.border
                    }`,
                    borderRadius: 22,
                    padding: "24px 28px",
                    boxShadow:
                      frame >= TIMING.hookMolde && frame < TIMING.hookObjeto
                        ? "0 0 28px rgba(56, 189, 248, 0.22)"
                        : "0 12px 30px rgba(0, 0, 0, 0.34)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 30,
                        fontWeight: 800,
                        color: IDE_COLORS.textPrimary,
                      }}
                    >
                      Clase{" "}
                      <span style={{ color: IDE_COLORS.accent }}>· El molde</span>
                    </span>
                    <span
                      style={{
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 18,
                        padding: "6px 14px",
                        borderRadius: 10,
                        backgroundColor: IDE_COLORS.bg,
                        border: `1px solid ${IDE_COLORS.border}`,
                        color: IDE_COLORS.synKeyword,
                      }}
                    >
                      class Auto
                    </span>
                  </div>
                  <div style={{ fontSize: 21, color: IDE_COLORS.textSecondary }}>
                    Define qué datos y qué acciones tendrá cada pieza.
                  </div>
                </div>

                {/* Tarjeta 2: Objeto (Pieza real en memoria) */}
                <div
                  style={{
                    backgroundColor: IDE_COLORS.surface,
                    border: `2px solid ${
                      frame >= TIMING.hookObjeto
                        ? IDE_COLORS.accent
                        : IDE_COLORS.border
                    }`,
                    borderRadius: 22,
                    padding: "24px 28px",
                    boxShadow:
                      frame >= TIMING.hookObjeto
                        ? "0 0 30px rgba(56, 189, 248, 0.24)"
                        : "0 12px 30px rgba(0, 0, 0, 0.34)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    opacity: frame >= TIMING.hookObjeto ? 1 : 0.6,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 30,
                        fontWeight: 800,
                        color: IDE_COLORS.textPrimary,
                      }}
                    >
                      Objeto{" "}
                      <span style={{ color: IDE_COLORS.accent }}>· Pieza real</span>
                    </span>
                    <span
                      style={{
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 18,
                        padding: "6px 14px",
                        borderRadius: 10,
                        backgroundColor: IDE_COLORS.accentSoft,
                        border: `1px solid ${IDE_COLORS.accentBorder}`,
                        color: IDE_COLORS.accent,
                      }}
                    >
                      new Auto()
                    </span>
                  </div>
                  <div style={{ fontSize: 21, color: IDE_COLORS.textPrimary }}>
                    Vive en memoria con sus propios datos y sus propias acciones.
                  </div>
                </div>
              </div>
            ) : null}

            {/* =========================================================== */}
            {/* ETAPA 2: EJEMPLO SIMPLE (CLASS AUTO + DOS INSTANCIAS NEW)   */}
            {/* =========================================================== */}
            {stage === "example" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                {!showNewInstances ? (
                  <CodeCard
                    filename="Auto.java"
                    lines={AUTO_CLASS_LINES}
                    activeLines={[2, 4, 5]}
                    fontSize={28}
                    enterAtFrame={TIMING.p2Example - TIMING.thumbEnd}
                  />
                ) : (
                  <>
                    <CodeCard
                      filename="Main.java"
                      lines={NEW_INSTANCES_LINES}
                      activeLines={accelerated ? [4, 5, 6] : [1, 2]}
                      fontSize={26}
                      enterAtFrame={TIMING.p2New - TIMING.thumbEnd}
                    />

                    {/* Dos cajas en memoria independientes */}
                    <div style={{ display: "flex", gap: 16 }}>
                      <div
                        style={{
                          flex: 1,
                          backgroundColor: IDE_COLORS.surface,
                          border: `2px solid ${
                            accelerated ? IDE_COLORS.accent : IDE_COLORS.border
                          }`,
                          borderRadius: 20,
                          padding: "18px 22px",
                          boxShadow: accelerated
                            ? "0 0 28px rgba(56, 189, 248, 0.22)"
                            : "none",
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontFamily: IDE_FONTS.mono,
                            fontSize: 18,
                          }}
                        >
                          <span style={{ color: IDE_COLORS.accent, fontWeight: 800 }}>
                            auto1
                          </span>
                          <span style={{ color: IDE_COLORS.textMuted }}>@0x1A</span>
                        </div>
                        <div
                          style={{
                            fontFamily: IDE_FONTS.mono,
                            fontSize: 28,
                            fontWeight: 800,
                            color: accelerated
                              ? IDE_COLORS.success
                              : IDE_COLORS.textPrimary,
                          }}
                        >
                          velocidad: {auto1Speed}
                        </div>
                      </div>

                      <div
                        style={{
                          flex: 1,
                          backgroundColor: IDE_COLORS.surface,
                          border: `2px solid ${IDE_COLORS.border}`,
                          borderRadius: 20,
                          padding: "18px 22px",
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontFamily: IDE_FONTS.mono,
                            fontSize: 18,
                          }}
                        >
                          <span style={{ color: IDE_COLORS.textPrimary, fontWeight: 800 }}>
                            auto2
                          </span>
                          <span style={{ color: IDE_COLORS.textMuted }}>@0x2F</span>
                        </div>
                        <div
                          style={{
                            fontFamily: IDE_FONTS.mono,
                            fontSize: 28,
                            fontWeight: 800,
                            color: IDE_COLORS.textSecondary,
                          }}
                        >
                          velocidad: 0
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : null}

            {/* =========================================================== */}
            {/* ETAPA 3: MATIZ SENIOR (CLASS VS RECORD + == VS EQUALS)      */}
            {/* =========================================================== */}
            {stage === "senior" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  transform: `translateY(${interpolate(stageSpring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(stageSpring, [0, 1], [0, 1]),
                }}
              >
                {/* Comparativa class mutable vs record inmutable */}
                <div style={{ display: "flex", gap: 16 }}>
                  <div
                    style={{
                      flex: 1,
                      backgroundColor: IDE_COLORS.surface,
                      border: `2px solid ${
                        !recordLit ? IDE_COLORS.accent : IDE_COLORS.border
                      }`,
                      borderRadius: 20,
                      padding: "20px 22px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        color: IDE_COLORS.synKeyword,
                      }}
                    >
                      class Auto
                    </span>
                    <div
                      style={{
                        fontSize: 21,
                        fontWeight: 700,
                        color: IDE_COLORS.textPrimary,
                      }}
                    >
                      Estado mutable
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        lineHeight: 1.38,
                        color: IDE_COLORS.textSecondary,
                      }}
                    >
                      Cuando los datos cambian con el tiempo (ej. acelerar).
                    </div>
                  </div>

                  <div
                    style={{
                      flex: 1,
                      backgroundColor: IDE_COLORS.surface,
                      border: `2px solid ${
                        recordLit ? IDE_COLORS.accent : IDE_COLORS.border
                      }`,
                      borderRadius: 20,
                      padding: "20px 22px",
                      boxShadow: recordLit
                        ? "0 0 28px rgba(56, 189, 248, 0.22)"
                        : "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        color: IDE_COLORS.accent,
                      }}
                    >
                      record Patente
                    </span>
                    <div
                      style={{
                        fontSize: 21,
                        fontWeight: 700,
                        color: IDE_COLORS.textPrimary,
                      }}
                    >
                      Datos inmutables
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        lineHeight: 1.38,
                        color: IDE_COLORS.textSecondary,
                      }}
                    >
                      Para transportar valores fijos sin código repetido.
                    </div>
                  </div>
                </div>

                {/* Snippet corto de record */}
                <div
                  style={{
                    backgroundColor: IDE_COLORS.surface,
                    border: `1.5px solid ${IDE_COLORS.border}`,
                    borderRadius: 16,
                    padding: "16px 22px",
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 21,
                    color: IDE_COLORS.synDefault,
                  }}
                >
                  <span style={{ color: IDE_COLORS.synKeyword }}>record</span>{" "}
                  Patente(
                  <span style={{ color: IDE_COLORS.synType }}>String</span>{" "}
                  codigo) {"{}"}{" "}
                  <span style={{ color: IDE_COLORS.synComment }}>
                    // inmutable + equals listo
                  </span>
                </div>

                {/* Advertencia == vs equals() */}
                {showEqualsWarn ? (
                  <div
                    style={{
                      backgroundColor: "rgba(248, 81, 73, 0.12)",
                      border: `2px solid ${IDE_COLORS.error}`,
                      borderRadius: 20,
                      padding: "20px 24px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      fontFamily: IDE_FONTS.mono,
                      transform: `translateY(${interpolate(equalsSpring, [0, 1], [16, 0])}px)`,
                      opacity: interpolate(equalsSpring, [0, 1], [0, 1]),
                    }}
                  >
                    <div
                      style={{
                        fontSize: 21,
                        fontWeight: 800,
                        color: IDE_COLORS.error,
                      }}
                    >
                      ⚠ Ojo: == compara memoria, NO contenido
                    </div>
                    <div
                      style={{
                        fontSize: 19,
                        color: IDE_COLORS.textPrimary,
                        lineHeight: 1.45,
                      }}
                    >
                      <span style={{ color: IDE_COLORS.error }}>
                        a1 == a2
                      </span>{" "}
                      → false (@0x1A ≠ @0x2F)
                      <br />
                      <span style={{ color: IDE_COLORS.success }}>
                        a1.equals(a2)
                      </span>{" "}
                      → compara contenido real
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* =========================================================== */}
            {/* ETAPA 4: CIERRE CON CONSOLEBOX + CTA EN ZONA SEGURA         */}
            {/* =========================================================== */}
            {stage === "cierre" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  transform: `translateY(${interpolate(stageSpring, [0, 1], [16, 0])}px)`,
                  opacity: interpolate(stageSpring, [0, 1], [0, 1]),
                }}
              >
                <ConsoleBox
                  title="JAVA · RESUMEN EN MEMORIA"
                  command="java Main.java"
                  enterAtFrame={TIMING.p4Cierre - TIMING.thumbEnd}
                  outputs={[
                    {
                      text: "auto1 (@0x1A) -> velocidad = 40",
                      type: "accent",
                      appearAtFrame: TIMING.p4Cierre - TIMING.thumbEnd + 8,
                    },
                    {
                      text: "auto2 (@0x2F) -> velocidad = 0",
                      type: "muted",
                      appearAtFrame: TIMING.p4Cierre - TIMING.thumbEnd + 22,
                    },
                    {
                      text: "✓ class (mutable) | record (inmutable) | equals()",
                      type: "success",
                      appearAtFrame: TIMING.p4Cierre - TIMING.thumbEnd + 42,
                    },
                  ]}
                />

                {showCta ? (
                  <div
                    style={{
                      alignSelf: "center",
                      marginTop: 6,
                      padding: "18px 28px",
                      borderRadius: 22,
                      backgroundColor: IDE_COLORS.surface,
                      border: `2px solid ${IDE_COLORS.accent}`,
                      boxShadow: "0 12px 34px rgba(56, 189, 248, 0.24)",
                      textAlign: "center",
                      transform: `translateY(${interpolate(ctaSpring, [0, 1], [24, 0])}px)`,
                      opacity: interpolate(ctaSpring, [0, 0.5, 1], [0, 0.9, 1]),
                    }}
                  >
                    <span
                      style={{
                        fontFamily: IDE_FONTS.ui,
                        fontSize: 25,
                        lineHeight: 1.32,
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
