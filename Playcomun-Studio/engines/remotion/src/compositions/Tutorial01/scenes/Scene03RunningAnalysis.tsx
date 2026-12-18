import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrowserFrame,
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
import { DEMO_URL, PAGESPEED_URL } from "../data";
import { PageSpeedDeviceTabs, PageSpeedTopBar, PageSpeedUrlSummary } from "../components/PageSpeedUI";

/**
 * Escena 03 — Ejecutamos el análisis (0:16 – 0:23 | 210 frames)
 */
export const Scene03RunningAnalysis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const overallProgress = interpolate(frame, [10, 185], [0.08, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.inOut,
  });

  const activeTab: "mobile" | "desktop" = frame < 105 ? "mobile" : "desktop";

  const steps = [
    {
      id: "mobile",
      label: "Analizando en celular...",
      detail: "Simulando conexión 4G y pantalla móvil",
      start: 8,
      doneAt: 102,
    },
    {
      id: "desktop",
      label: "Analizando en computadora...",
      detail: "Midiendo tiempos de carga y respuesta",
      start: 96,
      doneAt: 162,
    },
    {
      id: "report",
      label: "Preparando informe de rendimiento...",
      detail: "Calculando puntuación y Core Web Vitals",
      start: 152,
      doneAt: 192,
    },
  ];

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
        gap: 28,
      }}
    >
      <StepIndicator step="02" label="Ejecutando diagnóstico" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            Evalúa tu web en{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>celular y computadora</span>
          </>
        }
      />

      <BrowserFrame url={PAGESPEED_URL} variant="desktop" width="100%" height={780}>
        <PageSpeedTopBar />
        <PageSpeedUrlSummary url={DEMO_URL} />
        <PageSpeedDeviceTabs activeTab={activeTab} />

        <div
          style={{
            padding: "36px 34px",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            backgroundColor: TUTORIAL_COLORS.white,
            height: "100%",
          }}
        >
          {/* Fluid main progress bar */}
          <ProgressIndicator
            progress={overallProgress}
            label={`Analizando ${DEMO_URL}`}
            showPercent
            height={14}
            color={TUTORIAL_COLORS.googleBlue}
            trackColor="#E8F0FE"
          />

          {/* Step-by-step analysis cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
            {steps.map((s) => {
              const isDone = frame >= s.doneAt;
              const isActive = frame >= s.start && !isDone;
              const enter = spring({
                frame: Math.max(0, frame - s.start),
                fps,
                config: MOTION_SPRING.smooth,
              });

              return (
                <InfoCard
                  key={s.id}
                  variant={isActive ? "accent" : "white"}
                  padding="20px 22px"
                  delayFrames={s.start}
                  style={{
                    opacity: enter,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 99,
                        backgroundColor: isDone
                          ? TUTORIAL_COLORS.scoreGoodBg
                          : isActive
                          ? TUTORIAL_COLORS.primary
                          : TUTORIAL_COLORS.lavender,
                        color: isDone
                          ? TUTORIAL_COLORS.scoreGood
                          : isActive
                          ? TUTORIAL_COLORS.white
                          : TUTORIAL_COLORS.textMuted,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TUTORIAL_FONTS.display,
                        fontSize: 20,
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {isDone ? "✓" : "•"}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: TUTORIAL_FONTS.display,
                          fontSize: 23,
                          fontWeight: 700,
                          color: TUTORIAL_COLORS.text,
                        }}
                      >
                        {s.label}
                      </div>
                      <div
                        style={{
                          fontFamily: TUTORIAL_FONTS.body,
                          fontSize: 17,
                          fontWeight: 500,
                          color: TUTORIAL_COLORS.textMuted,
                          marginTop: 2,
                        }}
                      >
                        {s.detail}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      fontFamily: TUTORIAL_FONTS.body,
                      fontSize: 16,
                      fontWeight: 700,
                      color: isDone
                        ? TUTORIAL_COLORS.scoreGood
                        : isActive
                        ? TUTORIAL_COLORS.primary
                        : TUTORIAL_COLORS.textMuted,
                    }}
                  >
                    {isDone ? "Listo" : isActive ? "En curso" : "En cola"}
                  </span>
                </InfoCard>
              );
            })}
          </div>
        </div>
      </BrowserFrame>
    </AbsoluteFill>
  );
};
