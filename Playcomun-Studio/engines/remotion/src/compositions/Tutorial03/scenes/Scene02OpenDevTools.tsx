import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrowserFrame,
  MOTION_EASE,
  MOTION_SPRING,
  REELS_SAFE_ZONES,
  StepIndicator,
  TUTORIAL_COLORS,
  TUTORIAL_FONTS,
  TutorialTitle,
} from "../../../shared";
import { DEMO_URL } from "../data";
import { DevToolsSidePanel, MockWebPageContent } from "../components/ChromeDevToolsUI";

/**
 * Escena 02 — Abrimos Chrome DevTools (0:07.7 – 0:14.0 | frames 231–420 | duration 189)
 */
export const Scene02OpenDevTools: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tecla F12 aparece en frame 38 y se presiona en frame 82 ("apretá la tecla F12")
  const keyEnter = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: MOTION_SPRING.snappy,
  });

  const keyPressDepth = interpolate(frame, [78, 84, 92], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const keyRipple = interpolate(frame, [82, 106], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  // Panel lateral de DevTools se despliega suavemente desde la derecha a partir de frame 96
  const panelProgress = interpolate(frame, [96, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION_EASE.out,
  });

  const panelWidth = Math.round(panelProgress * 340);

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
      <StepIndicator step="01" label="Abrí Google Chrome" />

      <TutorialTitle
        align="left"
        fontSize={52}
        delayFrames={4}
        title={
          <>
            Apretá la tecla{" "}
            <span style={{ color: TUTORIAL_COLORS.primary }}>F12</span>
          </>
        }
        subtitle="Se abre al instante el panel de herramientas para desarrolladores."
      />

      {/* Browser Stage with sliding DevTools panel */}
      <div style={{ position: "relative", width: "100%", marginTop: 8 }}>
        <BrowserFrame url={DEMO_URL} variant="desktop" width="100%" height={760} delayFrames={6}>
          <div style={{ width: "100%", height: "100%", display: "flex", overflow: "hidden" }}>
            {/* Webpage area shrinking smoothly as DevTools opens */}
            <div style={{ flex: 1, height: "100%", overflow: "hidden" }}>
              <MockWebPageContent mode="desktop" />
            </div>

            {/* Sliding Chrome DevTools Panel */}
            {panelWidth > 2 ? (
              <div style={{ width: panelWidth, height: "100%", overflow: "hidden", flexShrink: 0 }}>
                <DevToolsSidePanel width={340} deviceToolbarActive={false} />
              </div>
            ) : null}
          </div>
        </BrowserFrame>

        {/* Minimalist tactile F12 Keycap overlay */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 36,
            transform: `translateX(-50%) scale(${interpolate(keyEnter, [0, 1], [0.85, 1])})`,
            opacity: keyEnter,
            zIndex: 30,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div style={{ position: "relative" }}>
            {/* Key press ripple */}
            {keyRipple > 0 && keyRipple < 1 ? (
              <div
                style={{
                  position: "absolute",
                  inset: -14,
                  borderRadius: 28,
                  border: `3px solid ${TUTORIAL_COLORS.primary}`,
                  opacity: interpolate(keyRipple, [0, 0.2, 1], [0, 0.85, 0]),
                  transform: `scale(${interpolate(keyRipple, [0, 1], [0.92, 1.32])})`,
                }}
              />
            ) : null}

            {/* 3D Tactile Keycap */}
            <div
              style={{
                padding: "20px 44px",
                borderRadius: 22,
                backgroundColor: keyPressDepth > 0.3 ? TUTORIAL_COLORS.primary : TUTORIAL_COLORS.text,
                color: TUTORIAL_COLORS.white,
                border: `2.5px solid ${
                  keyPressDepth > 0.3 ? TUTORIAL_COLORS.primaryLight : "#2E2E36"
                }`,
                boxShadow:
                  keyPressDepth > 0.3
                    ? "0 4px 0 #5B21B6, 0 12px 26px rgba(124, 58, 237, 0.35)"
                    : "0 10px 0 #09090B, 0 22px 44px rgba(17, 17, 17, 0.32)",
                transform: `translateY(${keyPressDepth * 7}px)`,
                fontFamily: TUTORIAL_FONTS.display,
                fontSize: 44,
                fontWeight: 800,
                letterSpacing: "0.02em",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span>F12</span>
            </div>
          </div>

          <div
            style={{
              padding: "6px 16px",
              borderRadius: 99,
              backgroundColor: "rgba(255, 255, 255, 0.96)",
              border: `1.5px solid ${TUTORIAL_COLORS.border}`,
              fontFamily: TUTORIAL_FONTS.body,
              fontSize: 16,
              fontWeight: 600,
              color: TUTORIAL_COLORS.textMuted,
              boxShadow: "0 8px 20px rgba(17, 17, 17, 0.08)",
            }}
          >
            {panelProgress > 0.5 ? "DevTools abierto ✓" : "Atajo en Windows / Linux"}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
