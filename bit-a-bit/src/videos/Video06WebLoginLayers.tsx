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

export const VIDEO6_WEB_LOGIN_CONFIG = {
  id: "video6",
  title: "Cómo nace un login",
  subtitle: "Web · Arquitectura por capas",
  language: "WEB",
  languageColor: "#38BDF8",
  topic: "Capas de un acceso",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 50.32s (3019f) + 0.5s portada + 0.68s cierre = 51.5s
  totalFrames: Math.round(51.5 * VIDEO_CONFIG.fps), // 3090 frames
  voiceover: {
    enabled: true,
    src: "audio/video6/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO6_WEB_LOGIN_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO6_WEB_LOGIN_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video6-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s
  p2Html: sec(V + 4.8), // 5.30s  -> Capa 1: HTML crudo
  p3Css: sec(V + 12.0), // 12.50s -> Capa 2: CSS prolijo sin reacción
  p4Js: sec(V + 19.52), // 20.02s -> Capa 3: JavaScript (comodidad, no seguridad)
  p5Server: sec(V + 31.12), // 31.62s -> Capa 4: Servidor (reglas + cifrado hash)
  p6Db: sec(V + 39.52), // 40.02s -> Capa 5: Base de datos (persiste registro)
  p7Cta: sec(V + 47.12), // 47.62s -> CTA fijo obligatorio
} as const;

/**
 * Cues contextuales de MascotBot para video6:
 * - bottom-right (typing, talking) en estructura (HTML) y diseño (CSS)
 * - left-mid (pointLeft, highlightSnap) en reacción (JavaScript)
 * - right-mid (pointRight, thinking) en servidor y base de datos
 * - bottom-left (celebrate, success) en confirmación final + cierre en idle
 */
export const VIDEO6_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "html-css-bottom-right",
    fromSec: V + 0.2,
    toSec: V + 19.52,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    highlightTargetY: 820,
  },
  {
    id: "js-reaction-left-mid",
    fromSec: V + 19.52,
    toSec: V + 25.2,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "pointLeft",
    effect: "highlightSnap",
    highlightTargetY: 880,
    offsetY: -55,
  },
  {
    id: "js-security-warning",
    fromSec: V + 25.2,
    toSec: V + 31.12,
    side: "left",
    facing: "right",
    mood: "thinking",
    action: "pointLeft",
    effect: "errorPulse",
    highlightTargetY: 1120,
    offsetY: -55,
  },
  {
    id: "server-db-right-mid",
    fromSec: V + 31.12,
    toSec: V + 43.2,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    highlightTargetY: 1080,
    offsetY: -55,
  },
  {
    id: "db-saved-celebrate-bottom-left",
    fromSec: V + 43.2,
    toSec: V + 47.6,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1220,
  },
];

const LAYERS = [
  { id: 1, label: "HTML" },
  { id: 2, label: "CSS" },
  { id: 3, label: "JS" },
  { id: 4, label: "SERVIDOR" },
  { id: 5, label: "BASE DE DATOS" },
] as const;

