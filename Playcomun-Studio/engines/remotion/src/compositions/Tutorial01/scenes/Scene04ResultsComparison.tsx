import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrowserFrame,
  InfoCard,
  MetricCard,
  MOTION_EASE,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  StepIndicator,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_METRICS, DEMO_URL, PAGESPEED_URL } from "../data";
import { PageSpeedTopBar, PageSpeedUrlSummary } from "../components/PageSpeedUI";

/**
 * Escena 04 — Interpretamos los resultados (0:23 – 0:34 | 330 frames)
 */
export const Scene04ResultsComparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const refBadgeEnter = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: MOTION_SPRING.snappy,
  });

  // Zoom controlado sobre los diales de rendimiento
  const subtleZoom = interpolate(frame, [0, 35, 290, 330], [0.98, 1, 1.03, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TUTORIAL_COLORS.white,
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
      <StepIndicator step="03" label="Puntuación de rendimiento" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            Cuanto más cerca de{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>100</span>, mejor
          </>
        }
      />

      {/* PageSpeed Report Frame with Desktop vs Mobile comparison */}
      <div
        style={{
          width: "100%",
          transform: `scale(${subtleZoom})`,
          transformOrigin: "center top",
        }}
      >
        <BrowserFrame url={PAGESPEED_URL} variant="desktop" width="100%">
          <PageSpeedTopBar />
          <PageSpeedUrlSummary url={DEMO_URL} />

          <div
            style={{
              padding: "28px 24px 30px",
              backgroundColor: TUTORIAL_COLORS.lavender,
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            {/* Side-by-side Desktop vs Mobile MetricCards */}
            <div style={{ display: "flex", gap: 20, width: "100%" }}>
              <MetricCard
                title={DEMO_METRICS.desktop.label}
                score={DEMO_METRICS.desktop.score}
                subtitle="Buen resultado"
                delayFrames={14}
                gaugeSize={164}
                metrics={[
                  { label: "LCP", value: DEMO_METRICS.desktop.lcp },
                  { label: "INP", value: DEMO_METRICS.desktop.inp },
                  { label: "CLS", value: DEMO_METRICS.desktop.cls },
                ]}
                icon={
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="12"
                      rx="2"
                      stroke={TUTORIAL_COLORS.text}
                      strokeWidth="2.2"
                    />
                    <path
                      d="M8 20h8M12 16v4"
                      stroke={TUTORIAL_COLORS.text}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                }
              />

              <MetricCard
                title={DEMO_METRICS.mobile.label}
                score={DEMO_METRICS.mobile.score}
                subtitle="Necesita mejoras"
                highlighted={frame >= 180}
                delayFrames={32}
                gaugeSize={164}
                metrics={[
                  { label: "LCP", value: DEMO_METRICS.mobile.lcp },
                  { label: "INP", value: DEMO_METRICS.mobile.inp },
                  { label: "CLS", value: DEMO_METRICS.mobile.cls },
                ]}
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="7"
                      y="2.5"
                      width="10"
                      height="19"
                      rx="2"
                      stroke={TUTORIAL_COLORS.primary}
                      strokeWidth="2.2"
                    />
                    <circle cx="12" cy="18" r="1.2" fill={TUTORIAL_COLORS.primary} />
                  </svg>
                }
              />
            </div>

            {/* Official Reference Scale Card: 90 - 100 = Buen resultado */}
            <InfoCard
              variant="white"
              padding="20px 24px"
              delayFrames={92}
              style={{
                opacity: refBadgeEnter,
                border: `2px solid ${TUTORIAL_COLORS.primary}`,
                display: "flex",
                flexDirection: "column",
                gap: 14,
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
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 19,
                    fontWeight: 600,
                    color: TUTORIAL_COLORS.textMuted,
                  }}
                >
                  REFERENCIA PAGESPEED
                </span>
                <span
                  style={{
                    padding: "6px 16px",
                    borderRadius: 999,
                    backgroundColor: TUTORIAL_COLORS.scoreGoodBg,
                    color: "#067A40",
                    fontFamily: TUTORIAL_FONTS.display,
                    fontSize: 21,
                    fontWeight: 800,
                  }}
                >
                  90 – 100 = Buen resultado
                </span>
              </div>

              {/* 3-band score legend */}
              <div style={{ display: "flex", gap: 12 }}>
                <div
                  style={{
                    flex: 1,
                    padding: "8px 12px",
                    borderRadius: 10,
                    backgroundColor: TUTORIAL_COLORS.scorePoorBg,
                    color: TUTORIAL_COLORS.scorePoor,
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 16,
                    fontWeight: 700,
                    textAlign: "center",
                  }}
                >
                  0 – 49 · Lento
                </div>
                <div
                  style={{
                    flex: 1,
                    padding: "8px 12px",
                    borderRadius: 10,
                    backgroundColor: TUTORIAL_COLORS.scoreAverageBg,
                    color: "#B46900",
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 16,
                    fontWeight: 700,
                    textAlign: "center",
                  }}
                >
                  50 – 89 · Mejorable
                </div>
                <div
                  style={{
                    flex: 1,
                    padding: "8px 12px",
                    borderRadius: 10,
                    backgroundColor: TUTORIAL_COLORS.scoreGoodBg,
                    color: "#067A40",
                    fontFamily: TUTORIAL_FONTS.body,
                    fontSize: 16,
                    fontWeight: 700,
                    textAlign: "center",
                  }}
                >
                  90 – 100 · Bueno
                </div>
              </div>
            </InfoCard>
          </div>
        </BrowserFrame>
      </div>
    </AbsoluteFill>
  );
};
