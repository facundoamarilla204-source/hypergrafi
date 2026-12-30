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

export const VIDEO8_API_WAITER_CONFIG = {
  id: "video8",
  title: "Qué es una API",
  subtitle: "El contrato entre tu app y el servidor",
  language: "ARQ",
  languageColor: "#38BDF8",
  topic: "Qué es una API",
  fps: VIDEO_CONFIG.fps, // 60fps
  thumbnailSec: 0.5,
  // Audio real ElevenLabs = 39.60s (2376f) + 0.5s portada + 1.1s cierre = 41.2s
  totalFrames: Math.round(41.2 * VIDEO_CONFIG.fps), // 2472 frames
  voiceover: {
    enabled: true,
    src: "audio/video8/voiceover.mp3",
    volume: 1,
  },
} as const;

const FPS = VIDEO8_API_WAITER_CONFIG.fps;
const sec = (s: number) => Math.round(s * FPS);
const V = VIDEO8_API_WAITER_CONFIG.thumbnailSec; // 0.5s

// Timestamps reales de data/video8-timestamps.json (+0.5s portada)
const TIMING = {
  thumbEnd: sec(V), // 0.50s -> Apertura (Gancho)
  hookMozo: sec(V + 5.04), // 5.54s -> "es el mozo y el contrato..."
  p2Pedido: sec(V + 7.92), // 8.42s -> El pedido (Solicitud)
  p2Formal: sec(V + 12.32), // 12.82s -> "Le pasa un pedido formal a la API..."
  p3Filtro: sec(V + 17.88), // 18.38s -> El filtro y la respuesta
  p3Deny: sec(V + 22.68), // 23.18s -> "Si pedís algo que no corresponde..."
  p4Matiz: sec(V + 26.52), // 27.02s -> Matiz senior (Por qué importa)
  p5Cierre: sec(V + 33.467), // 33.97s -> Cierre: circuito completo
  p5Cta: sec(V + 36.28), // 36.78s -> CTA fijo obligatorio
} as const;

/**
 * Cues contextuales de MascotBot para video8:
 * - 0.0–0.5s: portada centrada (idle, normal) por capa base
 * - 0.5–8.42s: entra desde la derecha a bottom-right (typing, talking)
 * - 8.42–18.38s: cruza en arco suave a left-mid (pointLeft, highlightSnap)
 * - 18.38–27.02s: se desplaza a right-mid (pointRight, thinking) + pulso al frenar 403
 * - 27.02–33.97s: se mantiene en right-mid (pointRight, talking)
 * - 33.97–39.60s: asoma en bottom-left (celebrate, success + consolePop)
 * - 39.60–41.20s: vuelve a idle al cortar (capa base outro)
 */
export const VIDEO8_MASCOT_CUES: readonly MascotCue[] = [
  {
    id: "hook-bottom-right",
    fromSec: V + 0.2,
    toSec: V + 7.92,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "typing",
    highlightTargetY: 720,
  },
  {
    id: "pedido-left-mid",
    fromSec: V + 7.92,
    toSec: V + 17.88,
    side: "left",
    facing: "right",
    mood: "talking",
    action: "pointLeft",
    effect: "highlightSnap",
    highlightTargetY: 640,
    offsetY: -55,
  },
  {
    id: "filtro-right-mid",
    fromSec: V + 17.88,
    toSec: V + 22.68,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    highlightTargetY: 680,
    offsetY: -55,
  },
  {
    id: "filtro-403-pulse",
    fromSec: V + 22.68,
    toSec: V + 26.52,
    side: "right",
    facing: "left",
    mood: "thinking",
    action: "pointRight",
    effect: "errorPulse",
    highlightTargetY: 880,
    offsetY: -55,
  },
  {
    id: "matiz-senior-right-mid",
    fromSec: V + 26.52,
    toSec: V + 33.467,
    side: "right",
    facing: "left",
    mood: "talking",
    action: "pointRight",
    highlightTargetY: 880,
    offsetY: -55,
  },
  {
    id: "cierre-celebrate-bottom-left",
    fromSec: V + 33.467,
    toSec: 39.6,
    side: "left",
    facing: "right",
    mood: "success",
    action: "celebrate",
    effect: "consolePop",
    highlightTargetY: 1080,
  },
];

