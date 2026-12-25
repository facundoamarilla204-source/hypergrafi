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

export const VIDEO3_JS_OPTIONAL_CHAINING_CONFIG = {
  id: "video3",
  title: "Chau undefined en JS",
  subtitle: "JavaScript · ?. y ??",
  language: "JS",
  languageColor: "#FACC15",
  topic: "Optional Chaining",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 42.72s (2563f) + 0.5s portada + 1.0s cierre = 44.22s
  totalFrames: Math.round(44.22 * VIDEO_CONFIG.fps), // 2653 frames
  voiceover: {
    enabled: true,
    src: "audio/video3/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video3-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s
  p2Ifs: sec(V + 4.56), // 5.06s
  p3Solution: sec(V + 7.68), // 8.18s  -> ?. + ??
  p4ExplainOpt: sec(V + 17.12), // 17.62s -> ?. frena si es null/undefined
  p5CompareOr: sec(V + 22.24), // 22.74s -> ?? vs || (no pisa 0 ni "")
  p6SeniorRule: sec(V + 32.2), // 32.70s -> cuándo validar vs esconder errores + ConsoleBox
  p7Cta: sec(V + 39.56), // 40.06s -> CTA fijo obligatorio
} as const;

/**
 * Cues contextuales de MascotBot para video3:
 * - bottom-right (typing, talking + errorPulse) en el hook con TypeError rojo
 * - left-mid (pointLeft, highlightSnap) al resaltar ?. y ??
 * - right-mid (pointRight, thinking) en la comparativa ?? vs ||
 * - bottom-left (celebrate, success + consolePop) en la salida segura y cierre senior
 */
export const VIDEO3_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "hook-typeerror-pulse",
    fromSec: V + 0.6,
    toSec: V + 7.68,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    effect: "errorPulse",
    highlightTargetY: 1180,
  },
  {
    id: "highlight-optional-chaining",
    fromSec: V + 7.68,
    toSec: V + 22.24,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "pointLeft",
    effect: "highlightSnap",
    highlightTargetY: 790,
    offsetY: -55,
  },
  {
    id: "compare-nullish-vs-or",
    fromSec: V + 22.24,
    toSec: V + 32.2,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    highlightTargetY: 1180,
    offsetY: -55,
  },
  {
    id: "console-safe-celebrate",
    fromSec: V + 32.2,
    toSec: V + 40.2,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1240,
  },
];

const JS_CRASH_CODE = [
  "const user = { name: \"Ana\" };",
  "",
  "// Explota si address es undefined",
  "const city = user.address.city;",
  "console.log(city);",
];

const JS_SAFE_CODE = [
  "const user = { name: \"Ana\" };",
  "",
  "// Seguro con Optional Chaining + Nullish",
  "const city = user?.address?.city ?? \"Sin ciudad\";",
  "console.log(city);",
];

