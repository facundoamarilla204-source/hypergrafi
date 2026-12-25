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

export const VIDEO4_JAVA_IF_CONFIG = {
  id: "video4",
  title: "Qué hace un if",
  subtitle: "Java · Condicionales",
  language: "JAVA",
  languageColor: "#F97316",
  topic: "Retorno temprano",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 40.32s (2419f) + 0.5s portada + 1.0s cierre = 41.82s
  totalFrames: Math.round(41.82 * VIDEO_CONFIG.fps), // 2509 frames
  voiceover: {
    enabled: true,
    src: "audio/video4/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO4_JAVA_IF_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO4_JAVA_IF_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video4-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s
  p2Boolean: sec(V + 5.52), // 6.02s  -> qué evalúa una condición booleana
  p3Nested: sec(V + 13.92), // 14.42s -> escalera anidada difícil de leer
  p4Guards: sec(V + 20.16), // 20.66s -> cláusulas de guarda y retorno temprano
  p5Flow: sec(V + 28.0), // 28.50s -> flujo principal plano + excepción en reglas críticas
  p6Cta: sec(V + 37.2), // 37.70s -> CTA fijo obligatorio
} as const;

/**
 * Cues contextuales de MascotBot para video4:
 * - bottom-right (typing, talking) en la apertura
 * - left-mid (pointLeft, highlightSnap) al marcar la validación temprana
 * - bottom-left (celebrate, success) al cerrar
 */
export const VIDEO4_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "open-typing",
    fromSec: V + 0.2,
    toSec: V + 13.92,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    highlightTargetY: 780,
  },
  {
    id: "nested-warning",
    fromSec: V + 13.92,
    toSec: V + 20.16,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    effect: "errorPulse",
    highlightTargetY: 820,
  },
  {
    id: "early-return-left-mid",
    fromSec: V + 20.16,
    toSec: V + 31.5,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "pointLeft",
    effect: "highlightSnap",
    highlightTargetY: 760,
    offsetY: -55,
  },
  {
    id: "closing-celebrate-bottom-left",
    fromSec: V + 31.5,
    toSec: V + 37.8,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1240,
  },
];

const JAVA_BOOLEAN_CODE = [
  "boolean esMayor = edad >= 18;",
  "",
  "if (esMayor) {",
  "  System.out.println(\"Acceso permitido\");",
  "}",
];

const JAVA_NESTED_CODE = [
  "void procesar(Usuario u) {",
  "  if (u != null) {",
  "    if (u.estaActivo()) {",
  "      if (u.tieneSaldo()) {",
  "        cobrar(u);",
  "      }",
  "    }",
  "  }",
  "}",
];

const JAVA_GUARD_CODE = [
  "void procesar(Usuario u) {",
  "  if (u == null) return;",
  "  if (!u.estaActivo()) return;",
  "  if (!u.tieneSaldo()) return;",
  "",
  "  cobrar(u); // Flujo principal limpio",
  "}",
];

