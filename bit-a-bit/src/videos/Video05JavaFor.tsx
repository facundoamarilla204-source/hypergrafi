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

export const VIDEO5_JAVA_FOR_CONFIG = {
  id: "video5",
  title: "Para qué sirve un for",
  subtitle: "Java · Bucles",
  language: "JAVA",
  languageColor: "#F97316",
  topic: "Índice vs directo",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 44.88s (2693f) + 0.5s portada + 0.8s cierre = 46.18s
  totalFrames: Math.round(46.18 * VIDEO_CONFIG.fps), // 2771 frames
  voiceover: {
    enabled: true,
    src: "audio/video5/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO5_JAVA_FOR_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO5_JAVA_FOR_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video5-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s
  p2Classic: sec(V + 5.76), // 6.26s  -> 3 partes del for clásico
  p3Direct: sec(V + 16.08), // 16.58s -> recorrido directo for (var tarea : tareas)
  p4WhenIndex: sec(V + 27.92), // 28.42s -> cuándo sí necesitás el índice numérico
  p5Rule: sec(V + 35.76), // 36.26s -> regla simple + consola
  p6Cta: sec(V + 41.68), // 42.18s -> CTA fijo obligatorio
} as const;

/**
 * Cues contextuales de MascotBot para video5:
 * - bottom-right (typing, talking) en la apertura
 * - right-mid (pointRight, thinking) al comparar índice vs recorrido directo
 * - bottom-left (celebrate, success) al cerrar
 */
export const VIDEO5_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "open-for-typing",
    fromSec: V + 0.2,
    toSec: V + 16.08,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    highlightTargetY: 780,
  },
  {
    id: "compare-index-vs-direct-right-mid",
    fromSec: V + 16.08,
    toSec: V + 35.76,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    effect: "highlightSnap",
    highlightTargetY: 1120,
    offsetY: -55,
  },
  {
    id: "closing-celebrate-bottom-left",
    fromSec: V + 35.76,
    toSec: V + 42.3,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1240,
  },
];

const JAVA_CLASSIC_FOR = [
  "// 1) inicio    2) condición   3) paso",
  "for (int i = 0; i < 3; i++) {",
  "  System.out.println(\"Vuelta #\" + i);",
  "}",
];

const JAVA_DIRECT_FOR = [
  "var tareas = List.of(\"Compilar\", \"Probar\", \"Subir\");",
  "",
  "// Recorrido directo: más limpio y seguro",
  "for (var tarea : tareas) {",
  "  System.out.println(tarea);",
  "}",
];

const JAVA_INDEX_FOR = [
  "// Usá índice cuando la posición importa",
  "for (int i = 0; i < precios.length; i++) {",
  "  precios[i] = precios[i] * 1.10;",
  "}",
];

