import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  InfoCard,
  MOTION_EASE,
  MOTION_SPRING,
  ProgressIndicator,
  REELS_SAFE_ZONES,
  StepIndicator,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_METRICS } from "../data";

/**
 * Mini animación didáctica 01 — LCP (Largest Contentful Paint)
 * Bloque principal / imagen hero cargando progresivamente hasta quedar nítido.
 */
const LcpMicroAnimation: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const reveal = interpolate(localFrame, [16, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const elapsedSec = interpolate(localFrame, [16, 78], [0.1, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: 290,
        borderRadius: 20,
        backgroundColor: TUTORIAL_COLORS.lavender,
        border: `1.5px solid ${TUTORIAL_COLORS.border}`,
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {/* Mini navbar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ width: 110, height: 14, borderRadius: 6, backgroundColor: "#DDD6FE" }} />
        <div
          style={{
            padding: "5px 12px",
            borderRadius: 99,
            backgroundColor: reveal >= 0.98 ? TUTORIAL_COLORS.scoreGoodBg : TUTORIAL_COLORS.white,
            color: reveal >= 0.98 ? "#067A40" : TUTORIAL_COLORS.primary,
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          LCP · {elapsedSec.toFixed(1)} s
        </div>
      </div>

      {/* Hero content loading progressively */}
      <div
        style={{
          flex: 1,
          borderRadius: 16,
          backgroundColor: TUTORIAL_COLORS.white,
          border: `2px solid ${
            reveal >= 0.98 ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.border
          }`,
          overflow: "hidden",
          position: "relative",
          padding: 18,
          display: "flex",
          gap: 18,
          alignItems: "center",
        }}
      >
        {/* Main hero visual block */}
        <div
          style={{
            width: 240,
            height: "100%",
            borderRadius: 12,
            backgroundColor: "#EDE9FE",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)",
              clipPath: `inset(${(1 - reveal) * 100}% 0 0 0)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: TUTORIAL_COLORS.white,
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            HERO PRINCIPAL
          </div>
        </div>

        {/* Copy lines */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              width: `${interpolate(reveal, [0, 1], [35, 92])}%`,
              height: 18,
              borderRadius: 6,
              backgroundColor: TUTORIAL_COLORS.text,
              opacity: 0.15 + reveal * 0.85,
            }}
          />
          <div
            style={{
              width: "76%",
              height: 12,
              borderRadius: 6,
              backgroundColor: "#D4D4D8",
              opacity: 0.3 + reveal * 0.7,
            }}
          />
          <div style={{ marginTop: 10 }}>
            <ProgressIndicator progress={reveal} height={8} color={TUTORIAL_COLORS.primary} />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Mini animación didáctica 02 — INP (Interaction to Next Paint)
 * Toque/clic en un botón que responde al instante con feedback visual.
 */
const InpMicroAnimation: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const clickFrame = 42;
  const cursorX = interpolate(localFrame, [10, clickFrame], [480, 295], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });
  const cursorY = interpolate(localFrame, [10, clickFrame], [195, 128], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const isPressed = localFrame >= clickFrame && localFrame <= clickFrame + 6;
  const responded = localFrame >= clickFrame + 4;
  const ripple = interpolate(localFrame, [clickFrame, clickFrame + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const responseProgress = interpolate(localFrame, [clickFrame + 4, clickFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 290,
        borderRadius: 20,
        backgroundColor: TUTORIAL_COLORS.lavender,
        border: `1.5px solid ${TUTORIAL_COLORS.border}`,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 18,
            fontWeight: 600,
            color: TUTORIAL_COLORS.textMuted,
          }}
        >
          Simulación de interacción
        </span>
        <span
          style={{
            padding: "5px 14px",
            borderRadius: 99,
            backgroundColor: responded ? TUTORIAL_COLORS.scoreGoodBg : TUTORIAL_COLORS.white,
            color: responded ? "#067A40" : TUTORIAL_COLORS.textMuted,
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          {responded ? "Respuesta: 80 ms ✓" : "Esperando clic..."}
        </span>
      </div>

      {/* Interactive Button + Instant Response Panel */}
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div
          style={{
            position: "relative",
            padding: "20px 34px",
            borderRadius: 16,
            backgroundColor: responded ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.text,
            color: TUTORIAL_COLORS.white,
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 22,
            fontWeight: 700,
            transform: isPressed ? "scale(0.94)" : "scale(1)",
            boxShadow: "0 12px 28px rgba(124, 58, 237, 0.22)",
          }}
        >
          {responded ? "¡Abierto al instante!" : "Ver catálogo"}
        </div>

        <div
          style={{
            flex: 1,
            padding: "16px 20px",
            borderRadius: 16,
            backgroundColor: TUTORIAL_COLORS.white,
            border: `2px solid ${
              responded ? TUTORIAL_COLORS.scoreGood : TUTORIAL_COLORS.border
            }`,
            opacity: 0.35 + responseProgress * 0.65,
            transform: `translateY(${interpolate(responseProgress, [0, 1], [10, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 19,
              fontWeight: 700,
              color: TUTORIAL_COLORS.text,
            }}
          >
            Feedback inmediato
          </div>
          <div
            style={{
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 16,
              color: TUTORIAL_COLORS.textMuted,
              marginTop: 4,
            }}
          >
            Sin trabas ni demoras al tocar.
          </div>
        </div>
      </div>

      {/* Cursor + Click Ripple */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          pointerEvents: "none",
        }}
      >
        {ripple > 0 && ripple < 1 ? (
          <div
            style={{
              position: "absolute",
              left: -20,
              top: -20,
              width: 40,
              height: 40,
              borderRadius: 99,
              border: `3px solid ${TUTORIAL_COLORS.primary}`,
              transform: `scale(${interpolate(ripple, [0, 1], [0.4, 2])})`,
              opacity: 1 - ripple,
            }}
          />
        ) : null}
        <svg width="36" height="36" viewBox="0 0 32 32">
          <path
            d="M5 3L25 15.5L16.5 18L12.5 27L5 3Z"
            fill={TUTORIAL_COLORS.text}
            stroke={TUTORIAL_COLORS.white}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

/**
 * Mini animación didáctica 03 — CLS (Cumulative Layout Shift)
 * Comparación entre layout que salta inesperadamente vs. layout estable.
 */
const ClsMicroAnimation: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const shiftTrigger = interpolate(localFrame, [32, 46, 86, 100], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const bannerHeight = shiftTrigger * 58;

  return (
    <div
      style={{
        width: "100%",
        height: 290,
        display: "flex",
        gap: 18,
      }}
    >
      {/* Bad: Jumping layout */}
      <div
        style={{
          flex: 1,
          borderRadius: 20,
          backgroundColor: TUTORIAL_COLORS.scorePoorBg,
          border: `1.5px solid #FECACA`,
          padding: 18,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 16,
            fontWeight: 700,
            color: TUTORIAL_COLORS.scorePoor,
          }}
        >
          ✕ Con saltos (CLS alto)
        </div>

        {/* Unexpected late banner pushing content down */}
        <div
          style={{
            height: bannerHeight,
            borderRadius: 10,
            backgroundColor: "#FCA5A5",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 14,
            fontWeight: 700,
            color: "#7F1D1D",
          }}
        >
          {bannerHeight > 22 ? "Imagen sin tamaño fijo" : ""}
        </div>

        <div
          style={{
            padding: "14px 16px",
            borderRadius: 12,
            backgroundColor: TUTORIAL_COLORS.white,
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 17,
            fontWeight: 700,
            color: TUTORIAL_COLORS.text,
          }}
        >
          Botón que se corre ↓
        </div>
      </div>

      {/* Good: Stable layout */}
      <div
        style={{
          flex: 1,
          borderRadius: 20,
          backgroundColor: TUTORIAL_COLORS.scoreGoodBg,
          border: `1.5px solid #A7F3D0`,
          padding: 18,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 16,
            fontWeight: 700,
            color: "#067A40",
          }}
        >
          ✓ Estable (CLS bajo)
        </div>

        <div
          style={{
            height: 58,
            borderRadius: 10,
            backgroundColor: "#FFFFFF",
            border: `1.5px solid ${TUTORIAL_COLORS.primaryLight}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 14,
            fontWeight: 600,
            color: TUTORIAL_COLORS.primary,
          }}
        >
          Espacio reservado
        </div>

        <div
          style={{
            padding: "14px 16px",
            borderRadius: 12,
            backgroundColor: TUTORIAL_COLORS.white,
            fontFamily: TUTORIAL_FONTS.display,
            fontSize: 17,
            fontWeight: 700,
            color: TUTORIAL_COLORS.text,
          }}
        >
          Botón siempre fijo ✓
        </div>
      </div>
    </div>
  );
};

/**
 * Escena 05 — Las tres métricas importantes (0:34 – 0:52 | 540 frames)
 * 3 bloques secuenciales de ~180 frames cada uno: LCP, INP, CLS.
 */
export const Scene05CoreMetrics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sincronizado con los timestamps reales de la locución (desde frame 974):
  // INP empieza en localFrame 276 (41.68s) y CLS en localFrame 423 (46.56s)
  const activeIndex = frame < 276 ? 0 : frame < 423 ? 1 : 2;
  const localFrame =
    activeIndex === 0 ? frame : activeIndex === 1 ? frame - 276 : frame - 423;

  const cardEnter = spring({
    frame: localFrame,
    fps,
    config: MOTION_SPRING.smooth,
  });

  const metricsData = [
    {
      step: "01",
      code: "LCP",
      name: "Carga del contenido principal",
      question: "¿Cuánto tarda en aparecer el contenido principal?",
      desktop: DEMO_METRICS.desktop.lcp,
      mobile: DEMO_METRICS.mobile.lcp,
      visual: <LcpMicroAnimation localFrame={localFrame} />,
    },
    {
      step: "02",
      code: "INP",
      name: "Respuesta a las interacciones",
      question: "¿Qué tan rápido responde tu página?",
      desktop: DEMO_METRICS.desktop.inp,
      mobile: DEMO_METRICS.mobile.inp,
      visual: <InpMicroAnimation localFrame={localFrame} />,
    },
    {
      step: "03",
      code: "CLS",
      name: "Estabilidad visual",
      question: "¿Los elementos se mantienen en su lugar?",
      desktop: DEMO_METRICS.desktop.cls,
      mobile: DEMO_METRICS.mobile.cls,
      visual: <ClsMicroAnimation localFrame={localFrame} />,
    },
  ];

  const current = metricsData[activeIndex];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TUTORIAL_COLORS.lavender,
        paddingTop: REELS_SAFE_ZONES.top,
        paddingBottom: REELS_SAFE_ZONES.bottom,
        paddingLeft: REELS_SAFE_ZONES.left,
        paddingRight: REELS_SAFE_ZONES.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 26,
      }}
    >
      {/* Top progress tabs: 01 LCP · 02 INP · 03 CLS */}
      <div style={{ display: "flex", gap: 12, width: "100%" }}>
        {metricsData.map((m, idx) => (
          <StepIndicator
            key={m.code}
            step={m.step}
            label={m.code}
            active={idx === activeIndex}
          />
        ))}
      </div>

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={0}
        title={
          <>
            Las <span style={{ color: TUTORIAL_COLORS.primary }}>3 métricas</span> clave
          </>
        }
      />

      {/* Main sequential InfoCard */}
      <InfoCard
        key={current.code}
        variant="white"
        padding={32}
        delayFrames={0}
        style={{
          width: "100%",
          opacity: cardEnter,
          transform: `translateY(${interpolate(cardEnter, [0, 1], [24, 0])}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Metric Title Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 48,
                fontWeight: 800,
                color: TUTORIAL_COLORS.primary,
                lineHeight: 1,
                letterSpacing: "-0.02em",
              }}
            >
              {current.step} · {current.code}
            </div>
            <div
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 28,
                fontWeight: 700,
                color: TUTORIAL_COLORS.text,
                marginTop: 8,
              }}
            >
              {current.name}
            </div>
          </div>
        </div>

        {/* Didactic Micro-Animation */}
        {current.visual}

        {/* Guiding Question */}
        <div
          style={{
            padding: "18px 22px",
            borderRadius: 16,
            backgroundColor: TUTORIAL_COLORS.lavender,
            border: `1.5px solid ${TUTORIAL_COLORS.border}`,
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 24,
            fontWeight: 600,
            color: TUTORIAL_COLORS.text,
            lineHeight: 1.35,
          }}
        >
          {current.question}
        </div>

        {/* playcomun.com Desktop vs Mobile Reference */}
        <div style={{ display: "flex", gap: 16 }}>
          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              borderRadius: 16,
              backgroundColor: TUTORIAL_COLORS.white,
              border: `1.5px solid ${TUTORIAL_COLORS.border}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 19,
                fontWeight: 600,
                color: TUTORIAL_COLORS.textMuted,
              }}
            >
              Computadora
            </span>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 26,
                fontWeight: 800,
                color: "#067A40",
              }}
            >
              {current.desktop}
            </span>
          </div>

          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              borderRadius: 16,
              backgroundColor: TUTORIAL_COLORS.white,
              border: `1.5px solid ${TUTORIAL_COLORS.border}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.body,
                fontSize: 19,
                fontWeight: 600,
                color: TUTORIAL_COLORS.textMuted,
              }}
            >
              Celular
            </span>
            <span
              style={{
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 26,
                fontWeight: 800,
                color: "#B46900",
              }}
            >
              {current.mobile}
            </span>
          </div>
        </div>
      </InfoCard>
    </AbsoluteFill>
  );
};