type Stage = "hook" | "pedido" | "filtro" | "matiz" | "cierre";

/** Ícono vectorial: Cliente / Mesa (pantalla) */
const ClientIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="4"
      width="18"
      height="13"
      rx="2.6"
      stroke={color}
      strokeWidth="1.9"
    />
    <path
      d="M8.5 20H15.5M12 17V20"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

/** Ícono vectorial: API / Mozo con escudo de contrato */
const ApiShieldIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L19 6V11.8C19 16.2 16 19.8 12 21C8 19.8 5 16.2 5 11.8V6L12 3Z"
      stroke={color}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M9.2 12.2L11.2 14.2L15 10.2"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Ícono vectorial: Servidor + Base de datos (Cocina) */
const ServerDbIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="6" rx="7" ry="2.6" stroke={color} strokeWidth="1.9" />
    <path
      d="M5 6V18C5 19.44 8.13 20.6 12 20.6C15.87 20.6 19 19.44 19 18V6"
      stroke={color}
      strokeWidth="1.9"
    />
    <path
      d="M5 12C5 13.44 8.13 14.6 12 14.6C15.87 14.6 19 13.44 19 12"
      stroke={color}
      strokeWidth="1.6"
    />
  </svg>
);

/** Conector horizontal bidireccional animado entre nodos */
const HorizontalFlow: React.FC<{
  forwardActive: boolean;
  backwardActive: boolean;
  progress: number;
  forwardColor?: string;
  backwardColor?: string;
}> = ({
  forwardActive,
  backwardActive,
  progress,
  forwardColor = IDE_COLORS.accent,
  backwardColor = IDE_COLORS.success,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const fwdX = interpolate(clamped, [0, 1], [6, 50]);
  const bwdX = interpolate(clamped, [0, 1], [50, 6]);

  return (
    <svg
      width="56"
      height="46"
      viewBox="0 0 56 46"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      {/* Flecha ida (arriba) */}
      <line
        x1="4"
        y1="14"
        x2="48"
        y2="14"
        stroke={forwardActive ? forwardColor : IDE_COLORS.border}
        strokeWidth={forwardActive ? 2.6 : 1.8}
        strokeDasharray={forwardActive ? "none" : "4 4"}
        strokeLinecap="round"
      />
      <path
        d="M43 9L50 14L43 19"
        stroke={forwardActive ? forwardColor : IDE_COLORS.border}
        strokeWidth={forwardActive ? 2.6 : 1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {forwardActive ? (
        <circle cx={fwdX} cy="14" r="3.8" fill={forwardColor} />
      ) : null}

      {/* Flecha vuelta (abajo) */}
      <line
        x1="52"
        y1="32"
        x2="8"
        y2="32"
        stroke={backwardActive ? backwardColor : IDE_COLORS.border}
        strokeWidth={backwardActive ? 2.6 : 1.8}
        strokeDasharray={backwardActive ? "none" : "4 4"}
        strokeLinecap="round"
      />
      <path
        d="M13 27L6 32L13 37"
        stroke={backwardActive ? backwardColor : IDE_COLORS.border}
        strokeWidth={backwardActive ? 2.6 : 1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {backwardActive ? (
        <circle cx={bwdX} cy="32" r="3.8" fill={backwardColor} />
      ) : null}
    </svg>
  );
};

export const Video08ApiWaiter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mascot = resolveMascotTimelineState({
    frame,
    fps,
    durationInFrames,
    baseTimeline: DEFAULT_BIT_A_BIT_TIMELINE,
    cues: VIDEO8_MASCOT_CUES,
  });

  // Etapa activa según timestamps reales
  let stage: Stage = "hook";
  if (frame >= TIMING.p5Cierre) stage = "cierre";
  else if (frame >= TIMING.p4Matiz) stage = "matiz";
  else if (frame >= TIMING.p3Filtro) stage = "filtro";
  else if (frame >= TIMING.p2Pedido) stage = "pedido";

  const showCta = frame >= TIMING.p5Cta;

  const headerMeta: Record<Stage, { tag: string; title: string }> = {
    hook: {
      tag: "// ARQUITECTURA · EL MOZO Y EL CONTRATO",
      title: "No es un cable mágico",
    },
    pedido: {
      tag: "// PASO 1 · SOLICITUD FORMAL",
      title: "Qué querés, permiso y formato",
    },
    filtro: {
      tag: "// PASO 2 · CONTRATO Y SEGURIDAD",
      title: "Valida antes de tocar nada",
    },
    matiz: {
      tag: "// CRITERIO SENIOR · DESACOPLAMIENTO",
      title: "Cambiá piezas sin romper todo",
    },
    cierre: {
      tag: "// CIRCUITO COMPLETO · API",
      title: "Pide, valida y responde con reglas",
    },
  };

  // Animaciones de entrada de los 3 nodos en apertura
  const bodyFrame = Math.max(0, frame - TIMING.thumbEnd);
  const node1Enter = spring({
    frame: Math.max(0, bodyFrame - 4),
    fps,
    config: IDE_SPRING.snappy,
  });
  const node2Enter = spring({
    frame: Math.max(0, bodyFrame - 12),
    fps,
    config: IDE_SPRING.snappy,
  });
  const node3Enter = spring({
    frame: Math.max(0, bodyFrame - 20),
    fps,
    config: IDE_SPRING.snappy,
  });

  // Animación del panel contextual por etapa
  const panelStartFrame =
    stage === "pedido"
      ? TIMING.p2Pedido
      : stage === "filtro"
        ? TIMING.p3Filtro
        : stage === "matiz"
          ? TIMING.p4Matiz
          : stage === "cierre"
            ? TIMING.p5Cierre
            : TIMING.hookMozo;

  const panelSpring = spring({
    frame: Math.max(0, frame - panelStartFrame),
    fps,
    config: IDE_SPRING.snappy,
  });

  const denyPulse =
    stage === "filtro" && frame >= TIMING.p3Deny
      ? spring({
          frame: frame - TIMING.p3Deny,
          fps,
          config: IDE_SPRING.snappy,
        })
      : 0;

  const ctaSpring = showCta
    ? spring({
        frame: frame - TIMING.p5Cta,
        fps,
        config: IDE_SPRING.snappy,
      })
    : 0;

  // Resaltado de nodos según etapa
  const clientLit = stage === "pedido" || stage === "cierre";
  const apiLit =
    (stage === "hook" && frame >= TIMING.hookMozo) ||
    stage === "pedido" ||
    stage === "filtro" ||
    stage === "matiz" ||
    stage === "cierre";
  const serverLit = stage === "filtro" || stage === "cierre";

  const flowCycle = (frame % 66) / 66;
  const leftFwd = stage === "pedido" || stage === "cierre";
  const leftBwd = stage === "filtro" || stage === "cierre";
  const rightFwd = stage === "filtro" || stage === "cierre";
  const rightBwd = stage === "filtro" || stage === "cierre";

  const nodeCardStyle = (
    lit: boolean,
    enter: number,
    highlight = IDE_COLORS.accent
  ): React.CSSProperties => ({
    flex: 1,
    backgroundColor: IDE_COLORS.surface,
    border: `2px solid ${lit ? highlight : IDE_COLORS.border}`,
    borderRadius: 20,
    padding: "20px 14px",
    boxShadow: lit
      ? "0 0 28px rgba(56, 189, 248, 0.22), 0 14px 36px rgba(0, 0, 0, 0.42)"
      : "0 10px 26px rgba(0, 0, 0, 0.30)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 10,
    textAlign: "center",
    opacity: interpolate(enter, [0, 1], [0, 1]),
    transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px) scale(${
      lit ? 1.02 : 1
    })`,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: IDE_COLORS.bg }}>
      {/* Voz en off ElevenLabs */}
      {VIDEO8_API_WAITER_CONFIG.voiceover.enabled ? (
        <Sequence
          from={TIMING.thumbEnd}
          durationInFrames={durationInFrames - TIMING.thumbEnd}
          name="Voiceover"
        >
          <Audio
            src={staticFile(VIDEO8_API_WAITER_CONFIG.voiceover.src)}
            volume={VIDEO8_API_WAITER_CONFIG.voiceover.volume}
          />
        </Sequence>
      ) : null}

      {/* SFX exclusivos en public/audio/video8/ */}
      <Sequence from={TIMING.thumbEnd + 4} durationInFrames={42} name="sfx-appear-pop">
        <Audio src={staticFile("audio/video8/appear-pop.mp3")} volume={0.34} />
      </Sequence>
      <Sequence from={TIMING.p3Filtro + 6} durationInFrames={36} name="sfx-validate-click">
        <Audio src={staticFile("audio/video8/validate-click.mp3")} volume={0.42} />
      </Sequence>
      <Sequence from={TIMING.p5Cierre + 4} durationInFrames={60} name="sfx-confirm-chime">
        <Audio src={staticFile("audio/video8/confirm-chime.mp3")} volume={0.34} />
      </Sequence>

      {/* 0,0–0,5s: Portada integrada (cuadro 0 limpio para tapa de TikTok) */}
      <Sequence from={0} durationInFrames={TIMING.thumbEnd} name="ThumbnailIntro">
        <ThumbnailIntro
          language={VIDEO8_API_WAITER_CONFIG.language}
          languageColor={VIDEO8_API_WAITER_CONFIG.languageColor}
          subtitle={VIDEO8_API_WAITER_CONFIG.subtitle}
          title={VIDEO8_API_WAITER_CONFIG.title}
          showMascot={false}
          previewCode={[
            "Cliente  →  PEDIR /pedidos",
            "API      →  Valida permiso y formato",
            "Servidor →  200 OK / 403 Sin permiso",
          ]}
          previewResult="✓ Es el mozo y el contrato de tu app"
        />
      </Sequence>

      {/* 0,5s–Fin: Circuito Cliente ↔ API ↔ Servidor + Base */}
      <Sequence
        from={TIMING.thumbEnd}
        durationInFrames={durationInFrames - TIMING.thumbEnd}
        name="TutorialBody"
      >
        <UIFrame
          language={VIDEO8_API_WAITER_CONFIG.language}
          languageColor={VIDEO8_API_WAITER_CONFIG.languageColor}
          topic={VIDEO8_API_WAITER_CONFIG.topic}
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
            {/* CIRCUITO PRINCIPAL: CLIENTE <-> API <-> SERVIDOR + BASE     */}
            {/* =========================================================== */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 6,
              }}
            >
              {/* Nodo 1: Cliente (Mesa) */}
              <div style={nodeCardStyle(clientLit, node1Enter)}>
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 16,
                    backgroundColor: clientLit
                      ? IDE_COLORS.accentSoft
                      : IDE_COLORS.bg,
                    border: `1.5px solid ${
                      clientLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ClientIcon
                    color={clientLit ? IDE_COLORS.accent : IDE_COLORS.textSecondary}
                  />
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: IDE_COLORS.textPrimary,
                  }}
                >
                  Cliente
                </div>
                <div
                  style={{
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 16,
                    color: IDE_COLORS.textSecondary,
                  }}
                >
                  Mesa / App
                </div>
              </div>

              <HorizontalFlow
                forwardActive={leftFwd}
                backwardActive={leftBwd}
                progress={flowCycle}
                backwardColor={
                  stage === "filtro" && frame >= TIMING.p3Deny
                    ? IDE_COLORS.error
                    : IDE_COLORS.success
                }
              />

              {/* Nodo 2: API (Mozo / Ventanilla) */}
              <div style={nodeCardStyle(apiLit, node2Enter)}>
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 16,
                    backgroundColor: apiLit
                      ? IDE_COLORS.accentSoft
                      : IDE_COLORS.bg,
                    border: `1.5px solid ${
                      apiLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ApiShieldIcon
                    color={apiLit ? IDE_COLORS.accent : IDE_COLORS.textSecondary}
                  />
                </div>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: apiLit ? IDE_COLORS.accent : IDE_COLORS.textPrimary,
                  }}
                >
                  API
                </div>
                <div
                  style={{
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 16,
                    color: IDE_COLORS.textSecondary,
                  }}
                >
                  Mozo / Reglas
                </div>
              </div>

              <HorizontalFlow
                forwardActive={rightFwd}
                backwardActive={rightBwd}
                progress={(flowCycle + 0.35) % 1}
              />

              {/* Nodo 3: Servidor + Base (Cocina) */}
              <div style={nodeCardStyle(serverLit, node3Enter)}>
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 16,
                    backgroundColor: serverLit
                      ? IDE_COLORS.accentSoft
                      : IDE_COLORS.bg,
                    border: `1.5px solid ${
                      serverLit ? IDE_COLORS.accentBorder : IDE_COLORS.border
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ServerDbIcon
                    color={serverLit ? IDE_COLORS.accent : IDE_COLORS.textSecondary}
                  />
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: IDE_COLORS.textPrimary,
                    lineHeight: 1.15,
                  }}
                >
                  Servidor + Base
                </div>
                <div
                  style={{
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 16,
                    color: IDE_COLORS.textSecondary,
                  }}
                >
                  Cocina
                </div>
              </div>
            </div>

            {/* =========================================================== */}
            {/* PANEL CONTEXTUAL SEGÚN ETAPA                                */}
            {/* =========================================================== */}

            {/* HOOK: refuerzo "es el mozo y el contrato" */}
            {stage === "hook" && frame >= TIMING.hookMozo ? (
              <div
                style={{
                  backgroundColor: IDE_COLORS.surface,
                  border: `1.5px solid ${IDE_COLORS.accentBorder}`,
                  borderRadius: 20,
                  padding: "22px 26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  transform: `translateY(${interpolate(panelSpring, [0, 1], [18, 0])}px)`,
                  opacity: interpolate(panelSpring, [0, 1], [0, 1]),
                }}
              >
                <span
                  style={{
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: IDE_COLORS.accent,
                  }}
                >
                  CONTRATO DE TU APLICACIÓN
                </span>
                <span
                  style={{
                    fontSize: 24,
                    lineHeight: 1.38,
                    fontWeight: 600,
                    color: IDE_COLORS.textPrimary,
                  }}
                >
                  Define exactamente qué se puede pedir, con qué permiso y qué
                  formato se devuelve.
                </span>
              </div>
            ) : null}

            {/* PASO 1: PEDIDO FORMAL (SOLICITUD) */}
            {stage === "pedido" ? (
              <div
                style={{
                  backgroundColor: IDE_COLORS.surface,
                  border: `2px solid ${IDE_COLORS.accent}`,
                  borderRadius: 22,
                  padding: "24px 28px",
                  boxShadow: "0 18px 46px rgba(0, 0, 0, 0.42)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  transform: `translateY(${interpolate(panelSpring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(panelSpring, [0, 1], [0, 1]),
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 21,
                      fontWeight: 700,
                      padding: "8px 16px",
                      borderRadius: 12,
                      backgroundColor: IDE_COLORS.accentSoft,
                      border: `1.5px solid ${IDE_COLORS.accent}`,
                      color: IDE_COLORS.accent,
                    }}
                  >
                    PEDIR /pedidos
                  </span>
                  <span
                    style={{
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 17,
                      color: IDE_COLORS.textSecondary,
                    }}
                  >
                    HTTP · JSON
                  </span>
                </div>

                {/* Tarjeta mínima con datos de ejemplo */}
                <div
                  style={{
                    backgroundColor: IDE_COLORS.bg,
                    border: `1px solid ${IDE_COLORS.border}`,
                    borderRadius: 16,
                    padding: "18px 22px",
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 22,
                    lineHeight: 1.55,
                    color: IDE_COLORS.synDefault,
                  }}
                >
                  <div>{"{"}</div>
                  <div style={{ paddingLeft: 22 }}>
                    <span style={{ color: IDE_COLORS.synString }}>
                      &quot;usuario_id&quot;
                    </span>
                    : <span style={{ color: IDE_COLORS.synNumber }}>42</span>,
                  </div>
                  <div style={{ paddingLeft: 22 }}>
                    <span style={{ color: IDE_COLORS.synString }}>
                      &quot;permiso&quot;
                    </span>
                    :{" "}
                    <span style={{ color: IDE_COLORS.success }}>
                      &quot;sesion_activa&quot;
                    </span>
                    ,
                  </div>
                  <div style={{ paddingLeft: 22 }}>
                    <span style={{ color: IDE_COLORS.synString }}>
                      &quot;formato&quot;
                    </span>
                    :{" "}
                    <span style={{ color: IDE_COLORS.accent }}>
                      &quot;JSON&quot;
                    </span>
                  </div>
                  <div>{"}"}</div>
                </div>

                <div
                  style={{
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 18,
                    color: IDE_COLORS.textSecondary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span>Botón: &quot;Ver mis pedidos&quot;</span>
                  <span style={{ color: IDE_COLORS.error, fontWeight: 700 }}>
                    ✕ Nunca directo a la base
                  </span>
                </div>
              </div>
            ) : null}

            {/* PASO 2: FILTRO Y RESPUESTA (200 OK / 403 SIN PERMISO) */}
            {stage === "filtro" ? (
              <div
                style={{
                  backgroundColor: IDE_COLORS.surface,
                  border: `2px solid ${
                    frame >= TIMING.p3Deny ? IDE_COLORS.error : IDE_COLORS.accent
                  }`,
                  borderRadius: 22,
                  padding: "24px 28px",
                  boxShadow: "0 18px 46px rgba(0, 0, 0, 0.42)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  transform: `translateY(${interpolate(panelSpring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(panelSpring, [0, 1], [0, 1]),
                }}
              >
                <div
                  style={{
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: IDE_COLORS.accent,
                    letterSpacing: "0.05em",
                  }}
                >
                  ESCUDO API · REVISIÓN DE PERMISOS
                </div>

                {/* Respuesta 200 OK */}
                <div
                  style={{
                    padding: "16px 20px",
                    borderRadius: 16,
                    backgroundColor: "rgba(63, 185, 80, 0.12)",
                    border: `1.5px solid ${IDE_COLORS.success}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: IDE_FONTS.mono,
                    opacity: frame >= TIMING.p3Deny ? 0.55 : 1,
                  }}
                >
                  <span
                    style={{
                      fontSize: 23,
                      fontWeight: 800,
                      color: IDE_COLORS.success,
                    }}
                  >
                    ✓ 200 OK
                  </span>
                  <span style={{ fontSize: 19, color: IDE_COLORS.textPrimary }}>
                    Permiso válido → trae tus pedidos
                  </span>
                </div>

                {/* Respuesta 403 Sin permiso */}
                <div
                  style={{
                    padding: "16px 20px",
                    borderRadius: 16,
                    backgroundColor: "rgba(248, 81, 73, 0.14)",
                    border: `1.5px solid ${IDE_COLORS.error}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: IDE_FONTS.mono,
                    transform: `scale(${interpolate(
                      denyPulse,
                      [0, 0.5, 1],
                      [1, 1.03, 1]
                    )})`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 23,
                      fontWeight: 800,
                      color: IDE_COLORS.error,
                    }}
                  >
                    ✕ 403 Sin permiso
                  </span>
                  <span style={{ fontSize: 19, color: IDE_COLORS.textPrimary }}>
                    Te frena antes de tocar nada
                  </span>
                </div>
              </div>
            ) : null}

            {/* PASO 3: MATIZ SENIOR (CAMBIAR DISEÑO O BASE SIN ROMPER TODO) */}
            {stage === "matiz" ? (
              <div
                style={{
                  backgroundColor: IDE_COLORS.surface,
                  border: `2px solid ${IDE_COLORS.accent}`,
                  borderRadius: 22,
                  padding: "24px 28px",
                  boxShadow: "0 18px 46px rgba(0, 0, 0, 0.42)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  transform: `translateY(${interpolate(panelSpring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(panelSpring, [0, 1], [0, 1]),
                }}
              >
                <div
                  style={{
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: IDE_COLORS.accent,
                    letterSpacing: "0.05em",
                  }}
                >
                  POR QUÉ IMPORTA EL CONTRATO
                </div>

                {/* Comparativa visual limpia */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      padding: "16px 18px",
                      borderRadius: 16,
                      backgroundColor: IDE_COLORS.bg,
                      border: `1.5px solid ${IDE_COLORS.border}`,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: IDE_COLORS.textPrimary,
                      }}
                    >
                      Diseño nuevo
                    </div>
                    <div
                      style={{
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 16,
                        color: IDE_COLORS.textSecondary,
                        marginTop: 4,
                      }}
                    >
                      o base distinta
                    </div>
                  </div>

                  <span
                    style={{
                      fontFamily: IDE_FONTS.mono,
                      fontSize: 30,
                      fontWeight: 800,
                      color: IDE_COLORS.accent,
                    }}
                  >
                    +
                  </span>

                  <div
                    style={{
                      flex: 1,
                      padding: "16px 18px",
                      borderRadius: 16,
                      backgroundColor: IDE_COLORS.accentSoft,
                      border: `1.5px solid ${IDE_COLORS.accent}`,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: IDE_COLORS.accent,
                      }}
                    >
                      Misma API
                    </div>
                    <div
                      style={{
                        fontFamily: IDE_FONTS.mono,
                        fontSize: 16,
                        color: IDE_COLORS.textPrimary,
                        marginTop: 4,
                      }}
                    >
                      mismo contrato
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: "14px 18px",
                    borderRadius: 14,
                    backgroundColor: "rgba(63, 185, 80, 0.12)",
                    border: `1.5px solid ${IDE_COLORS.success}`,
                    textAlign: "center",
                    fontFamily: IDE_FONTS.mono,
                    fontSize: 20,
                    fontWeight: 700,
                    color: IDE_COLORS.success,
                  }}
                >
                  = Sigue funcionando sin romper todo
                </div>
              </div>
            ) : null}

            {/* CIERRE: RESUMEN + LLAMADO A LA ACCIÓN EN ZONA SEGURA */}
            {stage === "cierre" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  transform: `translateY(${interpolate(panelSpring, [0, 1], [16, 0])}px)`,
                  opacity: interpolate(panelSpring, [0, 1], [0, 1]),
                }}
              >
                {/* 3 píldoras de resumen */}
                <div style={{ display: "flex", gap: 12 }}>
                  {[
                    { step: "1. Pide", desc: "Solicitud formal" },
                    { step: "2. Valida", desc: "Permisos y reglas" },
                    { step: "3. Responde", desc: "Formato acordado" },
                  ].map((item) => (
                    <div
                      key={item.step}
                      style={{
                        flex: 1,
                        padding: "16px 14px",
                        borderRadius: 16,
                        backgroundColor: IDE_COLORS.surface,
                        border: `1.5px solid ${IDE_COLORS.accentBorder}`,
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 800,
                          color: IDE_COLORS.accent,
                        }}
                      >
                        {item.step}
                      </div>
                      <div
                        style={{
                          fontFamily: IDE_FONTS.mono,
                          fontSize: 15,
                          color: IDE_COLORS.textSecondary,
                          marginTop: 4,
                        }}
                      >
                        {item.desc}
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA obligatorio sin tapar el circuito */}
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