export const Video04JavaIf: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO4_MASCOT_CUES,
  });

  const isBooleanPhase = frame >= TIMING.thumbEnd && frame < TIMING.p3Nested;
  const isNestedPhase = frame >= TIMING.p3Nested && frame < TIMING.p4Guards;
  const isGuardPhase = frame >= TIMING.p4Guards;
  const showConsole = frame >= TIMING.p5Flow;
  const showCta = frame >= TIMING.p6Cta;

  let activeLines: number[] = [];
  let sectionLabel = "// JAVA · CONDICIONAL IF";
  let sectionTitle = "Cómo decide tu programa";

  if (isBooleanPhase) {
    activeLines = frame < TIMING.p2Boolean ? [1, 3] : [3, 4];
    sectionLabel = "// CONDICIÓN BOOLEANA (TRUE / FALSE)";
    sectionTitle = "Evalúa si algo se cumple o no";
  } else if (isNestedPhase) {
    activeLines = [2, 3, 4];
    sectionLabel = "// EVITÁ LA ESCALERA ANIDADA";
    sectionTitle = "Muchos if anidados ensucian el código";
  } else if (frame < TIMING.p5Flow) {
    activeLines = [2, 3, 4];
    sectionLabel = "// CLÁUSULAS DE GUARDA";
    sectionTitle = "Descartá lo inválido con retorno temprano";
  } else {
    activeLines = [6];
    sectionLabel = "// FLUJO PRINCIPAL PLANO";
    sectionTitle = "Claro, legible y listo para producción";
  }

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
      {VIDEO4_JAVA_IF_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO4_JAVA_IF_CONFIG.voiceover.src)}
            volume={VIDEO4_JAVA_IF_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX en public/audio/video4/ */}
      <Sequence from={TIMING.thumbEnd} durationInFrames={24} name="sfx-enter">
        <Audio src={staticFile("audio/video4/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={TIMING.p3Nested} durationInFrames={18} name="sfx-nested">
        <Audio src={staticFile("audio/video4/ui-tick.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.p4Guards} durationInFrames={20} name="sfx-guards">
        <Audio src={staticFile("audio/video4/keystroke.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.p5Flow + 10} durationInFrames={45} name="sfx-success">
        <Audio src={staticFile("audio/video4/success-chime.wav")} volume={0.24} />
      </Sequence>

      {/* 0,0–0,5s: Portada integrada */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO4_JAVA_IF_CONFIG.language}
          languageColor={VIDEO4_JAVA_IF_CONFIG.languageColor}
          subtitle="Fundamentos de Java"
          title={VIDEO4_JAVA_IF_CONFIG.title}
          showMascot={false}
          previewCode={[
            "if (usuario == null) return;",
            "cobrar(usuario);",
          ]}
          previewResult="✓ Código plano sin anidación"
        />
      </Sequence>

      {/* 0,5s–Fin: Cuerpo del tutorial */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO4_JAVA_IF_CONFIG.language}
          languageColor={VIDEO4_JAVA_IF_CONFIG.languageColor}
          topic={VIDEO4_JAVA_IF_CONFIG.topic}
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
                  color: isNestedPhase ? IDE_COLORS.error : IDE_COLORS.accent,
                  letterSpacing: "0.04em",
                }}
              >
                {sectionLabel}
              </span>
              <h2
                style={{
                  margin: 0,
                  fontSize: 45,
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
              filename={isNestedPhase ? "Anidado.java" : "Pagos.java"}
              lines={
                isBooleanPhase
                  ? JAVA_BOOLEAN_CODE
                  : isNestedPhase
                    ? JAVA_NESTED_CODE
                    : JAVA_GUARD_CODE
              }
              activeLines={activeLines}
              fontSize={25}
              enterAtFrame={0}
            />

            {/* Tarjeta visual de decisión booleana en la apertura */}
            {isBooleanPhase ? (
              <div
                style={{
                  display: "flex",
                  gap: 20,
                  fontFamily: IDE_FONTS.mono,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    backgroundColor: IDE_COLORS.surface,
                    border: `1.5px solid ${IDE_COLORS.success}`,
                    borderRadius: 18,
                    padding: "18px 22px",
                  }}
                >
                  <div style={{ fontSize: 22, fontWeight: 700, color: IDE_COLORS.success }}>
                    true → entra al bloque
                  </div>
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: IDE_COLORS.surface,
                    border: `1.5px solid ${IDE_COLORS.border}`,
                    borderRadius: 18,
                    padding: "18px 22px",
                  }}
                >
                  <div style={{ fontSize: 22, fontWeight: 700, color: IDE_COLORS.textSecondary }}>
                    false → lo salta
                  </div>
                </div>
              </div>
            ) : null}

            {/* Consola + criterio de excepción en reglas críticas */}
            {showConsole ? (
              <ConsoleBox
                title="CONSOLA JAVA"
                command="java Pagos.java"
                enterAtFrame={TIMING.p5Flow - TIMING.thumbEnd}
                outputs={[
                  {
                    text: "✓ Cobro procesado sin anidación",
                    type: "success",
                    appearAtFrame: TIMING.p5Flow - TIMING.thumbEnd + 16,
                  },
                  {
                    text: "Regla crítica: lanzá IllegalArgumentException",
                    type: "accent",
                    appearAtFrame: TIMING.p5Flow - TIMING.thumbEnd + 180,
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
