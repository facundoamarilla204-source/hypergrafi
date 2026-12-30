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
import { MascotBot, ThumbnailIntro, UIFrame } from "../components";
import { IDE_COLORS, IDE_FONTS, IDE_SPRING, VIDEO_CONFIG } from "../theme/tokens";
import {
  DEFAULT_BIT_A_BIT_TIMELINE,
  MascotCue,
  resolveMascotTimelineState,
} from "../types/mascot";

export const VIDEO9_COOKIES_TOKENS_CONFIG = {
  id: "video9",
  title: "Por qué te desloguea",
  subtitle: "Cookies y tokens sin humo",
  language: "SEG",
  languageColor: "#38BDF8",
  topic: "Cookies y tokens",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 41.60s (2496f) + 0.5s portada + 1.1s cierre = 43.2s
  totalFrames: Math.round(43.2 * VIDEO_CONFIG.fps), // 2592 frames
  voiceover: {
    enabled: true,
    src: "audio/video9/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO9_COOKIES_TOKENS_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO9_COOKIES_TOKENS_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video9-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s -> Apertura (Gancho)
  hookExpired: sec(V + 2.96), // 3.46s -> "...y otras te saca de golpe?"
  hookStateless: sec(V + 4.8), // 5.30s -> "El protocolo en sí no te recuerda..."
  p2TokenCookie: sec(V + 9.24), // 9.74s -> Token (el pase)
  p2CookiePart: sec(V + 13.4), // 13.90s -> "La cookie es el sobre..."
  p3Motivos: sec(V + 18.36), // 18.86s -> Motivo 1: Vencimiento
  p3Motivo2: sec(V + 20.2), // 20.70s -> Motivo 2: Cambio de seguridad
  p3Motivo3: sec(V + 22.6), // 23.10s -> Motivo 3: Revocación en servidor
  p3NoRenew: sec(V + 24.76), // 25.26s -> "Si no renueva a tiempo..." -> 401
  p4Seguridad: sec(V + 27.6), // 28.10s -> Criterio senior: Cookie protegida
  p4LocalWarn: sec(V + 32.72), // 33.22s -> "...dejarlo tirado en almacenamiento local"
  p5Cierre: sec(V + 35.92), // 36.42s -> Resumen 3 reglas
  p5Cta: sec(V + 38.4), // 38.90s -> CTA fijo obligatorio
} as const;

/**
 * Cues contextuales de MascotBot para video9:
 * - 0.0–0.5s: portada centrada (idle, normal) por capa base
 * - 0.5–9.74s: entra desde la derecha a bottom-right (typing, talking, errorPulse)
 * - 9.74–18.86s: cruza en arco suave a left-mid (pointLeft, highlightSnap)
 * - 18.86–28.10s: se desplaza a right-mid (pointRight, thinking)
 * - 28.10–36.42s: se mantiene en right-mid (pointRight, talking)
 * - 36.42–41.50s: asoma en bottom-left (celebrate, success + consolePop)
 * - 41.50–43.20s: vuelve a idle al cortar (capa base outro)
 */
export const VIDEO9_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "hook-bottom-right-start",
    fromSec: V + 0.2,
    toSec: V + 2.96,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    highlightTargetY: 740,
  },
  {
    id: "hook-session-expired-pulse",
    fromSec: V + 2.96,
    toSec: V + 9.24,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    effect: "errorPulse",
    highlightTargetY: 740,
  },
  {
    id: "token-cookie-left-mid",
    fromSec: V + 9.24,
    toSec: V + 18.36,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "pointLeft",
    effect: "highlightSnap",
    highlightTargetY: 700,
    offsetY: -55,
  },
  {
    id: "motivos-401-right-mid",
    fromSec: V + 18.36,
    toSec: V + 27.6,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    highlightTargetY: 780,
    offsetY: -55,
  },
  {
    id: "seguridad-senior-right-mid",
    fromSec: V + 27.6,
    toSec: V + 35.92,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "pointRight",
    highlightTargetY: 780,
    offsetY: -55,
  },
  {
    id: "cierre-celebrate-bottom-left",
    fromSec: V + 35.92,
    toSec: 41.5,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1080,
  },
];

type Stage = "hook" | "tokenCookie" | "motivos" | "seguridad" | "cierre";