export const Video05JavaFor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO5_MASCOT_CUES,
  });

  const isClassicPhase = frame >= TIMING.thumbEnd && frame < TIMING.p3Direct;
  const isDirectPhase = frame >= TIMING.p3Direct && frame < TIMING.p4WhenIndex;
  const isIndexPhase = frame >= TIMING.p4WhenIndex && frame < TIMING.p5Rule;
  const isRulePhase = frame >= TIMING.p5Rule;
  const showCta = frame >= TIMING.p6Cta;

  let activeLines: number[] = [];
  let sectionLabel = "// JAVA · BUCLE FOR";
  let sectionTitle = "Repetí tareas sin copiar y pegar";

  if (isClassicPhase) {
    activeLines = frame < TIMING.p2Classic ? [2] : [1, 2];
    sectionLabel = "// LAS 3 PARTES DEL FOR CLÁSICO";
    sectionTitle = "Inicio, condición y paso";
  } else if (isDirectPhase) {
    activeLines = [4, 5];
    sectionLabel = "// RECORRIDO DIRECTO POR DEFECTO";
    sectionTitle = "Sin contadores ni errores de rango";
  } else if (isIndexPhase) {
    activeLines = [2, 3];
    sectionLabel = "// CUÁNDO USAR ÍNDICE NUMÉRICO";
    sectionTitle = "Si modificás posiciones o comparás vecinos";
  } else {
    activeLines = [4, 5];
    sectionLabel = "// REGLA PRÁCTICA EN PRODUCCIÓN";
    sectionTitle = "Directo primero, índice solo si hace falta";
  }

  const compareSpring =
    isDirectPhase || isIndexPhase
      ? spring({
          frame: Math.max(0, frame - TIMING.p3Direct),
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  const ctaSpring = showCta
    ? spring({
        frame: frame - TIMING.p6Cta,
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: IDE_COLORS.bg }}>
      {/* Voz en off ElevenLabs */}
      {VIDEO5_JAVA_FOR_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO5_JAVA_FOR_CONFIG.voiceover.src)}
            volume={VIDEO5_JAVA_FOR_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX en public/audio/video5/ */}
      <Sequence from={TIMING.thumbEnd} durationInFrames={24} name="sfx-enter">
        <Audio src={staticFile("audio/video5/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={TIMING.p3Direct} durationInFrames={20} name="sfx-direct">
        <Audio src={staticFile("audio/video5/keystroke.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.p4WhenIndex} durationInFrames={18} name="sfx-index">
        <Audio src={staticFile("audio/video5/ui-tick.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.p5Rule + 10} durationInFrames={45} name="sfx-success">
        <Audio src={staticFile("audio/video5/success-chime.wav")} volume={0.24} />
      </Sequence>

      {/* 0,0–0,5s: Portada integrada */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO5_JAVA_FOR_CONFIG.language}
          languageColor={VIDEO5_JAVA_FOR_CONFIG.languageColor}
          subtitle="Fundamentos de Java"
          title={VIDEO5_JAVA_FOR_CONFIG.title}
          showMascot={false}
          previewCode={[
            "for (var tarea : tareas) {",
            "  System.out.println(tarea);",
            "}",
          ]}
          previewResult="✓ Recorrido limpio y sin errores de rango"
        />
      </Sequence>

      {/* 0,5s–Fin: Cuerpo del tutorial */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO5_JAVA_FOR_CONFIG.language}
          languageColor={VIDEO5_JAVA_FOR_CONFIG.languageColor}
          topic={VIDEO5_JAVA_FOR_CONFIG.topic}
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
                  color: IDE_COLORS.accent,
                  letterSpacing: "0.04em",
                }}
              >
                {sectionLabel}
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
                {sectionTitle}
              </h2>
            </div>

            {/* Ventana de código */}
            <CodeCard
              filename="Bucles.java"
              lines={
                isClassicPhase
                  ? JAVA_CLASSIC_FOR
                  : isIndexPhase
                    ? JAVA_INDEX_FOR
                    : JAVA_DIRECT_FOR
              }
              activeLines={activeLines}
              fontSize={24}
              enterAtFrame={0}
            />

            {/* Tarjetas de las 3 partes del for clásico */}
            {isClassicPhase ? (
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  fontFamily: IDE_FONTS.mono,
                }}
              >
                {[
                  { label: "1. INICIO", code: "int i = 0" },
                  { label: "2. CONDICIÓN", code: "i < 3" },
                  { label: "3. PASO", code: "i++" },
                ].map((part) => (
                  <div
                    key={part.label}
                    style={{
                      flex: 1,
                      backgroundColor: IDE_COLORS.surface,
                      border: `1.5px solid ${IDE_COLORS.border}`,
                      borderRadius: 16,
                      padding: "16px 14px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: IDE_COLORS.accent,
                        marginBottom: 6,
                      }}
                    >
                      {part.label}
                    </div>
                    <div
                      style={{
                        fontSize: 21,
                        fontWeight: 600,
                        color: IDE_COLORS.textPrimary,
                      }}
                    >
                      {part.code}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {/* Comparativa visual: Recorrido directo vs Índice numérico */}
            {isDirectPhase || isIndexPhase ? (
              <div
                style={{
                  display: "flex",
                  gap: 18,
                  transform: `translateY(${interpolate(compareSpring, [0, 1], [18, 0])}px)`,
                  opacity: interpolate(compareSpring, [0, 1], [0, 1]),
                }}
              >
                <div
                  style={{
                    flex: 1,
                    backgroundColor: IDE_COLORS.surface,
                    border: `1.5px solid ${
                      isDirectPhase ? IDE_COLORS.accent : IDE_COLORS.border
                    }`,
                    borderRadius: 18,
                    padding: "18px 20px",
                    fontFamily: IDE_FONTS.mono,
                  }}
                >
                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      color: IDE_COLORS.accent,
                      marginBottom: 8,
                    }}
                  >
                    ✓ Recorrido directo
                  </div>
                  <div
                    style={{
                      fontSize: 19,
                      color: IDE_COLORS.textPrimary,
                      lineHeight: 1.45,
                    }}
                  >
                    Solo leer elementos sin riesgo de índice fuera de rango.
                  </div>
                </div>

                <div
                  style={{
                    flex: 1,
                    backgroundColor: IDE_COLORS.surface,
                    border: `1.5px solid ${
                      isIndexPhase ? IDE_COLORS.accent : IDE_COLORS.border
                    }`,
                    borderRadius: 18,
                    padding: "18px 20px",
                    fontFamily: IDE_FONTS.mono,
                  }}
                >
                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      color: IDE_COLORS.success,
                      marginBottom: 8,
                    }}
                  >
                    ✓ Índice numérico
                  </div>
                  <div
                    style={{
                      fontSize: 19,
                      color: IDE_COLORS.textPrimary,
                      lineHeight: 1.45,
                    }}
                  >
                    Editar posiciones, comparar vecinos o ir hacia atrás.
                  </div>
                </div>
              </div>
            ) : null}

            {/* Salida de consola en el cierre */}
            {isRulePhase ? (
              <ConsoleBox
                title="CONSOLA JAVA"
                command="java Bucles.java"
                enterAtFrame={TIMING.p5Rule - TIMING.thumbEnd}
                outputs={[
                  {
                    text: "Compilar",
                    type: "success",
                    appearAtFrame: TIMING.p5Rule - TIMING.thumbEnd + 14,
                  },
                  {
                    text: "Probar",
                    type: "accent",
                    appearAtFrame: TIMING.p5Rule - TIMING.thumbEnd + 36,
                  },
                  {
                    text: "Subir",
                    type: "success",
                    appearAtFrame: TIMING.p5Rule - TIMING.thumbEnd + 58,
                  },
                ]}
              />
            ) : null}

            {/* Llamado a la acción fijo obligatorio */}
            {showCta ? (
              <div
                style={{
                  alignSelf: "center",
                  marginTop: 4,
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