export const Video06WebLoginLayers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO6_MASCOT_CUES,
  });

  // Determinamos la capa activa (1..5)
  let activeLayer = 1;
  if (frame >= TIMING.p6Db) activeLayer = 5;
  else if (frame >= TIMING.p5Server) activeLayer = 4;
  else if (frame >= TIMING.p4Js) activeLayer = 3;
  else if (frame >= TIMING.p3Css) activeLayer = 2;
  else activeLayer = 1;

  const showCta = frame >= TIMING.p7Cta;

  const sectionMeta: Record<number, { tag: string; title: string }> = {
    1: {
      tag: "// CAPA 1 · HTML (SOLO ESTRUCTURA)",
      title: "Campos básicos sin ningún diseño",
    },
    2: {
      tag: "// CAPA 2 · CSS (SUMA DISEÑO)",
      title: "Prolijo, pero todavía no reacciona",
    },
    3: {
      tag: "// CAPA 3 · JAVASCRIPT (REACCIÓN)",
      title: "Avisa al instante en el navegador",
    },
    4: {
      tag: "// CAPA 4 · SERVIDOR (CONTROL REAL)",
      title: "Valida reglas y cifra la contraseña",
    },
    5: {
      tag: "// CAPA 5 · BASE DE DATOS (MEMORIA)",
      title: "Guarda el registro con clave cifrada",
    },
  };

  const cssSpring =
    activeLayer >= 2
      ? spring({
          frame: Math.max(0, frame - TIMING.p3Css),
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  const jsWarnSpring =
    activeLayer === 3
      ? spring({
          frame: Math.max(0, frame - (TIMING.p4Js + sec(1.6))),
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  const serverSpring =
    activeLayer >= 4
      ? spring({
          frame: Math.max(0, frame - TIMING.p5Server),
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  const dbSpring =
    activeLayer >= 5
      ? spring({
          frame: Math.max(0, frame - TIMING.p6Db),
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
      {VIDEO6_WEB_LOGIN_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO6_WEB_LOGIN_CONFIG.voiceover.src)}
            volume={VIDEO6_WEB_LOGIN_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX en public/audio/video6/ */}
      <Sequence from={TIMING.thumbEnd} durationInFrames={24} name="sfx-enter">
        <Audio src={staticFile("audio/video6/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={TIMING.p3Css} durationInFrames={20} name="sfx-css">
        <Audio src={staticFile("audio/video6/keystroke.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.p4Js} durationInFrames={18} name="sfx-js">
        <Audio src={staticFile("audio/video6/ui-tick.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={TIMING.p5Server} durationInFrames={24} name="sfx-server">
        <Audio src={staticFile("audio/video6/whoosh.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={TIMING.p6Db + 12} durationInFrames={45} name="sfx-db-ok">
        <Audio src={staticFile("audio/video6/success-chime.wav")} volume={0.24} />
      </Sequence>

      {/* 0,0–0,5s: Portada integrada */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO6_WEB_LOGIN_CONFIG.language}
          languageColor={VIDEO6_WEB_LOGIN_CONFIG.languageColor}
          subtitle="Arquitectura Web"
          title={VIDEO6_WEB_LOGIN_CONFIG.title}
          showMascot={false}
          previewCode={[
            "HTML → CSS → JavaScript",
            "     → Servidor → Base de datos",
          ]}
          previewResult="✓ Qué hace realmente cada capa"
        />
      </Sequence>

      {/* 0,5s–Fin: Secuencia progresiva por capas */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO6_WEB_LOGIN_CONFIG.language}
          languageColor={VIDEO6_WEB_LOGIN_CONFIG.languageColor}
          topic={VIDEO6_WEB_LOGIN_CONFIG.topic}
          showMascot={false}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              marginBottom: 155,
            }}
          >
            {/* Indicador de las 5 capas */}
            <div
              style={{
                display: "flex",
                gap: 8,
                justifyContent: "space-between",
              }}
            >
              {LAYERS.map((layer) => {
                const isDone = layer.id < activeLayer;
                const isCurrent = layer.id === activeLayer;
                return (
                  <div
                    key={layer.id}
                    style={{
                      flex: 1,
                      padding: "10px 6px",
                      borderRadius: 12,
                      textAlign: "center",
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      backgroundColor: isCurrent
                        ? IDE_COLORS.accentSoft
                        : IDE_COLORS.surface,
                      border: `1.5px solid ${
                        isCurrent
                          ? IDE_COLORS.accent
                          : isDone
                            ? IDE_COLORS.success
                            : IDE_COLORS.border
                      }`,
                      color: isCurrent
                        ? IDE_COLORS.accent
                        : isDone
                          ? IDE_COLORS.success
                          : IDE_COLORS.textMuted,
                    }}
                  >
                    {layer.label}
                  </div>
                );
              })}
            </div>

            {/* Encabezado de capa */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span
                style={{
                  fontFamily: IDE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 600,
                  color: IDE_COLORS.accent,
                  letterSpacing: "0.04em",
                }}
              >
                {sectionMeta[activeLayer].tag}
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
                {sectionMeta[activeLayer].title}
              </h2>
            </div>

            {/* =========================================================== */}
            {/* FORMULARIO PROGRESIVO (MISMO FORMULARIO EVOLUCIONANDO)      */}
            {/* =========================================================== */}
            {activeLayer === 1 ? (
              /* CAPA 1: HTML CRUDO SIN ESTILO */
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#111111",
                  borderRadius: 8,
                  padding: "28px 26px",
                  border: "2px solid #999999",
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ fontSize: 30, fontWeight: 700 }}>Iniciar sesión</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <label style={{ fontSize: 21 }}>Correo:</label>
                  <div
                    style={{
                      border: "2px inset #767676",
                      backgroundColor: "#FFFFFF",
                      padding: "8px 10px",
                      fontSize: 20,
                      color: "#666666",
                      width: 380,
                    }}
                  >
                    ana@mail.com
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <label style={{ fontSize: 21 }}>Contraseña:</label>
                  <div
                    style={{
                      border: "2px inset #767676",
                      backgroundColor: "#FFFFFF",
                      padding: "8px 10px",
                      fontSize: 20,
                      color: "#666666",
                      width: 380,
                    }}
                  >
                    ••••••••
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 6,
                    width: 120,
                    textAlign: "center",
                    padding: "6px 12px",
                    backgroundColor: "#EFEFEF",
                    border: "2px outset #767676",
                    fontSize: 20,
                    fontFamily: "sans-serif",
                  }}
                >
                  Entrar
                </div>
              </div>
            ) : (
              /* CAPAS 2..5: MISMO FORMULARIO CON DISEÑO CSS MODERNO */
              <div
                style={{
                  backgroundColor: IDE_COLORS.surface,
                  border: `1.5px solid ${
                    activeLayer === 3 ? IDE_COLORS.error : IDE_COLORS.border
                  }`,
                  borderRadius: 24,
                  padding: "26px 30px",
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  transform: `scale(${interpolate(cssSpring, [0, 1], [0.95, 1])})`,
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
                      fontSize: 28,
                      fontWeight: 800,
                      color: IDE_COLORS.textPrimary,
                    }}
                  >
                    Iniciar sesión
                  </span>
                  <span
                    style={{
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 17,
                      padding: "5px 14px",
                      borderRadius: 999,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1px solid ${IDE_COLORS.border}`,
                      color:
                        activeLayer === 2
                          ? IDE_COLORS.textSecondary
                          : activeLayer === 3
                            ? IDE_COLORS.error
                            : IDE_COLORS.success,
                    }}
                  >
                    {activeLayer === 2
                      ? "Sin reacción al enviar"
                      : activeLayer === 3
                        ? "Validación en navegador"
                        : "Enviado al servidor"}
                  </span>
                </div>

                {/* Campos estilizados */}
                <div style={{ display: "flex", gap: 14 }}>
                  <div
                    style={{
                      flex: 1,
                      padding: "14px 18px",
                      borderRadius: 14,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1.5px solid ${
                        activeLayer === 3 ? IDE_COLORS.error : IDE_COLORS.border
                      }`,
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 20,
                      color:
                        activeLayer === 3
                          ? IDE_COLORS.textMuted
                          : IDE_COLORS.textPrimary,
                    }}
                  >
                    {activeLayer === 3 ? "Correo vacío..." : "ana@mail.com"}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: "14px 18px",
                      borderRadius: 14,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1.5px solid ${IDE_COLORS.border}`,
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 20,
                      color: IDE_COLORS.textPrimary,
                    }}
                  >
                    {activeLayer === 3 ? "••••••••" : "clave123 → ••••••••"}
                  </div>
                </div>

                {/* Aviso rápido de JavaScript en capa 3 */}
                {activeLayer === 3 ? (
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: 12,
                      backgroundColor: "rgba(248, 81, 73, 0.14)",
                      border: `1px solid ${IDE_COLORS.error}`,
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 19,
                      color: IDE_COLORS.error,
                    }}
                  >
                    ✕ Completá tu correo antes de enviar
                  </div>
                ) : null}

                {/* Botón principal */}
                <div
                  style={{
                    padding: "14px 20px",
                    borderRadius: 14,
                    backgroundColor: IDE_COLORS.accent,
                    color: IDE_COLORS.bg,
                    fontSize: 22,
                    fontWeight: 800,
                    textAlign: "center",
                  }}
                >
                  Entrar
                </div>
              </div>
            )}

            {/* Advertencia senior en capa 3 (JavaScript) */}
            {activeLayer === 3 && frame >= TIMING.p4Js + sec(1.6) ? (
              <div
                style={{
                  backgroundColor: IDE_COLORS.surface,
                  border: `1.5px solid ${IDE_COLORS.warning}`,
                  borderRadius: 18,
                  padding: "18px 24px",
                  fontFamily: IDE_FONTS.mono,
                  fontSize: 20,
                  lineHeight: 1.45,
                  color: IDE_COLORS.textPrimary,
                  transform: `translateY(${interpolate(jsWarnSpring, [0, 1], [16, 0])}px)`,
                  opacity: interpolate(jsWarnSpring, [0, 1], [0, 1]),
                }}
              >
                <span style={{ color: IDE_COLORS.warning, fontWeight: 700 }}>
                  ⚠ Criterio senior:
                </span>{" "}
                validar en el navegador mejora la experiencia,{" "}
                <span style={{ color: IDE_COLORS.error, fontWeight: 700 }}>
                  no es seguridad
                </span>{" "}
                (cualquiera puede alterarlo).
              </div>
            ) : null}

            {/* CAPA 4: TARJETA DEL SERVIDOR */}
            {activeLayer === 4 ? (
              <div
                style={{
                  backgroundColor: IDE_COLORS.surface,
                  border: `1.5px solid ${IDE_COLORS.accent}`,
                  borderRadius: 20,
                  padding: "22px 26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  fontFamily: IDE_FONTS.mono,
                  transform: `translateY(${interpolate(serverSpring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(serverSpring, [0, 1], [0, 1]),
                }}
              >
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: IDE_COLORS.accent,
                    letterSpacing: "0.06em",
                  }}
                >
                  SERVIDOR · CONTROL Y CIFRADO
                </div>
                <div style={{ fontSize: 20, color: IDE_COLORS.textPrimary, lineHeight: 1.55 }}>
                  1. Revalida correo y reglas de negocio
                  <br />
                  2. Cifra la clave:{" "}
                  <span style={{ color: IDE_COLORS.success }}>
                    $2b$12$9xK8mQ...hash
                  </span>
                  <br />
                  3. Decide: <span style={{ color: IDE_COLORS.success }}>201 Aprobado</span>{" "}
                  o <span style={{ color: IDE_COLORS.error }}>401 Rechazado</span>
                </div>
              </div>
            ) : null}

            {/* CAPA 5: BASE DE DATOS (SQL) + RESPUESTA */}
            {activeLayer === 5 ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  transform: `translateY(${interpolate(dbSpring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(dbSpring, [0, 1], [0, 1]),
                }}
              >
                <ConsoleBox
                  title="BASE DE DATOS (SQL)"
                  command="INSERT INTO usuarios (correo, clave_hash)"
                  enterAtFrame={TIMING.p6Db - TIMING.thumbEnd}
                  outputs={[
                    {
                      text: "id=42 | ana@mail.com | $2b$12$9xK8mQ...",
                      type: "accent",
                      appearAtFrame: TIMING.p6Db - TIMING.thumbEnd + 16,
                    },
                    {
                      text: "✓ Guardado con clave cifrada (nunca texto plano)",
                      type: "success",
                      appearAtFrame: TIMING.p6Db - TIMING.thumbEnd + 52,
                    },
                  ]}
                />
              </div>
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