/** Ícono vectorial: credencial / pase (Token) */
const PassBadgeIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="3"
      stroke={color}
      strokeWidth="1.9"
    />
    <circle cx="9" cy="11" r="2.1" stroke={color} strokeWidth="1.7" />
    <path
      d="M6.2 15.8C7 14.5 8 14 9 14C10 14 11 14.5 11.8 15.8"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <line
      x1="14"
      y1="10"
      x2="18.2"
      y2="10"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <line
      x1="14"
      y1="14"
      x2="17.2"
      y2="14"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

/** Ícono vectorial: sobre automático (Cookie) */
const EnvelopeIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="5.5"
      width="18"
      height="13"
      rx="2.8"
      stroke={color}
      strokeWidth="1.9"
    />
    <path
      d="M4.2 7L12 12.8L19.8 7"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Ícono vectorial: candado de protección (HttpOnly) */
const LockIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
    <rect
      x="4.5"
      y="10.5"
      width="15"
      height="10.5"
      rx="2.8"
      stroke={color}
      strokeWidth="1.9"
    />
    <path
      d="M8 10.5V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V10.5"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="12" cy="15.8" r="1.5" fill={color} />
  </svg>
);

/** Ícono vectorial: alerta de exposición */
const WarningIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3.8L21 19.5H3L12 3.8Z"
      stroke={color}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <line
      x1="12"
      y1="10"
      x2="12"
      y2="14.2"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="17" r="1.1" fill={color} />
  </svg>
);

