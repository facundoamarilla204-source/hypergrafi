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

export const VIDEO7_RESTAURANT_ARCH_CONFIG = {
  id: "video7",
  title: "Restaurante en código",
  subtitle: "Frontend • Backend • Base de datos",
  language: "ARQ",
  languageColor: "#38BDF8",
  topic: "Frontend · Backend · BD",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 44.96s (2698f) + 0.5s portada + 1.04s cierre = 46.5s
  totalFrames: Math.round(46.5 * VIDEO_CONFIG.fps), // 2790 frames
  voiceover: {
    enabled: true,
    src: "audio/video7/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO7_RESTAURANT_ARCH_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO7_RESTAURANT_ARCH_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video7-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s -> Apertura (Gancho)
  hookRestaurant: sec(V + 5.84), // 6.34s -> "Pensalo como un restaurante."
  p2Salon: sec(V + 7.68), // 8.18s -> Capa 1: El Salón (Frontend)
  p3Cocina: sec(V + 18.24), // 18.74s -> Capa 2: La Cocina (Backend)
  p3NoTrust: sec(V + 23.92), // 24.42s -> "El cliente jamás entra a cocinar..."
  p4Despensa: sec(V + 28.0), // 28.50s -> Capa 3: La Despensa (Base de datos)
  p4OnlyKey: sec(V + 33.84), // 34.34s -> "Y solo la cocina tiene la llave..."
  p5Cierre: sec(V + 37.64), // 38.14s -> Cierre: resumen 3 capas
  p5SumCocina: sec(V + 38.92), // 39.42s -> "...cocina para decidir..."
  p5SumDespensa: sec(V + 40.24), // 40.74s -> "...y despensa para guardar."
  p5Cta: sec(V + 41.92), // 42.42s -> CTA fijo obligatorio
} as const;

/**
 * Cues contextuales de MascotBot para video7:
 * - 0.0–0.5s: portada centrada (idle, normal) por capa base
 * - 0.5–8.18s: entra desde la derecha a bottom-right (typing, talking)
 * - 8.18–18.74s: cruza en arco suave a left-mid (pointLeft, highlightSnap)
 * - 18.74–28.50s: se desplaza a right-mid (pointRight, thinking) + pulso en alerta de seguridad
 * - 28.50–38.14s: se mantiene en right-mid mirando al flujo (pointRight, talking)
 * - 38.14–44.50s: asoma en bottom-left (celebrate, success + consolePop)
 * - 44.50–46.50s: vuelve a idle al cortar (capa base outro)
 */
export const VIDEO7_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "hook-bottom-right",
    fromSec: V + 0.2,
    toSec: V + 7.68,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    highlightTargetY: 760,
  },
  {
    id: "salon-frontend-left-mid",
    fromSec: V + 7.68,
    toSec: V + 18.24,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "pointLeft",
    effect: "highlightSnap",
    highlightTargetY: 460,
    offsetY: -60,
  },
  {
    id: "cocina-backend-right-mid",
    fromSec: V + 18.24,
    toSec: V + 23.92,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    highlightTargetY: 740,
    offsetY: -60,
  },
  {
    id: "cocina-security-alert",
    fromSec: V + 23.92,
    toSec: V + 28.0,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    effect: "errorPulse",
    highlightTargetY: 760,
    offsetY: -60,
  },
  {
    id: "despensa-db-right-mid",
    fromSec: V + 28.0,
    toSec: V + 37.64,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "pointRight",
    highlightTargetY: 1020,
    offsetY: -60,
  },
  {
    id: "cierre-celebrate-bottom-left",
    fromSec: V + 37.64,
    toSec: 44.6,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1120,
  },
];

type Stage = "hook" | "salon" | "cocina" | "despensa" | "cierre";

/** Ícono vectorial: ventana / carta del restaurante (Frontend) */
const WindowMenuIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
    <rect
      x="2.5"
      y="3.5"
      width="19"
      height="17"
      rx="3"
      stroke={color}
      strokeWidth="1.9"
    />
    <line x1="2.5" y1="8.5" x2="21.5" y2="8.5" stroke={color} strokeWidth="1.6" />
    <circle cx="5.8" cy="6" r="0.9" fill={color} />
    <circle cx="8.6" cy="6" r="0.9" fill={color} />
    <line
      x1="6.5"
      y1="12.5"
      x2="17.5"
      y2="12.5"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <line
      x1="6.5"
      y1="16.2"
      x2="13.5"
      y2="16.2"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

