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

export const VIDEO1_JAVA_RANDOM_CONFIG = {
  id: "video1",
  title: "Random en Java",
  subtitle: "Java · java.util.Random",
  language: "JAVA",
  languageColor: "#F97316",
  topic: "Random 1 al 10",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 48.0s (2880f) + 0.5s portada + 1.0s cierre = 49.5s
  totalFrames: Math.round(49.5 * VIDEO_CONFIG.fps), // 2970 frames
  voiceover: {
    enabled: true,
    src: "audio/video1/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO1_JAVA_RANDOM_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO1_JAVA_RANDOM_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video1-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s
  p2Intro: sec(V + 5.28), // 5.78s
  p3Import: sec(V + 8.96), // 9.46s  -> import + instanciación + tip reutilizar
  p4Error: sec(V + 16.96), // 17.46s -> límite superior exclusivo (0..9)
  p5FixSenior: sec(V + 27.04), // 27.54s -> + 1 + trade-off ThreadLocalRandom / SecureRandom
  p6Console: sec(V + 40.04), // 40.54s -> salida en consola
  p7Cta: sec(V + 44.84), // 45.34s -> CTA fijo obligatorio
} as const;

export const VIDEO1_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "import-and-reuse",
    fromSec: V + 8.96,
    toSec: V + 16.96,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "pointLeft",
    effect: "highlightSnap",
    highlightTargetY: 700,
  },
  {
    id: "exclusive-bound-error",
    fromSec: V + 16.96,
    toSec: V + 27.04,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    effect: "errorPulse",
    highlightTargetY: 845,
  },
  {
    id: "plus-one-and-senior-tip",
    fromSec: V + 27.04,
    toSec: V + 40.04,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "typing",
    effect: "highlightSnap",
    highlightTargetY: 860,
  },
  {
    id: "console-output-celebrate",
    fromSec: V + 40.04,
    toSec: V + 45.2,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1250,
  },
];

const JAVA_CODE_WITH_BUG = [
  "import java.util.Random;",
  "public class Dado {",
  "  private static final Random RNG = new Random();",
  "  public static void main(String[] args) {",
  "    int n = RNG.nextInt(10); // 0 a 9 (exclusivo)",
  "    System.out.println(\"Número: \" + n);",
  "  }",
  "}",
];

const JAVA_CODE_FIXED = [
  "import java.util.Random;",
  "public class Dado {",
  "  private static final Random RNG = new Random();",
  "  public static void main(String[] args) {",
  "    int n = RNG.nextInt(10) + 1; // 1 a 10",
  "    System.out.println(\"Número: \" + n);",
  "  }",
  "}",
];