export const Video09CookiesTokens: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO9_MASCOT_CUES,
  });

  // Etapa activa según timestamps reales
  let stage: Stage = "hook";
  if (frame >= TIMING.p5Cierre) stage = "cierre";
  else if (frame >= TIMING.p4Seguridad) stage = "seguridad";
  else if (frame >= TIMING.p3Motivos) stage = "motivos";
  else if (frame >= TIMING.p2TokenCookie) stage = "tokenCookie";

  const showCta = frame >= TIMING.p5Cta;

  const headerMeta: Record<Stage, { tag: string; title: string }> = {
    hook: {
      tag: "// SEGURIDAD WEB · SESIONES",
      title: "HTTP no tiene memoria",
    },
    tokenCookie: {
      tag: "// CÓMO TE RECONOCE LA WEB",
      title: "El pase y el sobre",
    },
    motivos: {
      tag: "// POR QUÉ TE CORTA LA SESIÓN",
      title: "3 motivos reales de cierre",
    },
    seguridad: {
      tag: "// CRITERIO SENIOR · PRODUCCIÓN",
      title: "Dónde guardar el pase",
    },
    cierre: {
      tag: "// RESUMEN · SESIÓN SEGURA",
      title: "Pase, sobre y vencimiento claro",
    },
  };

  // Animación de entrada por etapa
  const stageStart =
    stage === "hook"
      ? TIMING.thumbEnd
      : stage === "tokenCookie"
        ? TIMING.p2TokenCookie
        : stage === "motivos"
          ? TIMING.p3Motivos
          : stage === "seguridad"
            ? TIMING.p4Seguridad
            : TIMING.p5Cierre;

  const stageSpring = spring({
    frame: Math.max(0, frame - stageStart),
    fps,
    config: IDE_SPRING.snappy,
  });

  // En apertura: parpadeo de Sesión activa -> Sesión vencida
  const isExpiredHook = frame >= TIMING.hookExpired;
  const blinkAlpha =
    stage === "hook" && isExpiredHook && frame < TIMING.hookExpired + 36
      ? Math.sin((frame - TIMING.hookExpired) * 0.55) > 0
        ? 1
        : 0.45
      : 1;

  // En paso 2: resaltado progresivo Token -> Cookie
  const cookieLit = frame >= TIMING.p2CookiePart;

  // En paso 3: 3 motivos en línea de tiempo + 401
  const m1Active = frame >= TIMING.p3Motivos;
  const m2Active = frame >= TIMING.p3Motivo2;
  const m3Active = frame >= TIMING.p3Motivo3;
  const show401 = frame >= TIMING.p3NoRenew;
  const err401Spring = show401
    ? spring({
        frame: frame - TIMING.p3NoRenew,
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

  // En paso 4: énfasis en advertencia del almacenamiento expuesto
  const localWarnLit = frame >= TIMING.p4LocalWarn;

  // Animación CTA
  const ctaSpring = showCta
    ? spring({
        frame: frame - TIMING.p5Cta,
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: IDE_COLORS.bg }}>
      {/* Voz en off ElevenLabs */}
      {VIDEO9_COOKIES_TOKENS_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO9_COOKIES_TOKENS_CONFIG.voiceover.src)}
            volume={VIDEO9_COOKIES_TOKENS_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX exclusivos en public/audio/video9/ */}
      <Sequence from={TIMING.thumbEnd + 4} durationInFrames={42} name="sfx-appear-pop">
        <Audio src={staticFile("audio/video9/appear-pop.mp3")} volume={0.34} />
      </Sequence>
      <Sequence from={TIMING.p3Motivos + 6} durationInFrames={36} name="sfx-lock-click">
        <Audio src={staticFile("audio/video9/lock-click.mp3")} volume={0.42} />
      </Sequence>
      <Sequence from={TIMING.p5Cierre + 4} durationInFrames={60} name="sfx-confirm-chime">
        <Audio src={staticFile("audio/video9/confirm-chime.mp3")} volume={0.34} />
      </Sequence>

      {/* 0,0–0,5s: Portada integrada (cuadro 0 limpio para tapa de TikTok) */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO9_COOKIES_TOKENS_CONFIG.language}
          languageColor={VIDEO9_COOKIES_TOKENS_CONFIG.languageColor}
          subtitle={VIDEO9_COOKIES_TOKENS_CONFIG.subtitle}
          title={VIDEO9_COOKIES_TOKENS_CONFIG.title}
          showMascot={false}
          previewCode={[
            "Token  → Pase con vencimiento",
            "Cookie → Sobre automático (HttpOnly)",
            "401    → Sin sesión válida",
          ]}
          previewResult="✓ HTTP no recuerda: manda tu pase"
        />
      </Sequence>

      {/* 0,5s–Fin: Cuerpo visual por etapas */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO9_COOKIES_TOKENS_CONFIG.language}
          languageColor={VIDEO9_COOKIES_TOKENS_CONFIG.languageColor}
          topic={VIDEO9_COOKIES_TOKENS_CONFIG.topic}
          showMascot={false}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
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
                  fontSize: 45,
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
            {/* ETAPA 1: APERTURA (SESIÓN ACTIVA -> SESIÓN VENCIDA)         */}
            {/* =========================================================== */}
            {stage === "hook" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  transform: `translateY(${interpolate(stageSpring, [0, 1], [24, 0])}px)`,
                  opacity: interpolate(stageSpring, [0, 1], [0, 1]),
                }}
              >
                <div
                  style={{
                    backgroundColor: IDE_COLORS.surface,
                    border: `2px solid ${
                      isExpiredHook ? IDE_COLORS.warning : IDE_COLORS.success
                    }`,
                    borderRadius: 24,
                    padding: "28px 30px",
                    boxShadow: isExpiredHook
                      ? "0 0 32px rgba(210, 153, 34, 0.22), 0 18px 46px rgba(0, 0, 0, 0.45)"
                      : "0 0 28px rgba(63, 185, 80, 0.18), 0 18px 46px rgba(0, 0, 0, 0.45)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    opacity: blinkAlpha,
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
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 20,
                        color: IDE_COLORS.textSecondary,
                      }}
                    >
                      ESTADO DE CUENTA
                    </span>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "8px 18px",
                        borderRadius: 999,
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 20,
                        fontWeight: 800,
                        backgroundColor: isExpiredHook
                          ? "rgba(210, 153, 34, 0.14)"
                          : "rgba(63, 185, 80, 0.14)",
                        border: `1.5px solid ${
                          isExpiredHook ? IDE_COLORS.warning : IDE_COLORS.success
                        }`,
                        color: isExpiredHook
                          ? IDE_COLORS.warning
                          : IDE_COLORS.success,
                      }}
                    >
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: isExpiredHook
                            ? IDE_COLORS.warning
                            : IDE_COLORS.success,
                        }}
                      />
                      {isExpiredHook ? "Sesión vencida" : "Sesión activa"}
                    </span>
                  </div>

                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: IDE_COLORS.textPrimary,
                      lineHeight: 1.25,
                    }}
                  >
                    {isExpiredHook
                      ? "Volvé a iniciar sesión para continuar"
                      : "Bienvenida de nuevo, Ana"}
                  </div>

                  <div
                    style={{
                      padding: "14px 18px",
                      borderRadius: 14,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1px solid ${IDE_COLORS.border}`,
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 19,
                      color: isExpiredHook
                        ? IDE_COLORS.warning
                        : IDE_COLORS.textSecondary,
                    }}
                  >
                    {isExpiredHook
                      ? "⚠ El servidor ya no reconoce este pase"
                      : "✓ Pase vigente en el navegador"}
                  </div>
                </div>

                {frame >= TIMING.hookStateless ? (
                  <div
                    style={{
                      backgroundColor: IDE_COLORS.surface,
                      border: `1.5px solid ${IDE_COLORS.accentBorder}`,
                      borderRadius: 20,
                      padding: "20px 26px",
                      fontSize: 23,
                      lineHeight: 1.4,
                      color: IDE_COLORS.textPrimary,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: IDE_FONTS.mono,
                        color: IDE_COLORS.accent,
                        fontWeight: 700,
                      }}
                    >
                      HTTP sin memoria:
                    </span>{" "}
                    en cada pedido hay que volver a mostrar un pase válido.
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* =========================================================== */}
            {/* ETAPA 2: QUÉ HACEN EL TOKEN Y LA COOKIE                     */}
            {/* =========================================================== */}
            {stage === "tokenCookie" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  transform: `translateY(${interpolate(stageSpring, [0, 1], [22, 0])}px)`,
                  opacity: interpolate(stageSpring, [0, 1], [0, 1]),
                }}
              >
                {/* Pieza 1: Token (El pase) */}
                <div
                  style={{
                    backgroundColor: IDE_COLORS.surface,
                    border: `2px solid ${
                      !cookieLit ? IDE_COLORS.accent : IDE_COLORS.border
                    }`,
                    borderRadius: 22,
                    padding: "24px 26px",
                    boxShadow: !cookieLit
                      ? "0 0 30px rgba(56, 189, 248, 0.22), 0 16px 40px rgba(0, 0, 0, 0.42)"
                      : "0 12px 30px rgba(0, 0, 0, 0.30)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    opacity: !cookieLit ? 1 : 0.72,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 16,
                        backgroundColor: !cookieLit
                          ? IDE_COLORS.accentSoft
                          : IDE_COLORS.bg,
                        border: `1.5px solid ${
                          !cookieLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <PassBadgeIcon
                        color={!cookieLit ? IDE_COLORS.accent : IDE_COLORS.textSecondary}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 30,
                          fontWeight: 800,
                          color: IDE_COLORS.textPrimary,
                        }}
                      >
                        Token <span style={{ color: IDE_COLORS.accent }}>· El pase</span>
                      </div>
                      <div
                        style={{
                          fontSize: 20,
                          color: IDE_COLORS.textSecondary,
                          marginTop: 2,
                        }}
                      >
                        Credencial que acredita quién sos tras iniciar sesión
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: 12,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1px solid ${IDE_COLORS.border}`,
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 18,
                      color: IDE_COLORS.synDefault,
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>usuario: ana_42</span>
                    <span style={{ color: IDE_COLORS.accent }}>vence: 15 min</span>
                  </div>
                </div>

                {/* Pieza 2: Cookie (El sobre) */}
                <div
                  style={{
                    backgroundColor: IDE_COLORS.surface,
                    border: `2px solid ${
                      cookieLit ? IDE_COLORS.accent : IDE_COLORS.border
                    }`,
                    borderRadius: 22,
                    padding: "24px 26px",
                    boxShadow: cookieLit
                      ? "0 0 30px rgba(56, 189, 248, 0.22), 0 16px 40px rgba(0, 0, 0, 0.42)"
                      : "0 12px 30px rgba(0, 0, 0, 0.30)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    opacity: cookieLit ? 1 : 0.55,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 16,
                        backgroundColor: cookieLit
                          ? IDE_COLORS.accentSoft
                          : IDE_COLORS.bg,
                        border: `1.5px solid ${
                          cookieLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <EnvelopeIcon
                        color={cookieLit ? IDE_COLORS.accent : IDE_COLORS.textSecondary}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 30,
                          fontWeight: 800,
                          color: IDE_COLORS.textPrimary,
                        }}
                      >
                        Cookie <span style={{ color: IDE_COLORS.accent }}>· El sobre</span>
                      </div>
                      <div
                        style={{
                          fontSize: 20,
                          color: IDE_COLORS.textSecondary,
                          marginTop: 2,
                        }}
                      >
                        Guarda y reenvía el pase al servidor en cada pedido
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: 12,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1px solid ${
                        cookieLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                      }`,
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 18,
                      color: IDE_COLORS.success,
                    }}
                  >
                    Navegador ──[ Cookie + Pase ]──▶ Servidor (automático)
                  </div>
                </div>
              </div>
            ) : null}

            {/* =========================================================== */}
            {/* ETAPA 3: 3 MOTIVOS DE DESLOGUEO + 401 SIN SESIÓN            */}
            {/* =========================================================== */}
            {stage === "motivos" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  transform: `translateY(${interpolate(stageSpring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(stageSpring, [0, 1], [0, 1]),
                }}
              >
                {[
                  {
                    num: "01",
                    title: "Vencimiento",
                    desc: "Se cumplió el tiempo de vida del pase y caducó.",
                    active: m1Active,
                    current: m1Active && !m2Active,
                  },
                  {
                    num: "02",
                    title: "Cambio de seguridad",
                    desc: "Cambiaste de dispositivo, contraseña o permisos.",
                    active: m2Active,
                    current: m2Active && !m3Active,
                  },
                  {
                    num: "03",
                    title: "Revocación en servidor",
                    desc: "El servidor invalidó la sesión de forma explícita.",
                    active: m3Active,
                    current: m3Active && !show401,
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    style={{
                      backgroundColor: IDE_COLORS.surface,
                      border: `2px solid ${
                        item.current
                          ? IDE_COLORS.accent
                          : item.active
                            ? IDE_COLORS.border
                            : IDE_COLORS.borderSubtle
                      }`,
                      borderRadius: 20,
                      padding: "18px 24px",
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      opacity: item.active ? 1 : 0.35,
                      boxShadow: item.current
                        ? "0 0 26px rgba(56, 189, 248, 0.18)"
                        : "none",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 22,
                        fontWeight: 800,
                        padding: "8px 14px",
                        borderRadius: 12,
                        backgroundColor: item.current
                          ? IDE_COLORS.accentSoft
                          : IDE_COLORS.bg,
                        border: `1px solid ${
                          item.current ? IDE_COLORS.accent : IDE_COLORS.border
                        }`,
                        color: item.current
                          ? IDE_COLORS.accent
                          : IDE_COLORS.textSecondary,
                      }}
                    >
                      {item.num}
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                      <div
                        style={{
                          fontSize: 26,
                          fontWeight: 800,
                          color: IDE_COLORS.textPrimary,
                        }}
                      >
                        {item.title}
                      </div>
                      <div style={{ fontSize: 19, color: IDE_COLORS.textSecondary }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Respuesta 401 Sin sesión */}
                {show401 ? (
                  <div
                    style={{
                      marginTop: 4,
                      padding: "18px 24px",
                      borderRadius: 18,
                      backgroundColor: "rgba(248, 81, 73, 0.14)",
                      border: `2px solid ${IDE_COLORS.error}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontFamily: IDE_FONTS.mono,
                      transform: `translateY(${interpolate(err401Spring, [0, 1], [16, 0])}px)`,
                      opacity: interpolate(err401Spring, [0, 1], [0, 1]),
                    }}
                  >
                    <span
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        color: IDE_COLORS.error,
                      }}
                    >
                      ✕ 401 Sin sesión
                    </span>
                    <span style={{ fontSize: 18, color: IDE_COLORS.textPrimary }}>
                      Sin renovación → iniciar sesión de nuevo
                    </span>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* =========================================================== */}
            {/* ETAPA 4: CRITERIO SENIOR (COOKIE PROTEGIDA VS EXPUESTA)     */}
            {/* =========================================================== */}
            {stage === "seguridad" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  transform: `translateY(${interpolate(stageSpring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(stageSpring, [0, 1], [0, 1]),
                }}
              >
                {/* Opción segura: Cookie protegida HttpOnly */}
                <div
                  style={{
                    backgroundColor: IDE_COLORS.surface,
                    border: `2px solid ${IDE_COLORS.accent}`,
                    borderRadius: 22,
                    padding: "24px 26px",
                    boxShadow:
                      "0 0 32px rgba(56, 189, 248, 0.22), 0 16px 40px rgba(0, 0, 0, 0.42)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 62,
                        height: 62,
                        borderRadius: 16,
                        backgroundColor: IDE_COLORS.accentSoft,
                        border: `1.5px solid ${IDE_COLORS.accent}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <LockIcon color={IDE_COLORS.accent} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 28,
                          fontWeight: 800,
                          color: IDE_COLORS.textPrimary,
                        }}
                      >
                        Cookie protegida{" "}
                        <span style={{ color: IDE_COLORS.accent }}>✓ Producción</span>
                      </div>
                      <div
                        style={{
                          fontFamily: IDE_FONTS.mono,
                          fontSize: 18,
                          color: IDE_COLORS.accent,
                          marginTop: 2,
                        }}
                      >
                        HttpOnly · Secure (HTTPS) · SameSite
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      lineHeight: 1.4,
                      color: IDE_COLORS.textPrimary,
                    }}
                  >
                    Los guiones del navegador no pueden leer el pase ni robarlo
                    con facilidad.
                  </div>
                </div>

                {/* Opción expuesta: Almacenamiento local */}
                <div
                  style={{
                    backgroundColor: IDE_COLORS.surface,
                    border: `2px solid ${
                      localWarnLit ? IDE_COLORS.warning : IDE_COLORS.border
                    }`,
                    borderRadius: 22,
                    padding: "24px 26px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    opacity: localWarnLit ? 1 : 0.62,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 62,
                        height: 62,
                        borderRadius: 16,
                        backgroundColor: "rgba(210, 153, 34, 0.14)",
                        border: `1.5px solid ${IDE_COLORS.warning}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <WarningIcon color={IDE_COLORS.warning} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 28,
                          fontWeight: 800,
                          color: IDE_COLORS.textPrimary,
                        }}
                      >
                        Almacenamiento expuesto{" "}
                        <span style={{ color: IDE_COLORS.warning }}>⚠ Riesgo</span>
                      </div>
                      <div
                        style={{
                          fontFamily: IDE_FONTS.mono,
                          fontSize: 18,
                          color: IDE_COLORS.warning,
                          marginTop: 2,
                        }}
                      >
                        Pase suelto en almacenamiento local
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      lineHeight: 1.4,
                      color: IDE_COLORS.textSecondary,
                    }}
                  >
                    Si se cuela un guión malicioso en la página, puede leer tu
                    credencial al instante.
                  </div>
                </div>
              </div>
            ) : null}

            {/* =========================================================== */}
            {/* ETAPA 5: CIERRE Y LLAMADO A LA ACCIÓN                       */}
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
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[
                    {
                      badge: "1. PASE",
                      title: "Token",
                      desc: "Acredita tu identidad en cada pedido",
                    },
                    {
                      badge: "2. SOBRE",
                      title: "Cookie protegida (HttpOnly)",
                      desc: "Lo guarda y reenvía resguardado de guiones",
                    },
                    {
                      badge: "3. CONTROL",
                      title: "Vencimiento y revocación claros",
                      desc: "Si caduca o se invalida en servidor, vuelve a pedir acceso",
                    },
                  ].map((rule) => (
                    <div
                      key={rule.badge}
                      style={{
                        backgroundColor: IDE_COLORS.surface,
                        border: `1.5px solid ${IDE_COLORS.accentBorder}`,
                        borderRadius: 18,
                        padding: "18px 24px",
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: IDE_FONTS.mono,
                          fontSize: 17,
                          fontWeight: 800,
                          padding: "8px 14px",
                          borderRadius: 10,
                          backgroundColor: IDE_COLORS.accentSoft,
                          color: IDE_COLORS.accent,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {rule.badge}
                      </span>
                      <div>
                        <div
                          style={{
                            fontSize: 24,
                            fontWeight: 800,
                            color: IDE_COLORS.textPrimary,
                          }}
                        >
                          {rule.title}
                        </div>
                        <div
                          style={{
                            fontSize: 18,
                            color: IDE_COLORS.textSecondary,
                            marginTop: 2,
                          }}
                        >
                          {rule.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA obligatorio en zona segura */}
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
