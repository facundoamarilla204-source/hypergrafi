import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrowserFrame,
  HighlightBox,
  MOTION_EASE,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  StepIndicator,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_DIAGNOSTICS, DEMO_URL, PAGESPEED_URL } from "../data";
import { PageSpeedDeviceTabs, PageSpeedTopBar, PageSpeedUrlSummary } from "../components/PageSpeedUI";

/**
 * Escena 06 — Qué podemos mejorar (0:52 – 1:02 | 300 frames)
 */
export const Scene06Diagnostics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Resaltado secuencial de las 3 recomendaciones
  const activeDiagIndex = frame < 85 ? 0 : frame < 155 ? 1 : frame < 225 ? 2 : -1;

  const mobileTipEnter = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: MOTION_SPRING.snappy,
  });

  const zoomScale = interpolate(frame, [0, 34, 240, 290], [0.98, 1.03, 1.03, 1], {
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
        gap: 24,
      }}
    >
      <StepIndicator step="04" label="Diagnósticos y oportunidades" />

      <TutorialTitle
        align="left"
        fontSize={50}
        delayFrames={4}
        title={
          <>
            Detectá qué{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>podés mejorar</span>
          </>
        }
      />

      {/* PageSpeed Diagnostics Report */}
      <div
        style={{
          width: "100%",
          transform: `scale(${zoomScale})`,
          transformOrigin: "center top",
        }}
      >
        <BrowserFrame url={PAGESPEED_URL} variant="desktop" width="100%">
          <PageSpeedTopBar />
          <PageSpeedUrlSummary url={DEMO_URL} />
          <PageSpeedDeviceTabs activeTab="mobile" />

          <div
            style={{
              padding: "26px 26px 30px",
              backgroundColor: TUTORIAL_COLORS.white,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: 8,
                borderBottom: `1px solid ${TUTORIAL_COLORS.googleBorder}`,
              }}
            >
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TUTORIAL_COLORS.googleText,
                  letterSpacing: "0.04em",
                }}
              >
                DIAGNÓSTICOS · OPORTUNIDADES
              </span>
              <span
                style={{
                  fontFamily: TUTORIAL_FONTS.body,
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#B46900",
                }}
              >
                Celular: 74 / 100
              </span>
            </div>

            {/* 3 Recommendations with sequential HighlightBox */}
            {DEMO_DIAGNOSTICS.map((item, idx) => {
              const isHighlighted = idx === activeDiagIndex;
              const isHigh = item.severity === "high";

              const rowContent = (
                <div
                  style={{
                    padding: "18px 20px",
                    borderRadius: 14,
                    backgroundColor: isHighlighted
                      ? TUTORIAL_COLORS.lavender
                      : TUTORIAL_COLORS.googleGrayBg,
                    border: `1px solid ${
                      isHighlighted ? "transparent" : TUTORIAL_COLORS.googleBorder
                    }`,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      marginTop: 7,
                      borderRadius: isHigh ? 3 : 99,
                      transform: isHigh ? "rotate(45deg)" : undefined,
                      backgroundColor: isHigh
                        ? TUTORIAL_COLORS.scorePoor
                        : TUTORIAL_COLORS.scoreAverage,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: TUTORIAL_FONTS.body,
                        fontSize: 21,
                        fontWeight: 600,
                        color: TUTORIAL_COLORS.googleText,
                        lineHeight: 1.3,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        marginTop: 6,
                        fontFamily: TUTORIAL_FONTS.body,
                        fontSize: 17,
                        fontWeight: 600,
                        color: isHigh ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.googleMuted,
                      }}
                    >
                      {item.impact}
                    </div>
                  </div>
                </div>
              );

              if (isHighlighted) {
                return (
                  <HighlightBox key={item.id} delayFrames={0} borderRadius={16}>
                    {rowContent}
                  </HighlightBox>
                );
              }

              return <div key={item.id}>{rowContent}</div>;
            })}
          </div>
        </BrowserFrame>
      </div>

      {/* Prominent Mobile Tip Badge */}
      <div
        style={{
          width: "100%",
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: TUTORIAL_COLORS.primary,
          color: TUTORIAL_COLORS.white,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          boxShadow: "0 18px 40px rgba(124, 58, 237, 0.25)",
          opacity: mobileTipEnter,
          transform: `translateY(${interpolate(mobileTipEnter, [0, 1], [18, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              backgroundColor: "rgba(255, 255, 255, 0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <rect x="7" y="2.5" width="10" height="19" rx="2" stroke="#FFFFFF" strokeWidth="2.2" />
              <circle cx="12" cy="18" r="1.2" fill="#FFFFFF" />
            </svg>
          </div>
          <span
            style={{
              fontFamily: TUTORIAL_FONTS.display,
              fontSize: 23,
              fontWeight: 700,
              lineHeight: 1.25,
            }}
          >
            Revisá especialmente la pestaña Celular
          </span>
        </div>
        <span
          style={{
            padding: "6px 14px",
            borderRadius: 99,
            backgroundColor: "rgba(255, 255, 255, 0.18)",
            fontFamily: TUTORIAL_FONTS.body,
            fontSize: 16,
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          CONSEJO
        </span>
      </div>
    </AbsoluteFill>
  );
};