/** Ícono vectorial: candado + verificación (Backend) */
const LockVerifyIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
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
    <path
      d="M9.5 15.8L11.2 17.5L14.8 13.8"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Ícono vectorial: cilindro de base de datos / despensa ordenada */
const DatabaseIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="5.8" rx="7.5" ry="2.8" stroke={color} strokeWidth="1.9" />
    <path
      d="M4.5 5.8V18.2C4.5 19.75 7.86 21 12 21C16.14 21 19.5 19.75 19.5 18.2V5.8"
      stroke={color}
      strokeWidth="1.9"
    />
    <path
      d="M4.5 12C4.5 13.55 7.86 14.8 12 14.8C16.14 14.8 19.5 13.55 19.5 12"
      stroke={color}
      strokeWidth="1.7"
    />
  </svg>
);

/** Ícono vectorial pequeño: llave exclusiva de la cocina */
const KeyBadgeIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="8" cy="12" r="4" stroke={color} strokeWidth="2.1" />
    <path
      d="M12 12H21M18 12V15.5M15.5 12V14.5"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

/** Flecha conectora vertical animada entre capas */
const FlowConnector: React.FC<{
  active: boolean;
  progress: number;
  label: string;
  accentColor?: string;
  showKey?: boolean;
}> = ({
  active,
  progress,
  label,
  accentColor = IDE_COLORS.accent,
  showKey = false,
}) => {
  const strokeColor = active ? accentColor : IDE_COLORS.border;
  const clamped = Math.max(0, Math.min(1, progress));
  const dotY = interpolate(clamped, [0, 1], [4, 38]);

  return (
    <div
      style={{
        height: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Flecha vertical */}
      <svg width="36" height="46" viewBox="0 0 36 46" fill="none">
        <line
          x1="18"
          y1="2"
          x2="18"
          y2="37"
          stroke={strokeColor}
          strokeWidth={active ? 3 : 2}
          strokeDasharray={active ? "none" : "4 4"}
          strokeLinecap="round"
        />
        <path
          d="M11 31L18 39L25 31"
          stroke={strokeColor}
          strokeWidth={active ? 3 : 2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {active ? (
          <circle
            cx="18"
            cy={dotY}
            r="4.5"
            fill={accentColor}
            opacity={0.95}
          />
        ) : null}
      </svg>

      {/* Etiqueta lateral del flujo */}
      <div
        style={{
          position: "absolute",
          left: "54%",
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "5px 14px",
          borderRadius: 999,
          backgroundColor: active ? IDE_COLORS.surfaceElevated : IDE_COLORS.surface,
          border: `1px solid ${active ? accentColor : IDE_COLORS.border}`,
          fontFamily: IDE_FONTS.mono,
          fontSize: 16,
          fontWeight: 600,
          color: active ? accentColor : IDE_COLORS.textMuted,
          opacity: active ? 1 : 0.72,
          whiteSpace: "nowrap",
        }}
      >
        {showKey ? <KeyBadgeIcon color={active ? accentColor : IDE_COLORS.textMuted} /> : null}
        <span>{label}</span>
      </div>
    </div>
  );
};

export const Video07RestaurantArch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO7_MASCOT_CUES,
  });

  // Etapa activa según timestamps reales
  let stage: Stage = "hook";
  if (frame >= TIMING.p5Cierre) stage = "cierre";
  else if (frame >= TIMING.p4Despensa) stage = "despensa";
  else if (frame >= TIMING.p3Cocina) stage = "cocina";
  else if (frame >= TIMING.p2Salon) stage = "salon";

  const showCta = frame >= TIMING.p5Cta;

  const headerMeta: Record<Stage, { tag: string; title: string }> = {
    hook: {
      tag: "// ARQUITECTURA WEB · ANALOGÍA",
      title: "Pensalo como un restaurante",
    },
    salon: {
      tag: "// CAPA 1 · EL SALÓN (FRONTEND)",
      title: "Lo que el usuario ve y toca",
    },
    cocina: {
      tag: "// CAPA 2 · LA COCINA (BACKEND)",
      title: "Reglas, permisos y validación",
    },
    despensa: {
      tag: "// CAPA 3 · LA DESPENSA (BASE DE DATOS)",
      title: "Registros ordenados con llave",
    },
    cierre: {
      tag: "// FLUJO COMPLETO · 3 CAPAS",
      title: "Cada capa con su rol claro",
    },
  };

  // Animaciones de entrada de las 3 tarjetas en apertura
  const bodyFrame = Math.max(0, frame - TIMING.thumbEnd);
  const card1Enter = spring({
    frame: Math.max(0, bodyFrame - 4),
    fps,
    config: IDE_SPRING.snappy,
  });
  const card2Enter = spring({
    frame: Math.max(0, bodyFrame - 14),
    fps,
    config: IDE_SPRING.snappy,
  });
  const card3Enter = spring({
    frame: Math.max(0, bodyFrame - 24),
    fps,
    config: IDE_SPRING.snappy,
  });

  // Pulso de alerta de seguridad en Backend
  const alertSpring =
    stage === "cocina"
      ? spring({
          frame: Math.max(0, frame - TIMING.p3Cocina - 10),
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  const noTrustAccent =
    stage === "cocina" && frame >= TIMING.p3NoTrust
      ? spring({
          frame: frame - TIMING.p3NoTrust,
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  // Pulso de llave exclusiva en Base de datos
  const keyBadgeSpring =
    stage === "despensa" || stage === "cierre"
      ? spring({
          frame: Math.max(0, frame - TIMING.p4Despensa - 8),
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  // Animación de cierre y CTA
  const ctaSpring = showCta
    ? spring({
        frame: frame - TIMING.p5Cta,
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

  // Estados de resaltado por tarjeta
  const salonLit =
    stage === "salon" ||
    stage === "cierre" ||
    (stage === "hook" && frame >= TIMING.hookRestaurant);
  const cocinaLit =
    stage === "cocina" ||
    (stage === "cierre" && frame >= TIMING.p5SumCocina);
  const despensaLit =
    stage === "despensa" ||
    (stage === "cierre" && frame >= TIMING.p5SumDespensa);

  // Progreso animado de partículas en conectores
  const flowCycle = (frame % 72) / 72;
  const conn1Active = stage === "cocina" || stage === "cierre";
  const conn2Active = stage === "despensa" || stage === "cierre";

  const cardStyle = (
    lit: boolean,
    dimmed: boolean,
    enter: number,
    highlightBorder = IDE_COLORS.accent
  ): React.CSSProperties => ({
    backgroundColor: IDE_COLORS.surface,
    border: `2px solid ${lit ? highlightBorder : IDE_COLORS.border}`,
    borderRadius: 22,
    padding: "20px 26px",
    boxShadow: lit
      ? "0 0 32px rgba(56, 189, 248, 0.22), 0 16px 40px rgba(0, 0, 0, 0.45)"
      : "0 12px 30px rgba(0, 0, 0, 0.32)",
    display: "flex",
    flexDirection: "column",
    gap: 12,
    opacity: interpolate(enter, [0, 1], [0, dimmed ? 0.48 : 1]),
    transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px) scale(${
      lit ? 1.015 : 1
    })`,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: IDE_COLORS.bg }}>
      {/* Voz en off ElevenLabs */}
      {VIDEO7_RESTAURANT_ARCH_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO7_RESTAURANT_ARCH_CONFIG.voiceover.src)}
            volume={VIDEO7_RESTAURANT_ARCH_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX exclusivos en public/audio/video7/ */}
      <Sequence from={TIMING.thumbEnd + 4} durationInFrames={42} name="sfx-diagram-pop">
        <Audio src={staticFile("audio/video7/diagram-pop.mp3")} volume={0.34} />
      </Sequence>
      <Sequence from={TIMING.p3Cocina + 6} durationInFrames={36} name="sfx-lock-click">
        <Audio src={staticFile("audio/video7/lock-click.mp3")} volume={0.42} />
      </Sequence>
      <Sequence from={TIMING.p5Cierre + 4} durationInFrames={60} name="sfx-confirm-chime">
        <Audio src={staticFile("audio/video7/confirm-chime.mp3")} volume={0.34} />
      </Sequence>

      {/* 0,0–0,5s: Portada integrada (cuadro 0 limpio para tapa de TikTok) */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO7_RESTAURANT_ARCH_CONFIG.language}
          languageColor={VIDEO7_RESTAURANT_ARCH_CONFIG.languageColor}
          subtitle={VIDEO7_RESTAURANT_ARCH_CONFIG.subtitle}
          title={VIDEO7_RESTAURANT_ARCH_CONFIG.title}
          showMascot={false}
          previewCode={[
            "Salón    → Frontend (pantalla)",
            "Cocina   → Backend (reglas y permisos)",
            "Despensa → Base de datos (registros)",
          ]}
          previewResult="✓ El cliente nunca entra a la cocina"
        />
      </Sequence>

      {/* 0,5s–Fin: Diagrama por capas del restaurante */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO7_RESTAURANT_ARCH_CONFIG.language}
          languageColor={VIDEO7_RESTAURANT_ARCH_CONFIG.languageColor}
          topic={VIDEO7_RESTAURANT_ARCH_CONFIG.topic}
          showMascot={false}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              marginBottom: 195,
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
            {/* COLUMNA DE 3 CAPAS DEL RESTAURANTE                          */}
            {/* =========================================================== */}
            <div style={{ display: "flex", flexDirection: "column", marginTop: 4 }}>
              {/* CAPA 1: SALÓN -> FRONTEND */}
              <div
                style={cardStyle(
                  salonLit,
                  stage !== "hook" && stage !== "cierre" && stage !== "salon",
                  card1Enter
                )}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 66,
                        height: 66,
                        borderRadius: 16,
                        backgroundColor: salonLit
                          ? IDE_COLORS.accentSoft
                          : IDE_COLORS.bg,
                        border: `1.5px solid ${
                          salonLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <WindowMenuIcon
                        color={salonLit ? IDE_COLORS.accent : IDE_COLORS.textSecondary}
                      />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <div
                        style={{
                          fontSize: 30,
                          fontWeight: 800,
                          color: IDE_COLORS.textPrimary,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        Salón{" "}
                        <span style={{ color: IDE_COLORS.accent }}>→ Frontend</span>
                      </div>
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 500,
                          color: IDE_COLORS.textSecondary,
                        }}
                      >
                        Mesas, carta y pantalla · experiencia clara y rápida
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1px solid ${
                        salonLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                      }`,
                      color: salonLit ? IDE_COLORS.accent : IDE_COLORS.textMuted,
                    }}
                  >
                    MOSTRAR
                  </span>
                </div>

                {stage === "salon" ? (
                  <div
                    style={{
                      display: "flex",
                      gap: 10,
                      paddingTop: 4,
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 17,
                      color: IDE_COLORS.textPrimary,
                    }}
                  >
                    {["HTML", "CSS", "Interacción en pantalla"].map((chip) => (
                      <span
                        key={chip}
                        style={{
                          padding: "6px 13px",
                          borderRadius: 10,
                          backgroundColor: IDE_COLORS.bg,
                          border: `1px solid ${IDE_COLORS.accentBorder}`,
                          color: IDE_COLORS.accent,
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* CONECTOR 1: SALÓN -> COCINA */}
              <FlowConnector
                active={conn1Active}
                progress={flowCycle}
                label="Pedido por mozo (solicitud)"
              />

              {/* CAPA 2: COCINA -> BACKEND */}
              <div
                style={cardStyle(
                  cocinaLit,
                  stage !== "hook" && stage !== "cierre" && stage !== "cocina",
                  card2Enter
                )}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 66,
                        height: 66,
                        borderRadius: 16,
                        backgroundColor: cocinaLit
                          ? IDE_COLORS.accentSoft
                          : IDE_COLORS.bg,
                        border: `1.5px solid ${
                          cocinaLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <LockVerifyIcon
                        color={cocinaLit ? IDE_COLORS.accent : IDE_COLORS.textSecondary}
                      />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <div
                        style={{
                          fontSize: 30,
                          fontWeight: 800,
                          color: IDE_COLORS.textPrimary,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        Cocina{" "}
                        <span style={{ color: IDE_COLORS.accent }}>→ Backend</span>
                      </div>
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 500,
                          color: IDE_COLORS.textSecondary,
                        }}
                      >
                        Reglas de negocio, permisos y validaciones reales
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1px solid ${
                        cocinaLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                      }`,
                      color: cocinaLit ? IDE_COLORS.accent : IDE_COLORS.textMuted,
                    }}
                  >
                    DECIDIR
                  </span>
                </div>

                {/* Alerta visual de seguridad en capa 2 */}
                {stage === "cocina" ? (
                  <div
                    style={{
                      marginTop: 2,
                      padding: "12px 16px",
                      borderRadius: 14,
                      backgroundColor:
                        frame >= TIMING.p3NoTrust
                          ? "rgba(248, 81, 73, 0.14)"
                          : "rgba(210, 153, 34, 0.12)",
                      border: `1.5px solid ${
                        frame >= TIMING.p3NoTrust
                          ? IDE_COLORS.error
                          : IDE_COLORS.warning
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 18,
                      transform: `scale(${interpolate(
                        noTrustAccent,
                        [0, 0.5, 1],
                        [1, 1.03, 1]
                      )})`,
                      opacity: interpolate(alertSpring, [0, 1], [0, 1]),
                    }}
                  >
                    <span
                      style={{
                        color:
                          frame >= TIMING.p3NoTrust
                            ? IDE_COLORS.error
                            : IDE_COLORS.warning,
                        fontWeight: 700,
                      }}
                    >
                      ⚠ Nunca confiar en el cliente
                    </span>
                    <span style={{ color: IDE_COLORS.textSecondary, fontSize: 16 }}>
                      El precio se valida acá
                    </span>
                  </div>
                ) : null}
              </div>

              {/* CONECTOR 2: SOLO COCINA -> DESPENSA */}
              <FlowConnector
                active={conn2Active}
                progress={(flowCycle + 0.35) % 1}
                label="Solo la cocina tiene la llave"
                accentColor={
                  stage === "despensa" || stage === "cierre"
                    ? IDE_COLORS.success
                    : IDE_COLORS.accent
                }
                showKey
              />

              {/* CAPA 3: DESPENSA -> BASE DE DATOS */}
              <div
                style={cardStyle(
                  despensaLit,
                  stage !== "hook" && stage !== "cierre" && stage !== "despensa",
                  card3Enter
                )}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 66,
                        height: 66,
                        borderRadius: 16,
                        backgroundColor: despensaLit
                          ? IDE_COLORS.accentSoft
                          : IDE_COLORS.bg,
                        border: `1.5px solid ${
                          despensaLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <DatabaseIcon
                        color={despensaLit ? IDE_COLORS.accent : IDE_COLORS.textSecondary}
                      />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <div
                        style={{
                          fontSize: 30,
                          fontWeight: 800,
                          color: IDE_COLORS.textPrimary,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        Despensa{" "}
                        <span style={{ color: IDE_COLORS.accent }}>
                          → Base de datos
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 500,
                          color: IDE_COLORS.textSecondary,
                        }}
                      >
                        Guarda registros ordenados para que mañana sigan ahí
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1px solid ${
                        despensaLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                      }`,
                      color: despensaLit ? IDE_COLORS.accent : IDE_COLORS.textMuted,
                    }}
                  >
                    GUARDAR
                  </span>
                </div>

                {/* Regla senior de aislamiento: Frontend nunca directo a Base de datos */}
                {stage === "despensa" ? (
                  <div
                    style={{
                      marginTop: 2,
                      padding: "11px 16px",
                      borderRadius: 14,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1px solid ${
                        frame >= TIMING.p4OnlyKey
                          ? IDE_COLORS.success
                          : IDE_COLORS.border
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 17,
                      opacity: interpolate(keyBadgeSpring, [0, 1], [0, 1]),
                    }}
                  >
                    <span style={{ color: IDE_COLORS.success, fontWeight: 700 }}>
                      ✓ Backend → SQL (consulta/escritura)
                    </span>
                    <span style={{ color: IDE_COLORS.error, fontWeight: 700 }}>
                      ✕ Frontend directo
                    </span>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Cartel de cierre limpio sin tapar el diagrama */}
            {showCta ? (
              <div
                style={{
                  alignSelf: "center",
                  marginTop: 14,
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