export const Video01JavaRandom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO1_MASCOT_CUES,
  });

  const isErrorSegment = frame >= TIMING.p4Error && frame < TIMING.p5FixSenior;
  const showSeniorTip = frame >= TIMING.p5FixSenior && frame < TIMING.p6Console;
  const showConsole = frame >= TIMING.p6Console;
  const showCta = frame >= TIMING.p7Cta;

  let activeLines: number[] = [];
  let sectionLabel = "// JAVA · NÚMERO ALEATORIO DEL 1 AL 10";
  let sectionTitle = "Usá java.util.Random bien";

  if (frame >= TIMING.p3Import && frame < TIMING.p4Error) {
    activeLines = [1, 3];
    sectionLabel = "// CRITERIO SENIOR · REUTILIZÁ LA INSTANCIA";
    sectionTitle = "No hagas new Random() en cada bucle";
  } else if (isErrorSegment) {
    activeLines = [5];
    sectionLabel = "// CUIDADO · LÍMITE SUPERIOR EXCLUSIVO";
    sectionTitle = "nextInt(10) devuelve 0 a 9";
  } else if (showSeniorTip) {
    activeLines = [5];
    sectionLabel = "// SOLUCIÓN · SUMAR + 1";
    sectionTitle = "nextInt(10) + 1 → rango 1 a 10";
  } else if (showConsole) {
    activeLines = [6];
    sectionLabel = "// RESULTADO EN CONSOLA";
    sectionTitle = "Números reales del 1 al 10";
  }

  const seniorTipSpring = showSeniorTip
    ? spring({
        frame: Math.max(0, frame - (TIMING.p5FixSenior + sec(4.5))),
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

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
      {VIDEO1_JAVA_RANDOM_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO1_JAVA_RANDOM_CONFIG.voiceover.src)}
            volume={VIDEO1_JAVA_RANDOM_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX en public/audio/video1/ */}
      <Sequence from={TIMING.thumbEnd} durationInFrames={24} name="sfx-enter">
        <Audio src={staticFile("audio/video1/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={TIMING.p3Import} durationInFrames={18} name="sfx-import">
        <Audio src={staticFile("audio/video1/ui-tick.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={TIMING.p4Error} durationInFrames={18} name="sfx-warning">
        <Audio src={staticFile("audio/video1/ui-tick.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.p5FixSenior} durationInFrames={18} name="sfx-fix">
        <Audio src={staticFile("audio/video1/keystroke.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.p6Console + 12} durationInFrames={45} name="sfx-console">
        <Audio src={staticFile("audio/video1/success-chime.wav")} volume={0.24} />
      </Sequence>

      {/* 0.0–0.5s: ThumbnailIntro limpia (frame 0 estático) */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO1_JAVA_RANDOM_CONFIG.language}
          languageColor={VIDEO1_JAVA_RANDOM_CONFIG.languageColor}
          subtitle="Truco de Java"
          title={VIDEO1_JAVA_RANDOM_CONFIG.title}
          showMascot={false}
          previewCode={[
            "private static final Random RNG = new Random();",
            "int n = RNG.nextInt(10) + 1;",
          ]}
          previewResult="Número: 7"
        />
      </Sequence>

      {/* 0.5s–Fin: Cuerpo del tutorial */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO1_JAVA_RANDOM_CONFIG.language}
          languageColor={VIDEO1_JAVA_RANDOM_CONFIG.languageColor}
          topic={VIDEO1_JAVA_RANDOM_CONFIG.topic}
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
            {/* Encabezado de paso */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span
                style={{
                  fontFamily: IDE_FONTS.mono,
                  fontSize: 23,
                  fontWeight: 600,
                  color: isErrorSegment ? IDE_COLORS.error : IDE_COLORS.accent,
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

            {/* Editor de código */}
            <CodeCard
              filename="Dado.java"
              lines={isErrorSegment ? JAVA_CODE_WITH_BUG : JAVA_CODE_FIXED}
              activeLines={activeLines}
              fontSize={24}
              enterAtFrame={0}
            />

            {/* Tarjeta de criterio senior (trade-offs de producción) */}
            {showSeniorTip && frame >= TIMING.p5FixSenior + sec(4.5) ? (
              <div
                style={{
                  backgroundColor: IDE_COLORS.surface,
                  border: `1.5px solid ${IDE_COLORS.accentBorder}`,
                  borderRadius: 20,
                  padding: "20px 26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  transform: `translateY(${interpolate(seniorTipSpring, [0, 1], [18, 0])}px)`,
                  opacity: interpolate(seniorTipSpring, [0, 1], [0, 1]),
                }}
              >
                <span
                  style={{
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 20,
                    fontWeight: 700,
                    color: IDE_COLORS.accent,
                    letterSpacing: "0.06em",
                  }}
                >
                  CRITERIO EN PRODUCCIÓN
                </span>
                <div
                  style={{
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 22,
                    color: IDE_COLORS.textPrimary,
                    lineHeight: 1.5,
                  }}
                >
                  • Múltiples hilos →{" "}
                  <span style={{ color: IDE_COLORS.accent }}>ThreadLocalRandom</span>
                  <br />• Seguridad / claves →{" "}
                  <span style={{ color: IDE_COLORS.success }}>SecureRandom</span>
                </div>
              </div>
            ) : null}

            {/* Consola de salida simulada */}
            {showConsole ? (
              <ConsoleBox
                title="CONSOLA JAVA"
                command="java Dado.java"
                enterAtFrame={TIMING.p6Console - TIMING.thumbEnd}
                outputs={[
                  {
                    text: "Número: 7",
                    type: "success",
                    appearAtFrame: TIMING.p6Console - TIMING.thumbEnd + 18,
                  },
                  {
                    text: "Número: 3",
                    type: "accent",
                    appearAtFrame: TIMING.p6Console - TIMING.thumbEnd + 46,
                  },
                  {
                    text: "Número: 10",
                    type: "success",
                    appearAtFrame: TIMING.p6Console - TIMING.thumbEnd + 74,
                  },
                ]}
              />
            ) : null}

            {/* CTA fijo obligatorio */}
            {showCta ? (
              <div
                style={{
                  alignSelf: "center",
                  marginTop: 4,
                  padding: "18px 28px",
                  borderRadius: 22,
                  backgroundColor: IDE_COLORS.surface,
                  border: `2px solid ${IDE_COLORS.accent}`,
                  boxShadow: "0 12px 34px rgba(56, 189, 248, 0.24)",
                  textAlign: "center",
                  transform: `translateY(${interpolate(ctaSpring, [0, 1], [30, 0])}px)`,
                  opacity: interpolate(ctaSpring, [0, 0.5, 1], [0, 0.9, 1]),
                }}
              >
                <span
                  style={{
                    fontFamily: IDE_FONTS.ui,
                    fontSize: 26,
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