export const Video03JsOptionalChaining: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO3_MASCOT_CUES,
  });

  const isHookPhase = frame >= TIMING.thumbEnd && frame < TIMING.p3Solution;
  const isComparePhase = frame >= TIMING.p5CompareOr && frame < TIMING.p6SeniorRule;
  const isSeniorPhase = frame >= TIMING.p6SeniorRule;
  const showCta = frame >= TIMING.p7Cta;

  let activeLines: number[] = [];
  let sectionLabel = "// ERROR CLÁSICO EN PRODUCCIÓN";
  let sectionTitle = "Cannot read properties of undefined";

  if (isHookPhase) {
    activeLines = [4];
  } else if (frame < TIMING.p4ExplainOpt) {
    activeLines = [4];
    sectionLabel = "// SOLUCIÓN MODERNA · ?. + ??";
    sectionTitle = "Optional Chaining + Nullish Coalescing";
  } else if (frame < TIMING.p5CompareOr) {
    activeLines = [4];
    sectionLabel = "// OPTIONAL CHAINING (?.)";
    sectionTitle = "Frena seguro ante null o undefined";
  } else if (isComparePhase) {
    activeLines = [4];
    sectionLabel = "// CRITERIO SENIOR · ?? VS ||";
    sectionTitle = "?? no pisa el 0 ni el string vacío";
  } else {
    activeLines = [4, 5];
    sectionLabel = "// TRADE-OFF SENIOR";
    sectionTitle = "Si el dato es obligatorio, validalo";
  }

  const compareSpring = isComparePhase
    ? spring({
        frame: frame - TIMING.p5CompareOr,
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
      {VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.voiceover.src)}
            volume={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX en public/audio/video3/ */}
      <Sequence from={TIMING.thumbEnd} durationInFrames={24} name="sfx-enter">
        <Audio src={staticFile("audio/video3/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={TIMING.thumbEnd + 24} durationInFrames={18} name="sfx-crash">
        <Audio src={staticFile("audio/video3/ui-tick.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={TIMING.p3Solution} durationInFrames={20} name="sfx-fix">
        <Audio src={staticFile("audio/video3/keystroke.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.p5CompareOr} durationInFrames={24} name="sfx-compare">
        <Audio src={staticFile("audio/video3/whoosh.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={TIMING.p6SeniorRule + 10} durationInFrames={45} name="sfx-success">
        <Audio src={staticFile("audio/video3/success-chime.wav")} volume={0.24} />
      </Sequence>

      {/* 0.0–0.5s: ThumbnailIntro limpia */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.language}
          languageColor={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.languageColor}
          subtitle="JavaScript · Nivel Senior"
          title={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.title}
          showMascot={false}
          previewCode={[
            'const city = user?.address?.city ?? "Sin ciudad";',
          ]}
          previewResult={'"Sin ciudad" (sin TypeError)'}
        />
      </Sequence>

      {/* 0.5s–Fin: Cuerpo del tutorial */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.language}
          languageColor={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.languageColor}
          topic={VIDEO3_JS_OPTIONAL_CHAINING_CONFIG.topic}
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

            {/* Editor de código */}
            <CodeCard
              filename="user.js"
              lines={isHookPhase ? JS_CRASH_CODE : JS_SAFE_CODE}
              activeLines={activeLines}
              fontSize={24}
              enterAtFrame={0}
            />

            {/* Hook: Error rojo en ConsoleBox */}
            {isHookPhase ? (
              <ConsoleBox
                title="NODE.JS CONSOLE"
                command="node user.js"
                enterAtFrame={14}
                outputs={[
                  {
                    text: "TypeError: Cannot read properties of undefined",
                    type: "error",
                    appearAtFrame: 26,
                  },
                  {
                    text: "  (reading 'city') at user.js:4:27",
                    type: "muted",
                    appearAtFrame: 42,
                  },
                ]}
              />
            ) : null}

            {/* Comparativa breve ?? vs || */}
            {isComparePhase ? (
              <div
                style={{
                  display: "flex",
                  gap: 20,
                  transform: `translateY(${interpolate(compareSpring, [0, 1], [22, 0])}px)`,
                  opacity: interpolate(compareSpring, [0, 1], [0, 1]),
                }}
              >
                {/* Operador || (pisa 0 y "") */}
                <div
                  style={{
                    flex: 1,
                    backgroundColor: IDE_COLORS.surface,
                    border: `1.5px solid ${IDE_COLORS.error}`,
                    borderRadius: 20,
                    padding: "20px 22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    fontFamily: IDE_FONTS.mono,
                  }}
                >
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: IDE_COLORS.error,
                    }}
                  >
                    ✕ Operador ||
                  </span>
                  <div style={{ fontSize: 21, color: IDE_COLORS.textPrimary, lineHeight: 1.55 }}>
                    0 || 10 → <span style={{ color: IDE_COLORS.error }}>10</span>
                    <br />
                    &quot;&quot; || &quot;N/A&quot; →{" "}
                    <span style={{ color: IDE_COLORS.error }}>&quot;N/A&quot;</span>
                  </div>
                </div>

                {/* Operador ?? (solo null / undefined) */}
                <div
                  style={{
                    flex: 1,
                    backgroundColor: IDE_COLORS.surface,
                    border: `1.5px solid ${IDE_COLORS.accent}`,
                    borderRadius: 20,
                    padding: "20px 22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    fontFamily: IDE_FONTS.mono,
                  }}
                >
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: IDE_COLORS.accent,
                    }}
                  >
                    ✓ Operador ??
                  </span>
                  <div style={{ fontSize: 21, color: IDE_COLORS.textPrimary, lineHeight: 1.55 }}>
                    0 ?? 10 → <span style={{ color: IDE_COLORS.success }}>0</span>
                    <br />
                    &quot;&quot; ?? &quot;N/A&quot; →{" "}
                    <span style={{ color: IDE_COLORS.success }}>&quot;&quot;</span>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Fase final: ConsoleBox limpia + nota senior de cuándo validar */}
            {isSeniorPhase ? (
              <ConsoleBox
                title="NODE.JS CONSOLE"
                command="node user.js"
                enterAtFrame={TIMING.p6SeniorRule - TIMING.thumbEnd}
                outputs={[
                  {
                    text: "Sin ciudad",
                    type: "success",
                    appearAtFrame: TIMING.p6SeniorRule - TIMING.thumbEnd + 18,
                  },
                  {
                    text: "✓ Tip: si un campo es obligatorio, validalo y lanzá Error",
                    type: "accent",
                    appearAtFrame: TIMING.p6SeniorRule - TIMING.thumbEnd + 46,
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
